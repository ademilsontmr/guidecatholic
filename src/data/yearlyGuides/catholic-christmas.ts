import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_HOME = "https://catholicbibleonline.com";

const guide: LiturgicalFeastGuide = {
  slug: "catholic-christmas",
  dateModified: "2026-12-16",
  title: "Catholic Christmas 2026: Date, Mass Obligation and When It Ends",
  h1: "Catholic Christmas 2026: Friday, December 25",
  description: "Christmas 2026 is Friday, December 25, a Holy Day of Obligation. Christmas Eve Mass counts, meat is allowed, and the season lasts until January 10, 2027.",
  keywords: "catholic christmas 2026, christmas mass 2026, christmas holy day of obligation, midnight mass, christmas octave, christmas season catholic, december 25 2026 friday meat",
  readTime: "8 min",
  crumb: "Catholic Christmas",
  category: "Liturgy & Worship",
  lede: "Christmas is the solemnity of the Nativity of the Lord, and for the Church it is a season, not a single morning. In 2026 it falls on a Friday, after a full four weeks of Advent.",
  answer: "Christmas Day is Friday, December 25, 2026, a Holy Day of Obligation. Any Mass of Christmas fulfills it, including the Vigil Mass on the evening of December 24 and Midnight Mass. Because Christmas is a solemnity, Friday abstinence from meat does not apply. The octave runs to Friday, January 1, 2027, also a Holy Day of Obligation, and the season ends with the Baptism of the Lord on Sunday, January 10, 2027.",
  facts: [
    { label: "Date", value: "Friday, December 25, 2026" },
    { label: "Obligation", value: "Yes; any Mass of Christmas from the evening of December 24" },
    { label: "Friday abstinence", value: "Does not apply: Christmas is a solemnity (canon 1251)" },
    { label: "Season ends", value: "Baptism of the Lord, Sunday, January 10, 2027" },
  ],
  timeline: [
    { when: "Sunday, November 29, 2026", what: "First Sunday of Advent. The new liturgical year begins." },
    { when: "December 17–23", what: "The O Antiphons, the great Advent antiphons of the Magnificat at Evening Prayer." },
    { when: "Thursday, December 24", what: "Christmas Eve. Vigil Mass in the evening; Mass during the Night, often at midnight." },
    { when: "Friday, December 25", what: "Christmas Day. Masses at Dawn and during the Day." },
    { when: "Sunday, December 27", what: "The Holy Family of Jesus, Mary, and Joseph." },
    { when: "Friday, January 1, 2027", what: "Mary, the Holy Mother of God, the octave day. Holy Day of Obligation (it is not a Saturday or Monday)." },
    { when: "Sunday, January 3, 2027", what: "Epiphany, transferred to Sunday in the United States." },
    { when: "Sunday, January 10, 2027", what: "Baptism of the Lord. The Christmas season ends." },
  ],
  sections: [
    {
      id: "what-christmas-celebrates",
      heading: "What Christmas celebrates",
      paragraphs: [
        "Christmas proclaims the Incarnation: the eternal Son of God, true God, became true man, born of the Virgin Mary at Bethlehem (Catechism 456–483). In the Creed on Christmas, everyone kneels at the words \"and by the Holy Spirit was incarnate of the Virgin Mary, and became man,\" as on the Annunciation (General Instruction of the Roman Missal 137).",
        "The feast is not only about a baby in a manger. The Gospel of the Mass during the Day is John's Prologue: \"the Word became flesh.\" The child is the Creator who entered his creation to save it. Every carol, crib, and gift is supposed to point there.",
      ],
    },
    {
      id: "four-masses",
      heading: "The four Masses of Christmas",
      paragraphs: [
        "The Roman Missal gives four distinct Masses, each with its own readings. Priests may celebrate up to three on Christmas. Any one of them fulfills the obligation.",
      ],
      table: {
        caption: "Christmas Masses and their Gospels",
        headers: ["Mass", "When", "Gospel"],
        rows: [
          ["Vigil Mass", "Evening of December 24", `{{${CBO}matthew/1/|Matthew 1}}: the genealogy and Joseph's dream`],
          ["Mass during the Night", "Traditionally midnight", `{{${CBO}luke/2/|Luke 2}}: the birth and the angels`],
          ["Mass at Dawn", "Early morning, December 25", "Luke 2: the shepherds go to Bethlehem"],
          ["Mass during the Day", "Morning or midday, December 25", `{{${CBO}john/1/|John 1}}: the Word became flesh`],
        ],
      },
      callout: {
        label: "Midnight is a custom, not a rule",
        text: "Midnight Mass is a cherished tradition. Families with small children may choose the Vigil Mass instead; it is a full Mass of Christmas. In many parishes the Christmas Proclamation from the Roman Martyrology is sung before the Mass during the Night.",
      },
    },
    {
      id: "obligation-and-friday",
      heading: "Obligation, Friday abstinence, and New Year's Day",
      paragraphs: [
        "Christmas is always a Holy Day of Obligation, whatever the weekday. Evening Masses on December 24 count. In 2026 the feast is a Friday, and canon 1251 is clear: Friday abstinence does not bind when a solemnity falls on a Friday. A Christmas ham or roast is fine.",
        "The octave day, Mary, Mother of God, falls on Friday, January 1, 2027. Because it is not a Saturday or Monday, it remains a U.S. Holy Day of Obligation in 2027, and, being a solemnity, it also lifts Friday abstinence. Plan two Masses into the week: Christmas and New Year's Day. The [[/blog/christmas-mass-near-me/|Christmas Mass near me guide]] helps with times.",
      ],
    },
    {
      id: "readings",
      heading: "Scripture of the Nativity",
      paragraphs: [
        "The first readings of the Christmas Masses come from Isaiah, the prophet of the child born for us. Reading them at home before or after Mass is the best preparation.",
      ],
      list: [
        `{{${CBO}isaiah/9/|Isaiah 9}}: "The people who walked in darkness have seen a great light."`,
        `{{${CBO}isaiah/62/|Isaiah 62}}: Jerusalem's new name, "My Delight."`,
        `{{${CBO}isaiah/52/|Isaiah 52}}: "How beautiful upon the mountains are the feet of him who brings good news."`,
        `{{${CBO}titus/2/|Titus 2}}: "The grace of God has appeared."`,
        `{{${CBO}hebrews/1/|Hebrews 1}}: God has spoken to us through his Son.`,
      ],
    },
    {
      id: "why-december-25",
      heading: "Why December 25?",
      paragraphs: [
        "The earliest Roman witness to a December 25 Nativity is the calendar known as the Chronograph of 354, which reflects practice around 336. Scholars propose two main explanations. One connects the date to the Roman winter festival of the Unconquered Sun, which Christians reinterpreted with Christ as the true light. The other, the calculation theory, links it to an early belief that Christ was conceived on March 25, the same date as his death, which puts his birth nine months later.",
        "Neither theory changes the faith: the Church celebrates the fact of the Incarnation, not a birth certificate. Eastern Churches that keep the Julian calendar celebrate the same December 25, which currently falls on January 7 of the civil calendar.",
      ],
    },
    {
      id: "season",
      heading: "The octave and the Christmas season",
      paragraphs: [
        "Christmas has an octave: eight days kept as one feast, from December 25 to January 1, with the Gloria every day. The feasts of Saint Stephen (December 26), Saint John (December 27), and the Holy Innocents (December 28) fall inside it. The season continues through Epiphany to the Baptism of the Lord.",
        "That is why Catholic homes keep the tree and the crib up past New Year's. A common custom is to leave them until Epiphany or the Baptism of the Lord; an older custom keeps the crib until the Presentation on February 2 ([[/blog/when-do-catholics-take-down-christmas-tree/|which date to choose]]). Taking everything down on December 26 misses the season the Church just began.",
      ],
    },
    {
      id: "customs",
      heading: "The crib and Catholic customs",
      paragraphs: [
        "Saint Francis of Assisi staged a living Nativity at Greccio in 1223, and the Christmas crib spread from that night. A family can bless its crib, place the figure of the Child on Christmas Eve, and add the Magi at Epiphany.",
        "Other customs are local, not required: the Polish Wigilia meal, the Italian [[/blog/feast-of-the-seven-fishes/|Feast of the Seven Fishes]] on Christmas Eve, Las Posadas in Mexican communities, and the Christmas novena, such as the [[/blog/st-andrew-christmas-novena/|St. Andrew Christmas novena]]. Each is a way to keep Christ at the center, and none replaces Mass.",
        "The most widespread of these is the Christmas Novena, nine days of prayer from December 16 to Christmas Eve. The Holy See's Directory on Popular Piety and the Liturgy (n. 103) recommends it as a way of living the last days of Advent, in harmony with the O Antiphons of December 17 to 23. Pray it with the {{https://catholicbibleonline.com/novenas/christmas-advent/|Christmas Novena on Catholic Bible Online}}, which has the prayers for each day, or follow our [[/blog/christmas-novena/|Christmas Novena guide]].",
      ],
    },
    {
      id: "how-to-prepare",
      heading: "How to prepare well",
      paragraphs: [
        "The best Christmas is prepared in Advent. The [[/blog/complete-catholic-advent-guide/|complete Advent guide]] gives a plan for all four weeks.",
      ],
      list: [
        "Go to confession during Advent; parishes add penance services before Christmas.",
        "Choose your Christmas Mass early and arrive at least twenty minutes ahead.",
        "Read Luke 2 aloud at home on Christmas Eve.",
        "Mark January 1, 2027 for Mass as well.",
        `Keep reading through the octave at {{${CBO_HOME}|Catholic Bible Online}}.`,
      ],
    },
  ],
  prayer: "Lord Jesus, Word made flesh, born for us at Bethlehem, receive our Christmas worship and our unfinished lives. Give peace to our homes, light to those in darkness, and keep us near Mary and Joseph all through this season. Amen.",
  related: [
    { href: "/blog/christmas-novena/", label: "The Christmas Novena (December 16–24)" },
    { href: "/blog/12-days-of-christmas/", label: "The 12 Days of Christmas" },
    { href: "/blog/christmas-day/", label: "Christmas Day: the Nativity, hour by hour" },
    { href: "/blog/christmas-tree/", label: "The Christmas tree" },
    { href: "/blog/christmas-lights/", label: "Christmas lights" },
    { href: "/blog/christmas-gifts/", label: "Christmas gifts" },
    { href: "/blog/christmas-ideas/", label: "Catholic Christmas ideas" },
    { href: "/blog/christmas-mass-near-me/", label: "How to find Christmas Mass near you" },
    { href: "/blog/advent/", label: "Advent: calendar, wreath, and how to prepare" },
    { href: "/blog/complete-catholic-advent-guide/", label: "The complete Catholic Advent guide" },
    { href: "/blog/when-does-advent-begin/", label: "When Advent begins" },
    { href: "/blog/st-andrew-christmas-novena/", label: "The St. Andrew Christmas novena" },
    { href: "/blog/three-wise-men/", label: "The Magi and the Star of Bethlehem" },
    { href: "/blog/liturgical-seasons-guide/", label: "The liturgical seasons explained" },
  ],
  faqs: [
    { question: "When is Christmas in 2026?", answer: "Friday, December 25, 2026." },
    { question: "Is Christmas a Holy Day of Obligation?", answer: "Yes, every year. Any Mass of Christmas fulfills it, from the evening of December 24 onward." },
    { question: "Can Catholics eat meat on Christmas 2026, a Friday?", answer: "Yes. Canon 1251 lifts Friday abstinence when a solemnity falls on a Friday, and Christmas is a solemnity." },
    { question: "Does Christmas Eve Mass count?", answer: "Yes. The Vigil Mass and the Mass during the Night are Masses of Christmas." },
    { question: "Is January 1, 2027 a Holy Day of Obligation?", answer: "Yes. Mary, Mother of God falls on a Friday in 2027, so the U.S. Saturday-Monday exemption does not apply." },
    { question: "When does the Christmas season end?", answer: "With the Baptism of the Lord, Sunday, January 10, 2027." },
    { question: "When is Epiphany in 2027?", answer: "In the United States it is celebrated on Sunday, January 3, 2027." },
    { question: "Why do some Christians celebrate Christmas on January 7?", answer: "Churches that use the Julian calendar keep December 25 on their calendar, which currently falls on January 7 of the civil calendar." },
  ],
};

export default guide;
