import { lazy, Suspense, type ComponentType } from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { BookOpen, ArrowRight, ChevronLeft, ChevronRight, Copy, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { BlogFAQ } from "@/components/blog/BlogFAQ";
import { BlogArticleAd } from "@/components/blog/BlogArticleAd";
import { cboLinkClass } from "@/lib/catholicBibleOnlineLinks";
import { toast } from "sonner";
import { toSchemaDateTime } from "@/lib/schemaDate";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { DAILY_VERSES, dailyVerse, loadVerseMonth, verseChapterUrl, verseDate, type DailyVerse, type DailyVerseCopy } from "@/lib/dailyVerses";
import { redirectForDatedSlug, verseMonth, versePath, verseSlugForDate } from "@/lib/dailyVersePaths";
import { BlogMain } from "@/components/blog/BlogMain";

// The first 100 pages went live on 2026-09-29 and last changed on 2026-11-20; the Douay-Rheims pages
// completed the year later. Using the verse's own date would put most of them in the future, which
// search engines treat as a bad signal.
const DATED_PAGES_PUBLISHED = "2026-09-29";
const DATED_PAGES_MODIFIED = "2026-12-23";
const YEAR_PAGES_PUBLISHED = "2026-12-23";

function psalmNumberNote({ ref, chapter }: DailyVerse) {
  const linked = chapter?.match(/^psalms\/(\d+)$/)?.[1];
  return linked && ref.match(/\d+/)?.[0] !== linked ? ` The Douay-Rheims Bible numbers it Psalm ${linked}.` : "";
}

const themeArticles: Record<string, { href: string; label: string }> = {
  Love: { href: "/blog/bible-verses-about-love/", label: "Bible verses about love" },
  Peace: { href: "/blog/bible-verses-about-peace/", label: "Bible verses about peace" },
  Strength: { href: "/blog/bible-verses-about-strength/", label: "Bible verses about strength" },
  Faith: { href: "/blog/bible-verses-about-faith/", label: "Bible verses about faith" },
  Hope: { href: "/blog/bible-verses-about-hope/", label: "Bible verses about hope" },
  Prayer: { href: "/blog/bible-verses-about-prayer/", label: "Bible verses about prayer" },
  Courage: { href: "/blog/bible-verses-about-fear/", label: "Bible verses about fear" },
  Comfort: { href: "/blog/bible-verses-about-healing/", label: "Bible verses about healing" },
  Trust: { href: "/blog/bible-verses-about-anxiety/", label: "Bible verses about anxiety" },
  Protection: { href: "/blog/bible-verses-about-protection/", label: "Bible verses about protection" },
  Joy: { href: "/blog/bible-verses-about-happiness/", label: "Bible verses about happiness" },
  Healing: { href: "/blog/bible-verses-about-healing/", label: "Bible verses about healing" },
  Forgiveness: { href: "/blog/bible-verses-about-forgiveness/", label: "Bible verses about forgiveness" },
  Mercy: { href: "/blog/bible-verses-about-forgiveness/", label: "Bible verses about forgiveness" },
  Friendship: { href: "/blog/bible-verses-about-friendship/", label: "Bible verses about friendship" },
  Guidance: { href: "/blog/bible-verses-about-gods-plan/", label: "Bible verses about God's plan" },
  Rest: { href: "/blog/bible-verses-for-stress/", label: "Bible verses for stress" },
  Eucharist: { href: "/blog/eucharist-real-presence/", label: "the Real Presence of the Eucharist" },
};

const faqs = [
  {
    question: "What is the Catholic verse of the day?",
    answer: "It is one short passage of Scripture chosen for this calendar day on Guide Catholic. The verse stays the same for 24 hours, then changes. It is for prayer and memory. It is not a replacement for the readings at Mass.",
  },
  {
    question: "What is the difference between the verse of the day and a random Bible verse?",
    answer: "The verse of the day is stable until midnight so a household can share the same line. A random Bible verse is a new passage each time you ask for one — useful when you want another text without waiting until tomorrow.",
  },
  {
    question: "Is this the same as the daily Mass readings?",
    answer: "No. The Lectionary at Mass follows the liturgical calendar and usually includes a first reading, a psalm, and a Gospel. This page offers one Catholic verse of the day for personal prayer, plus links to read the chapter in full.",
  },
  {
    question: "How do I use a daily Bible verse?",
    answer: "Read it slowly three times, pray one sentence back to God, and carry a short phrase through the day. Catholics often pair a verse with the Sign of the Cross, an Our Father, or a visit to the Blessed Sacrament.",
  },
  {
    question: "Where can I read the full chapter?",
    answer: "Open the Catholic Bible on Catholic Bible Online and find the book and chapter named in the reference. A single verse is a door. The chapter is the room.",
  },
];

const dayLinkClass = "inline-flex min-h-11 items-center gap-1 rounded-full border border-border bg-surface px-4 text-text transition-colors hover:border-accent hover:text-accent";
const sectionTitleClass = "mb-3 font-display text-2xl font-bold text-text text-balance";
const themeChip = "inline-block rounded-full bg-accent/15 px-3 py-1 text-xs font-semibold text-text";

function atMidnight(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatISODate(date: Date) {
  const day = atMidnight(date);
  return `${day.getFullYear()}-${String(day.getMonth() + 1).padStart(2, "0")}-${String(day.getDate()).padStart(2, "0")}`;
}

function formatLongDate(date: Date) {
  return atMidnight(date).toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" });
}

function addDays(date: Date, days: number) {
  const next = atMidnight(date);
  next.setDate(next.getDate() + days);
  return next;
}

const themeIndex = Array.from(
  DAILY_VERSES.reduce((map, verse) => {
    const list = map.get(verse.theme) ?? [];
    // A few verses are used on two days.
    if (!list.some((item) => item.ref === verse.ref)) map.set(verse.theme, [...list, verse]);
    return map;
  }, new Map<string, DailyVerse[]>()),
).sort((a, b) => b[1].length - a[1].length);
// Themes with only a few verses share one group, so the list stays short on a phone.
const isMainTheme = ([, verses]: [string, DailyVerse[]]) => verses.length >= 5;
const themeGroups: [string, DailyVerse[]][] = [
  ...themeIndex.filter(isMainTheme),
  ["More themes", themeIndex.filter((entry) => !isMainTheme(entry)).flatMap(([, verses]) => verses)],
];

interface Day {
  date: Date;
  iso: string;
  path: string;
  verse: DailyVerse;
}

/** Every calendar date has a verse; the year only shows in the text of the page. */
function dayFor(date: Date): Day {
  const slug = verseSlugForDate(date);
  return { date, iso: formatISODate(date), path: versePath(slug), verse: dailyVerse(slug)! };
}

interface ViewProps {
  active: Day;
  isDated: boolean;
  invalidDate: boolean;
}

/** One lazy component per month, so SSR waits for the text and the client hydrates the same HTML. */
const monthViews = new Map<number, ComponentType<ViewProps>>();
function monthView(month: number): ComponentType<ViewProps> {
  let view = monthViews.get(month);
  if (!view) {
    view = lazy(async () => {
      const texts = await loadVerseMonth(month);
      return { default: (props: ViewProps) => <DailyVerseView {...props} dailyCopy={texts[props.active.verse.slug]} /> };
    });
    monthViews.set(month, view);
  }
  return view;
}

export default function DailyVersesPage() {
  const { date: dateParam } = useParams();
  const movedTo = dateParam && redirectForDatedSlug(dateParam);
  if (movedTo) return <Navigate to={movedTo} replace />;

  const isDated = Boolean(dateParam && dailyVerse(dateParam));
  const active = dayFor(isDated ? verseDate(dateParam!) : new Date());
  const View = monthView(verseMonth(active.verse.slug));
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <View active={active} isDated={isDated} invalidDate={Boolean(dateParam) && !isDated} />
    </Suspense>
  );
}

function DailyVerseView({ active, isDated, invalidDate, dailyCopy }: ViewProps & { dailyCopy: DailyVerseCopy }) {
  const todayVerse = active.verse;
  const today = formatLongDate(active.date);
  const shortDate = active.date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  const isoDate = active.iso;
  const isDouay = Boolean(todayVerse.chapter);
  const chapterHref = verseChapterUrl(todayVerse);
  const publishedIso = !isDated ? isoDate : isDouay ? YEAR_PAGES_PUBLISHED : DATED_PAGES_PUBLISHED;
  const modifiedIso = !isDated ? isoDate : isDouay ? YEAR_PAGES_PUBLISHED : DATED_PAGES_MODIFIED;
  const pageUrl = isDated
    ? `https://guidecatholic.com${active.path}`
    : "https://guidecatholic.com/daily-verses/";
  // The hub changes every day, so what is shared from it is the page of the day itself.
  const shareUrl = `https://guidecatholic.com${active.path}`;
  const prevDay = dayFor(addDays(active.date, -1));
  const nextDay = dayFor(addDays(active.date, 1));
  const upcoming = Array.from({ length: 7 }, (_, index) => dayFor(addDays(active.date, index + 1)));
  // Outside leap years February 28 leads to March 1, so both also link to the leap-day page.
  const leapVerse = [prevDay, active, nextDay].some((day) => day.verse.slug === "february-29")
    ? null
    : ["february-28", "march-1"].includes(todayVerse.slug) && dailyVerse("february-29");
  // Keep the meta description within 160 characters: shorten only the quoted verse, never the reference or date.
  const descriptionTail = ` — ${todayVerse.ref}. Catholic verse of the day for ${shortDate}, with a reflection and a prayer.`;
  const quoteBudget = Math.min(78, 160 - descriptionTail.length - 2);
  const quote =
    todayVerse.text.length > quoteBudget
      ? `${todayVerse.text.slice(0, quoteBudget - 1).replace(/\s+\S*$/, "").replace(/[,;:]$/, "")}…`
      : todayVerse.text;
  const pageTitle = isDated
    ? `${todayVerse.ref} — Verse of the Day (${shortDate}) | Guide Catholic`
    : `Verse of the Day (${shortDate}) | Guide Catholic`;
  const description = isDated
    ? `"${quote}"${descriptionTail}`
    : `Today's Catholic Bible verse, ${shortDate}: ${todayVerse.ref}. Read its meaning, pray with it, share the image, and find verses by theme for every day.`;
  const themeArticle = themeArticles[todayVerse.theme];

  const versePlain = `"${todayVerse.text}" — ${todayVerse.ref}`;

  const handleCopy = async () => {
    await navigator.clipboard.writeText(versePlain);
    toast.success("Verse copied.");
  };

  // The page's own share image; "v" matches VERSE_IMAGE_VERSION in scripts/og/paths.mjs.
  const verseImage = `/og/daily-verses/${todayVerse.slug}.jpg?v=4`;
  const shareImage = `https://guidecatholic.com${verseImage}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://guidecatholic.com/" },
          { "@type": "ListItem", "position": 2, "name": "Daily Verses", "item": "https://guidecatholic.com/daily-verses/" },
          ...(isDated ? [{ "@type": "ListItem", "position": 3, "name": todayVerse.ref, "item": pageUrl }] : [])
        ]
      },
      {
        "@type": "Article",
        "headline": pageTitle.replace(" | Guide Catholic", ""),
        "description": description,
        "datePublished": toSchemaDateTime(publishedIso),
        "dateModified": toSchemaDateTime(modifiedIso),
        "inLanguage": "en",
        "url": pageUrl,
        "author": { "@type": "Organization", "name": "Guide Catholic Editorial Team", "url": "https://guidecatholic.com/about/" },
        "publisher": {
          "@type": "Organization",
          "name": "Guide Catholic",
          "url": "https://guidecatholic.com",
          "logo": { "@type": "ImageObject", "url": "https://guidecatholic.com/favicon-192.png", "width": 192, "height": 192 }
        },
        "image": { "@type": "ImageObject", "url": shareImage, "width": 1200, "height": 630 },
        "about": { "@type": "Quotation", "name": todayVerse.ref, "text": todayVerse.text },
        "mainEntityOfPage": { "@type": "WebPage", "@id": pageUrl }
      },
      {
        "@type": "ItemList",
        "name": "Bible verses coming up this week",
        "itemListElement": upcoming.map((day, index) => ({
          "@type": "ListItem",
          "position": index + 1,
          "name": `${day.verse.ref}: ${day.verse.text}`,
          "url": `https://guidecatholic.com${day.path}`
        }))
      }
    ]
  };

  const longVerse = todayVerse.text.length > 130;
  const monthDay = (date: Date) => date.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content="verse of the day, catholic verse of the day, bible verse of the day, daily catholic bible verse, daily scripture, bible verse for today, random bible verse" />
        <link rel="canonical" href={pageUrl} />
        {invalidDate && <meta name="robots" content="noindex, follow" />}
        {isDated && <link rel="prev" href={`https://guidecatholic.com${prevDay.path}`} />}
        {isDated && <link rel="next" href={`https://guidecatholic.com${nextDay.path}`} />}
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={`"${todayVerse.text}" — ${todayVerse.ref}`} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:image" content={shareImage} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content={`${versePlain}. Verse of the day image`} />
        <meta name="twitter:image" content={shareImage} />
        <meta property="article:published_time" content={toSchemaDateTime(publishedIso)} />
        <meta property="article:modified_time" content={toSchemaDateTime(modifiedIso)} />
      </Helmet>
      {/* In the body, like the FAQ schema: validators count a copy in the head twice. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="min-h-screen bg-background">
        <Navbar />

        {/* Breadcrumb — with top padding for fixed navbar */}
        <div className="bg-background-muted/50 py-3 mt-16">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm text-text-muted" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-accent">Home</Link>
              <span aria-hidden="true">/</span>
              {isDated ? (
                <>
                  <Link to="/daily-verses/" className="hover:text-accent">Daily Verses</Link>
                  <span aria-hidden="true">/</span>
                  <span className="text-text" aria-current="page">{todayVerse.ref}</span>
                </>
              ) : (
                <span className="text-text" aria-current="page">Daily Verses</span>
              )}
            </nav>
          </div>
        </div>

        <BlogMain className="py-6 md:py-10">
          <div className="container mx-auto px-4 max-w-3xl">

            <nav className="mb-6 flex items-center justify-between gap-2 text-sm font-semibold" aria-label="Other days">
              <Link to={prevDay.path} className={dayLinkClass} aria-label={`Previous day, ${monthDay(prevDay.date)}`}>
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                {monthDay(prevDay.date)}
              </Link>
              {isDated ? (
                <Link to="/daily-verses/" className="px-2 py-2 text-accent underline underline-offset-2">Today's verse</Link>
              ) : (
                <span className="px-2 py-2 text-text-muted">Today</span>
              )}
              <Link to={nextDay.path} className={dayLinkClass} aria-label={`Next day, ${monthDay(nextDay.date)}`}>
                {monthDay(nextDay.date)}
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </nav>

            <header className="mb-6 text-center">
              {isDated ? (
                <h1 className="font-display font-bold text-text">
                  <span className="block text-3xl md:text-4xl">{todayVerse.ref}</span>
                  <span className="sr-only"> — </span>
                  <span className="mt-2 block font-body text-base font-semibold text-text-muted md:text-lg">
                    Verse of the Day for <time dateTime={isoDate}>{today}</time>
                  </span>
                </h1>
              ) : (
                <>
                  <h1 className="font-display text-3xl font-bold text-text md:text-4xl">Daily Bible Verse</h1>
                  <p className="mt-2 font-semibold text-text-muted md:text-lg"><time dateTime={isoDate}>{today}</time></p>
                </>
              )}
              {invalidDate && (
                <p className="mt-4 text-sm text-text">There is no verse page at this address. The verse below is today's.</p>
              )}
            </header>

            <article>
              <section className="mb-8 rounded-3xl border border-accent/30 bg-gradient-to-b from-accent/15 to-surface px-5 py-8 text-center shadow-sm md:px-12 md:py-10" aria-label="The verse">
                <span className={themeChip}>{todayVerse.theme}</span>
                <blockquote className={`mt-5 font-display leading-snug text-text ${longVerse ? "text-2xl md:text-3xl" : "text-3xl md:text-4xl"}`}>
                  <p className="text-balance">“{todayVerse.text}”</p>
                </blockquote>
                <p className="mt-5 text-lg font-semibold text-accent">
                  <cite className="not-italic">
                    {isDated ? todayVerse.ref : <Link to={active.path} className="underline underline-offset-4">{todayVerse.ref}</Link>}
                  </cite>
                  {isDouay && <span className="text-sm font-normal text-text-muted"> (Douay-Rheims)</span>}
                </p>
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <Button asChild className="h-11 gap-2">
                    <a href={chapterHref} target="_blank" rel="noopener noreferrer">
                      <BookOpen className="h-4 w-4" />
                      Read full chapter
                    </a>
                  </Button>
                  <Button onClick={handleCopy} variant="outline" className="h-11 gap-2">
                    <Copy className="h-4 w-4" />
                    Copy verse
                  </Button>
                </div>
                <ShareButtons className="mt-4 justify-center" url={shareUrl} text={versePlain} />
                <p className="mx-auto mt-5 max-w-md border-t border-accent/30 pt-5 text-text-muted">
                  Read the meaning of {todayVerse.ref} below
                </p>
              </section>

              {!invalidDate && (
                <BlogArticleAd slot={isDated ? "7499507569" : "1194128679"} onlyOnBlog={false} />
              )}

              <div className="mb-8 space-y-8 rounded-3xl border border-border bg-surface p-6 text-lg leading-relaxed text-text md:p-10">
                <section>
                  <h2 className={sectionTitleClass}>Meaning of {todayVerse.ref}</h2>
                  <p>{dailyCopy.reflection}</p>
                </section>

                <section className="rounded-2xl border-l-4 border-accent bg-accent/10 p-5 md:p-6">
                  <h2 className={sectionTitleClass}>A prayer with {todayVerse.ref}</h2>
                  <p className="font-display text-xl leading-relaxed">{dailyCopy.prayer}</p>
                </section>

                {isDated && (
                  <section>
                    <h2 className={sectionTitleClass}>Where {todayVerse.ref} sits in Scripture</h2>
                    <p>{dailyCopy.context}</p>
                    <p className="mt-4">
                      Read {todayVerse.ref} in the chapter on{" "}
                      <a href={chapterHref} target="_blank" rel="noopener noreferrer" className={cboLinkClass}>
                        Catholic Bible Online
                      </a>
                      .{psalmNumberNote(todayVerse)}
                    </p>
                  </section>
                )}

                <p className="border-t border-border pt-5 text-sm text-text-muted">
                  By{" "}
                  <Link to="/about/" className="font-semibold text-accent underline underline-offset-2">Guide Catholic Editorial Team</Link>
                </p>
              </div>

              <section className="mb-8 rounded-3xl border border-border bg-surface p-5 text-center md:p-10">
                <h2 className="mb-2 font-display text-2xl font-bold text-text">Share God's Word with friends</h2>
                <p className="mb-5 text-text-muted">Send this verse to someone who needs it.</p>
                <img
                  src={verseImage}
                  alt={`${versePlain}. Verse of the day image`}
                  width={1200}
                  height={630}
                  loading="lazy"
                  decoding="async"
                  className="mx-auto mb-5 h-auto w-full rounded-xl border border-border"
                />
                <Button asChild variant="outline" className="h-11 gap-2">
                  <a href={verseImage} download={`verse-of-the-day-${todayVerse.slug}.jpg`}>
                    <Download className="h-4 w-4" />
                    Download image
                  </a>
                </Button>
                <ShareButtons className="mt-4 justify-center" url={shareUrl} text={versePlain} />
              </section>
            </article>

            {isDated && (
              <>
                <BlogArticleAd slot="7499507569" onlyOnBlog={false} />
                <BlogFAQ title={`Questions about ${todayVerse.ref}`} faqs={dailyCopy.faqs} answersOpen showAd={false} />
                <BlogArticleAd slot="7499507569" onlyOnBlog={false} />
              </>
            )}

            {!isDated && (
              <section className="mb-10 rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 to-primary/10 p-6 text-center md:p-8">
                <h2 className="mb-3 font-display text-2xl font-bold text-text">How deep is your Catholic life?</h2>
                <p className="mx-auto mb-6 max-w-md text-text-muted">
                  This verse is just one dimension of faith. Discover how you're living across all 5 areas — Eucharist, Prayer, Formation, Devotions, and Witness — with our free assessment.
                </p>
                <Button asChild size="lg" className="group h-auto min-h-11 whitespace-normal">
                  <Link to="/quiz-intro/">
                    Take the Catholic Life Assessment
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </Button>
                <p className="mt-3 text-xs text-text-muted">30 questions · 10 minutes · Personalized guide</p>
              </section>
            )}

            <section className="mb-10">
              <h2 className="mb-4 font-display text-2xl font-bold text-text">{isDated ? "The next seven days" : "Coming up this week"}</h2>
              <ul className="divide-y divide-border overflow-hidden rounded-3xl border border-border bg-surface">
                {upcoming.map((day) => (
                  <li key={day.iso}>
                    <Link to={day.path} className="group flex items-center gap-4 px-4 py-4 transition-colors hover:bg-accent/5 md:px-6">
                      <span className="w-12 shrink-0 text-center">
                        <span className="block text-xs font-semibold text-text-muted">{day.date.toLocaleDateString("en-US", { weekday: "short" })}</span>
                        <span className="block font-display text-2xl font-bold leading-tight text-text">{day.date.getDate()}</span>
                        <span className="block text-xs text-text-muted">{day.date.toLocaleDateString("en-US", { month: "short" })}</span>
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="line-clamp-2 text-text">“{day.verse.text}”</span>
                        <span className="mt-1 block text-sm text-text-muted">
                          <span className="font-semibold text-accent">{day.verse.ref}</span> · {day.verse.theme}
                        </span>
                      </span>
                      <ChevronRight className="h-5 w-5 shrink-0 text-text-muted group-hover:text-accent" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {isDated && (
              <nav aria-label="Related Catholic reading">
                <h2 className="mb-4 font-display text-2xl font-bold text-text">Keep reading</h2>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {[
                    ...(themeArticle ? [{ to: themeArticle.href, label: themeArticle.label, note: `More Scripture on the same theme as ${todayVerse.ref}.` }] : []),
                    { to: "/daily-verses/", label: "Daily Bible verse", note: "Today's passage, and verses by theme." },
                    { to: "/random-bible-verse/", label: "Random Bible verse", note: "Another line whenever you want one." },
                    ...(leapVerse ? [{ to: versePath(leapVerse.slug), label: leapVerse.ref, note: "The verse for leap day, February 29." }] : []),
                  ].map(({ to, label, note }) => (
                    <li key={to}>
                      <Link to={to} className="block h-full rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-accent">
                        <span className="block font-semibold text-accent first-letter:uppercase">{label}</span>
                        <span className="mt-1 block text-sm text-text-muted">{note}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}

            {!isDated && (
            <div className="bg-surface border border-border rounded-3xl p-6 md:p-10 mb-10">
              <h2 className="font-display text-2xl font-bold text-text mb-4">Why Read a Daily Catholic Bible Verse?</h2>
              <div className="space-y-3 text-text leading-relaxed">
                <p>The Catholic Church has always encouraged the faithful to nourish themselves with Sacred Scripture. The Second Vatican Council taught that "ignorance of Scripture is ignorance of Christ" (St. Jerome, quoted in Dei Verbum).</p>
                <p>A verse of the day is a small, repeatable habit: one line you can memorize, pray, and share. It does not replace the readings at Mass. The Lectionary follows the liturgical year. This page is personal prayer between Sundays — Psalms, Gospels, the letters of St. Paul, and the wisdom books.</p>
                <p>Bookmark this page and return each morning. The title shows today's reference so you can see, before you click, which passage is waiting.</p>
              </div>
            </div>
            )}

            {!isDated && (
            <div id="bible-verses-by-theme" className="mb-4">
              <h2 className="font-display text-2xl font-bold text-text mb-3">Bible Verses by Theme</h2>
              <p className="text-text-muted leading-relaxed mb-4">
                Open a theme to see its verses. Each one is the verse of the day on its own date.
              </p>
              {/* <details> keeps every verse and its link in the HTML, open or closed. */}
              <div className="overflow-hidden rounded-3xl border border-border bg-surface">
                {themeGroups.map(([theme, verses]) => (
                  <details key={theme} name="verses-by-theme" className="group border-b border-border last:border-b-0">
                    <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 py-3 transition-colors hover:bg-accent/5 md:px-6 [&::-webkit-details-marker]:hidden">
                      <h3 className="font-semibold text-text">
                        {theme} <span className="text-sm font-normal text-text-muted">({verses.length})</span>
                      </h3>
                      <ChevronRight className="h-5 w-5 shrink-0 text-accent transition-transform group-open:rotate-90" aria-hidden="true" />
                    </summary>
                    <ul className="space-y-3 border-t border-border px-5 py-4 md:px-6 [&_a]:font-semibold [&_a]:text-accent hover:[&_a]:underline">
                      {verses.map((verse) => (
                        <li key={verse.slug}>
                          “{verse.text}” <Link to={versePath(verse.slug)}>{verse.ref}</Link>
                        </li>
                      ))}
                    </ul>
                  </details>
                ))}
              </div>
            </div>
            )}

            {!isDated && (
              <>
                <BlogArticleAd slot="1194128679" onlyOnBlog={false} />
                <BlogFAQ faqs={faqs} showAd={false} />
              </>
            )}

          </div>
        </BlogMain>

        <Footer />
      </div>
    </>
  );
}
