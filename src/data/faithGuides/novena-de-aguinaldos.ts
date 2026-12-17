import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_DIVINE_INFANT = "https://catholicbibleonline.com/novenas/divine-infant-jesus/";
const CBO_CHRISTMAS_NOVENA = "https://catholicbibleonline.com/novenas/christmas-advent/";
const CBO_AGUINALDOS = "https://catholicbibleonline.com/novenas/novena-de-aguinaldos/";

const day = (n: number, label: string) => `{{${CBO_AGUINALDOS}day-${n}/|${label}}}`;

const guide: LiturgicalFeastGuide = {
  slug: "novena-de-aguinaldos",
  title: "Novena de Aguinaldos in English (December 16–24, 2026): The Colombian Christmas Novena, Explained",
  h1: "Novena de Aguinaldos in English",
  description:
    "The Novena de Aguinaldos is the Christmas novena of Colombia, prayed at home from December 16 to 24 (2026: Wednesday to Thursday). Where it comes from, the order of each night, the prayers explained in English, the gozos, the customs, and how to pray it in English.",
  keywords:
    "novena de aguinaldos in english, novena de aguinaldos, novena de navidad en ingles, colombian christmas novena, 9 day christmas novena, novena de navidad, novena al niño dios, gozos novena, christmas novena december 16, novena de aguinaldos 2026",
  readTime: "10 min",
  datePublished: "2026-12-17",
  crumb: "Novena de Aguinaldos",
  category: "Prayers & Devotions",
  lede:
    "Every year from December 16 to 24, Colombian families gather in living rooms, parish halls and offices to pray the Novena de Aguinaldos, sing villancicos and share buñuelos and natilla. Families in Ecuador, Venezuela and the Colombian communities of the United States keep it too. Many children and grandchildren now pray more easily in English than in Spanish, which is why so many people search for \"the novena de navidad in English.\" Here is what the novena is, where it comes from, what each part of the night means, and how to pray it in English without losing its spirit.",
  answer: `The Novena de Aguinaldos (also called the Novena de Navidad or Novena al Niño Dios) is a nine-night Christmas novena from Colombia, prayed from December 16 to December 24; in 2026 it runs from Wednesday, December 16, to Thursday, December 24. Each night follows the same order: the prayer for every day, the consideration of the day, prayers to the Virgin Mary and to St. Joseph, the sung gozos ("Come to our souls, come, do not delay so long"), and the prayer to the Child Jesus, followed by villancicos. It was written in the eighteenth century by Fray Fernando de Jesús Larrea, a Franciscan from Quito, and revised in the late nineteenth century by Mother María Ignacia (Bertilda Samper Acosta) in Bogotá. Its gozos echo the {{${CBO}isaiah/11/|messianic titles of Isaiah}} sung in the [[/blog/o-antiphons-advent-prayer-guide/|O Antiphons]]. You can pray every night with the full text in Spanish and English on the {{${CBO_AGUINALDOS}|Novena de Aguinaldos on Catholic Bible Online}}.`,
  facts: [
    { label: "2026 dates", value: "Wednesday, December 16 – Thursday, December 24" },
    { label: "Other names", value: "Novena de Navidad, Novena al Niño Dios, Christmas novena" },
    { label: "Where", value: "Colombia above all; also Ecuador, Venezuela and Colombian families abroad" },
    { label: "Written by", value: "Fray Fernando de Jesús Larrea, OFM (18th century)" },
    { label: "Revised by", value: "Mother María Ignacia (Bertilda Samper Acosta), who added the gozos" },
    { label: "Prayed", value: "At home or in community, usually in the evening, often with a different host each night" },
  ],
  timelineHeading: "How the novena came to be",
  timeline: [
    { when: "1700", what: "Fernando de Jesús Larrea is born in Quito. He becomes a Franciscan friar and preaches in what are now Ecuador and Colombia." },
    { when: "18th century", what: "At the request of María Clemencia Caycedo, founder of the Colegio de La Enseñanza in Bogotá, Fray Fernando writes a novena for the nine days before Christmas. Sources disagree on when it was first printed." },
    { when: "1773", what: "Fray Fernando dies in Cali." },
    { when: "1886", what: "Bertilda Samper Acosta, a Colombian writer, enters the Monastery-School of La Enseñanza in Bogotá and takes the name María Ignacia." },
    { when: "Late 1800s", what: "Mother María Ignacia revises the language of the novena and adds the gozos. Her version, approved by the Archbishop of Bogotá, becomes the text most families use today." },
    { when: "Today", what: "Families, schools, parishes and workplaces pray it every night from December 16 to 24, and editions are printed every year, some with newly written considerations." },
  ],
  sections: [
    {
      id: "what",
      heading: "What the Novena de Aguinaldos is",
      paragraphs: [
        "A novena is nine days of prayer, modeled on the apostles who prayed with Mary for nine days between the Ascension and Pentecost (see [[/blog/novenas-explained/|novenas explained]]). The Novena de Aguinaldos is a novena of preparation: it ends on Christmas Eve, so that the family arrives at the birth of Christ having walked toward it together for nine nights.",
        "The word aguinaldo means a Christmas gift or bonus. In Colombia the novena became so tied to the season that its name and the gifts, games and sweets of the nine nights grew up together. But at its heart it is a prayer to the Child Jesus, asking him to be born again in our souls, and a meditation on the mystery of the Incarnation.",
        "It is not a liturgical rite of the Church, like the Mass or the Liturgy of the Hours. It is a devotion: a family prayer that lay people lead, read and sing themselves. That is part of its strength. Children read the considerations, grandparents lead the prayers, and everyone sings.",
      ],
      callout: {
        label: "Is it the same as the \"Christmas Novena\"?",
        text: `Not exactly. In English, \"Christmas Novena\" usually means a novena from December 16 to 24 built on the O Antiphons, like the {{${CBO_CHRISTMAS_NOVENA}|Christmas Novena on Catholic Bible Online}} and our [[/blog/christmas-novena/|Christmas novena guide]]. The Novena de Aguinaldos is a different text with its own prayers, but it falls on the same nine days and shares the same longing: \"Come, Lord Jesus.\"`,
      },
    },
    {
      id: "order",
      heading: "The order of each night",
      paragraphs: [
        "Most editions follow the same order every night. Only the consideration changes from day to day; everything else is repeated, which is why children learn it by heart.",
      ],
      table: {
        caption: "The parts of the Novena de Aguinaldos, in order",
        headers: ["Part", "Spanish name", "What it does"],
        rows: [
          ["1. Prayer for every day", "Oración para todos los días", "Thanks God the Father for giving his Son, and offers the nine days in preparation for his birth."],
          ["2. Consideration of the day", "Consideración del día", "A short meditation read aloud; it changes each night."],
          ["3. Prayer to the Virgin Mary", "Oración a la Santísima Virgen", "Asks Mary to prepare our souls for the birth of her Son."],
          ["4. Prayer to St. Joseph", "Oración a San José", "Thanks God for Joseph and asks his help to welcome the Child."],
          ["5. The gozos", "Gozos o aspiraciones", "Short sung stanzas calling Christ to come, with the refrain \"Ven a nuestras almas.\""],
          ["6. Prayer to the Child Jesus", "Oración al Niño Jesús", "Presents our petitions through the merits of his childhood."],
          ["7. Villancicos", "Villancicos", "Christmas carols, often with instruments, and then food and celebration."],
        ],
      },
      callout: {
        label: "Small differences between editions",
        text: "Some booklets place the prayer to the Child Jesus before the gozos, and many families add an Our Father, Hail Mary and Glory Be at points along the way. Follow the booklet your family or parish uses; the order above is the most common.",
      },
    },
    {
      id: "prayers-in-english",
      heading: "The prayers, explained in English",
      paragraphs: [
        "Below is what each fixed prayer says, in our own plain English rendering of the traditional Spanish text. Use it to understand the prayers or to pray along in English.",
        "The prayer for every day opens: \"Most kind God of infinite charity, you loved us so much that you gave us your Son as the greatest pledge of your love, so that, made man in the womb of a virgin, he might be born in a manger for our salvation.\" It goes on to thank God in the name of all people and to offer him the nine days, asking that the Child may be born in our hearts.",
        "The prayer to the Virgin begins: \"Sovereign Mary, because of your great virtues, and above all your humility, God himself chose you to be his mother.\" It asks her to prepare the soul of everyone praying the novena for the birth of her Son.",
        "The prayer to St. Joseph begins: \"Most holy Joseph, spouse of Mary and foster father of Jesus,\" thanks God for choosing him for so great a mission, and asks, for the love he had for the Divine Child, that we may receive him well.",
        "The prayer to the Child Jesus recalls a promise associated with the Venerable Margaret of the Blessed Sacrament, a seventeenth-century French Carmelite devoted to the Holy Childhood: \"Whatever you wish to ask, ask it through the merits of my childhood, and nothing will be refused you.\" Trusting that word, the family presents its petitions to the Child.",
      ],
    },
    {
      id: "gozos",
      heading: "The gozos: the O Antiphons in song",
      paragraphs: [
        "The gozos, added by Mother María Ignacia, are the most joyful part of the night: short stanzas sung by everyone, often with maracas, tambourines and guitars. Their refrain is a plea: \"Ven a nuestras almas, ven, no tardes tanto,\" \"Come to our souls, come, do not delay so long.\" Many families sing it as \"Ven, ven, ven...\"",
        `Look closely and you will find the O Antiphons inside them. The stanzas call on Christ as Adonai who gave the Law to Moses, as the radiant light of the East, as King of the nations and as Emmanuel: the same titles the Church sings at Evening Prayer from December 17 to 23 in the [[/blog/o-antiphons-advent-prayer-guide/|O Antiphons]], from [[/blog/o-sapientia-o-wisdom-antiphon/|O Sapientia]] to [[/blog/o-emmanuel-antiphon/|O Emmanuel]]. They come from the prophets, above all {{${CBO}isaiah/11/|Isaiah 11}}, {{${CBO}isaiah/7/|Isaiah 7:14}} and {{${CBO}isaiah/9/|Isaiah 9}}.`,
        "That makes the gozos a bridge between the family novena and the prayer of the whole Church: the same longing, sung in a Colombian living room and in a monastery choir.",
      ],
    },
    {
      id: "considerations",
      heading: "The nine considerations",
      paragraphs: [
        "The consideration is the one part that changes each night. In the traditional text, the considerations walk through the mystery of Christmas step by step: the first begins with the eternal Word in the bosom of the Father, before creation, deciding out of love to become man; the following nights meditate on his hidden life in Mary's womb and the journey toward Bethlehem; and the last arrives at the night of his birth.",
        "Many publishers, dioceses and schools now print editions with newly written considerations on a theme for the year, such as mercy, family or peace, while keeping the fixed prayers and the gozos. Both are legitimate; the traditional considerations are the ones most families know.",
      ],
      table: {
        caption: "Novena de Aguinaldos 2026: the nine nights",
        headers: ["Night", "Date (2026)", "Consideration (full text on Catholic Bible Online)"],
        rows: [
          ["Day 1", "Wednesday, December 16", day(1, "The Eternal Word in the Bosom of the Father")],
          ["Day 2", "Thursday, December 17", day(2, "The Annunciation: The Word Becomes Flesh")],
          ["Day 3", "Friday, December 18", day(3, "The Soul and Body of the Child Jesus")],
          ["Day 4", "Saturday, December 19", day(4, "The Child’s Prayer in His Mother’s Womb")],
          ["Day 5", "Sunday, December 20", day(5, "Mary’s Expectation")],
          ["Day 6", "Monday, December 21", day(6, "The Emperor’s Decree")],
          ["Day 7", "Tuesday, December 22", day(7, "The Journey to Bethlehem")],
          ["Day 8", "Wednesday, December 23", day(8, "No Room in Bethlehem")],
          ["Day 9", "Thursday, December 24", day(9, "The Holy Night")],
        ],
      },
      callout: {
        label: "Pray each night in Spanish and English",
        text: `Each night of the {{${CBO_AGUINALDOS}|Novena de Aguinaldos on Catholic Bible Online}} gives the whole traditional text side by side in Spanish and English: the prayer for every day, the night's consideration, the prayers to Mary and St. Joseph, the gozos and the prayer to the Child Jesus, with a Scripture passage. For a shorter prayer on the same nine days, families also pray the {{${CBO_DIVINE_INFANT}|Divine Infant Jesus Novena}} (see our [[/blog/divine-infant-jesus-novena/|guide]]).`,
      },
    },
    {
      id: "customs",
      heading: "How families keep the novena",
      list: [
        "A different home each night. Relatives, neighbors or friends take turns hosting, so that over nine nights the family visits many houses, like Mary and Joseph looking for a place to stay. Schools, parishes and offices hold their own novenas too.",
        "Around the pesebre. The novena is prayed in front of the nativity scene. The manger stays empty until Christmas Eve, when the figure of the Child is placed in it, often at midnight.",
        "Children in front. Children read the considerations and lead the gozos, and they bring the instruments: maracas, tambourines, sticks and bottle caps on a wire.",
        "Villancicos. After the prayers come Christmas carols in Spanish, sung for as long as the hosts allow.",
        "Food. Buñuelos (fried cheese dough balls) and natilla (a spiced custard) are the classic pair, with hojuelas, hot chocolate and, for adults, sabajón, an eggnog-like drink.",
      ],
    },
    {
      id: "english",
      heading: "How to pray it in English",
      paragraphs: [
        "Praying in English is not a lesser way to keep the novena. A novena is prayer, and God hears every language; what matters is praying together, with faith, for nine nights. Many bilingual families mix the two languages, and that often works best.",
      ],
      list: [
        "Keep the order. Use the same sequence every night (prayer for every day, consideration, Mary, Joseph, gozos, Child Jesus), so that children learn its rhythm.",
        "Read the fixed prayers in English, using the renderings above or an English booklet from your parish.",
        "Sing the gozos in Spanish. Even non-Spanish speakers pick up \"Ven a nuestras almas\" after a night or two, and the refrain is the heart of the novena. Explain its meaning once, then sing.",
        `Pray from a bilingual text. The {{${CBO_AGUINALDOS}|Novena de Aguinaldos on Catholic Bible Online}} sets the Spanish and English side by side, so one person can read in English while another follows in Spanish, and each night adds a Scripture passage.`,
        "Let the young lead. Ask the children or grandchildren who are more comfortable in English to read, and the grandparents to lead the gozos in Spanish.",
        "End with the carols and the food. The celebration is part of the novena, not an extra.",
      ],
    },
    {
      id: "christmas-eve",
      heading: "December 24: the last night",
      paragraphs: [
        "The ninth night falls on Christmas Eve. Many families pray it early, before going to Mass, and place the Child Jesus in the manger when they come home. In 2026 December 24 is a Thursday; see [[/blog/catholic-feast-days/christmas-midnight-mass/|Christmas Midnight Mass]] and [[/blog/christmas-mass-near-me/|Christmas Mass near me]] for the Masses of the night, and [[/blog/christmas-eve-prayer-vigil-creche-guide/|Christmas Eve prayer and the crib]] for blessing the manger.",
        "Similar traditions in other countries keep the same nine days: [[/blog/las-posadas-2026/|Las Posadas]] in Mexico and Central America, and [[/blog/simbang-gabi-2026/|Simbang Gabi]] in the Philippines.",
      ],
    },
  ],
  prayerHeading: "A prayer for the nine nights",
  prayer:
    "Lord Jesus, Child of Bethlehem, you came to us small and poor so that no one would be afraid to come near you. As our family gathers these nine nights, gather us in your love. Bless our homes and the homes we visit, the children who read and sing, the elders who taught us this novena, and all who are far from home this Christmas. Come to our souls, come, do not delay. Mary and Joseph, prepare our hearts to welcome him. Amen.",
  related: [
    { href: "/blog/divine-infant-jesus-novena/", label: "Divine Infant Jesus Novena (December 16–24)" },
    { href: "/blog/christmas-novena/", label: "The Christmas novena (December 16–24)" },
    { href: "/blog/how-to-pray-the-christmas-novena/", label: "How to pray the Christmas Novena" },
    { href: "/blog/o-antiphons-advent-prayer-guide/", label: "The O Antiphons (December 17–23)" },
    { href: "/blog/las-posadas-2026/", label: "Las Posadas" },
    { href: "/blog/simbang-gabi-2026/", label: "Simbang Gabi" },
    { href: "/blog/catholic-feast-days/christmas-midnight-mass/", label: "Christmas Midnight Mass" },
  ],
  faqs: [
    {
      question: "What is the Novena de Aguinaldos?",
      answer:
        "A Christmas novena from Colombia, prayed for nine nights from December 16 to 24 at home or in community. Each night includes a prayer for every day, a consideration, prayers to Mary and St. Joseph, the sung gozos and a prayer to the Child Jesus, followed by Christmas carols and food.",
    },
    {
      question: "When is the Novena de Aguinaldos in 2026?",
      answer: "From Wednesday, December 16, to Thursday, December 24, 2026. The last night falls on Christmas Eve.",
    },
    {
      question: "Can I pray the Novena de Aguinaldos in English?",
      answer:
        "Yes. A novena can be prayed in any language. Many families read the prayers in English and sing the gozos in Spanish. This guide explains each prayer in English, and the Novena de Aguinaldos on Catholic Bible Online gives the full text of every night in Spanish and English.",
    },
    {
      question: "Who wrote the Novena de Aguinaldos?",
      answer:
        "Fray Fernando de Jesús Larrea, a Franciscan born in Quito in 1700, wrote it in the eighteenth century at the request of María Clemencia Caycedo, founder of the Colegio de La Enseñanza in Bogotá. Mother María Ignacia (Bertilda Samper Acosta) revised it in the late nineteenth century and added the gozos.",
    },
    {
      question: "What are the gozos?",
      answer:
        "Short sung stanzas that call on Christ to come, with the refrain \"Ven a nuestras almas, ven, no tardes tanto\" (\"Come to our souls, come, do not delay so long\"). Several stanzas take up the titles of Christ from the O Antiphons, such as Adonai, light of the East, King of the nations and Emmanuel.",
    },
    {
      question: "What does \"aguinaldo\" mean?",
      answer: "A Christmas gift or bonus. The novena took the name of the season of gifts, sweets and games that grew up around these nine nights.",
    },
    {
      question: "What if we miss a night?",
      answer:
        "Pray the missed day the next night along with that night's consideration, or simply continue. A novena is not a magic formula; what matters is persevering in prayer together.",
    },
    {
      question: "Is the Novena de Aguinaldos the same as Las Posadas?",
      answer:
        "No. Both are prayed from December 16 to 24, but Las Posadas, from Mexico and Central America, reenacts Mary and Joseph's search for lodging with a procession and songs, while the Novena de Aguinaldos is a set of prayers, considerations and gozos prayed at home.",
    },
  ],
};

export default guide;
