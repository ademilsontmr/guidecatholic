import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_HOME = "https://catholicbibleonline.com";

const guide: LiturgicalFeastGuide = {
  slug: "catholic-easter",
  title: "Easter 2027 (March 28): Catholic Guide to Vigil & Octave",
  h1: "Catholic Easter 2027: Sunday, March 28",
  description: "Easter is March 28, 2027. Holy Week dates, the four parts of the Easter Vigil, the Gospels, the octave to Divine Mercy Sunday, and the Easter duty.",
  keywords: "easter 2027, when is easter 2027, catholic easter march 28 2027, easter vigil 2027, holy week 2027, easter octave, divine mercy sunday 2027, orthodox easter 2027",
  readTime: "8 min",
  crumb: "Catholic Easter",
  category: "Liturgy & Worship",
  lede: "Easter is the feast of the Resurrection and the center of the whole liturgical year. In 2027 it comes early, on March 28, with the Vigil the night before.",
  answer: "Easter Sunday is March 28, 2027. The Paschal Triduum runs from the evening of Holy Thursday, March 25, through Good Friday (March 26) and the Easter Vigil on the night of Saturday, March 27. The octave ends on Divine Mercy Sunday, April 4, and the Easter season lasts fifty days, to Pentecost on May 16, 2027. Easter Sunday Mass fulfills the Sunday obligation.",
  facts: [
    { label: "Easter Sunday", value: "March 28, 2027" },
    { label: "Easter Vigil", value: "Saturday night, March 27, after nightfall" },
    { label: "Octave ends", value: "Divine Mercy Sunday, April 4, 2027" },
    { label: "Season ends", value: "Pentecost, May 16, 2027" },
  ],
  timeline: [
    { when: "Sunday, March 21", what: "Palm Sunday of the Passion of the Lord." },
    { when: "Thursday, March 25", what: "Holy Thursday: Chrism Mass (often earlier in the week) and the evening Mass of the Lord's Supper. Lent ends; the Triduum begins." },
    { when: "Friday, March 26", what: "Good Friday: Celebration of the Lord's Passion. Fast and abstinence." },
    { when: "Saturday night, March 27", what: "The Easter Vigil, the mother of all vigils." },
    { when: "Sunday, March 28", what: "Easter Sunday of the Resurrection of the Lord." },
    { when: "Sunday, April 4", what: "Second Sunday of Easter, Divine Mercy Sunday, end of the octave." },
    { when: "Monday, April 5", what: "The Annunciation, moved from March 25 because that day fell on Holy Thursday." },
    { when: "Sunday, May 16", what: "Pentecost. The Easter season ends." },
  ],
  sections: [
    {
      id: "the-resurrection",
      heading: "What Easter proclaims",
      paragraphs: [
        "The Church's faith stands on one event: Jesus of Nazareth, crucified and buried, rose bodily from the dead on the third day (Catechism 638–658). Saint Paul says it bluntly in {{https://catholicbibleonline.com/bible/1-corinthians/15/|1 Corinthians 15}}: if Christ has not been raised, our faith is in vain. Easter is not a spring festival with a religious theme. It is the reason Christians exist.",
        "That is why Sunday itself is a weekly Easter, and why the Easter season lasts fifty days. The Alleluia, silent through Lent, returns at the Vigil and does not stop until Pentecost.",
      ],
    },
    {
      id: "triduum",
      heading: "Holy Week and the Paschal Triduum 2027",
      paragraphs: [
        "The Triduum, \"three days,\" is one celebration in three movements: the Lord's Supper, his Passion, and his Resurrection. It begins with the evening Mass on Holy Thursday and ends with Evening Prayer on Easter Sunday. The [[/blog/what-is-holy-week-catholic/|Holy Week guide]] covers each day in detail, and the [[/blog/palm-sunday-catholic-guide/|Palm Sunday guide]] opens the week.",
      ],
      table: {
        caption: "Holy Week 2027",
        headers: ["Date", "Liturgy", "Discipline"],
        rows: [
          ["Sunday, March 21", "Palm Sunday: procession and Passion reading", "Sunday obligation"],
          ["Thursday, March 25", "Mass of the Lord's Supper; washing of feet; altar of repose", "Not an obligation"],
          ["Friday, March 26", "Celebration of the Lord's Passion; no Mass anywhere", "Fast (18–59) and abstinence (14+)"],
          ["Saturday, March 27", "No Mass by day; Easter Vigil after nightfall", "Paschal fast encouraged until the Vigil"],
          ["Sunday, March 28", "Easter Sunday Masses", "Sunday obligation"],
        ],
      },
    },
    {
      id: "easter-vigil",
      heading: "The four parts of the Easter Vigil",
      paragraphs: [
        "The Roman Missal calls the Vigil \"the greatest and most noble of all solemnities.\" It must begin after nightfall and end before dawn. It has four parts.",
      ],
      list: [
        "The Service of Light: a new fire is blessed outside, the Paschal candle is lit, the church fills with candlelight, and the deacon or cantor sings the Exsultet.",
        `The Liturgy of the Word: up to seven Old Testament readings, from creation to the prophets, then the Gloria with bells, the epistle from {{${CBO}romans/6/|Romans 6}}, and the solemn Alleluia before the Gospel.`,
        "The Baptismal Liturgy: the Litany of the Saints, the blessing of water, baptism and confirmation of the elect, and the renewal of baptismal promises by everyone.",
        "The Liturgy of the Eucharist: the newly baptized receive Holy Communion for the first time.",
      ],
      callout: {
        label: "Does the Vigil count for Easter Sunday?",
        text: "Yes. The Easter Vigil is the first Mass of Easter and fulfills the Sunday obligation. It is long, often two to three hours, and worth attending at least once; see [[/blog/easter-vigil/|what to expect at the Easter Vigil]].",
      },
    },
    {
      id: "readings",
      heading: "The Easter Gospels",
      paragraphs: [
        "Each Gospel tells the Resurrection differently. At Easter Sunday Mass the Church reads John's account of the empty tomb, and the obligatory sequence Victimae paschali laudes is sung before the Alleluia; its text and the other Easter prayers are in our guide to [[/blog/easter-prayers/|Catholic Easter prayers]].",
      ],
      list: [
        `{{${CBO}john/20/|John 20}}: Mary Magdalene, Peter, and the beloved disciple at the empty tomb.`,
        `{{${CBO}mark/16/|Mark 16}}: the young man in white, "He has been raised; he is not here."`,
        `{{${CBO}matthew/28/|Matthew 28}}: the earthquake, the angel, and the great commission.`,
        `{{${CBO}luke/24/|Luke 24}}: the road to Emmaus and the breaking of the bread.`,
      ],
    },
    {
      id: "date",
      heading: "How the date of Easter is set",
      paragraphs: [
        "Easter falls on the first Sunday after the ecclesiastical full moon on or after March 21, the fixed date the Church uses for the spring equinox. The rule descends from the Council of Nicaea's effort in 325 to unify the date. Western Easter can fall anywhere from March 22 to April 25; March 28 is early.",
        "Orthodox Churches calculate with the Julian calendar, so their Pascha often differs. In 2027 Orthodox Christians celebrate Pascha on May 2. Ash Wednesday, Ascension, Pentecost, and Corpus Christi all move with Easter.",
      ],
    },
    {
      id: "octave-and-season",
      heading: "The octave and the fifty days",
      paragraphs: [
        "The eight days from Easter Sunday to the Second Sunday of Easter are celebrated as one long Easter day: the Gloria is sung daily, and the dismissal adds a double Alleluia. The octave closes on Divine Mercy Sunday, April 4, 2027, the title John Paul II gave that Sunday in 2000; see the [[/blog/divine-mercy-chaplet/|Divine Mercy Chaplet]] page.",
        "Because March 25, 2027 was Holy Thursday, the Annunciation moves to Monday, April 5, the first free day after the octave. The Easter season continues through the [[/blog/catholic-feast-days/ascension/|Ascension]] (Thursday, May 6, transferred to Sunday, May 9, in most U.S. provinces) to Pentecost, May 16. During those weeks the [[/blog/regina-caeli-prayer/|Regina Caeli]] replaces the Angelus.",
      ],
    },
    {
      id: "easter-duty",
      heading: "The Easter duty",
      paragraphs: [
        "Canon 920 requires every Catholic who has made First Communion to receive Holy Communion at least once a year, during the Easter season unless a just cause moves it. In the United States the period runs from the First Sunday of Lent to Trinity Sunday, which in 2027 means February 14 to May 23.",
        "Canon 989 requires confession at least once a year for anyone conscious of grave sin, and Communion must be received in a state of grace. Lent and Easter are the natural time for both. See [[/blog/how-to-go-to-confession/|how to go to confession]] and [[/blog/who-can-receive-holy-communion/|who can receive Holy Communion]].",
      ],
    },
    {
      id: "how-to-keep",
      heading: "How to keep Easter at home",
      paragraphs: [
        "Easter food and Easter eggs are good customs; eggs were once forbidden during the Lenten fast, so they became a sign of the feast. Keep the center in place.",
      ],
      list: [
        "Attend the Vigil or an Easter Sunday Mass, and bring holy water home from the newly blessed font.",
        "Have your Easter food blessed; many Polish and Ukrainian parishes bless baskets on Holy Saturday.",
        "Pray the Regina Caeli at noon for the fifty days.",
        "Read one Resurrection Gospel each day of the octave.",
        `Keep {{${CBO_HOME}|Catholic Bible Online}} open for the Acts of the Apostles, read at weekday Masses all season.`,
      ],
    },
  ],
  prayer: "Risen Lord Jesus, you broke the power of death and came out of the tomb. Raise our hearts with you this Easter, renew the grace of our baptism, and send us out to tell the world that you live. Alleluia. Amen.",
  related: [
    { href: "/blog/what-is-holy-week-catholic/", label: "Holy Week" },
    { href: "/blog/easter-vigil/", label: "The Easter Vigil" },
    { href: "/blog/easter-prayers/", label: "Easter prayers" },
    { href: "/blog/easter-mass-times/", label: "Easter Mass times" },
    { href: "/blog/ash-wednesday/", label: "Ash Wednesday" },
    { href: "/blog/pentecost-sunday/", label: "Pentecost" },
    { href: "/blog/regina-caeli-prayer/", label: "The Regina Caeli for Eastertide" },
    { href: "/blog/divine-mercy-chaplet/", label: "The Divine Mercy Chaplet" },
  ],
  faqs: [
    { question: "When is Easter in 2027?", answer: "Sunday, March 28, 2027." },
    { question: "When is the Easter Vigil in 2027?", answer: "On the night of Saturday, March 27, 2027, beginning after nightfall." },
    { question: "Does the Easter Vigil fulfill the Sunday obligation?", answer: "Yes. It is the first Mass of Easter." },
    { question: "When is Good Friday 2027?", answer: "Friday, March 26, 2027, a day of fasting and abstinence." },
    { question: "When is Orthodox Easter in 2027?", answer: "Orthodox Churches celebrate Pascha on May 2, 2027." },
    { question: "How is the date of Easter calculated?", answer: "It is the first Sunday after the ecclesiastical full moon on or after March 21." },
    { question: "When is the Annunciation in 2027?", answer: "Moved to Monday, April 5, 2027, because March 25 falls on Holy Thursday." },
    { question: "How long does the Easter season last?", answer: "Fifty days, from Easter Sunday to Pentecost, May 16, 2027." },
  ],
};

export default guide;
