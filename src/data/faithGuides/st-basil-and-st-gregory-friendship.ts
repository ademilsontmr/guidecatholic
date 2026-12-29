import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const ORATION = "https://www.newadvent.org/fathers/310243.htm";
const ON_SPIRIT = "https://www.newadvent.org/fathers/3203.htm";
const BASIL_1 = "https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070704.html";
const BASIL_2 = "https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070801.html";
const GREGORY_1 = "https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070808.html";
const GREGORY_2 = "https://www.vatican.va/content/benedict-xvi/en/audiences/2007/documents/hf_ben-xvi_aud_20070822.html";
const CCC_245 = "https://www.vatican.va/archive/ENG0015/__P17.HTM";
const CCC_684 = "https://www.vatican.va/archive/ENG0015/__P1Y.HTM";
const CCC_957 = "https://www.vatican.va/archive/ENG0015/__P2B.HTM";
const CCC_1829 = "https://www.vatican.va/archive/ENG0015/__P66.HTM";
const CCC_2347 = "https://www.vatican.va/archive/ENG0015/__P85.HTM";
const OFFICE = "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=1510";
const MASS = "https://bible.usccb.org/bible/readings/010227.cfm";
const GLORY_BE = "https://catholicbibleonline.com/prayers/glory-be/";

const guide: LiturgicalFeastGuide = {
  slug: "st-basil-and-st-gregory-friendship",
  title: "St. Basil and St. Gregory: A Friendship That Led to God",
  h1: "The Friendship of St. Basil and St. Gregory Nazianzen",
  description:
    "How St. Basil and St. Gregory Nazianzen became friends in Athens, weathered a quarrel and defended the Holy Spirit. Their shared memorial is January 2.",
  keywords:
    "st basil and st gregory friendship, basil and gregory nazianzen, january 2 saint catholic, catholic saints who were friends, one soul in two bodies, catholic teaching on friendship, st basil holy spirit, cappadocian fathers",
  readTime: "8 min",
  datePublished: "2026-12-29",
  crumb: "Basil and Gregory",
  category: "Saints & Intercession",
  lede:
    "Two students from the same region met again far from home, shared a house and dreamed of giving their lives to God. Both became bishops, both are Doctors of the Church, and the calendar keeps them on one day. Their story also holds a wound that one of them never quite forgot.",
  answer:
    "The friendship of St. Basil and St. Gregory Nazianzen grew while they studied in Athens in the fourth century. Gregory remembered it as one soul in two bodies, a bond aimed at holiness. It survived separation and a painful quarrel, and both men went on to defend the faith in the Trinity. The Church honors them together on January 2.",
  facts: [
    { label: "Memorial", value: "January 2 (a Saturday in 2027)" },
    { label: "Born", value: "Both around the year 330, linked to Cappadocia, in present-day Turkey" },
    { label: "Died", value: "Basil in 379, Gregory in 390" },
    { label: "Main source on the friendship", value: "Gregory's funeral oration for Basil (Oration 43)" },
  ],
  timelineHeading: "Two lives side by side",
  timeline: [
    { when: "About 330", what: "Basil and Gregory are born. They first become friends as students at Caesarea in Cappadocia." },
    { when: "Student years", what: "They meet again in Athens, where the friendship deepens into a shared way of life." },
    { when: "370", what: "Basil becomes bishop of Caesarea." },
    { when: "371", what: "Basil wants Gregory as bishop of Sasima, against Gregory's wishes." },
    { when: "379", what: "Basil dies. Around this time Gregory is called to lead the small community in Constantinople that holds to the Council of Nicaea." },
    { when: "381", what: "Gregory presides for a time at the First Council of Constantinople." },
    { when: "390", what: "Gregory dies after years of prayer and writing near Nazianzus." },
  ],
  sections: [
    {
      id: "how-they-became-friends",
      heading: "How did St. Basil and St. Gregory become friends?",
      paragraphs: [
        `Gregory tells the story himself. Athens had a rough custom for new students: older ones mocked them and marched them in procession to the baths. Gregory admired the seriousness of the young man from home and persuaded the others to spare him. "This was the prelude of our friendship," he wrote ({{${ORATION}|Oration 43, 16 and 17}}).`,
        "The next test came quickly. Some students, envious of the newcomer, tried to trap Basil in debate. Gregory at first joined their side out of loyalty to Athens. Once he saw what they were really doing, he changed over and helped Basil win. He calls what followed a blaze of friendship.",
        `Soon they shared lodging, meals and one goal. Pope Benedict XVI quoted Gregory's memory of those years: their contest was "not who was first but who allowed the other to be first," and it seemed "we had one soul in two bodies" ({{${GREGORY_1}|General Audience of August 8, 2007}}).`,
        "Think of how unusual that rivalry is. Two gifted students in the same subjects had every reason to compare marks and reputations. They chose to push each other forward.",
      ],
    },
    {
      id: "what-made-it-holy",
      heading: "What made their friendship holy?",
      paragraphs: [
        `Gregory says they knew two roads in Athens: one led to the churches and their teachers, the other to the professors of secular learning. Feasts, theaters and banquets they left to others. Their great name, he writes, was "to be and to be called Christians" ({{${ORATION}|Oration 43, 21}}).`,
        `He also explains why the bond lasted. Attraction that rests on what fades will fade with it, while "love which is godly and under restraint" has a stable object and so holds people closer the more they see its beauty (section 19). They advanced, he says, under the influence of God's grace and their own affection together.`,
        `This did not mean running from study. Basil later urged young people to read the Greek and Latin classics as bees visit flowers, taking what is good and true and leaving the rest ({{${BASIL_2}|Benedict XVI on St. Basil}}). Students who want a saint beside them at exam time can also read about the [[/blog/patron-saint-of-students/|patron saints of students]].`,
        `Part of Gregory's account is read at the [[/blog/liturgy-of-the-hours-guide/|Liturgy of the Hours]] on January 2, under the heading {{${OFFICE}|"Two bodies, but a single spirit"}}.`,
      ],
    },
    {
      id: "church-teaching-on-friendship",
      heading: "What does the Catholic Church teach about friendship?",
      paragraphs: [
        `Friendship is part of the Church's moral teaching. The Catechism, no. 2347, says that chastity "blossoms in friendship," that friendship is a great good for all, between persons of the same or opposite sex, and that {{${CCC_2347}|it leads to spiritual communion}}. It places this inside the call to follow Christ, who has chosen us as his friends.`,
        `The root is charity, the love of God and neighbor that God himself gives. The Catechism, no. 1829, lists among the fruits of charity joy, peace and mercy, and says it {{${CCC_1829}|"is friendship and communion"}}. At the Last Supper the Lord told his Apostles, "I have called you friends," after speaking of the man who lays down his life for them ({{${CBO}john/15/|John 15:13-15}}).`,
        `Scripture had already praised such a bond. "A faithful friend is the medicine of life and immortality," says {{${CBO}sirach/6/|Sirach 6:16}}, and it adds that those who fear the Lord will find one. The soul of Jonathan was knit with the soul of David ({{${CBO}1-samuel/18/|1 Samuel 18:1}}). More passages are gathered in our [[/blog/bible-verses-about-friendship/|Bible verses about friendship]].`,
      ],
      table: {
        caption: "Three marks of their friendship you can practice",
        headers: ["Mark", "In Basil and Gregory", "For you this week"],
        rows: [
          ["A shared aim", "To be and to be called Christians", "Go to Mass or pray with a friend"],
          ["Honor without envy", "Each let the other be first", "Praise a friend's gift to someone else"],
          ["Truth with patience", "Gregory named his hurt and still praised Basil", "Speak plainly about one old grievance, kindly"],
        ],
      },
    },
    {
      id: "quarrel",
      heading: "Did St. Basil and St. Gregory ever quarrel?",
      paragraphs: [
        `Yes. In 371 Basil, by then bishop of Caesarea, wanted his friend as bishop of Sasima, a strategically important place. Gregory did not want it, and in the end he never took possession of the see ({{${GREGORY_1}|Benedict XVI}}).`,
        `Years later, while praising Basil after his death, Gregory still said he could not approve of this one act. He called it a change in how Basil treated him, "a cause of pain which even time has not obliterated" ({{${ORATION}|Oration 43, 59}}). In the same passage he defends his friend: Basil put his duty to God first, and his regard for friendship was not lessened.`,
        "Saints can disappoint each other. Gregory did not pretend that nothing had happened, and he did not let that one injury rewrite the whole story. If you carry a grievance against someone you love, you have company in heaven. Honesty and gratitude can live in the same sentence.",
      ],
      callout: {
        label: "Holiness is not the absence of hurt",
        text: "The Church keeps these two on the same day, with the quarrel on the record. A strained friendship is not by that fact a failed one.",
      },
    },
    {
      id: "holy-spirit",
      heading: "What did St. Basil and St. Gregory teach about the Holy Spirit?",
      paragraphs: [
        `Their century argued about whether the Son and the Spirit are truly God. Basil answered those who denied the divinity of the Spirit, holding that he must be glorified with the Father and the Son ({{${BASIL_1}|Benedict XVI on St. Basil}}). The argument reached his own altar. While praying with the people he used two forms of the doxology, and some accused him of introducing new and contradictory words. His book {{${ON_SPIRIT}|On the Holy Spirit}} is his reply. In chapter 7 he says the Church recognizes both forms and rejects neither.`,
        `Gregory preached in Constantinople, from a little church, the five Theological Orations that earned him the title "the Theologian." The Catechism, no. 684, quotes him on how God revealed himself step by step: the Old Testament proclaimed the Father clearly and the Son more obscurely, the New revealed the Son and {{${CCC_684}|gave a glimpse of the Spirit's divinity}}, and now the Spirit dwells among us and grants a clearer vision.`,
        `In 381, two years after Basil's death, the Council of Constantinople confessed the Spirit as "Lord and giver of life," worshipped and glorified with the Father and the Son (Catechism, {{${CCC_245}|no. 245}}). This is dogma, the faith of the Church, and Catholics profess it on Sunday in the [[/blog/what-is-the-nicene-creed/|Nicene Creed]]. The mystery behind it is explained in our guide to [[/blog/what-is-the-holy-trinity/|the Holy Trinity]].`,
        `When you pray the {{${GLORY_BE}|Glory Be}}, you give the three Persons the same glory, the point Basil labored to protect. Our page on the [[/blog/glory-be-prayer/|meaning of the Glory Be]] goes further.`,
      ],
    },
    {
      id: "service-to-the-poor",
      heading: "Friendship that reached the poor",
      paragraphs: [
        `Basil built outside his city a set of institutions for the needy, later called the Basiliad, which Benedict XVI describes as {{${BASIL_1}|an origin of the modern hospital}}. Gregory calls it a "new city," where people with leprosy, once driven from their homes, were cared for, and where Basil greeted them as brothers (Oration 43, 63).`,
        `Gregory preached the same charity. He urged the healthy and rich to relieve the sick and poor, and whoever is glad to comfort the sad ({{${GREGORY_2}|Benedict XVI on St. Gregory}}). A friendship turned toward God does not close in on itself.`,
      ],
    },
    {
      id: "january-2",
      heading: "How to keep the January 2 memorial",
      paragraphs: [
        `In 2027 the memorial falls on Saturday, January 2, inside the Christmas season and the day before [[/blog/epiphany/|Epiphany Sunday]] in the United States. The {{${MASS}|readings at Mass}} are {{${CBO}1-john/2/|1 John 2:22-28}}, on holding fast to the Son and the Father, and John 1:19-28, where John the Baptist points away from himself. For each saint's life in brief, see [[/blog/saint-of-the-day/january-2/|the Saint of the Day for January 2]].`,
        `We do not only admire the saints. The Catechism, no. 957, teaches that {{${CCC_957}|our communion with them joins us to Christ}}, so you may ask these two to pray for your friendships. At the end of his oration Gregory did something like it: he asked Basil to look upon him from above, and hoped that they would one day gaze together on the Holy Trinity.`,
      ],
      list: [
        "Call or write to a friend who helped your faith, and say what you received from them.",
        "Pray a Glory Be slowly, or ask for light with the [[/blog/come-holy-spirit-prayer/|Come Holy Spirit prayer]].",
        "Offer one concrete help to someone who is sick or poor.",
        "Choose one friend and agree to pray for each other through the [[/blog/catholic-new-year/|new year]].",
      ],
    },
  ],
  prayerHeading: "A prayer for holy friendship",
  prayer:
    "Lord Jesus, you called your disciples friends and gave your life for them. Give us friends who lead us toward you, and make us that kind of friend. Take away envy, teach us to be glad at another's gifts, and heal what we have wounded in each other. Saint Basil and Saint Gregory, pray for us, that we may love the truth, serve the poor and give glory to the Father, the Son and the Holy Spirit. Amen.",
  related: [
    { href: "/blog/saint-of-the-day/january-2/", label: "Saint of the Day, January 2" },
    { href: "/blog/bible-verses-about-friendship/", label: "Bible verses about friendship" },
    { href: "/blog/glory-be-prayer/", label: "The Glory Be prayer" },
    { href: "/blog/what-is-the-holy-trinity/", label: "What is the Holy Trinity?" },
    { href: GLORY_BE, label: "Pray the Glory Be on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "Why are St. Basil and St. Gregory celebrated on the same day?",
      answer:
        "The Roman calendar honors them in one memorial on January 2 as bishops and Doctors of the Church. They were close friends, and both taught and defended the faith in the Trinity during the fourth century.",
    },
    {
      question: "Who said they were one soul in two bodies?",
      answer:
        "Gregory Nazianzen, speaking of himself and Basil as students. Pope Benedict XVI quoted the line from Gregory's Oration 43 in his General Audience of August 8, 2007.",
    },
    {
      question: "Is St. Gregory Nazianzen the same as St. Gregory of Nyssa?",
      answer:
        "No. Gregory of Nyssa was Basil's brother and also a great theologian. Gregory Nazianzen, called the Theologian, was Basil's friend from their student days, and he is the Gregory honored on January 2.",
    },
    {
      question: "Is January 2 a holy day of obligation?",
      answer:
        "No. It is a memorial. Catholics are welcome at Mass that day but are not bound to attend. The next day, Epiphany Sunday in the United States, carries the usual Sunday obligation.",
    },
  ],
};

export default guide;
