import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Droplets, Clock, ArrowLeft, ExternalLink } from "lucide-react";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { ArticleBottomCTA } from "@/components/blog/ArticleBottomCTA";
import { BlogFAQ } from "@/components/blog/BlogFAQ";
import { ArticleSchema, BreadcrumbSchema } from "@/components/blog/ArticleSchema";
import { LinkedText } from "@/components/blog/LinkedText";
import { ArticleByline } from "@/components/blog/ArticleByline";
import { ArticleDates } from "@/components/blog/ArticleDates";
import { BlogArticleAd } from "@/components/blog/BlogArticleAd";
import { BlogMain } from "@/components/blog/BlogMain";

const SLUG = "blood-of-saint-januarius-did-not-liquefy";
const PAGE_URL = `https://guidecatholic.com/blog/${SLUG}/`;
const TITLE = "Blood of St. Januarius Did Not Liquefy (December 16, 2026)";
const DESCRIPTION =
  "On December 16, 2026, the blood of St. Januarius (San Gennaro) stayed solid all day in Naples. What happened, what the abbot said, past years it failed, and whether it is a bad omen.";
const CBO_ARTICLE =
  "https://catholicbibleonline.com/blog/blood-of-st-januarius-did-not-liquefy-december-16-2026/";
const CBO_BIBLE = "https://catholicbibleonline.com/bible/";
const linkClass = "text-accent underline underline-offset-2 hover:text-accent/80";
const cboClass = "text-accent font-semibold underline underline-offset-2 hover:text-accent/80";

const PAST_YEARS: { when: string; what: string }[] = [
  { when: "September 1939", what: "The blood stayed solid, weeks after the Second World War broke out." },
  { when: "1980", what: "A failure that year is remembered alongside the Irpinia earthquake of November 1980, which killed nearly 3,000 people in Campania." },
  { when: "December 16, 2016", what: "The blood stayed solid; Neapolitans later linked it to the fires on Vesuvius and the Ischia earthquake of 2017." },
  { when: "December 16, 2020", what: "The blood stayed solid during the winter wave of the Covid-19 pandemic." },
  { when: "December 16, 2024", what: "Not a failure, but a long wait: the blood stayed solid all morning and liquefied only in the late afternoon." },
  { when: "December 16, 2026", what: "The blood stayed solid at every check, morning, afternoon and evening." },
];

