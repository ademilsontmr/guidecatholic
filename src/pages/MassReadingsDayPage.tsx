import { Fragment, lazy, Suspense, type ComponentType } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BlogFAQ, type FAQItem } from "@/components/blog/BlogFAQ";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { BlogArticleAd } from "@/components/blog/BlogArticleAd";
import NotFound from "@/pages/NotFound";
import { toSchemaDateTime } from "@/lib/schemaDate";
import {
  COLOR_DOT,
  COLOR_MEANING,
  MASS_READINGS_INDEX,
  MASS_READINGS_PATH,
  SITE,
  dayPath,
  formatDate,
  indexOfSlug,
  loadMonth,
  longDate,
  mediumDate,
  weekOf,
  type MassReadingsDay,
  type MassReflection,
  type Reading,
} from "@/lib/massReadings";
import { BlogMain } from "@/components/blog/BlogMain";

const GUIDE_PATH = "/blog/daily-mass-readings-catholic/";
const OG_IMAGE = `${SITE}/images/mass-readings/daily-mass-readings-og.jpg?v=3`;
/** When these pages went live. The liturgical date is in the headline; using it here would date most pages in the future. */
const PUBLISHED = "2026-11-30";
const linkClass = "text-accent font-semibold underline underline-offset-2 hover:text-accent/80";

type DayViewProps = { slug: string };

/** One lazy component per month, so SSR waits for the data and the client hydrates the same HTML. */
const monthViews = new Map<string, ComponentType<DayViewProps>>();

function monthView(month: string): ComponentType<DayViewProps> {
  let view = monthViews.get(month);
  if (!view) {
    view = lazy(async () => {
      const { days, reflections } = await loadMonth(month);
      const bySlug = new Map(days.map((d) => [d.slug, d]));
      return {
        default: ({ slug }: DayViewProps) => {
          const day = bySlug.get(slug);
          return day ? <DayView day={day} reflection={reflections[slug]} /> : <NotFound />;
        },
      };
    });
    monthViews.set(month, view);
  }
  return view;
}

export default function MassReadingsDayPage() {
  const { slug = "" } = useParams();
  const i = indexOfSlug(slug);
  if (i < 0) return <NotFound />;
  const View = monthView(MASS_READINGS_INDEX[i].date.slice(0, 7));
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <View slug={slug} />
    </Suspense>
  );
}

/** "Isaiah 63:16b-17" -> the first words of the reading, cut at a word boundary. */
function opening(reading: Reading, max = 150): string {
  const text = reading.segments.flat().map((v) => v.t).join(" ");
  if (text.length <= max) return text;
  return `${text.slice(0, max).replace(/\s+\S*$/, "").replace(/[,;:]$/, "")}…`;
}

/** Page-specific keywords: date variants, the celebration, the season and each citation. */
function buildKeywords(day: MassReadingsDay): string {
  const md = formatDate(day.date, { month: "long", day: "numeric" }).toLowerCase();
  const year = day.date.slice(0, 4);
  const weekday = formatDate(day.date, { weekday: "long" }).toLowerCase();
  const clean = (t: string) => t.toLowerCase().replace(/[(),:]/g, "").replace(/\s+/g, " ").trim();
  const title = clean(day.title);
  // "Psalm 19:2-3, 4-5" -> "psalm 19"; "John 1:1-18 or 1:1-5, 9-14" -> "john 1"
  const chapters = day.readings.map((r) => clean(r.citation.replace(/:.*$/, "")));
  const terms = [
    `daily mass readings ${md} ${year}`,
    `mass readings ${md} ${year}`,
    `catholic readings ${weekday} ${md}`,
    `gospel reading ${md} ${year}`,
    `${title} readings`,
    clean(day.liturgicalDay) !== title ? clean(day.liturgicalDay) : "",
    `${day.season.toLowerCase()} mass readings ${year}`,
    day.saint ? `${clean(day.saint.name)} feast day` : "",
    ...chapters,
    "mass readings with reflection",
  ];
  return [...new Set(terms.filter(Boolean))].join(", ");
}

