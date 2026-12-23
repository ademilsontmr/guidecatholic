import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Navbar } from "@/components/landing/Navbar";
import { Footer } from "@/components/landing/Footer";
import { BlogFAQ } from "@/components/blog/BlogFAQ";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { BlogArticleAd } from "@/components/blog/BlogArticleAd";
import {
  COLOR_DOT,
  FIRST_DAY,
  LAST_DAY,
  MASS_READINGS_INDEX,
  MASS_READINGS_PATH,
  SITE,
  dayPath,
  formatDate,
  indexOfSlug,
  localIsoToday,
  longDate,
  mediumDate,
  slugForIso,
  type MassReadingsIndexEntry,
} from "@/lib/massReadings";
import { BlogMain } from "@/components/blog/BlogMain";

const GUIDE_PATH = "/blog/daily-mass-readings-catholic/";
const PAGE_URL = `${SITE}${MASS_READINGS_PATH}`;
const OG_IMAGE = `${SITE}/images/mass-readings/daily-mass-readings-og.jpg?v=3`;

const months = MASS_READINGS_INDEX.reduce((map, d) => {
  const key = d.date.slice(0, 7);
  if (!map.has(key)) map.set(key, []);
  map.get(key)!.push(d);
  return map;
}, new Map<string, MassReadingsIndexEntry[]>());

const faqs = [
  {
    question: "Where can I find today's Catholic Mass readings?",
    answer:
      "Open today's date at the top of this page. Each day has the first reading, the responsorial psalm, the second reading on Sundays and solemnities, and the Gospel, with a short reflection and a prayer.",
  },
  {
    question: "Which Lectionary cycle is used this year?",
    answer:
      "From the First Sunday of Advent on November 29, 2026, Sundays follow Year B, which reads mostly from the Gospel of Mark, and weekdays follow Year I. The cycle changes again on the First Sunday of Advent 2027.",
  },
  {
    question: "Are these the same readings read at Mass in my parish?",
    answer:
      "The passages are the ones assigned by the Lectionary for Mass used in the United States. The wording is from the Douay-Rheims Bible, a public-domain Catholic translation, so it reads differently from the New American Bible used at Mass.",
  },
  {
    question: "Why does a saint's day sometimes have different readings?",
    answer:
      "Feasts and solemnities have their own readings that replace the weekday ones. On many memorials the priest may keep the weekday readings or choose readings proper to the saint, and those optional choices are listed on the day when the Lectionary gives them.",
  },
];

