import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";

const guide: LiturgicalFeastGuide = {
  slug: "pentecost-sunday",
  title: "Pentecost 2027 (May 16): Catholic Meaning & Customs",
  h1: "Pentecost Sunday 2027: May 16",
  description: "Pentecost is Sunday, May 16, 2027. Vigil and Mass readings, the Veni Sancte Spiritus, the seven gifts, the first novena, and the end of Eastertide.",
  keywords: "pentecost 2027, when is pentecost 2027, pentecost sunday may 16 2027, catholic pentecost meaning, seven gifts of the holy spirit, pentecost novena, veni sancte spiritus, mary mother of the church 2027",
  readTime: "7 min",
  crumb: "Pentecost Sunday",
  dateModified: "2026-12-08",
  category: "Liturgy & Worship",
  lede: "Fifty days after Easter, the Church celebrates the gift of the Holy Spirit to the apostles in Jerusalem. In 2027 Pentecost is May 16, and it closes the Easter season.",
  answer: "Pentecost Sunday is May 16, 2027, fifty days after Easter (March 28). It celebrates the descent of the Holy Spirit on the apostles and Mary, told in Acts 2, and the beginning of the Church's mission. The vestments are red, and the sequence Veni Sancte Spiritus is sung. The Easter season ends that day, and Ordinary Time resumes on Monday with the memorial of Mary, Mother of the Church.",
  facts: [
    { label: "Date", value: "Sunday, May 16, 2027" },
    { label: "Vigil", value: "Saturday evening, May 15, 2027" },
    { label: "Color", value: "Red" },
    { label: "Day after", value: "Mary, Mother of the Church, Monday, May 17, 2027" },
  ],
  timeline: [
    { when: "Sunday, March 28", what: "Easter Sunday." },
    { when: "Thursday, May 6", what: "[[/blog/catholic-feast-days/ascension/|Ascension Thursday]]; most U.S. provinces transfer it to Sunday, May 9." },
    { when: "May 7–15", what: "The nine days of prayer before Pentecost, the pattern of every novena." },
    { when: "Saturday, May 15", what: "Vigil of Pentecost, with an optional extended form of readings." },
    { when: "Sunday, May 16", what: "Pentecost. The Easter season ends." },
    { when: "Monday, May 17", what: "Mary, Mother of the Church; Ordinary Time resumes." },
    { when: "Sunday, May 23", what: "The Most Holy Trinity." },
    { when: "Sunday, May 30", what: "Corpus Christi in the United States." },
  ],
  sections: [
    {
      id: "what-pentecost-is",
      heading: "What Pentecost celebrates",
      paragraphs: [
        "Pentecost is the fulfillment of Easter. The risen Christ, ascended to the Father, sends the Holy Spirit, the third Person of the Trinity, upon the apostles gathered with Mary (Catechism 731–741). The Spirit comes with wind and tongues of fire, and Peter, who had denied Jesus, preaches in public. Three thousand are baptized that day.",
        "The phrase \"birthday of the Church\" is a popular way to say it. More exactly, the Church born from Christ's side on the Cross is manifested to the world and sent on mission at Pentecost. Every confirmation, ordination, and act of witness depends on that gift.",
      ],
    },
    {
      id: "jewish-roots",
      heading: "The Jewish feast of Weeks",
      paragraphs: [
        "Pentecost comes from the Greek for \"fiftieth.\" It was already a Jewish pilgrimage feast, Shavuot, the feast of Weeks, celebrated fifty days after Passover. It began as a harvest feast and came to commemorate the giving of the Law at Sinai.",
        "That is why Jerusalem was full of Jews \"from every nation under heaven\" when the Spirit came. The Law written on stone at Sinai is now written on hearts, as Ezekiel and Jeremiah promised, and the scattering of tongues at Babel is reversed when every nation hears the apostles in its own language.",
      ],
    },
    {
      id: "readings",
      heading: "The readings: Vigil and Mass during the Day",
      paragraphs: [
        "The Vigil Mass on Saturday evening may use an extended form with four Old Testament readings, like a small Easter Vigil. The Mass during the Day centers on Acts 2.",
      ],
      table: {
        caption: "Pentecost readings",
        headers: ["Mass", "Readings"],
        rows: [
          ["Vigil (extended form)", `Babel ({{${CBO}genesis/11/|Genesis 11}}); Sinai (Exodus 19); the dry bones ({{${CBO}ezekiel/37/|Ezekiel 37}}); "I will pour out my spirit" ({{${CBO}joel/3/|Joel 3}}); Romans 8; John 7`],
          ["Mass during the Day", `{{${CBO}acts/2/|Acts 2}}; {{${CBO}psalms/104/|Psalm 104}}, "Lord, send out your Spirit"; 1 Corinthians 12 or {{${CBO}galatians/5/|Galatians 5}}; {{${CBO}john/20/|John 20}} or {{${CBO}john/15/|John 15}}–16`],
        ],
      },
      callout: {
        label: "The Golden Sequence",
        text: "The sequence Veni Sancte Spiritus, \"Come, Holy Spirit,\" is required at the Mass of Pentecost day, sung or recited before the Gospel Alleluia. Only Easter and Pentecost have an obligatory sequence.",
      },
    },
    {
      id: "first-novena",
      heading: "The first novena",
      paragraphs: [
        "Between the Ascension and Pentecost, the apostles \"devoted themselves with one accord to prayer, together with some women, and Mary the mother of Jesus\" ({{https://catholicbibleonline.com/bible/acts/1/|Acts 1}}). Those nine days are the model for every novena in Catholic practice.",
        "Many parishes and families pray a [[/blog/catholic-feast-days/pentecost-novena/|Novena to the Holy Spirit]] from the Friday after Ascension Thursday to the Saturday before Pentecost, May 7 to 15 in 2027. The point is not a technique for obtaining favors; the [[/blog/novenas-explained/|novenas explained]] page covers what a novena is and is not.",
      ],
    },
    {
      id: "gifts-and-fruits",
      heading: "The seven gifts and the fruits of the Spirit",
      paragraphs: [
        "The Catechism (1830–1832) lists seven gifts of the Holy Spirit, drawn from Isaiah 11 as read in the Greek and Latin tradition, and the fruits of the Spirit, drawn from Galatians 5.",
      ],
      list: [
        `The seven gifts, from {{${CBO}isaiah/11/|Isaiah 11}}: wisdom, understanding, counsel, fortitude, knowledge, piety, and fear of the Lord.`,
        `The twelve fruits, from {{${CBO}galatians/5/|Galatians 5}} in the Latin tradition: charity, joy, peace, patience, kindness, goodness, generosity, gentleness, faithfulness, modesty, self-control, and chastity.`,
        "The gifts are received in baptism and strengthened in confirmation; see the [[/blog/catholic-confirmation-guide/|confirmation guide]].",
      ],
    },
    {
      id: "end-of-easter",
      heading: "The end of the Easter season",
      paragraphs: [
        "Pentecost is the last day of the fifty days. After it, the Paschal candle is moved from the sanctuary to the baptismal font, where it is lit at baptisms and funerals. The [[/blog/regina-caeli-prayer/|Regina Caeli]] gives way to the [[/blog/how-to-pray-the-angelus/|Angelus]], and the double Alleluia at the dismissal stops.",
        "The old octave of Pentecost was removed in the 1969 calendar reform. In its place, Pope Francis in 2018 added the memorial of the Blessed Virgin Mary, Mother of the Church, on the Monday after Pentecost, which in 2027 is May 17.",
      ],
    },
    {
      id: "how-to-keep",
      heading: "How to keep Pentecost",
      paragraphs: [
        "Pentecost always falls on a Sunday, so the Sunday obligation already applies.",
      ],
      list: [
        "Wear red to Mass if your parish invites it.",
        "Pray the Veni Sancte Spiritus or the [[/blog/veni-creator-spiritus/|Veni Creator Spiritus]] as a family. Singing the Veni Creator publicly on Pentecost carries a plenary indulgence under the usual conditions.",
        "Pray for those preparing for confirmation, and renew your own baptismal promises.",
        "Pick one gift of the Spirit and ask for it daily until Corpus Christi.",
        "Read Acts 2 aloud; it is the Church's founding story.",
      ],
    },
  ],
  prayer: "Come, Holy Spirit, fill the hearts of your faithful and kindle in them the fire of your love. On this Pentecost, renew your Church, give us courage to speak of Christ, and make us one in faith and charity. Amen.",
  related: [
    { href: "/blog/what-is-pentecost-catholic/", label: "What is Pentecost? Catholic explainer" },
    { href: "/blog/veni-creator-spiritus/", label: "Veni Creator Spiritus: Latin and English" },
    { href: "/blog/catholic-feast-days/pentecost-novena/", label: "Novena to the Holy Spirit" },
    { href: "/blog/ascension-of-jesus/", label: "The Ascension of Jesus" },
    { href: "/blog/catholic-easter/", label: "Catholic Easter" },
    { href: "/blog/corpus-christi-usa/", label: "Corpus Christi in the USA" },
    { href: "/blog/catholic-confirmation-guide/", label: "The sacrament of confirmation" },
    { href: "/blog/what-is-the-holy-trinity/", label: "The Holy Trinity explained" },
  ],
  faqs: [
    { question: "When is Pentecost in 2027?", answer: "Sunday, May 16, 2027." },
    { question: "How is the date of Pentecost determined?", answer: "It is fifty days after Easter, counting Easter Sunday. With Easter on March 28, 2027, Pentecost is May 16." },
    { question: "Is Pentecost a Holy Day of Obligation?", answer: "It always falls on a Sunday, so the Sunday obligation applies." },
    { question: "What color is worn on Pentecost?", answer: "Red, for the tongues of fire and the love of the Holy Spirit." },
    { question: "Does a Saturday evening Mass count for Pentecost?", answer: "Yes. The Vigil Mass of Pentecost on Saturday evening fulfills the obligation." },
    { question: "What are the seven gifts of the Holy Spirit?", answer: "Wisdom, understanding, counsel, fortitude, knowledge, piety, and fear of the Lord." },
    { question: "When does the Easter season end?", answer: "On Pentecost Sunday. Ordinary Time resumes the next day." },
    { question: "What feast follows Pentecost?", answer: "Mary, Mother of the Church, on Monday, May 17, 2027; then Trinity Sunday, May 23." },
  ],
};

export default guide;