function buildFaqs(day: MassReadingsDay): FAQItem[] {
  const date = longDate(day.date);
  const get = (key: Reading["key"]) => day.readings.find((r) => r.key === key);
  const first = get("first");
  const psalm = get("psalm");
  const second = get("second");
  const gospel = get("gospel");
  const parts = [
    first && `${first.citation} (first reading)`,
    psalm && `${psalm.citation} (responsorial psalm)`,
    second && `${second.citation} (second reading)`,
    gospel && `${gospel.citation} (Gospel)`,
  ].filter(Boolean);

  const faqs: FAQItem[] = [
    {
      question: `What are the Catholic Mass readings for ${date}?`,
      answer: `The day is kept as ${day.title}. The Lectionary assigns ${parts.length > 1 ? `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}` : parts[0]}.`,
    },
  ];
  if (gospel) {
    faqs.push({
      question: `What is the Gospel reading on ${mediumDate(day.date)}?`,
      answer: `${gospel.citation}. In the Douay-Rheims translation it opens: “${opening(gospel)}”`,
    });
  }
  if (psalm) {
    const dr = psalm.note?.match(/Douay-Rheims Psalm (\d+)/)?.[1];
    faqs.push({
      question: `Which psalm is prayed at Mass on ${mediumDate(day.date)}?`,
      answer: psalm.response
        ? `${psalm.citation}, with the response “${psalm.response}”${dr ? ` In the Douay-Rheims Bible this is Psalm ${dr}, because it follows the Greek and Latin numbering.` : ""}`
        : `${psalm.citation}.${dr ? ` In the Douay-Rheims Bible this is Psalm ${dr}, because it follows the Greek and Latin numbering.` : ""}`,
    });
  }
  if (day.color) {
    faqs.push({
      question: `What color does the priest wear on ${mediumDate(day.date)}?`,
      answer: `${day.color}${COLOR_MEANING[day.color] ? `, ${COLOR_MEANING[day.color]}` : ""}. The day is ${day.liturgicalDay}${day.title !== day.liturgicalDay ? `, kept as ${day.title}` : ""}.`,
    });
  }
  faqs.push({
    question: "Why is the wording different from what I hear at Mass?",
    answer:
      "Catholic churches in the United States read the New American Bible at Mass. This page prints the same passages from the Douay-Rheims Bible, a Catholic translation in the public domain, so the sense is the same while the wording and some verse numbers differ.",
  });
  return faqs;
}

function ReadingBlock({ reading }: { reading: Reading }) {
  return (
    <article id={reading.key} className="bg-surface border border-border rounded-2xl p-6 md:p-8 scroll-mt-24">
      <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent">{reading.label}</p>
      <h3 className="font-display text-2xl font-bold text-text mt-1">{reading.citation}</h3>
      {reading.note && <p className="text-sm text-text-muted mt-1">{reading.note}</p>}
      {reading.response && (
        <p className="mt-4 rounded-xl bg-accent/5 border-l-4 border-accent px-4 py-3 text-text">
          <span className="font-bold text-accent">R. </span>
          <em>{reading.response}</em>
        </p>
      )}
      <blockquote cite={reading.chapters[0]?.url} className="mt-5 space-y-2 text-text leading-relaxed text-[1.05rem]">
        {reading.segments.map((segment, s) => (
          <div key={s} className="space-y-2">
            {s > 0 && (
              <p className="text-center text-text-muted" aria-hidden="true">
                …
              </p>
            )}
            {segment.map((verse) => (
              <p key={verse.v}>
                <sup className="text-xs font-semibold text-accent mr-1">{verse.v}</sup>
                {verse.t}
              </p>
            ))}
          </div>
        ))}
      </blockquote>
      {reading.chapters.length > 0 && (
        <p className="mt-5 text-sm flex flex-wrap gap-x-5 gap-y-1">
          {reading.chapters.map((c) => (
            <a key={c.url} href={c.url} target="_blank" rel="noopener" className={linkClass}>
              Read {c.label} in full →
            </a>
          ))}
        </p>
      )}
    </article>
  );
}