export default function MassReadingsIndexPage() {
  const [today, setToday] = useState<MassReadingsIndexEntry | null>(null);

  useEffect(() => {
    const i = indexOfSlug(slugForIso(localIsoToday()));
    setToday(i >= 0 ? MASS_READINGS_INDEX[i] : null);
  }, []);

  const title = "Daily Mass Readings with Reflection | Guide Catholic";
  const description =
    "Catholic daily Mass readings for every day from Advent 2026 to November 2027: first reading, psalm and Gospel in full, with an original reflection and prayer.";

  return (
    <>
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta
          name="keywords"
          content="daily mass readings, mass readings today, catholic daily readings, today's mass readings, gospel of the day, lectionary 2026 2027, year b readings, mass readings with reflection"
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta property="og:title" content="Daily Mass Readings with Reflection" />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={PAGE_URL} />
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
                  { "@type": "ListItem", position: 2, name: "Daily Mass Readings", item: PAGE_URL },
                ],
              },
              {
                "@type": "CollectionPage",
                name: "Daily Mass Readings",
                description,
                url: PAGE_URL,
                inLanguage: "en",
                publisher: { "@type": "Organization", name: "Guide Catholic", url: SITE },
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
              <span className="text-text">Daily Mass Readings</span>
            </nav>
          </div>
        </div>

        <BlogMain className="py-10">
          <div className="container mx-auto px-4 max-w-4xl">
            <header className="text-center max-w-2xl mx-auto">
              <h1 className="font-display text-4xl md:text-5xl font-bold text-accent">Daily Mass Readings</h1>
              <p className="text-text-muted leading-relaxed mt-4">
                The Catholic readings for every day of the liturgical year, from {mediumDate(FIRST_DAY.date)} to{" "}
                {mediumDate(LAST_DAY.date)}: the full text of each reading, the liturgical color, and a reflection and prayer
                written for that day.
              </p>
              <ShareButtons className="justify-center mt-4" />
            </header>

            <section
              className="mt-8 rounded-3xl border border-border bg-surface p-6 md:p-8 shadow-sm min-h-[176px]"
              aria-labelledby="today"
            >
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent flex items-center gap-2">
                <CalendarDays className="w-4 h-4" />
                <span id="today">Today</span>
              </p>
              {today ? (
                <>
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-text mt-2">{longDate(today.date)}</h2>
                  <p className="text-lg text-text mt-1 flex items-center gap-2">
                    <span className={`inline-block h-3.5 w-3.5 rounded-full ${COLOR_DOT[today.color] ?? ""}`} aria-hidden="true" />
                    {today.title}
                  </p>
                  <p className="text-text-muted mt-2">{today.refs.join(" · ")}</p>
                  <Link
                    to={dayPath(today.slug)}
                    className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 font-semibold text-accent-foreground hover:opacity-90"
                  >
                    Read today's readings <ArrowRight className="w-4 h-4" />
                  </Link>
                </>
              ) : (
                <>
                  <h2 className="font-display text-2xl font-bold text-text mt-2">Choose a day</h2>
                  <p className="text-text-muted mt-2">
                    Pick a date from the calendar below, or start with{" "}
                    <Link to={dayPath(FIRST_DAY.slug)} className="text-accent font-semibold underline underline-offset-2">
                      {FIRST_DAY.title}
                    </Link>
                    .
                  </p>
                </>
              )}
            </section>

            <div className="mt-8">
              <BlogArticleAd slot="1194128679" onlyOnBlog={false} />
            </div>

            <section className="mt-4" aria-labelledby="calendar">
              <h2 id="calendar" className="font-display text-2xl md:text-3xl font-bold text-text">
                Mass readings calendar
              </h2>
              <p className="text-text-muted mt-2">
                Sundays and solemnities are in bold. New to the Lectionary? Read{" "}
                <Link to={GUIDE_PATH} className="text-accent font-semibold underline underline-offset-2">
                  how the daily readings are chosen
                </Link>
                .
              </p>
              <div className="mt-6 space-y-8">
                {[...months.entries()].map(([key, days]) => (
                  <div key={key}>
                    <h3 className="font-display text-xl font-bold text-text border-b border-border pb-2">
                      {formatDate(`${key}-15`, { month: "long", year: "numeric" })}
                    </h3>
                    <ul className="mt-3 grid sm:grid-cols-2 gap-x-6 gap-y-1.5">
                      {days.map((d) => (
                        <li key={d.slug} className="text-sm flex items-start gap-2">
                          <span
                            className={`mt-1.5 inline-block h-2.5 w-2.5 shrink-0 rounded-full ${COLOR_DOT[d.color] ?? ""}`}
                            aria-hidden="true"
                          />
                          <Link
                            to={dayPath(d.slug)}
                            className={`hover:text-accent hover:underline ${
                              d.rank === "Sunday" || d.rank === "Solemnity" || d.rank === "Triduum"
                                ? "font-semibold text-text"
                                : "text-text-muted"
                            }`}
                          >
                            {formatDate(d.date, { weekday: "short", month: "short", day: "numeric" })} · {d.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <BlogFAQ faqs={faqs} answersOpen title="Questions about the daily Mass readings" />

            <ShareButtons variant="block" prompt="Share the daily Mass readings with someone who wants to pray with the Church." />
          </div>
        </BlogMain>

        <Footer />
      </div>
    </>
  );
}
