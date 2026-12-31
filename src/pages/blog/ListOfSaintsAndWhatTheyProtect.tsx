import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Star, Calendar, Clock, ArrowLeft, ExternalLink } from "lucide-react";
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

export default function ListOfSaintsAndWhatTheyProtect() {
  return (
    <>
      <Helmet>
        <title>List of Saints and What They Protect: Catholic Patrons | Guide Catholic</title>
        <meta name="description" content="List of saints and what they protect: St. Blaise for the throat, St. Anthony for lost things, St. Michael for police, with feast days and sources." />
        <meta name="keywords" content="list of saints and what they protect, patron saints list, catholic saints by cause, what is each saint the patron of, saints that protect you" />
        <link rel="canonical" href="https://guidecatholic.com/blog/list-of-saints-and-what-they-protect/" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
      </Helmet>
      <ArticleSchema
        title="List of Saints and What They Protect: Catholic Patrons"
        description="List of saints and what they protect: St. Blaise for the throat, St. Anthony for lost things, St. Michael for police, with feast days and sources."
        url="https://guidecatholic.com/blog/list-of-saints-and-what-they-protect/"
        datePublished="2026-09-22"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://guidecatholic.com/" },
          { name: "Blog", url: "https://guidecatholic.com/blog/" },
          { name: "List of saints and what they protect", url: "https://guidecatholic.com/blog/list-of-saints-and-what-they-protect/" },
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
              <span className="text-text">List of saints and what they protect</span>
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
                <span className="bg-accent/10 text-accent px-3 py-1 rounded-full text-xs font-medium">Saints &amp; Intercession</span>
                <ArticleDates />
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" />7 min read</span>
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-text mb-4">
                List of Saints and What They Protect: Catholic Patrons
              </h1>
              <p className="text-xl text-text-muted leading-relaxed">
                The list of saints and what they protect begins with these: St. Michael for police, St. Anthony for lost things, St. Jude for desperate situations, St. Blaise for the throat, St. Lucy for the eyes, St. Gerard for expectant mothers and St. Joseph for workers and families. Catholics ask these saints to pray to God for them.
              </p>
            </header>

            <div className="aspect-video bg-sky-50 rounded-2xl flex items-center justify-center mb-10">
              <Star className="w-24 h-24 text-sky-600" strokeWidth={1.5} />
            </div>

            <div className="prose prose-lg max-w-none">
              <div className="mb-8 p-6 bg-amber-50/80 border border-amber-200/60 rounded-xl">
                <p className="text-lg text-text leading-relaxed font-medium">
                  A <strong>patron saint</strong> is a saint asked in a special way to pray for a person, a place, a kind of work or a need. Some were named by a pope; many were chosen by long custom.
                </p>
              </div>
              <BlogArticleAd slot="1906776249" />

              <div className="mb-10 rounded-xl border border-accent/30 bg-accent/5 p-6 md:p-8">
                <h2 className="font-display text-xl font-bold text-text mb-3 flex items-center gap-2 mt-0">
                  <ExternalLink className="w-5 h-5 text-accent shrink-0" />
                  Novenas on Catholic Bible Online
                </h2>
                <p className="text-text leading-relaxed mb-4">
                  For free full prayer texts and nine-day novenas, visit{" "}
                  <a href="https://catholicbibleonline.com/novenas/" target="_blank" rel="noopener noreferrer" className="text-accent font-semibold underline underline-offset-2 hover:text-accent/80">
                    Novenas on Catholic Bible Online
                  </a>
                  .
                </p>
                <a
                  href="https://catholicbibleonline.com/novenas/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent/90"
                >
                  Open novena library
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">List of saints and what they protect, by need</h2>
              <div className="overflow-x-auto mb-8">
                <table className="w-full text-sm text-text border border-border rounded-lg">
                  <thead className="bg-background-muted/50">
                    <tr>
                      <th className="text-left p-3 font-semibold">Need</th>
                      <th className="text-left p-3 font-semibold">Patron saint</th>
                      <th className="text-left p-3 font-semibold">Feast day</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-border"><td className="p-3">Fathers, families, carpenters</td><td className="p-3">St. Joseph</td><td className="p-3">March 19</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Police</td><td className="p-3">St. Michael</td><td className="p-3">September 29</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Lost things</td><td className="p-3">St. Anthony of Padua</td><td className="p-3">June 13</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Desperate situations</td><td className="p-3">St. Jude</td><td className="p-3">October 28</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Impossible causes, hard marriages</td><td className="p-3">St. Rita of Cascia</td><td className="p-3">May 22</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Throat</td><td className="p-3">St. Blaise</td><td className="p-3">February 3</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Eyes</td><td className="p-3">St. Lucy</td><td className="p-3">December 13</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Breast disease</td><td className="p-3">St. Agatha</td><td className="p-3">February 5</td></tr>
                    <tr className="border-t border-border"><td className="p-3">The sick and nurses</td><td className="p-3">St. Camillus de Lellis</td><td className="p-3">July 18</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Physicians and surgeons</td><td className="p-3">St. Luke</td><td className="p-3">October 18</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Mental illness</td><td className="p-3">St. Dymphna</td><td className="p-3">May 15</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Expectant mothers</td><td className="p-3">St. Gerard Majella</td><td className="p-3">October 16</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Mothers and wives</td><td className="p-3">St. Monica</td><td className="p-3">August 27</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Young people</td><td className="p-3">St. Aloysius Gonzaga</td><td className="p-3">June 21</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Schools and universities</td><td className="p-3">St. Thomas Aquinas</td><td className="p-3">January 28</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Writers</td><td className="p-3">St. Francis de Sales</td><td className="p-3">January 24</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Accountants and bankers</td><td className="p-3">St. Matthew</td><td className="p-3">September 21</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Farmers</td><td className="p-3">St. Isidore the Farmer</td><td className="p-3">May 15</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Musicians</td><td className="p-3">St. Cecilia</td><td className="p-3">November 22</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Athletes</td><td className="p-3">St. Sebastian</td><td className="p-3">January 20</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Immigrants</td><td className="p-3">St. Frances Xavier Cabrini</td><td className="p-3">November 13</td></tr>
                    <tr className="border-t border-border"><td className="p-3">Ecology and animals</td><td className="p-3">St. Francis of Assisi</td><td className="p-3">October 4</td></tr>
                  </tbody>
                </table>
              </div>

              <p className="text-text leading-relaxed mb-6">
                Where an entry below says a saint is listed for something, the link opens Franciscan Media’s page on that saint.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Which saints protect your health?</h2>
              <ul className="list-disc list-inside text-text space-y-2 mb-6">
                <li><strong>St. Blaise, throat.</strong> The Archdiocese of New York calls him <a href="https://www.archny.org/posts/blessing-of-throats-on-st-blaise-day" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">the patron of troubled throats</a>, and many parishes bless throats around February 3. See our <Link to="/blog/st-blaise-blessing-prayer-catholic-guide/" className="text-accent underline underline-offset-2">St. Blaise blessing guide</Link>.</li>
                <li><strong>St. Lucy and St. Clare, eyes.</strong> The Catholic Encyclopedia names <a href="https://www.newadvent.org/cathen/11562a.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Clare and Lucy for the eyes</a>, Apollonia for toothache and Agatha for diseases of the breast. More on <Link to="/blog/patron-saint-of-eyes/" className="text-accent underline underline-offset-2">patrons of the eyes</Link> and <Link to="/blog/patron-saint-of-teeth/" className="text-accent underline underline-offset-2">patrons of the teeth</Link>.</li>
                <li><strong>St. Camillus de Lellis, the sick.</strong> Pope Leo XIII declared him <a href="https://www.newadvent.org/cathen/11562a.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of the sick and of those who attend on them</a> on June 22, 1886. Franciscan Media also lists <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-john-of-god/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">St. John of God</a> as a patron of hospitals, nurses and the sick. See <Link to="/blog/patron-saint-of-nurses/" className="text-accent underline underline-offset-2">patrons of nurses</Link>.</li>
                <li><strong>St. Luke, physicians and surgeons.</strong> Luke is listed as <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-luke/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of physicians and surgeons</a>. Saints Cosmas and Damian are also named for doctors, as our <Link to="/blog/patron-saint-of-doctors/" className="text-accent underline underline-offset-2">guide to the patrons of doctors</Link> explains.</li>
                <li><strong>St. Dymphna, mental illness.</strong> The Catholic Encyclopedia says that from time immemorial she was <a href="https://www.newadvent.org/cathen/05221b.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">invoked as patroness against insanity</a>. The story of her life is legend, and her shrine at Gheel in Belgium has long drawn people seeking a cure.</li>
                <li><strong>St. Peregrine, cancer.</strong> The shrine at Cross in the Woods calls him <a href="https://crossinthewoods.com/the-shrine-of-st-peregrine/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">the patron of those who suffer from cancer and HIV/AIDS</a>. You can follow the <Link to="/blog/saint-peregrine-novena/" className="text-accent underline underline-offset-2">St. Peregrine novena</Link> or read about <Link to="/blog/patron-saint-of-cancer-patients/" className="text-accent underline underline-offset-2">patrons of cancer patients</Link>.</li>
                <li><strong>St. Roch, plague.</strong> He is remembered for <a href="https://www.newadvent.org/cathen/13100c.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">caring for the plague-stricken</a> in Italy and for catching the plague himself. See also <Link to="/blog/patron-saint-of-pandemics/" className="text-accent underline underline-offset-2">saints invoked in pandemics</Link>.</li>
              </ul>
              <p className="text-text leading-relaxed mb-6">
                Praying to one of these saints goes together with seeing a doctor. If you are seriously ill, or thinking of harming yourself, call for medical help first and ask a friend to pray with you. In the United States you can call or text 988.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Patron saints of family, mothers and children</h2>
              <ul className="list-disc list-inside text-text space-y-2 mb-6">
                <li><strong>The Holy Family and St. Joseph.</strong> In 1892 Leo XIII proposed the Holy Family as <a href="https://www.newadvent.org/cathen/11562a.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">the model and help of all Christian families</a>. St. Joseph is listed as a patron of <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-joseph-husband-of-mary/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">families and fathers</a>; more in <Link to="/blog/patron-saint-of-fathers/" className="text-accent underline underline-offset-2">patrons of fathers</Link>.</li>
                <li><strong>St. Gerard Majella, pregnancy.</strong> EWTN records that the faithful came to call him <a href="https://www.ewtn.com/learn/saints/gerard-majella" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">the patron of pregnant women</a>. The <Link to="/blog/st-gerard-novena-pregnancy/" className="text-accent underline underline-offset-2">St. Gerard novena for pregnancy</Link> has the nine days.</li>
                <li><strong>St. Monica, mothers and wives.</strong> Her prayers and patience are tied to the conversion of her son Augustine, and she is listed as <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-monica/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of mothers, wives and conversion</a>. See <Link to="/blog/patron-saint-of-mothers/" className="text-accent underline underline-offset-2">patrons of mothers</Link>.</li>
                <li><strong>Saints Joachim and Anne.</strong> The parents of Mary are listed for <a href="https://www.franciscanmedia.org/saint-of-the-day/saints-joachim-and-anne/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">mothers and women in labor</a>. Their feast is July 26.</li>
                <li><strong>St. Aloysius Gonzaga, youth.</strong> He is listed for <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-aloysius-gonzaga/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Catholic youth, teenagers and seminarians</a>. Our <Link to="/blog/patron-saint-of-youth/" className="text-accent underline underline-offset-2">guide to the patrons of youth</Link> adds others.</li>
              </ul>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Patron saints of work, study and daily life</h2>
              <p className="text-text leading-relaxed mb-6">
                St. Joseph comes first here. Pope Francis recalls in <a href="https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Patris Corde</a> that Blessed Pius IX declared him Patron of the Catholic Church, that Venerable Pius XII proposed him as Patron of Workers, and that he is invoked as the patron of a happy death. See <Link to="/blog/patron-saint-of-workers/" className="text-accent underline underline-offset-2">patrons of workers</Link> and the <Link to="/blog/st-joseph-novena/" className="text-accent underline underline-offset-2">St. Joseph novena</Link>.
              </p>
              <ul className="list-disc list-inside text-text space-y-2 mb-6">
                <li><strong>Students and schools:</strong> on August 4, 1880, Leo XIII named St. Thomas Aquinas <a href="https://www.newadvent.org/cathen/14663b.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of all Catholic universities, academies, colleges, and schools</a>. See <Link to="/blog/patron-saint-of-students/" className="text-accent underline underline-offset-2">patrons of students</Link> and <Link to="/blog/patron-saint-of-teachers/" className="text-accent underline underline-offset-2">of teachers</Link>.</li>
                <li><strong>Writers:</strong> in 1923 Pius XI declared St. Francis de Sales <a href="https://www.vatican.va/content/pius-xi/en/encyclicals/documents/hf_p-xi_enc_26011923_rerum-omnium-perturbationem.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">the heavenly patron of all writers</a>.</li>
                <li><strong>Scientists:</strong> Pius XII named St. Albert the Great <a href="https://www.vatican.va/content/benedict-xvi/en/audiences/2010/documents/hf_ben-xvi_aud_20100324.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of the natural sciences</a>, as Benedict XVI recounted in 2010.</li>
                <li><strong>Politicians:</strong> St. John Paul II proclaimed St. Thomas More <a href="https://www.vatican.va/content/john-paul-ii/en/motu_proprio/documents/hf_jp-ii_motu-proprio_20001031_thomas-more.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of statesmen and politicians</a> in 2000.</li>
                <li><strong>Parish priests:</strong> Benedict XVI called St. John Vianney <a href="https://www.vatican.va/content/benedict-xvi/en/letters/2009/documents/hf_ben-xvi_let_20090616_anno-sacerdotale.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">the patron saint of parish priests worldwide</a>.</li>
                <li><strong>Money and accounts:</strong> St. Matthew, once a tax collector, is listed for <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-matthew/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">accountants, bankers and bookkeepers</a>.</li>
                <li><strong>Farming and fishing:</strong> St. Isidore is the <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-isidore-the-farmer/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of farmers and rural communities</a>, and St. Andrew is a patron of <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-andrew/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">fishermen</a>.</li>
                <li><strong>Barbers and social justice:</strong> both are listed under <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-martin-de-porres/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">St. Martin de Porres</a>.</li>
                <li><strong>Music and sport:</strong> St. Cecilia is the <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-cecilia/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of musicians</a> and St. Sebastian is listed for <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-sebastian/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">athletes</a>. Read about <Link to="/blog/patron-saint-of-musicians/" className="text-accent underline underline-offset-2">musicians</Link> and <Link to="/blog/patron-saint-of-athletes/" className="text-accent underline underline-offset-2">athletes</Link>.</li>
              </ul>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Saints for protection, police and travel</h2>
              <ul className="list-disc list-inside text-text space-y-2 mb-6">
                <li><strong>St. Michael the Archangel:</strong> on September 29, 1949, Pius XII proclaimed him <a href="https://vaticanstate.va/en/news/776-police-celebrate-their-patron-saint-saint-michael-archangel-in-the-church-of-maria-madre-della-famiglia-at-the-vatican.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron and protector of the police</a>. More in <Link to="/blog/patron-saint-of-police-officers/" className="text-accent underline underline-offset-2">patrons of police officers</Link> and <Link to="/blog/patron-saint-of-protection/" className="text-accent underline underline-offset-2">saints for protection</Link>.</li>
                <li><strong>Your guardian angel:</strong> the Catechism teaches that human life, from infancy to death, is surrounded by the <a href="https://www.vatican.va/archive/ENG0015/__P1A.HTM" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">watchful care and intercession of the angels</a> (no. 336).</li>
                <li><strong>St. Christopher:</strong> he was chosen as patron by mariners and others and is <a href="https://www.newadvent.org/cathen/03728a.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">invoked against lightning and storms</a>. A brotherhood under his patronage was founded in 1386 to guide travellers over the Arlberg pass. See <Link to="/blog/patron-saint-of-travelers/" className="text-accent underline underline-offset-2">patrons of travelers</Link>.</li>
                <li><strong>St. Raphael:</strong> the angel who travels with <a href="https://catholicbibleonline.com/bible/tobit/5/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Tobias (Tobit 5)</a> is listed as <a href="https://www.franciscanmedia.org/saint-of-the-day/saints-michael-gabriel-and-raphael/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of travelers and of the blind</a>.</li>
              </ul>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Impossible causes, lost things and other requests</h2>
              <ul className="list-disc list-inside text-text space-y-2 mb-6">
                <li><strong>St. Jude:</strong> listed as patron of <a href="https://www.franciscanmedia.org/saint-of-the-day/saints-simon-and-jude/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">desperate situations</a>. Start with the <Link to="/blog/st-jude-novena-guide/" className="text-accent underline underline-offset-2">St. Jude novena</Link>.</li>
                <li><strong>St. Rita of Cascia:</strong> listed for <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-rita-of-cascia/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">impossible causes, difficult marriages and infertility</a>. See the <Link to="/blog/st-rita-novena-impossible-causes/" className="text-accent underline underline-offset-2">St. Rita novena</Link> and <Link to="/blog/patron-saint-of-impossible-causes/" className="text-accent underline underline-offset-2">other patrons of impossible causes</Link>.</li>
                <li><strong>St. Anthony of Padua:</strong> the Catholic Encyclopedia says he is <a href="https://www.newadvent.org/cathen/01556a.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">especially invoked for the recovery of things lost</a>. The <Link to="/blog/st-anthony-novena-lost-things/" className="text-accent underline underline-offset-2">St. Anthony novena</Link> gives the prayers.</li>
                <li><strong>St. Frances Xavier Cabrini:</strong> she worked among Italian immigrants in New York and is listed as a <a href="https://www.franciscanmedia.org/saint-of-the-day/saint-frances-xavier-cabrini/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of immigrants</a>.</li>
              </ul>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Which patron saints did the popes declare?</h2>
              <p className="text-text leading-relaxed mb-6">
                Some patronages rest on an act of a pope. Others grew from local devotion. These are examples of the first kind, besides the ones above:
              </p>
              <ul className="list-disc list-inside text-text space-y-2 mb-6">
                <li>In 1885 Leo XIII made St. Vincent de Paul <a href="https://www.newadvent.org/cathen/11562a.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of all charitable societies</a>.</li>
                <li>On December 14, 1927, Pius XI proclaimed St. Thérèse of Lisieux <a href="https://www.vatican.va/content/john-paul-ii/en/apost_letters/1997/documents/hf_jp-ii_apl_19101997_divini-amoris.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">patron of the missions along with St. Francis Xavier</a>.</li>
                <li>In 1958 Pius XII proclaimed <a href="https://www.vatican.va/content/pius-xii/en/apost_letters/documents/hf_p-xii_apl_21081958_st-claire.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">St. Clare heavenly patron of television</a>.</li>
                <li>In 1979 John Paul II proclaimed <a href="https://www.vatican.va/content/john-paul-ii/en/messages/peace/documents/hf_jp-ii_mes_19891208_xxiii-world-day-for-peace.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">St. Francis of Assisi patron of those who promote ecology</a>.</li>
              </ul>
              <p className="text-text leading-relaxed mb-6">
                For the United States, the patron is Our Lady <a href="https://www.newadvent.org/cathen/11562a.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">under the title of the Immaculate Conception</a>.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">How does a saint protect you?</h2>
              <p className="text-text leading-relaxed mb-6">
                A saint in heaven helps by praying to God for you. The <a href="https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_three/article_9/paragraph_5_the_communion_of_saints.html" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Catechism, no. 956</a>, says that the saints do not cease to intercede with the Father for us, through the one mediator, Christ Jesus. Scripture shows the prayers of the saints offered before the Lamb in <a href="https://catholicbibleonline.com/bible/revelation/5/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Revelation 5:8</a>, and it says there is <a href="https://catholicbibleonline.com/bible/1-timothy/2/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">one mediator of God and men</a> (1 Timothy 2:5). The <a href="https://www.vatican.va/archive/ENG0015/__P9H.HTM" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Catechism, no. 2683</a>, adds that we can and should ask them to intercede for us and for the whole world.
              </p>
              <p className="text-text leading-relaxed mb-6">
                A patronage is therefore no guarantee against harm. A medal or statue has no power of its own, and the Catechism warns that <a href="https://www.vatican.va/archive/ENG0015/__P7E.HTM" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">superstition</a> can creep in when someone gives a practice a kind of magical importance (no. 2111).
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">Why lists of patron saints disagree</h2>
              <p className="text-text leading-relaxed mb-6">
                There is no single official list that covers every need. The <a href="https://www.newadvent.org/cathen/11562a.htm" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Catholic Encyclopedia</a> explains that a patron may be assigned by a venerable tradition or chosen by election. Many were picked because of something in the saint’s life, a play on words or personal devotion, so the patron for one trade or illness could differ from place to place. When two lists name different saints for the same need, you may ask either one.
              </p>

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">How to choose a patron saint and pray</h2>
              <p className="text-text leading-relaxed mb-6">
                You may already have one. The <a href="https://www.vatican.va/archive/ENG0015/__P7K.HTM" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">Catechism, no. 2156</a>, says that the patron saint whose name you received at Baptism provides a model of charity and the assurance of prayer. You can also start from your work, an illness or a worry in the table above, then read that saint’s life. Our <Link to="/blog/patron-saints/" className="text-accent underline underline-offset-2">guide to patron saints</Link> and <Link to="/blog/catholic-saints-list/" className="text-accent underline underline-offset-2">list of Catholic saints</Link> give more names, and <Link to="/blog/us-saints-and-blesseds/" className="text-accent underline underline-offset-2">American saints and blesseds</Link> covers those from the United States.
              </p>
              <p className="text-text leading-relaxed mb-6">
                A short prayer is enough. Ask the saint by name to pray to God for you in this need and to help you follow Christ. Add an Our Father, a Hail Mary and a Glory Be. To pray for nine days, choose one of the <a href="https://catholicbibleonline.com/novenas/" target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-2">novenas on Catholic Bible Online</a>.
              </p>

              <QuizCTA
                title="How is your prayer life?"
                description="Take our Catholic life assessment for personalized next steps in prayer and the sacraments."
              />

              <h2 className="font-display text-2xl font-bold text-text mt-10 mb-4">More patron saint guides</h2>
              <p className="text-text leading-relaxed mb-6">
                Work and calling: <Link to="/blog/patron-saint-of-firefighters/" className="text-accent underline underline-offset-2">firefighters</Link>, <Link to="/blog/patron-saint-of-the-military/" className="text-accent underline underline-offset-2">the military</Link>, <Link to="/blog/patron-saint-of-sailors/" className="text-accent underline underline-offset-2">sailors</Link>, <Link to="/blog/patron-saint-of-missionaries/" className="text-accent underline underline-offset-2">missionaries</Link>.
              </p>
              <p className="text-text leading-relaxed mb-6">
                Health and hardship: <Link to="/blog/patron-saint-of-headaches/" className="text-accent underline underline-offset-2">headaches</Link>, <Link to="/blog/patron-saint-of-chronic-pain/" className="text-accent underline underline-offset-2">chronic pain</Link>, <Link to="/blog/patron-saint-of-the-deaf/" className="text-accent underline underline-offset-2">the deaf</Link>, <Link to="/blog/patron-saint-of-addiction/" className="text-accent underline underline-offset-2">addiction</Link>, <Link to="/blog/patron-saint-of-prisoners/" className="text-accent underline underline-offset-2">prisoners</Link>.
              </p>
              <p className="text-text leading-relaxed mb-6">
                Family and creation: <Link to="/blog/patron-saint-of-children/" className="text-accent underline underline-offset-2">children</Link>, <Link to="/blog/patron-saint-of-love/" className="text-accent underline underline-offset-2">love and couples</Link>, <Link to="/blog/patron-saint-of-pregnancy/" className="text-accent underline underline-offset-2">pregnancy</Link>, <Link to="/blog/patron-saint-of-immigrants/" className="text-accent underline underline-offset-2">immigrants</Link>, <Link to="/blog/patron-saint-of-animals/" className="text-accent underline underline-offset-2">animals</Link>, <Link to="/blog/patron-saint-of-the-environment/" className="text-accent underline underline-offset-2">the environment</Link>, <Link to="/blog/st-joseph-novena-for-buying-a-house/" className="text-accent underline underline-offset-2">St. Joseph and buying a house</Link>.
              </p>
            </div>

            <BlogFAQ
              linkAnswersSlug="list-of-saints-and-what-they-protect"
              faqs={[
                { question: "Who is the patron saint of protection?", answer: "St. Michael the Archangel is a common choice. Pius XII proclaimed him patron and protector of the police in 1949. The Catechism also teaches that the angels surround human life with their care and intercession." },
                { question: "Which saint protects the home and family?", answer: "Leo XIII proposed the Holy Family as the model and help of all Christian families. St. Joseph is also listed as a patron of families and fathers." },
                { question: "Who is the patron saint of impossible causes?", answer: "St. Rita of Cascia is listed for impossible causes, and St. Jude for desperate situations. Catholics ask either one." },
                { question: "Which saint should I pray to for anxiety or mental health?", answer: "St. Dymphna has long been invoked against insanity, and you can ask her to pray for you in anxiety or any mental illness. Keep seeing your doctor or counselor while you pray." },
                { question: "Is praying to a patron saint the same as worshiping them?", answer: "No. The Catechism, quoting an early account of the martyrs, says that we worship Christ as God’s Son and love the martyrs as his disciples and imitators. A saint is asked to pray for you." },
              ]}
            />
            <RelatedArticles currentSlug="list-of-saints-and-what-they-protect" />
            <ArticleBottomCTA />
          </div>
        </article>
        </BlogMain>
        <Footer />
      </div>
    </>
  );
}