export default function BloodOfSaintJanuariusDidNotLiquefy() {
  return (
    <>
      <Helmet>
        <title>{TITLE} | Guide Catholic</title>
        <meta name="description" content={DESCRIPTION} />
        <meta
          name="keywords"
          content="catholic blood ritual, blood of st januarius did not liquefy, san gennaro blood did not liquefy, san gennaro december 16 2026, miracle of san gennaro 2026, blood of san gennaro, saint januarius blood, naples blood miracle, san gennaro bad omen, did the blood of san gennaro liquefy"
        />
        <link rel="canonical" href={PAGE_URL} />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      </Helmet>
      <ArticleSchema title={TITLE} description={DESCRIPTION} url={PAGE_URL} datePublished="2026-12-18" dateModified="2026-12-22" />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://guidecatholic.com/" },
          { name: "Blog", url: "https://guidecatholic.com/blog/" },
          { name: "Blood of St. Januarius Did Not Liquefy", url: PAGE_URL },
        ]}
      />

      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="bg-background-muted/50 py-3 mt-16">
          <div className="container mx-auto px-4">
            <nav className="flex items-center gap-2 text-sm text-text-muted">
              <Link to="/" className="hover:text-accent">Home</Link>
              <span>/</span>
              <Link to="/blog/" className="hover:text-accent">Blog</Link>
              <span>/</span>
              <span className="text-text">Blood of St. Januarius Did Not Liquefy</span>
            </nav>
          </div>
        </div>

        <BlogMain>
        <article className="py-12">
          <div className="container mx-auto px-4 max-w-4xl">
            <Link to="/blog/" className="inline-flex items-center gap-2 text-accent hover:text-accent/80 mb-8">
              <ArrowLeft className="w-4 h-4" />Back to Blog
            </Link>

            <header className="mb-8">
              <ArticleByline />
              <div className="flex items-center gap-4 text-sm text-text-muted mb-4 flex-wrap">
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">Saints &amp; Feast Days</span>
                <ArticleDates />
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />7 min read</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6">
                The Blood of St. Januarius Did Not Liquefy on December 16, 2026: What Happened and What It Means
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                For a whole day the people of Naples prayed before the relic of their patron, San Gennaro, and the dark mass in the glass stayed as it was. It is the first December failure since 2020. Here is what happened in the cathedral, what the priest in charge of the relic told the faithful, and how a Catholic can read the news without fear.
              </p>
            </header>

            <div className="aspect-video bg-red-50 rounded-2xl flex items-center justify-center mb-10">
              <Droplets className="w-24 h-24 text-red-600" strokeWidth={1.5} />
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="mb-8 p-6 bg-amber-50/80 border border-amber-200/60 rounded-xl">
                <p className="text-lg text-text leading-relaxed font-medium mb-0">
                  On Wednesday, December 16, 2026, the blood of St. Januarius did not liquefy. The reliquary was exposed in Naples Cathedral from the morning Mass until the evening Mass, and the substance in the ampoule stayed solid at every check. The last December failure was in 2020. The abbot of the Chapel of the Treasure asked the faithful not to see it as a bad omen but simply to pray. The Church has never declared the liquefaction a miracle, and nothing in Catholic faith depends on it.
                </p>
              </div>
              <BlogArticleAd slot="1906776249" />

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">A Day of Waiting in Naples</h2>
              <p className="text-text leading-relaxed mb-6">
                December 16 is one of three days each year when Naples brings out the relic of its patron. The day recalls 1631, when Vesuvius erupted and the city, which had carried the saint’s relics in procession, was spared. This year the faithful filled the cathedral for Mass at 9 a.m., when the round silver reliquary holding two small glass ampoules was taken from its safe in the Chapel of the Treasure of San Gennaro and brought out for veneration.
              </p>
              <p className="text-text leading-relaxed mb-6">
                As on every such day, the reliquary was turned and held up again and again so that the people could see whether the dark, dried mass inside had begun to move. Members of the Deputation of San Gennaro, the lay body that has guarded the relics and the Treasure for centuries, were present. So were the women known as the “relatives of San Gennaro,” who lead the traditional prayers and litanies asking for the sign, and who kept praying for hours.
              </p>
              <p className="text-text leading-relaxed mb-6">
                Nothing changed. The blood was still solid at the morning check, in the afternoon, and at the evening Mass at 6:30 p.m., after which the relic went back to its safe. As of December 18, no liquefaction had been reported. The blood had last liquefied on September 26, 2026, a week after the saint’s feast day.
              </p>

              <div className="not-prose mb-8 p-6 rounded-xl border border-accent/30 bg-accent/5">
                <h2 className="font-display text-xl font-bold text-text mb-3 flex items-center gap-2 mt-0">
                  <ExternalLink className="w-5 h-5 text-accent shrink-0" />
                  The full report on Catholic Bible Online
                </h2>
                <p className="text-text leading-relaxed mb-4">
                  For the hour-by-hour account of the day, the history of the relic, the Scripture behind the veneration of relics and a prayer to St. Januarius, read{" "}
                  <a href={CBO_ARTICLE} target="_blank" rel="noopener noreferrer" className={cboClass}>
                    The Blood of St. Januarius Did Not Liquefy on December 16, 2026
                  </a>{" "}
                  on Catholic Bible Online.
                </p>
                <a
                  href={CBO_ARTICLE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  Read it on Catholic Bible Online
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">What Is the “Catholic Blood Ritual”?</h2>
              <p className="text-text leading-relaxed mb-6">
                Some people call this event a “Catholic blood ritual.” The name is misleading. No blood is shed, offered or drunk, and it is not one of the sacraments. It is the veneration of a relic: the clergy bring out two sealed glass ampoules held to contain the blood of a martyr, and the people pray, hear Mass and wait to see whether the dried substance turns liquid.
              </p>
              <p className="text-text leading-relaxed mb-6">
                When it “fails,” no ceremony has gone wrong. It means only that the substance stayed solid. Catholics honor the relics of the saints because they belonged to people who gave their lives to Christ, and the prayer is addressed to God, who alone works miracles.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">What the Abbot Told the Faithful</h2>
              <p className="text-text leading-relaxed mb-6">
                The priest responsible for the relic is Msgr. Vincenzo De Gregorio, abbot of the Chapel of the Treasure. He did not try to soften the news or explain it away. He told the congregation that there was no sign of liquefaction and that the only thing left to do was pray.
              </p>
              <p className="text-text leading-relaxed mb-6">
                He also pushed back against the fear that always follows a failed liquefaction in Naples. Speaking to reporters, he said the blood is not a magic object that produces miracles on contact, but an expression of the faith of a people who have kept it for centuries. In one line widely reported in the Catholic press, he summed it up: “Devotion is one thing, fetishism another.” Faith, he said, means handing oneself over to God, not reading the future in a glass ampoule.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Who Was St. Januarius?</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug={SLUG} scripture>
                Januarius, Gennaro in Italian, was bishop of Benevento, inland from Naples, at the start of the fourth century. During the persecution of the emperor Diocletian, the last and harshest the Church suffered under Rome, he went to visit Christians held in prison and was arrested himself. He was beheaded near Pozzuoli, on the Bay of Naples, around the year 305. His feast day is September 19, the anniversary of his death.
              </LinkedText>
              <p className="text-text leading-relaxed mb-6">
                His remains were later brought to Naples, which has honored him as its principal patron ever since. His body lies in the crypt of the cathedral; the ampoules said to hold his blood are kept in the Chapel of the Treasure. For his life and how to keep his feast, see{" "}
                <Link to="/blog/saint-of-the-day/september-19/" className={linkClass}>Saint of the Day, September 19: St. Januarius</Link>.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Three Days a Year</h2>
              <p className="text-text leading-relaxed mb-6">
                The relic has been recorded turning liquid since 1389. It is brought out on three fixed days: the Saturday before the first Sunday of May, which recalls the transfer of his relics to Naples; September 19, his feast; and December 16, the anniversary of the 1631 eruption. When the dried mass turns red and liquid, which can take minutes, hours or even days, the priest announces that the miracle has happened, the people applaud, a Te Deum is sung and the faithful come forward to kiss the reliquary.
              </p>
              <p className="text-text leading-relaxed mb-6">
                The next expositions should fall on Saturday, May 1, 2027, and Sunday, September 19, 2027. For a full explanation of the relic, the liquefaction and what science has proposed, read our guide to{" "}
                <Link to="/blog/blood-of-saint-januarius/" className={linkClass}>the blood of Saint Januarius</Link>.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">When the Blood Has Stayed Solid Before</h2>
              <p className="text-text leading-relaxed mb-6">
                A failure is rare, but not new. Neapolitans keep a long memory of the years when the blood did not move, and they tend to remember them next to a disaster. These are the cases most often cited:
              </p>
              <div className="not-prose mb-8 overflow-x-auto rounded-xl border border-border">
                <table className="w-full text-sm text-left">
                  <thead className="bg-background-muted text-text">
                    <tr>
                      <th className="p-3 font-semibold">When</th>
                      <th className="p-3 font-semibold">What happened</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PAST_YEARS.map((row) => (
                      <tr key={row.when} className="border-t border-border align-top">
                        <td className="p-3 font-medium text-text whitespace-nowrap">{row.when}</td>
                        <td className="p-3 text-text">{row.what}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-text leading-relaxed mb-6">
                Even the secular Italian press points out the catch: people remember the disasters that followed a solid relic and forget the many hard years in which the blood liquefied right on time. Memory makes the pattern; the record does not.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Is It a Bad Omen?</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug={SLUG} scripture>
                No. That is the answer of the clergy who guard the relic, and it is the answer of Catholic teaching. The Catechism calls it superstition to attribute power to outward signs in themselves, apart from the inner dispositions they call for (CCC 2111). A relic is not a forecast, and God does not send messages through a ritual timetable that we are meant to decode.
              </LinkedText>
              <p className="text-text leading-relaxed mb-6">
                Jesus himself refused to perform signs on demand for those who wanted proof (
                <a href={`${CBO_BIBLE}matthew/12/`} target="_blank" rel="noopener noreferrer" className={linkClass}>Matthew 12:38–40</a>
                ), and he called blessed those who believe without seeing (
                <a href={`${CBO_BIBLE}john/20/`} target="_blank" rel="noopener noreferrer" className={linkClass}>John 20:29</a>
                ). If the blood stays solid, nothing about the Gospel changes. If it liquefies, nothing about the Gospel changes either. What the relic asks of us is the same in both cases: prayer, conversion and courage like that of the martyr whose memory it keeps.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Has the Church Called It a Miracle?</h2>
              <p className="text-text leading-relaxed mb-6">
                No. The Church has never issued a formal judgment that the liquefaction is miraculous. It permits and blesses the devotion, archbishops of Naples preside over it, and popes have venerated the relic, but the phenomenon itself is left open. Catholics are free to see in it a sign of God’s closeness and free to remain cautious. See{" "}
                <Link to="/blog/incorruptible-saints-miracle/" className={linkClass}>incorruptible saints</Link>
                {" "}and{" "}
                <Link to="/blog/eucharistic-miracles-science/" className={linkClass}>Eucharistic miracles and science</Link>
                {" "}for how the Church approaches other extraordinary claims.
              </p>
              <p className="text-text leading-relaxed mb-6">
                Science has not settled it either. The ampoules have never been opened, so every study has worked from outside the glass. Early spectroscopic examinations reported a result consistent with blood, and in 1991 three Italian chemists proposed in the journal Nature that a thixotropic gel, a substance that turns liquid when moved, could explain it. No explanation has been proven for the relic itself.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">How to Respond as a Catholic</h2>
              <ul className="list-disc pl-6 text-text space-y-3 mb-6">
                <li>
                  <strong>Pray, as the abbot asked.</strong> Pray for the people of Naples, for those who live under the threat of volcanoes, earthquakes and war, and for Christians in prison for their faith, as Januarius visited them.
                </li>
                <li>
                  <strong>Do not pass on fear.</strong> Posts calling the solid blood a prophecy of disaster spread quickly. You can answer them kindly with what the Church actually teaches.
                </li>
                <li>
                  <strong>Honor the martyr, not the mechanism.</strong> The relic points to a bishop who gave his life for Christ. Read{" "}
                  <a href={`${CBO_BIBLE}revelation/6/`} target="_blank" rel="noopener noreferrer" className={linkClass}>Revelation 6:9–11</a>
                  {" "}and{" "}
                  <a href={`${CBO_BIBLE}hebrews/12/`} target="_blank" rel="noopener noreferrer" className={linkClass}>Hebrews 12:1</a>
                  , on the martyrs and the cloud of witnesses.
                </li>
                <li>
                  <strong>Keep the larger picture.</strong> Our faith rests on Christ risen, not on any relic. The saints help us because they are alive in God, not because of what happens in a glass.
                </li>
              </ul>
              <p className="text-text leading-relaxed mb-6">
                For a prayer to St. Januarius and a fuller account of the day, read the{" "}
                <a href={CBO_ARTICLE} target="_blank" rel="noopener noreferrer" className={cboClass}>
                  December 16, 2026 report on Catholic Bible Online
                </a>.
              </p>
            </div>

            <BlogFAQ
              faqs={[
                {
                  question: "What is the \"Catholic blood ritual\" in Naples?",
                  answer: "It is a popular name for the veneration of the blood of St. Januarius. It is not a blood ritual: no blood is shed, offered or drunk. Three times a year the clergy bring out a sealed relic, and the people pray and watch to see whether the dried substance turns liquid.",
                },
                {
                  question: "Did the blood of San Gennaro liquefy on December 16, 2026?",
                  answer: "No. The relic was exposed in Naples Cathedral from the morning Mass to the evening Mass, and the blood stayed solid at every check. As of December 18, 2026, no liquefaction had been reported.",
                },
                {
                  question: "When did the blood last fail to liquefy?",
                  answer: "Before 2026, the most recent December failures were on December 16, 2020, and December 16, 2016. In December 2024 it liquefied, but only in the late afternoon after a long wait.",
                },
                {
                  question: "Is it a bad omen when the blood does not liquefy?",
                  answer: "Popular memory in Naples links failures to disasters, but the abbot who guards the relic asked the faithful not to read it as an omen, and the Catechism warns against attributing power to signs in themselves (CCC 2111). It is a call to prayer, not a prediction.",
                },
                {
                  question: "When is the blood of St. Januarius exposed?",
                  answer: "Three times a year: on the Saturday before the first Sunday of May, on his feast day, September 19, and on December 16, the anniversary of the 1631 eruption of Vesuvius.",
                },
                {
                  question: "Has the Church declared the liquefaction a miracle?",
                  answer: "No. The Church allows and blesses the veneration but has never formally declared the liquefaction miraculous. Catholics may believe it is a sign from God or remain cautious.",
                },
                {
                  question: "Why is December 16 a feast of St. Januarius?",
                  answer: "It recalls the eruption of Vesuvius in 1631. The people of Naples carried his relics in procession and credited his intercession when the city was spared, so the day became a feast of his patronage over Naples.",
                },
              ]}
            />

            <RelatedArticles currentSlug={SLUG} />
            <ArticleBottomCTA
              title="Grow in a faith that does not depend on signs"
              description="Build a simple daily rhythm of prayer, Scripture and the sacraments that keeps Christ at the center."
            />
          </div>
        </article>
        </BlogMain>
        <Footer />
      </div>
    </>
  );
}