function DayView({ day, reflection }: { day: MassReadingsDay; reflection?: MassReflection }) {
  const i = indexOfSlug(day.slug);
  const prev = i > 0 ? MASS_READINGS_INDEX[i - 1] : null;
  const next = i < MASS_READINGS_INDEX.length - 1 ? MASS_READINGS_INDEX[i + 1] : null;
  const date = longDate(day.date);
  const medium = mediumDate(day.date);
  const url = `${SITE}${dayPath(day.slug)}`;
  const refs = day.readings.map((r) => r.citation).join("; ");
  const title = `Daily Mass Readings for ${date}`;
  const description =
    reflection?.summary ?? `Catholic Mass readings for ${medium}, ${day.title}: ${refs}. Full text and a reflection.`;
  const faqs = buildFaqs(day);
  const week = weekOf(day.slug);
  const usesSundayCycle = day.rank === "Sunday" || day.readings.some((r) => r.key === "second");
  const cycleLabel = usesSundayCycle
    ? `${day.rank === "Sunday" ? "Sunday " : ""}${day.cycle ?? "Year B"}`
    : day.rank === "Feast" || day.rank === "Solemnity" || day.rank === "Triduum"
      ? "Proper readings of the day"
      : "Weekday Year I";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="keywords" content={buildKeywords(day)} />
        <link rel="canonical" href={url} />
        {prev && <link rel="prev" href={`${SITE}${dayPath(prev.slug)}`} />}
        {next && <link rel="next" href={`${SITE}${dayPath(next.slug)}`} />}
        <meta property="og:title" content={`Mass Readings for ${medium}: ${day.title}`} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={url} />
        <meta property="article:published_time" content={PUBLISHED} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta property="og:image:alt" content="Guide Catholic: Daily Mass Readings" />
        <meta name="twitter:image" content={OG_IMAGE} />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                  { "@type": "ListItem", position: 2, name: "Daily Mass Readings", item: `${SITE}${MASS_READINGS_PATH}` },
                  { "@type": "ListItem", position: 3, name: medium, item: url },
                ],
              },
              {
                "@type": "Article",
                headline: `Daily Mass Readings for ${date}`,
                description,
                datePublished: toSchemaDateTime(PUBLISHED),
                dateModified: toSchemaDateTime(PUBLISHED),
                inLanguage: "en",
                url,
                mainEntityOfPage: url,
                image: OG_IMAGE,
                about: { "@type": "Thing", name: day.title },
                articleSection: "Daily Mass Readings",
                isPartOf: { "@type": "WebSite", name: "Guide Catholic", url: SITE },
                speakable: { "@type": "SpeakableSpecification", cssSelector: ["#reflection-text"] },
                author: { "@type": "Organization", name: "Guide Catholic", url: SITE },
                publisher: {
                  "@type": "Organization",
                  name: "Guide Catholic",
                  url: SITE,
                  logo: { "@type": "ImageObject", url: `${SITE}/favicon-192.png`, width: 192, height: 192 },
                },
                citation: day.readings.map((r) => ({
                  "@type": "CreativeWork",
                  name: `${r.label}: ${r.citation}`,
                  url: r.chapters[0]?.url,
                  isPartOf: { "@type": "Book", name: "Douay-Rheims Bible" },
                })),
              },
            ],
          })}
        </script>
      </Helmet>

      <div className="min-h-screen bg-background">
        <Navbar />

        <div className="bg-background-muted/50 py-3 mt-16">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm text-text-muted" aria-label="Breadcrumb">
              <Link to="/" className="hover:text-accent">Home</Link>
              <span>/</span>
              <Link to={MASS_READINGS_PATH} className="hover:text-accent">Daily Mass Readings</Link>
              <span>/</span>
              <span className="text-text">{medium}</span>
            </nav>
          </div>
        </div>

        <BlogMain className="py-10">
          <div className="container mx-auto px-4 max-w-3xl">
            <BlogArticleAd slot="7499507569" onlyOnBlog={false} />
            <header>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent">
                {day.season} · {day.rank}
              </p>
              <h1 className="font-display text-4xl md:text-5xl font-bold text-text mt-2 leading-tight">
                Daily Mass Readings for <time dateTime={day.date}>{date}</time>
              </h1>
              <p className="text-xl text-text mt-3">{day.title}</p>
              <ShareButtons className="-ml-1.5 mt-3" />

              <dl className="mt-6 grid sm:grid-cols-2 gap-3 text-sm">
                <div className="bg-surface rounded-xl border border-border p-4">
                  <dt className="text-text-muted">Liturgical day</dt>
                  <dd className="font-semibold text-text mt-1">{day.liturgicalDay}</dd>
                </div>
                <div className="bg-surface rounded-xl border border-border p-4">
                  <dt className="text-text-muted">Liturgical color</dt>
                  <dd className="font-semibold text-text mt-1 flex items-center gap-2">
                    <span className={`inline-block h-4 w-4 rounded-full ${COLOR_DOT[day.color] ?? "bg-accent"}`} aria-hidden="true" />
                    {day.color}
                  </dd>
                </div>
                <div className="bg-surface rounded-xl border border-border p-4">
                  <dt className="text-text-muted">Lectionary cycle</dt>
                  <dd className="font-semibold text-text mt-1">
                    {cycleLabel}
                  </dd>
                </div>
                {day.saint && (
                  <div className="bg-surface rounded-xl border border-border p-4">
                    <dt className="text-text-muted">Saint of the day</dt>
                    <dd className="font-semibold mt-1">
                      <a href={day.saint.url} target="_blank" rel="noopener" className={linkClass}>
                        {day.saint.name}
                      </a>
                    </dd>
                  </div>
                )}
              </dl>

              <nav className="mt-6 flex justify-between gap-4 text-sm" aria-label="Other days">
                {prev ? (
                  <Link to={dayPath(prev.slug)} className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                    <ChevronLeft className="w-4 h-4" />
                    {mediumDate(prev.date)}
                  </Link>
                ) : (
                  <span />
                )}
                {next && (
                  <Link to={dayPath(next.slug)} className="inline-flex items-center gap-1 font-semibold text-accent hover:underline">
                    {mediumDate(next.date)}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                )}
              </nav>
            </header>


            <section className="mt-4 bg-surface border border-border rounded-2xl p-6" aria-labelledby="glance">
              <h2 id="glance" className="font-display text-2xl font-bold text-text">Readings at a glance</h2>
              <ul className="mt-3 space-y-1.5 text-text">
                {day.readings.map((r) => (
                  <li key={r.key}>
                    <span className="font-semibold">{r.label}:</span>{" "}
                    <a href={`#${r.key}`} className="text-accent hover:underline">{r.citation}</a>
                  </li>
                ))}
              </ul>
            </section>

            <section className="mt-10 space-y-6" aria-labelledby="readings">
              <h2 id="readings" className="font-display text-2xl md:text-3xl font-bold text-text">
                The readings for {medium}
              </h2>
              {day.readings.map((r) => (
                <Fragment key={r.key}>
                  <ReadingBlock reading={r} />
                  {/* "guide leitura" unit, right after the First Reading box. */}
                  {r.key === "first" && <BlogArticleAd slot="6929843492" onlyOnBlog={false} />}
                </Fragment>
              ))}
              {day.alternatives && (
                <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
                  <h3 className="font-bold text-text">Optional readings</h3>
                  <p className="text-sm text-text-muted mt-1">The Lectionary also permits these instead of the readings above:</p>
                  <ul className="mt-2 list-disc pl-5 text-sm text-text space-y-1">
                    {day.alternatives.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {reflection && (
              <section className="mt-10" aria-labelledby="reflection">
                <h2 id="reflection" className="font-display text-2xl md:text-3xl font-bold text-text">
                  Reflection on today's readings
                </h2>
                <div id="reflection-text" className="mt-4 space-y-4 text-text leading-relaxed text-[1.05rem]">
                  {reflection.reflection.map((p, k) => (
                    <p key={k}>{p}</p>
                  ))}
                </div>
                <div className="mt-6 border-l-4 border-accent bg-accent/5 rounded-r-xl p-5">
                  <h3 className="font-display text-xl font-bold text-text mb-2">Prayer for the day</h3>
                  <p className="text-text leading-relaxed italic">{reflection.prayer}</p>
                </div>
              </section>
            )}

            <p className="mt-8 mb-10 text-[11px] leading-snug text-text-muted">
              U.S. Lectionary citations; Douay-Rheims text (public domain), so wording differs from Mass. Official text:{" "}
              <a
                href="https://bible.usccb.org/daily-bible-reading"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-text-muted"
              >
                USCCB
              </a>
              {" · "}
              <Link to={GUIDE_PATH} className="underline underline-offset-2 hover:text-text-muted">
                How readings are chosen
              </Link>
            </p>

            <BlogFAQ faqs={faqs} answersOpen title={`Questions about the readings for ${medium}`} />

            <ShareButtons variant="block" prompt="Share these readings with your family, friends or parish group." />

            <section className="mt-4 bg-surface border border-border rounded-2xl p-6" aria-labelledby="this-week">
              <h2 id="this-week" className="font-display text-xl font-bold text-text">This week's Mass readings</h2>
              <ul className="mt-4 space-y-2">
                {week.map((d) => (
                  <li key={d.slug} className="text-sm">
                    {d.slug === day.slug ? (
                      <span className="font-semibold text-text">
                        {mediumDate(d.date)} · {d.title}
                      </span>
                    ) : (
                      <Link to={dayPath(d.slug)} className="text-accent hover:underline">
                        {mediumDate(d.date)} · {d.title}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
              <p className="mt-5">
                <Link to={MASS_READINGS_PATH} className="inline-flex items-center gap-2 font-semibold text-accent hover:underline">
                  <BookOpen className="w-4 h-4" />
                  Full calendar of daily Mass readings
                </Link>
              </p>
            </section>
          </div>
        </BlogMain>

        <Footer />
      </div>
    </>
  );
}