/* FACTS
[
 {
  "claim": "Pope Leo XIII declared him patron of the sick and of those who attend on them on June 22, 1886.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "Leo XIII during the course of his pontificate announced the following patrons",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Leo XIII declared him patron of the sick and of those who attend on them on June 22, 1886.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "St. Camillus of Lellis , patron of the sick and of those who attend on them (22 June, 1886)",
  "scope": "universal Church"
 },
 {
  "claim": "The Catholic Encyclopedia says that from time immemorial she was invoked as patroness against insanity.",
  "source": "https://www.newadvent.org/cathen/05221b.htm",
  "evidence": "From time immemorial, the saint was invoked as patroness against insanity",
  "scope": "not about a rule"
 },
 {
  "claim": "The story of her life is legend, and her shrine at Gheel in Belgium has long drawn people seeking a cure.",
  "source": "https://www.newadvent.org/cathen/05221b.htm",
  "evidence": "This narrative is without any historical foundation",
  "scope": "one place"
 },
 {
  "claim": "The story of her life is legend, and her shrine at Gheel in Belgium has long drawn people seeking a cure.",
  "source": "https://www.newadvent.org/cathen/05221b.htm",
  "evidence": "numerous pilgrims visit her shrine",
  "scope": "one place"
 },
 {
  "claim": "In the United States you can call or text 988.",
  "source": "https://988lifeline.org/",
  "evidence": "reach out to the national mental health hotline: 988",
  "scope": "United States"
 },
 {
  "claim": "In 1892 Leo XIII proposed the Holy Family as the model and help of all Christian families.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "Leo XIII during the course of his pontificate announced the following patrons",
  "scope": "universal Church"
 },
 {
  "claim": "In 1892 Leo XIII proposed the Holy Family as the model and help of all Christian families.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "the Holy Family, the model and help of all Christian families (14 June, 1892)",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Francis recalls in Patris Corde that Blessed Pius IX declared him Patron of the Catholic Church, that Venerable Pius XII proposed him as Patron of Workers, and that he is invoked as the patron of a happy death.",
  "source": "https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html",
  "evidence": "Blessed Pius IX declared him “Patron of the Catholic Church”",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Francis recalls in Patris Corde that Blessed Pius IX declared him Patron of the Catholic Church, that Venerable Pius XII proposed him as Patron of Workers, and that he is invoked as the patron of a happy death.",
  "source": "https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html",
  "evidence": "Venerable Pius XII proposed him as “Patron of Workers”",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Francis recalls in Patris Corde that Blessed Pius IX declared him Patron of the Catholic Church, that Venerable Pius XII proposed him as Patron of Workers, and that he is invoked as the patron of a happy death.",
  "source": "https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20201208_patris-corde.html",
  "evidence": "Saint Joseph is universally invoked as the “patron of a happy death”",
  "scope": "universal Church"
 },
 {
  "claim": "Students and schools: on August 4, 1880, Leo XIII named St. Thomas Aquinas patron of all Catholic universities, academies, colleges, and schools.",
  "source": "https://www.newadvent.org/cathen/14663b.htm",
  "evidence": "Leo XIII declared him \"the prince and master of all Scholastic doctors\". The same illustrious pontiff , by a Brief dated 4 August, 1880, designated him patron of all Catholic universities , academies, colleges , and schools",
  "scope": "universal Church"
 },
 {
  "claim": "Writers: in 1923 Pius XI declared St. Francis de Sales the heavenly patron of all writers.",
  "source": "https://www.vatican.va/content/pius-xi/en/encyclicals/documents/hf_p-xi_enc_26011923_rerum-omnium-perturbationem.html",
  "evidence": "to be the Heavenly Patron of all Writers",
  "scope": "universal Church"
 },
 {
  "claim": "Writers: in 1923 Pius XI declared St. Francis de Sales the heavenly patron of all writers.",
  "source": "https://www.vatican.va/content/pius-xi/en/encyclicals/documents/hf_p-xi_enc_26011923_rerum-omnium-perturbationem.html",
  "evidence": "in the year 1923, the first of Our Pontificate. PIUS XI",
  "scope": "universal Church"
 },
 {
  "claim": "Scientists: Pius XII named St. Albert the Great patron of the natural sciences, as Benedict XVI recounted in 2010.",
  "source": "https://www.vatican.va/content/benedict-xvi/en/audiences/2010/documents/hf_ben-xvi_aud_20100324.html",
  "evidence": "Pope Pius XII named him the patron of the natural sciences",
  "scope": "universal Church"
 },
 {
  "claim": "Scientists: Pius XII named St. Albert the Great patron of the natural sciences, as Benedict XVI recounted in 2010.",
  "source": "https://www.vatican.va/content/benedict-xvi/en/audiences/2010/documents/hf_ben-xvi_aud_20100324.html",
  "evidence": "BENEDICT XVI GENERAL AUDIENCE Saint Peter's Square Wednesday, 24 March 2010",
  "scope": "universal Church"
 },
 {
  "claim": "Politicians: St. John Paul II proclaimed St. Thomas More patron of statesmen and politicians in 2000.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/motu_proprio/documents/hf_jp-ii_motu-proprio_20001031_thomas-more.html",
  "evidence": "PROCLAIMING SAINT THOMAS MORE PATRON OF STATESMEN AND POLITICIANS POPE JOHN PAUL II",
  "scope": "universal Church"
 },
 {
  "claim": "Politicians: St. John Paul II proclaimed St. Thomas More patron of statesmen and politicians in 2000.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/motu_proprio/documents/hf_jp-ii_motu-proprio_20001031_thomas-more.html",
  "evidence": "on the thirty-first day of October in the year 2000",
  "scope": "universal Church"
 },
 {
  "claim": "Parish priests: Benedict XVI called St. John Vianney the patron saint of parish priests worldwide.",
  "source": "https://www.vatican.va/content/benedict-xvi/en/letters/2009/documents/hf_ben-xvi_let_20090616_anno-sacerdotale.html",
  "evidence": "John Mary Vianney, the patron saint of parish priests worldwide",
  "scope": "universal Church"
 },
 {
  "claim": "Parish priests: Benedict XVI called St. John Vianney the patron saint of parish priests worldwide.",
  "source": "https://www.vatican.va/content/benedict-xvi/en/letters/2009/documents/hf_ben-xvi_let_20090616_anno-sacerdotale.html",
  "evidence": "LETTER OF HIS HOLINESS POPE BENEDICT XVI",
  "scope": "universal Church"
 },
 {
  "claim": "St. Michael the Archangel: on September 29, 1949, Pius XII proclaimed him patron and protector of the police.",
  "source": "https://vaticanstate.va/en/news/776-police-celebrate-their-patron-saint-saint-michael-archangel-in-the-church-of-maria-madre-della-famiglia-at-the-vatican.html",
  "evidence": "on 29 September 1949, Pius XII proclaimed Saint Michael Archangel, Protector of the People of God and victor of the fight between good and evil, the Patron Saint and protector of the Police",
  "scope": "universal Church"
 },
 {
  "claim": "Your guardian angel: the Catechism teaches that human life, from infancy to death, is surrounded by the watchful care and intercession of the angels (no. 336).",
  "source": "https://www.vatican.va/archive/ENG0015/__P1A.HTM",
  "evidence": "336 From infancy to death human life is surrounded by their watchful care and intercession.",
  "scope": "universal Church"
 },
 {
  "claim": "A brotherhood under his patronage was founded in 1386 to guide travellers over the Arlberg pass.",
  "source": "https://www.newadvent.org/cathen/03728a.htm",
  "evidence": "In 1386 a brotherhood was founded under the patronage of St. Christopher in Tyrol and Vorarlberg, to guide travellers over the Arlberg",
  "scope": "one place"
 },
 {
  "claim": "St. Anthony of Padua: the Catholic Encyclopedia says he is especially invoked for the recovery of things lost.",
  "source": "https://www.newadvent.org/cathen/01556a.htm",
  "evidence": "He is especially invoked for the recovery of things lost",
  "scope": "not about a rule"
 },
 {
  "claim": "In 1885 Leo XIII made St. Vincent de Paul patron of all charitable societies.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "Leo XIII during the course of his pontificate announced the following patrons",
  "scope": "universal Church"
 },
 {
  "claim": "In 1885 Leo XIII made St. Vincent de Paul patron of all charitable societies.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "St. Vincent, patron of all charitable societies (1 May, 1885)",
  "scope": "universal Church"
 },
 {
  "claim": "On December 14, 1927, Pius XI proclaimed St. Thérèse of Lisieux patron of the missions along with St. Francis Xavier.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1997/documents/hf_jp-ii_apl_19101997_divini-amoris.html",
  "evidence": "on 14 December 1927, in response to the petition of many missionary Bishops, he proclaimed her patron of the missions along with St Francis Xavier",
  "scope": "universal Church"
 },
 {
  "claim": "On December 14, 1927, Pius XI proclaimed St. Thérèse of Lisieux patron of the missions along with St. Francis Xavier.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_letters/1997/documents/hf_jp-ii_apl_19101997_divini-amoris.html",
  "evidence": "Pius XI proclaimed her blessed on 29 April 1923",
  "scope": "universal Church"
 },
 {
  "claim": "In 1958 Pius XII proclaimed St. Clare heavenly patron of television.",
  "source": "https://www.vatican.va/content/pius-xii/en/apost_letters/documents/hf_p-xii_apl_21081958_st-claire.html",
  "evidence": "proclaiming Saint Claire as Heavenly Patron of Television (August 21, 1958)",
  "scope": "universal Church"
 },
 {
  "claim": "In 1958 Pius XII proclaimed St. Clare heavenly patron of television.",
  "source": "https://www.vatican.va/content/pius-xii/en/apost_letters/documents/hf_p-xii_apl_21081958_st-claire.html",
  "evidence": "Radio Vaticana L'Osservatore Romano Pius XII Apostolic Letters",
  "scope": "universal Church"
 },
 {
  "claim": "In 1979 John Paul II proclaimed St. Francis of Assisi patron of those who promote ecology.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/messages/peace/documents/hf_jp-ii_mes_19891208_xxiii-world-day-for-peace.html",
  "evidence": "In 1979, I proclaimed Saint Francis of Assisi as the heavenly Patron of those who promote ecology",
  "scope": "universal Church"
 },
 {
  "claim": "In 1979 John Paul II proclaimed St. Francis of Assisi patron of those who promote ecology.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/messages/peace/documents/hf_jp-ii_mes_19891208_xxiii-world-day-for-peace.html",
  "evidence": "HIS HOLINESS POPE JOHN PAUL II",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism, no. 956, says that the saints do not cease to intercede with the Father for us, through the one mediator, Christ Jesus.",
  "source": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_three/article_9/paragraph_5_the_communion_of_saints.html",
  "evidence": "956 The intercession of the saints.",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism, no. 956, says that the saints do not cease to intercede with the Father for us, through the one mediator, Christ Jesus.",
  "source": "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_three/article_9/paragraph_5_the_communion_of_saints.html",
  "evidence": "They do not cease to intercede with the Father for us",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism, no. 2683, adds that we can and should ask them to intercede for us and for the whole world.",
  "source": "https://www.vatican.va/archive/ENG0015/__P9H.HTM",
  "evidence": "2683 The witnesses who have preceded us into the kingdom",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism, no. 2683, adds that we can and should ask them to intercede for us and for the whole world.",
  "source": "https://www.vatican.va/archive/ENG0015/__P9H.HTM",
  "evidence": "We can and should ask them to intercede for us and for the whole world.",
  "scope": "universal Church"
 },
 {
  "claim": "A medal or statue has no power of its own, and the Catechism warns that superstition can creep in when someone gives a practice a kind of magical importance (no. 2111).",
  "source": "https://www.vatican.va/archive/ENG0015/__P7E.HTM",
  "evidence": "2111 Superstition is the deviation of religious feeling and of the practices this feeling imposes",
  "scope": "universal Church"
 },
 {
  "claim": "A medal or statue has no power of its own, and the Catechism warns that superstition can creep in when someone gives a practice a kind of magical importance (no. 2111).",
  "source": "https://www.vatican.va/archive/ENG0015/__P7E.HTM",
  "evidence": "when one attributes an importance in some way magical to certain practices otherwise lawful",
  "scope": "universal Church"
 },
 {
  "claim": "The Catholic Encyclopedia explains that a patron may be assigned by a venerable tradition or chosen by election.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "A patron is one who has been assigned by a venerable tradition, or chosen by election",
  "scope": "not about a rule"
 },
 {
  "claim": "The Catechism, no. 2156, says that the patron saint whose name you received at Baptism provides a model of charity and the assurance of prayer.",
  "source": "https://www.vatican.va/archive/ENG0015/__P7K.HTM",
  "evidence": "2156 The sacrament of Baptism is conferred",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism, no. 2156, says that the patron saint whose name you received at Baptism provides a model of charity and the assurance of prayer.",
  "source": "https://www.vatican.va/archive/ENG0015/__P7K.HTM",
  "evidence": "the patron saint provides a model of charity; we are assured of his intercession",
  "scope": "universal Church"
 },
 {
  "claim": "The Archdiocese of New York calls him the patron of troubled throats, and many parishes bless throats around February 3.",
  "source": "https://www.archny.org/posts/blessing-of-throats-on-st-blaise-day",
  "evidence": "He is the patron of troubled throats.",
  "scope": "not about a rule"
 },
 {
  "claim": "The Catholic Encyclopedia names Clare and Lucy for the eyes, Apollonia for toothache and Agatha for diseases of the breast.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "Agatha (diseases of the breast), Apollonia (toothache), Blaise (sore throat), Clare and Lucy (the eyes)",
  "scope": "not about a rule"
 },
 {
  "claim": "The shrine at Cross in the Woods calls him the patron of those who suffer from cancer and HIV/AIDS.",
  "source": "https://crossinthewoods.com/the-shrine-of-st-peregrine/",
  "evidence": "Peregrine is the patron of those who suffer from cancer and HIV/AIDS",
  "scope": "not about a rule"
 },
 {
  "claim": "He is remembered for caring for the plague-stricken in Italy and for catching the plague himself.",
  "source": "https://www.newadvent.org/cathen/13100c.htm",
  "evidence": "At Piacenza , he himself was stricken with the plague",
  "scope": "not about a rule"
 },
 {
  "claim": "EWTN records that the faithful came to call him the patron of pregnant women.",
  "source": "https://www.ewtn.com/learn/saints/gerard-majella",
  "evidence": "St. Gerard is considered the \"Patron of Pregnant Women.\"",
  "scope": "not about a rule"
 },
 {
  "claim": "Their feast is July 26.",
  "source": "https://www.franciscanmedia.org/saint-of-the-day/saints-joachim-and-anne/",
  "evidence": "Saints of the Day for July 26",
  "scope": "not about a rule"
 },
 {
  "claim": "St. Christopher: he was chosen as patron by mariners and others and is invoked against lightning and storms.",
  "source": "https://www.newadvent.org/cathen/03728a.htm",
  "evidence": "He is invoked against lightning, storms, epilepsy, pestilence",
  "scope": "not about a rule"
 },
 {
  "claim": "For the United States, the patron is Our Lady under the title of the Immaculate Conception.",
  "source": "https://www.newadvent.org/cathen/11562a.htm",
  "evidence": "United States of North America ( Our Lady under the title of Immaculate Conception)",
  "scope": "United States"
 },
 {
  "claim": "St. Jude: listed as patron of desperate situations.",
  "source": "https://www.franciscanmedia.org/saint-of-the-day/saints-simon-and-jude/",
  "evidence": "Saint Jude is the Patron Saint of: Desperate Situations",
  "scope": "not about a rule"
 },
 {
  "claim": "St. Rita of Cascia: listed for impossible causes, difficult marriages and infertility.",
  "source": "https://www.franciscanmedia.org/saint-of-the-day/saint-rita-of-cascia/",
  "evidence": "Difficult Marriages Impossible Causes Infertility",
  "scope": "not about a rule"
 }
]
*/
