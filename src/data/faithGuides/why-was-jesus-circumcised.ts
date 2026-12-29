import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_LITANY = "https://catholicbibleonline.com/blog/litany-of-the-holy-name-of-jesus/";
const CCC_INFANCY = "https://www.vatican.va/archive/ENG0015/__P1L.HTM";
const CCC_JEWS = "https://www.vatican.va/archive/ENG0015/__P29.HTM";
const CCC_OLD_LAW = "https://www.vatican.va/content/catechism/en/part_three/section_one/chapter_three/article_1/ii_the_old_law.html";
const CCC_BAPTISM = "https://www.vatican.va/content/catechism/en/part_two/section_two/chapter_one/article_1.html";
const MARIALIS = "https://www.vatican.va/content/paul-vi/en/apost_exhortations/documents/hf_p-vi_exh_19740202_marialis-cultus.html";
const AQUINAS_CHRIST = "https://www.newadvent.org/summa/4037.htm";
const AQUINAS_RITE = "https://www.newadvent.org/summa/4070.htm";
const FLORENCE = "https://www.papalencyclicals.net/councils/ecum17.htm";
const FEAST_HISTORY = "https://www.newadvent.org/cathen/03779a.htm";
const NORMS = "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932";
const READINGS = "https://bible.usccb.org/bible/readings/010127.cfm";
const CANON_1246 = "https://www.usccb.org/beliefs-and-teachings/what-we-believe/canon-law/complementary-norms/canon-1246";

