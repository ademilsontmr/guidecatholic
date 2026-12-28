import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Footer } from "@/components/landing/Footer";
import { Navbar } from "@/components/landing/Navbar";
import { RelatedArticles } from "@/components/blog/RelatedArticles";
import { ArticleBottomCTA } from "@/components/blog/ArticleBottomCTA";
import { QuizCTA } from "@/components/blog/QuizCTA";
import { BlogFAQ } from "@/components/blog/BlogFAQ";
import { ArticleSchema, BreadcrumbSchema } from "@/components/blog/ArticleSchema";
import { LinkedText } from "@/components/blog/LinkedText";
import { ArticleByline } from "@/components/blog/ArticleByline";
import { ArticleDates } from "@/components/blog/ArticleDates";
import { BlogArticleAd } from "@/components/blog/BlogArticleAd";
import { BlogMain } from "@/components/blog/BlogMain";

export default function CatholicHolyDaysUSA() {
  return (
    <>
      <Helmet>
        <title>Catholic Holy Days of Obligation in the USA: 2027 Rules | Guide Catholic</title>
        <meta name="description" content="The U.S. has six holy days of obligation. In 2027, All Saints falls on a Monday and is lifted. See each date, the Saturday and Monday rule and who is excused." />
        <meta name="keywords" content="catholic holy days of obligation usa, holy days of obligation 2027, catholic feast days united states, obligation to attend mass usa, holy days catholic america, catholic calendar 2027" />
        <link rel="canonical" href="https://guidecatholic.com/blog/catholic-holy-days-of-obligation-usa/" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      </Helmet>
      <ArticleSchema
        title="Catholic Holy Days of Obligation in the USA: 2027 Rules"
        description="The U.S. has six holy days of obligation. In 2027, All Saints falls on a Monday and is lifted. See each date, the Saturday and Monday rule and who is excused."
        url="https://guidecatholic.com/blog/catholic-holy-days-of-obligation-usa/"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://guidecatholic.com/" },
          { name: "Blog", url: "https://guidecatholic.com/blog/" },
          { name: "Holy Days of Obligation USA 2027", url: "https://guidecatholic.com/blog/catholic-holy-days-of-obligation-usa/" },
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
              <span className="text-text">Holy Days of Obligation USA 2027</span>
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
              <div className="flex items-center gap-4 text-sm text-text-muted mb-4">
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">Liturgy & Worship</span>
                <ArticleDates />
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />13 min read</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-6">
                Catholic Holy Days of Obligation in the United States: Dates and Rules for 2027
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                Six holy days of obligation join the Sundays in the United States. Here are the 2027 dates, the Saturday and Monday rule, the Ascension by province and what to do if you cannot get to Mass.
              </p>
            </header>
            <div className="aspect-video bg-indigo-50 rounded-2xl flex items-center justify-center mb-10">
              <Calendar className="w-24 h-24 text-indigo-600" strokeWidth={1.5} />
            </div>
            <div className="prose prose-lg max-w-none">

              <div className="mb-8 p-6 bg-amber-50/80 border border-amber-200/60 rounded-xl">
                <p className="text-lg text-text leading-relaxed font-medium">The holy days of obligation in the United States are six: January 1, the Ascension, August 15, November 1, December 8 and December 25. In 2027, Mass is required on January 1, the Ascension, December 8 and Christmas. August 15 is a Sunday, and November 1 is a Monday, so its obligation is lifted.</p>
              </div>
              <BlogArticleAd slot="1906776249" />

              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                Catholics must take part in Mass on every Sunday and on a few great feasts. These feasts are the holy days of obligation. The list for the United States was set by the bishops in a <a href="https://www.usccb.org/beliefs-and-teachings/what-we-believe/canon-law/complementary-norms/canon-1246" className="text-accent hover:underline">decree on canon 1246</a> that the Holy See confirmed, in force since 1993.
              </LinkedText>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">What Is a Holy Day of Obligation?</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                It is a day on which the faithful are bound to participate in the Mass, as on Sunday. <a href="https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html" className="text-accent hover:underline">Canon 1247</a> also asks them to set aside work and business that would get in the way of worship, the joy of the day or proper rest of mind and body. The <a href="https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_one/article_3/ii_the_lords_day.html" className="text-accent hover:underline">Catechism, nos. 2180 to 2188</a>, explains why: the day belongs to God, to the Eucharist, to rest and to works of mercy. The habit of gathering goes back to the first Christians, as <a href="https://catholicbibleonline.com/bible/hebrews/10/" className="text-accent hover:underline">Hebrews 10:25</a> shows.
              </LinkedText>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                Canon 1246 names ten holy days for the whole Church besides Sunday, and lets a bishops' conference suppress some or move them to a Sunday with the Holy See's approval. In the United States, Epiphany and the Body and Blood of Christ are celebrated on Sundays, while Saint Joseph and Saints Peter and Paul are not days of obligation. Six remain. Our guide to the <Link to="/blog/precepts-of-the-catholic-church/" className="text-accent hover:underline">precepts of the Church</Link> shows where this duty fits.
              </LinkedText>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Holy Days of Obligation 2027: The Six Days in the United States</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                The weekdays and rules below follow the <a href="https://www.usccb.org/resources/2027cal.pdf" className="text-accent hover:underline">2027 liturgical calendar of the U.S. bishops</a>.
              </LinkedText>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-sm text-text border border-border">
                  <thead>
                    <tr className="bg-accent/5 text-left"><th className="p-3 border border-border">Feast</th><th className="p-3 border border-border">2027 date</th><th className="p-3 border border-border">Must you go?</th></tr>
                  </thead>
                  <tbody>
                    <tr><td className="p-3 border border-border">Mary, Mother of God</td><td className="p-3 border border-border">Friday, January 1</td><td className="p-3 border border-border">Yes</td></tr>
                    <tr><td className="p-3 border border-border">Ascension</td><td className="p-3 border border-border">Thursday, May 6, or Sunday, May 9</td><td className="p-3 border border-border">Yes, on the day your province keeps it</td></tr>
                    <tr><td className="p-3 border border-border">Assumption</td><td className="p-3 border border-border">Sunday, August 15</td><td className="p-3 border border-border">Yes, as on any Sunday</td></tr>
                    <tr><td className="p-3 border border-border">All Saints</td><td className="p-3 border border-border">Monday, November 1</td><td className="p-3 border border-border">No, lifted this year</td></tr>
                    <tr><td className="p-3 border border-border">Immaculate Conception</td><td className="p-3 border border-border">Wednesday, December 8</td><td className="p-3 border border-border">Yes</td></tr>
                    <tr><td className="p-3 border border-border">Christmas</td><td className="p-3 border border-border">Saturday, December 25</td><td className="p-3 border border-border">Yes</td></tr>
                  </tbody>
                </table>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-8">
                <h3 className="font-display text-lg font-bold text-text mb-4">1. Mary, Mother of God (January 1)</h3>
                <p className="text-text leading-relaxed text-sm mb-2"><strong>2027 date:</strong> Friday, January 1, 2027. <strong>Obligation applies.</strong></p>
                <p className="text-text leading-relaxed text-sm">The Church honors Mary as Mother of God because her Son is God made man. A Mass on the evening of Thursday, December 31, 2026, also fulfills the duty. Because this Friday is a solemnity, the usual Friday abstinence does not bind (<a href="https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html" className="text-accent hover:underline">canon 1251</a>). Read more about the <Link to="/blog/mary-mother-of-god-prayer-feast-guide/" className="text-accent hover:underline">feast and its prayers</Link>.</p>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-8">
                <h3 className="font-display text-lg font-bold text-text mb-4">2. Ascension of the Lord</h3>
                <p className="text-text leading-relaxed text-sm mb-2"><strong>2027 date:</strong> Thursday, May 6, 2027, in five provinces; Sunday, May 9, everywhere else.</p>
                <p className="text-text leading-relaxed text-sm">The feast celebrates the return of the risen Jesus to the Father, told in <a href="https://catholicbibleonline.com/bible/acts/1/" className="text-accent hover:underline">Acts 1</a>. See <Link to="/blog/ascension-of-jesus/" className="text-accent hover:underline">the Ascension of Jesus</Link> for its meaning.</p>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-8">
                <h3 className="font-display text-lg font-bold text-text mb-4">3. Assumption of Mary (August 15)</h3>
                <p className="text-text leading-relaxed text-sm mb-2"><strong>2027 date:</strong> Sunday, August 15, 2027. <strong>Sunday Mass fulfills it.</strong></p>
                <p className="text-text leading-relaxed text-sm">The Church teaches as dogma that Mary was taken body and soul into heavenly glory at the end of her earthly life. In 2027 the solemnity takes the place of the Sunday liturgy. Our page on the <Link to="/blog/dogma-of-the-assumption/" className="text-accent hover:underline">dogma of the Assumption</Link> explains the teaching.</p>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-8">
                <h3 className="font-display text-lg font-bold text-text mb-4">4. All Saints' Day (November 1)</h3>
                <p className="text-text leading-relaxed text-sm mb-2"><strong>2027 date:</strong> Monday, November 1, 2027. <strong>Obligation lifted.</strong></p>
                <p className="text-text leading-relaxed text-sm">The solemnity honors all who are in heaven, known and unknown. It is still celebrated and Mass is still offered, but missing it this year is not a sin. See our <Link to="/blog/all-saints-day/" className="text-accent hover:underline">All Saints' Day guide</Link>.</p>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-8">
                <h3 className="font-display text-lg font-bold text-text mb-4">5. Immaculate Conception (December 8)</h3>
                <p className="text-text leading-relaxed text-sm mb-2"><strong>2027 date:</strong> Wednesday, December 8, 2027. <strong>Obligation applies.</strong></p>
                <p className="text-text leading-relaxed text-sm">This dogma says that Mary was preserved from original sin from the first moment of her conception. Under this title she is patroness of the United States. A Mass on the evening of Tuesday, December 7, also counts. Read about the <Link to="/blog/immaculate-conception/" className="text-accent hover:underline">Immaculate Conception</Link>.</p>
              </div>

              <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 mb-8">
                <h3 className="font-display text-lg font-bold text-text mb-4">6. Christmas (December 25)</h3>
                <p className="text-text leading-relaxed text-sm mb-2"><strong>2027 date:</strong> Saturday, December 25, 2027. <strong>Obligation applies.</strong></p>
                <p className="text-text leading-relaxed text-sm">Christmas celebrates the birth of Jesus Christ. You may attend on the evening of Friday, December 24, or at any Mass on Saturday. Sunday, December 26, brings its own obligation, explained below.</p>
              </div>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Do You Have to Go to Mass Twice on Christmas Weekend 2027?</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                Plan on two Masses: one for Christmas and one for the Sunday of the Holy Family. A <a href="https://www.usccb.org/resources/newsletter-2017-02.pdf" className="text-accent hover:underline">2017 newsletter of the U.S. bishops' worship committee</a> reports that many canon lawyers hold that each obligation needs its own Mass, and that a 1970 reply of the Congregation for the Clergy, approved by Paul VI but not issued as an authoritative interpretation, said the same. Some canonists disagree. If two Masses are not possible for you, speak with your pastor.
              </LinkedText>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                For Sunday you may go on Saturday evening, December 25, or at any time on Sunday.
              </LinkedText>

              <QuizCTA
                title="How deep is your Catholic faith?"
                description="Take our assessment and receive a personalized guide to growing in your knowledge of the liturgical year and Catholic practice."
              />

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">The Saturday and Monday Rule</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                When January 1, August 15 or November 1 falls on a Saturday or a Monday, the precept to attend Mass is lifted. The feast is still kept. The rule names only those three days.
              </LinkedText>
              <ul className="list-disc list-inside text-text space-y-3 mb-6">
                <li><strong>January 1, August 15, November 1 on Saturday or Monday:</strong> no obligation.</li>
                <li><strong>The same days from Tuesday to Friday:</strong> you must attend Mass.</li>
                <li><strong>December 8 and December 25 on a Saturday or Monday:</strong> the obligation stays.</li>
                <li><strong>A holy day on a Sunday:</strong> Sunday Mass is what is required.</li>
              </ul>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                December 8 has one special case. When it falls on a Sunday of Advent, the solemnity moves to Monday, December 9, and the obligation does not move with it, as the Holy See stated in a <a href="https://www.cultodivino.va/en/attivita/activities-2025/note-on-the-obligation-to-attend-mass-when-a-holyday-of-obligati.html" className="text-accent hover:underline">note of January 23, 2025</a>. Looking just past 2027, January 1, 2028, is a Saturday, so that obligation is lifted.
              </LinkedText>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Is the Ascension on Thursday or Sunday in 2027?</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                It depends on where you are. According to the <a href="https://www.usccb.org/resources/2027cal.pdf" className="text-accent hover:underline">bishops' calendar</a>, the ecclesiastical provinces of Boston, Hartford, New York, Omaha and Philadelphia keep the Ascension on Thursday, May 6. All other provinces have moved it to Sunday, May 9. A province is an archdiocese together with its neighboring dioceses, so check your diocese's website or bulletin if you are not sure which one you belong to.
              </LinkedText>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">What If You Miss Mass on a Holy Day?</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                The <a href="https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_one/article_3/ii_the_lords_day.html" className="text-accent hover:underline">Catechism, no. 2181</a>, says that the faithful are obliged to participate unless excused for a serious reason, such as illness or the care of infants, or dispensed by their own pastor, and that deliberately failing in this duty is a grave sin. A grave sin is mortal when it is also committed with full knowledge and deliberate consent (<a href="https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_one/article_8/iv_the_gravity_of_sin_mortal_and_venial_sin.html" className="text-accent hover:underline">Catechism, no. 1857</a>).
              </LinkedText>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                If you know a conflict is coming, such as a work shift, ask your pastor ahead of time. <a href="https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html" className="text-accent hover:underline">Canon 1245</a> lets him dispense in individual cases for a just cause, or exchange the obligation for another good work. When Mass is impossible, the Church strongly recommends a liturgy of the word or time in prayer, alone or with your family.
              </LinkedText>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                After deliberately skipping without a serious reason, go to confession before receiving Communion again (<a href="https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html" className="text-accent hover:underline">canon 916</a>). Our pages on <Link to="/blog/is-it-a-sin-to-miss-mass/" className="text-accent hover:underline">missing Mass</Link> and on <Link to="/blog/how-to-go-to-confession/" className="text-accent hover:underline">how to go to confession</Link> can help.
              </LinkedText>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Hawaii, Travel and Eastern Catholics</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                Hawaii has its own rule: Christmas and the Immaculate Conception are its only two holy days of obligation, as the 2027 calendar notes. The U.S. decree is for Latin Rite Catholics, so members of an Eastern Catholic church should ask their own parish.
              </LinkedText>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                The U.S. list does not simply travel with you. Canon law has particular rules for travelers about local laws and universal ones (<a href="https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib1-cann7-22_en.html" className="text-accent hover:underline">canons 12 and 13</a>), so when you are abroad on a feast, ask a local priest what applies.
              </LinkedText>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">How to Keep a Holy Day Well</h2>
              <LinkedText className="text-text leading-relaxed mb-6" currentSlug="catholic-holy-days-of-obligation-usa">
                Put the weekday dates on your calendar now and look up the Mass times a week before, since the schedule on a holy day can differ from the Sunday one. Read the day's Gospel at home, share a meal, and say one of the <a href="https://catholicbibleonline.com/prayers/mass/" className="text-accent hover:underline">prayers of the Mass</a> together. Catholic Bible Online also lists the <a href="https://catholicbibleonline.com/blog/holy-days-of-obligation-catholic-usa/" className="text-accent hover:underline">holy days with their dates</a>, and our <Link to="/blog/catholic-liturgical-calendar/" className="text-accent hover:underline">Catholic liturgical calendar</Link> places them in the Church year.
              </LinkedText>
            </div>

            <BlogFAQ faqs={[
              { question: "How many holy days of obligation are there in the United States?", answer: "Six: Mary, Mother of God (January 1), the Ascension, the Assumption (August 15), All Saints (November 1), the Immaculate Conception (December 8) and Christmas. Hawaii keeps only the last two as obligations." },
              { question: "Is All Saints' Day 2027 a holy day of obligation?", answer: "Not this year. November 1, 2027, is a Monday, so the obligation to attend Mass is lifted in the United States. The solemnity is still celebrated." },
              { question: "What is the Saturday and Monday rule for holy days?", answer: "When January 1, August 15 or November 1 falls on a Saturday or a Monday, U.S. Catholics are not obliged to attend Mass. The rule does not cover December 8 or Christmas." },
              { question: "Is January 1, 2027, a holy day of obligation?", answer: "Yes. It is a Friday, so the obligation applies. A Mass on the evening of December 31 also fulfills it." },
              { question: "Can I go to the vigil Mass the evening before?", answer: "Yes. Canon 1248 says the obligation is satisfied by a Mass in any Catholic rite on the day itself or in the evening of the preceding day." },
              { question: "Is the Ascension 2027 on May 6 or May 9?", answer: "May 6 in the provinces of Boston, Hartford, New York, Omaha and Philadelphia, and May 9 in the rest of the United States." },
            ]} />

            <RelatedArticles currentSlug="catholic-holy-days-of-obligation-usa" />

            <ArticleBottomCTA title="How Deep Is Your Catholic Faith?" description="Take our assessment and receive a personalized guide to growing in your knowledge of the liturgical year and Catholic practice." />
          </div>
        </article>
        </BlogMain>
        <Footer />
      </div>
    </>
  );
}