const guide: LiturgicalFeastGuide = {
  slug: "why-was-jesus-circumcised",
  title: "Why Was Jesus Circumcised? The Eighth Day Explained",
  h1: "Why Was Jesus Circumcised? What the Church Teaches About the Eighth Day",
  description:
    "Why was Jesus circumcised? The Catholic answer from Luke 2:21, the Catechism and St. Thomas: the covenant, the Law, Baptism, and the Gospel of January 1.",
  keywords:
    "why was jesus circumcised, circumcision of jesus, feast of the circumcision of the lord, jesus circumcised on the eighth day, do christians have to be circumcised, circumcision and baptism, luke 2 21 meaning, january 1 gospel",
  readTime: "9 min",
  datePublished: "2026-12-29",
  crumb: "The Circumcision of Jesus",
  category: "Catholic Doctrine",
  lede:
    "On January 1 the Gospel at Mass ends with a single verse about a Jewish baby boy eight days old. He receives a cut and a name. The Church has been reading a great deal in that verse for a very long time.",
  answer:
    "Jesus was circumcised because he was born a son of Abraham, under the Law of Moses. The Catechism teaches that the rite, performed on the eighth day, shows he belongs to the people of the covenant, submits to the Law and is set apart for Israel's worship. It also points ahead to Baptism, the sacrament that now brings people into the Church.",
  facts: [
    { label: "Gospel", value: "Luke 2:21, read on January 1" },
    { label: "When it happened", value: "On the eighth day after his birth" },
    { label: "Catechism", value: "No. 527" },
    { label: "Old name of January 1", value: "The Circumcision of the Lord" },
    { label: "For Christians", value: "Circumcision of the Old Law is not required; Baptism is the gateway" },
  ],
  timelineHeading: "From Abraham to the January 1 Mass",
  timeline: [
    { when: "Abraham", what: "God gives circumcision as the sign of his covenant, to be done at eight days old (Genesis 17)." },
    { when: "Law of Moses", what: "The command is repeated: on the eighth day the infant is circumcised (Leviticus 12:3)." },
    { when: "Eighth day of Jesus' life", what: "The Child is circumcised and named Jesus (Luke 2:21)." },
    { when: "Apostolic age", what: "The apostles decide in Jerusalem not to impose circumcision on Gentile converts (Acts 15)." },
    { when: "567", what: "The Council of Tours prescribes a Mass of the Circumcision." },
    { when: "1969", what: "The revised calendar names January 1 the Solemnity of Mary, Mother of God." },
  ],
  sections: [
    {
      id: "what-happened",
      heading: "What does the Bible say about the circumcision of Jesus?",
      paragraphs: [
        `Saint Luke tells it in one sentence: "And after eight days were accomplished, that the child should be circumcised, his name was called JESUS, which was called by the angel before he was conceived in the womb" ({{${CBO}luke/2/|Luke 2:21}}). He gives no speech, no vision and no crowd. He does not say where the rite took place or who performed it, and it is better not to fill in what he left out.`,
        `Count the days with Christmas as the first, and the eighth falls on January 1. That is why the Church reads this verse at the close of the Gospel of that day, after the visit of the shepherds ({{${READINGS}|USCCB readings for January 1, 2027}}). The eight days form the [[/blog/octave-of-christmas/|Octave of Christmas]], which the Church keeps as one long celebration of the birth.`,
        `The same verse records the naming. Joseph and Mary do not choose a name of their own; they give the one announced beforehand. Its meaning and the devotion to it are explained in our guide to the [[/blog/holy-name-of-jesus/|Holy Name of Jesus]].`,
      ],
    },
    {
      id: "covenant",
      heading: "Why was Jesus circumcised on the eighth day?",
      paragraphs: [
        `Because God had asked it of Abraham's family. "All the male-kind of you shall be circumcised," God told the patriarch, as "a sign of the covenant," and he set the age at eight days ({{${CBO}genesis/17/|Genesis 17:10-12}}). The Law given through Moses repeats the day ({{${CBO}leviticus/12/|Leviticus 12:3}}). Jewish parents took it so seriously that, as Jesus himself later pointed out, a boy was circumcised even when the eighth day was a sabbath ({{${CBO}john/7/|John 7:22-23}}).`,
        `The Catechism gathers the meaning in a few lines. Jesus' circumcision "is the sign of his incorporation into Abraham's descendants, into the people of the covenant." It is also the sign of his submission to the Law and of his being deputed to Israel's worship, in which he would take part all his life ({{${CCC_INFANCY}|Catechism, no. 527}}).`,
        `So the Son of God did not become human in general. He became a particular man, a Jew, with a mother, a people, a calendar of feasts and a mark on his body. Saint Paul puts it this way: "God sent his Son, made of a woman, made under the law: That he might redeem them who were under the law" ({{${CBO}galatians/4/|Galatians 4:4-5}}).`,
      ],
      callout: {
        label: "The Jewish people",
        text: `The Catechism teaches that the Church finds her link with the Jewish people when she looks into her own mystery, and it recalls with Saint Paul that the gifts and the call of God are irrevocable ({{${CCC_JEWS}|Catechism, no. 839}}). The circumcision of Jesus is a yearly reminder of where he came from.`,
      },
    },
    {
      id: "aquinas",
      heading: "If Jesus had no sin, why did he need circumcision?",
      paragraphs: [
        `He did not need it for himself. Saint Thomas Aquinas, the thirteenth century Doctor of the Church, asks the question directly and answers that it was nevertheless fitting, for several reasons ({{${AQUINAS_CHRIST}|Summa Theologiae, III, question 37, article 1}}). Circumcision was understood as a remedy against original sin, and Christ had none. Thomas compares it to the Cross: Christ took on death, the effect of sin, without having sinned, in order to free us from it.`,
        "These are the reasons he gives, in plain words:",
        "They are a theologian's explanation of why the event was suitable. The Church's own summary is the one in the Catechism above. The logic is close to the question people ask about the Jordan, which we take up in [[/blog/why-was-jesus-baptized/|why Jesus was baptized if he had no sin]]. For the sin itself, see [[/blog/what-is-original-sin-catholic/|what original sin is]].",
      ],
      list: [
        "To show that his human body was real, against later errors that denied it.",
        "To show his approval of a rite that God himself had instituted.",
        "To show that he descended from Abraham.",
        "To remove a reason for his own people to reject him as uncircumcised.",
        "To give an example of obedience.",
        "To accept the remedy given to sinful flesh, though he had come only in its likeness.",
        "To take on the burden of the Law and so set others free from it.",
      ],
    },
    {
      id: "baptism",
      heading: "How are circumcision and Baptism connected?",
      paragraphs: [
        `The Catechism says the circumcision of Jesus "prefigures that 'circumcision of Christ' which is Baptism" ({{${CCC_INFANCY}|no. 527}}). The phrase comes from Saint Paul, who tells Christians they have been circumcised with a circumcision "not made by hand," and goes straight on: "Buried with him in baptism: in whom also you are risen again" ({{${CBO}colossians/2/|Colossians 2:11-12}}).`,
        `Saint Thomas calls circumcision a preparation for Baptism and a figure of it. By it, people of old professed their faith and were joined to the body of believers, as the baptized are now ({{${AQUINAS_RITE}|Summa Theologiae, III, question 70, article 1}}). Saint Paul had already called Abraham's circumcision "a seal of the justice of the faith" which he had before he received it ({{${CBO}romans/4/|Romans 4:11}}).`,
        `The prophets and the Law also spoke of something deeper than the skin. Moses promised that "the Lord thy God will circumcise thy heart," so that his people might love him with all their heart and soul ({{${CBO}deuteronomy/30/|Deuteronomy 30:6}}). Baptism is the sacrament the Church calls "the gateway to life in the Spirit" ({{${CCC_BAPTISM}|Catechism, no. 1213}}), and our guide to [[/blog/catholic-baptism-explained/|what Catholic Baptism does]] goes through it step by step.`,
      ],
      table: {
        caption: "The sign given to Abraham and the sacrament given by Christ",
        headers: ["Question", "Circumcision in the Old Law", "Baptism"],
        rows: [
          ["Who receives it?", "Male children of the covenant and those joined to it", "Men and women, infants and adults"],
          ["What does it mark?", "Belonging to the people of the covenant", "Rebirth and membership in Christ and his Church"],
          ["How do they relate?", "The figure that prepared the way", "What the figure pointed to"],
        ],
      },
    },
    {
      id: "christians",
      heading: "Do Christians have to be circumcised?",
      paragraphs: [
        `No. The question split the first Christians. Some men came down from Judea teaching the brethren, "except you be circumcised after the manner of Moses, you cannot be saved" ({{${CBO}acts/15/|Acts 15:1}}). The apostles and elders met in Jerusalem. Saint Peter argued that all are saved by the grace of the Lord Jesus, and the letter sent out afterward did not require circumcision of the Gentile converts (Acts 15:11 and 15:28-29).`,
        `Saint Paul told the Galatians the same thing with force: in Christ "neither circumcision availeth any thing nor uncircumcision: but faith that worketh by Charity" ({{${CBO}galatians/5/|Galatians 5:6}}).`,
        `The Council of Florence, in the fifteenth century, taught that the ceremonies, sacrifices and sacraments of the Mosaic law, once Christ had come, "came to an end and the sacraments of the new Testament had their beginning" ({{${FLORENCE}|Council of Florence, decree of union with the Copts}}). This does not make the Old Law worthless. The Catechism calls it "a preparation for the Gospel" ({{${CCC_OLD_LAW}|Catechism, no. 1964}}), and its moral precepts are summed up in the Ten Commandments (no. 1962).`,
      ],
    },
    {
      id: "feast",
      heading: "What happened to the feast of the Circumcision of the Lord?",
      paragraphs: [
        `For many centuries January 1 carried that name in the Latin Church. The {{${FEAST_HISTORY}|Catholic Encyclopedia article on the feast}} records that the Council of Tours prescribed a Mass of the Circumcision in 567, while Rome at first kept the day simply as the octave of Christmas. The later Roman Missal joined the two titles, the Circumcision of the Lord and the Octave of the Nativity.`,
        `The reform of the calendar in 1969 names the day the Solemnity of Mary, Mother of God, and says it also recalls the conferral of the holy Name of Jesus ({{${NORMS}|General Norms for the Liturgical Year, no. 35}}). Saint Paul VI explained that the solemnity returns to an ancient usage of the city of Rome and honors Mary's part in the mystery of salvation ({{${MARIALIS}|Marialis Cultus, no. 5}}).`,
        `The title changed, and the Gospel still tells of the circumcision. You will hear it on Friday, January 1, 2027. That day is a holy day of obligation in the United States, since the precept is lifted only when January 1 falls on a Saturday or a Monday ({{${CANON_1246}|U.S. norm for canon 1246}}). Times, prayers and customs are in our [[/blog/mary-mother-of-god-prayer-feast-guide/|guide to the Solemnity of Mary, Mother of God]], and the doctrine behind the title is explained under [[/blog/mary-mother-of-god-catholic-dogma/|why Mary is called Mother of God]].`,
      ],
    },
    {
      id: "live-it",
      heading: "What can the circumcision of Jesus teach a family today?",
      paragraphs: [
        `Mary and Joseph kept what God had asked of them, at the time it was asked. Saint Thomas draws the same lesson: we imitate Christ here by fulfilling what is binding on us in our own day. For a Catholic household at the start of a year, that can be very concrete.`,
        `Forty days after Christmas the Church returns to these parents keeping the Law at the [[/blog/presentation-of-the-lord-prayer-catholic-guide/|Presentation of the Lord]], where the old Simeon takes the Child in his arms and sings the [[/blog/nunc-dimittis-canticle-of-simeon/|Nunc Dimittis]].`,
      ],
      list: [
        "Read Luke 2:15-21 aloud before Mass on January 1.",
        "Find the date of each person's Baptism and write it on the new calendar.",
        `If a child is waiting for Baptism, speak with your parish and read about [[/blog/catholic-baptism-preparation-guide/|preparing for a baby's Baptism]].`,
        `Say the name of Jesus with care, and pray the {{${CBO_LITANY}|Litany of the Holy Name of Jesus on Catholic Bible Online}} together.`,
        "Choose one duty of your faith that has slipped, such as Sunday Mass or confession, and set a day for it.",
      ],
    },
  ],
  prayerHeading: "A prayer for the eighth day of Christmas",
  prayer:
    "Lord Jesus, son of Abraham and Son of God, you were born under the Law to make us children of your Father. You shed your first blood as an infant and gave all of it on the Cross. Circumcise our hearts, so that we may love God with all our strength. Keep us faithful to the grace of our Baptism. Mary, Mother of God, and Saint Joseph, pray for us. Amen.",
  related: [
    { href: "/blog/octave-of-christmas/", label: "The Octave of Christmas, day by day" },
    { href: "/blog/why-was-jesus-baptized/", label: "Why was Jesus baptized?" },
    { href: "/blog/catholic-christmas/", label: "The Catholic Christmas season" },
    { href: "/blog/epiphany/", label: "Epiphany, the next great feast" },
    { href: CBO_LITANY, label: "Litany of the Holy Name of Jesus on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "How old was Jesus when he was circumcised?",
      answer:
        "Eight days, counting the day of his birth as the first, as the Law prescribed. Luke 2:21 records it together with the giving of the name Jesus.",
    },
    {
      question: "Is January 1 still the Feast of the Circumcision?",
      answer:
        "In the current Roman calendar January 1 is the Solemnity of Mary, Mother of God, the octave day of Christmas. The day also recalls the naming of Jesus, and the Gospel still mentions the circumcision.",
    },
    {
      question: "Who circumcised Jesus?",
      answer:
        "The Gospel does not say. Luke records that the eighth day came and the child received the name Jesus, without naming the person who performed the rite or the place.",
    },
    {
      question: "Did the circumcision replace or foreshadow Baptism?",
      answer:
        "It foreshadowed it. The Catechism, no. 527, teaches that this sign prefigures the circumcision of Christ, which is Baptism.",
    },
    {
      question: "Why does the Church care that Jesus was Jewish?",
      answer:
        "Because the Son of God truly became man within the people of the covenant. The Catechism sees in his circumcision his entry into Abraham's descendants and his submission to the Law.",
    },
  ],
};

export default guide;
