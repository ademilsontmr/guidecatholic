import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NOVENA = "https://catholicbibleonline.com/novenas/divine-infant-jesus/";
const CBO_CHRISTMAS_NOVENA = "https://catholicbibleonline.com/novenas/christmas-advent/";

const day = (n: number, label: string) => `{{${CBO_NOVENA}day-${n}/|${label}}}`;

const guide: LiturgicalFeastGuide = {
  slug: "divine-infant-jesus-novena",
  title: "Divine Infant Jesus Novena 2026 (December 16–24): The Novena of Trust, Day by Day",
  h1: "Divine Infant Jesus Novena",
  description:
    "The Novena of Trust to the Divine Infant Jesus is prayed from December 16 to 24 (2026: Wednesday to Thursday). How it is prayed, the nine days and their Scripture, \"Divine Infant Jesus, bless us\" seven times, the Divino Niño of Bogotá and the Infant of Prague, and where to pray it each day.",
  keywords:
    "divine infant jesus novena, novena to the divine infant jesus, novena of trust to the child jesus, divino niño novena, novena al niño jesus, child jesus novena december 16, divine infant jesus bless us, infant jesus novena 2026, novena to baby jesus",
  readTime: "8 min",
  datePublished: "2026-12-17",
  crumb: "Divine Infant Jesus Novena",
  category: "Prayers & Devotions",
  lede:
    "In the last nine days before Christmas, many Catholics, especially those with roots in Colombia and Latin America, turn to the Child Jesus with a short prayer of trust. The Divine Infant Jesus Novena asks for one grace, places it \"in his blessed hands,\" and ends each day with the same simple words: \"Divine Infant Jesus, bless us.\" Here is how it is prayed, what each of the nine days meditates on, and how it relates to the Divino Niño of Bogotá, the Infant of Prague and the Christmas novenas of the same days.",
  answer: `The Divine Infant Jesus Novena, also called the Novena of Trust to the Child Jesus, is a nine-day prayer to the Child Jesus, most often prayed from December 16 to December 24, before Christmas; in 2026 it runs from Wednesday, December 16, to Thursday, December 24. Each day you read a short Scripture passage on the childhood of Jesus, pray the Prayer of Trust in four stanzas (each followed by an Our Father, a Hail Mary or a Glory Be), name the favor you are asking for, and say seven times, "Divine Infant Jesus, bless us." The prayer began in Spanish ("Niño amable de mi vida") and is loved in Colombia, where devotion to the Divino Niño fills churches every week. You can pray it day by day with the {{${CBO_NOVENA}|Divine Infant Jesus Novena on Catholic Bible Online}}.`,
  facts: [
    { label: "2026 dates", value: "Wednesday, December 16 – Thursday, December 24" },
    { label: "Also prayed", value: "Any time of urgent need; many pray it from the 17th to the 25th of any month" },
    { label: "Core prayer", value: "The Prayer of Trust: four stanzas, each followed by an Our Father, Hail Mary or Glory Be" },
    { label: "Closing words", value: "\"Divine Infant Jesus, bless us,\" said seven times" },
    { label: "Roots", value: "A Spanish prayer (\"Niño amable de mi vida\") loved in Colombia and Latin America" },
    { label: "Pray it on", value: "Catholic Bible Online, day by day, with Scripture and a meditation" },
  ],
  timelineHeading: "Devotion to the Child Jesus through the centuries",
  timeline: [
    { when: "Bethlehem", what: "The eternal Son of God is born as a child, laid in a manger, and adored by shepherds and Magi (Luke 2; Matthew 2)." },
    { when: "1223", what: "St. Francis of Assisi celebrates Christmas at Greccio with a manger, an ox and a donkey, helping Christians to see and love the poverty of the newborn Christ." },
    { when: "1600s", what: "In France, the Venerable Margaret of the Blessed Sacrament, a Carmelite of Beaune, spreads devotion to the Holy Childhood of Jesus." },
    { when: "1628", what: "A statue of the Child Jesus from Spain is given to the Discalced Carmelites of Our Lady of Victory in Prague: the Infant of Prague, venerated ever since." },
    { when: "1935", what: "The Salesian priest Juan del Rizzo arrives in the 20 de Julio neighborhood of Bogotá and begins the devotion to the Divino Niño, which grows into one of the most visited shrines in Colombia." },
    { when: "Today", what: "The Novena of Trust is prayed in homes and parishes, above all from December 16 to 24, and whenever a family faces an urgent need." },
  ],
  sections: [
    {
      id: "how",
      heading: "How to pray the Divine Infant Jesus Novena",
      paragraphs: [
        "The novena takes about ten minutes a day. It is the same every day except for the Scripture and meditation, which follow the childhood of Jesus from Isaiah's promise to his life in Nazareth.",
      ],
      list: [
        "Make the Sign of the Cross and pray an opening prayer, offering the day to the Child Jesus.",
        "Read the day's Scripture passage and meditation, and pray its short prayer.",
        "Pray the Prayer of Trust slowly, pausing after the first stanza for an Our Father, after the second for a Hail Mary, and after the third for a Glory Be.",
        "After the fourth stanza, name the favor you are asking for.",
        "Say seven times: \"Divine Infant Jesus, bless us.\"",
        "Do a small practice for the day: a kindness, a sacrifice, a visit to the crib.",
      ],
      callout: {
        label: "Pray it today",
        text: `The {{${CBO_NOVENA}|Divine Infant Jesus Novena on Catholic Bible Online}} has every day ready to pray: the opening prayer, the Scripture from the Douay-Rheims Bible, a meditation, the full Prayer of Trust and the practice of the day. Start with ${day(1, "Day 1: A Child Is Born to Us")}.`,
      },
    },
    {
      id: "prayer-of-trust",
      heading: "The Prayer of Trust",
      paragraphs: [
        "The Prayer of Trust is four short stanzas addressed to the Child Jesus. The first places our need in his hands:",
        "\"Lovable Child of my life, comfort of every Christian, the grace I need so much I place in your blessed hands.\"",
        "The second entrusts him with all our sorrows and asks for peace and rest. The third admits that we do not deserve his love but trusts that we will not come to him in vain, \"for you are the Son of God.\" The fourth recalls that no one who has called on him has ever been left without help, and, \"humble and sorry for my sins, full of love and of hope,\" asks for the favor.",
        `The English is Catholic Bible Online's own rendering of the Spanish prayer that begins \"Niño amable de mi vida.\" The {{${CBO_NOVENA}|full text of the Prayer of Trust}} is on the novena page, with the pauses for the Our Father, Hail Mary and Glory Be marked.`,
      ],
      callout: {
        label: "Why \"bless us\" seven times?",
        text: "It is the custom that came down with the prayer. Seven is the biblical number of fullness, and repeating a short invocation lets the heart rest in trust. What matters is not the count but praying with faith and love.",
      },
    },
    {
      id: "nine-days",
      heading: "The nine days and their Scripture",
      paragraphs: [
        "Each day of the novena meditates on one moment of the childhood of Jesus, so that by Christmas Eve you have walked from the prophecy of his birth to the Gospel call to become like little children.",
      ],
      table: {
        caption: "Divine Infant Jesus Novena 2026: day by day",
        headers: ["Day", "Date (2026)", "Theme (pray on Catholic Bible Online)", "Scripture"],
        rows: [
          ["1", "Wed, Dec 16", day(1, "A Child Is Born to Us"), `{{${CBO}isaiah/9/|Isaiah 9:6}}`],
          ["2", "Thu, Dec 17", day(2, "You Shall Call His Name Jesus"), `{{${CBO}luke/1/|Luke 1:31–32}}`],
          ["3", "Fri, Dec 18", day(3, "The Road to Bethlehem"), `{{${CBO}luke/2/|Luke 2:4–5}}`],
          ["4", "Sat, Dec 19", day(4, "No Room at the Inn"), `{{${CBO}luke/2/|Luke 2:6–7}}`],
          ["5", "Sun, Dec 20", day(5, "Good News for the Shepherds"), `{{${CBO}luke/2/|Luke 2:10–12}}`],
          ["6", "Mon, Dec 21", day(6, "The Wise Men Adore the Child"), `{{${CBO}matthew/2/|Matthew 2:10–11}}`],
          ["7", "Tue, Dec 22", day(7, "A Light for All Nations"), `{{${CBO}luke/2/|Luke 2:28–32}}`],
          ["8", "Wed, Dec 23", day(8, "The Child of Nazareth"), `{{${CBO}luke/2/|Luke 2:51–52}}`],
          ["9", "Thu, Dec 24", day(9, "Become Like Little Children"), `{{${CBO}matthew/18/|Matthew 18:3–4}}`],
        ],
      },
      callout: {
        label: "Verse numbers",
        text: "Catholic Bible Online uses the Douay-Rheims Bible, where Isaiah's \"For a child is born to us\" is Isaiah 9:6. In the New American Bible used at Mass in the United States, the same verse is Isaiah 9:5.",
      },
    },
    {
      id: "divino-nino",
      heading: "The Divino Niño of Bogotá and the Infant of Prague",
      paragraphs: [
        "Two images of the Child Jesus are often confused, and both are connected with this novena.",
        "The Infant of Prague is a small statue of the Child Jesus, crowned and robed as a king, holding a globe and raising his hand in blessing. It came from Spain and was given in 1628 to the Discalced Carmelites of the Church of Our Lady of Victory in Prague, where it is still venerated. Its devotion has its own prayers, including a well-known nine-hour novena.",
        "The Divino Niño (Divine Child) is the image venerated in the 20 de Julio neighborhood of Bogotá. The Salesian priest Juan del Rizzo, who had a great devotion to the Infant of Prague, arrived there in 1935 and began to promote devotion to the Child Jesus among the poor families of the area. The image he chose shows the Child standing in a simple pink tunic, arms open wide, without the crown and globe of Prague. Today the Sanctuary of the Divino Niño draws crowds every Sunday, and the image is found in homes across Colombia.",
        "The Novena of Trust belongs to this Latin American devotion to the Divino Niño, but it can be prayed before any image of the Child Jesus, or before the empty manger of your nativity scene in the days before Christmas.",
      ],
    },
    {
      id: "why-child",
      heading: "Why pray to Jesus as a child",
      paragraphs: [
        `Christ is not a child anymore; he is risen and reigns in glory. But everything he lived on earth remains a mystery we can enter, and his childhood is one of them (Catechism, 525–526). The Son of God chose to begin as a baby who depended completely on Mary and Joseph. A child can be approached by anyone, and that is the point: no one needs to be afraid of God who comes as an infant.`,
        `The Gospel also turns it around. Jesus tells his disciples that unless they \"become as little children\" they will not enter the kingdom of heaven ({{${CBO}matthew/18/|Matthew 18:3}}). Praying to the Divine Child is a school of that littleness: simple trust, honest need, and confidence that the Father hears.`,
        `This is the spirit St. Francis wanted to make visible at Greccio, and it is the spirit of the {{${CBO}luke/2/|shepherds in Luke 2}}, the first to come to the manger. For the meaning of the crib, see [[/blog/christmas-eve-prayer-vigil-creche-guide/|Christmas Eve prayer and the crib]] and [[/blog/prayer-to-baby-jesus-nativity-catholic-guide/|prayers to Baby Jesus]].`,
      ],
    },
    {
      id: "with-other-novenas",
      heading: "Praying it with the other Christmas novenas",
      paragraphs: [
        `December 16 to 24 is the season of novenas. The {{${CBO_CHRISTMAS_NOVENA}|Christmas Novena}} follows the O Antiphons and the Advent prophecies (see our [[/blog/christmas-novena/|Christmas novena guide]]), and Colombian families pray the [[/blog/novena-de-aguinaldos/|Novena de Aguinaldos]] every evening. The Divine Infant Jesus Novena is short enough to pray alongside either one: many families pray the Prayer of Trust at the end of the Aguinaldos, or in the morning before work and school.`,
        "If you began the St. Andrew Christmas Novena on November 30, you can keep it too; see the [[/blog/st-andrew-christmas-novena-2026/|St. Andrew Christmas Novena]]. Choose what your family can sustain: one novena prayed with love is better than three rushed.",
      ],
    },
    {
      id: "late",
      heading: "If you start late, or pray it at another time",
      paragraphs: [
        "If you discover the novena after December 16, begin today. You can pray two days together to finish by Christmas Eve, or simply pray all nine days and finish during the Christmas season, which lasts until the Baptism of the Lord in January.",
        "Outside Advent, the Novena of Trust is prayed whenever a family faces an urgent need: an illness, a job, a child in trouble. Many devotees of the Child Jesus pray it from the 17th to the 25th of any month, honoring the day of his birth. Like every novena, it is not a formula that obliges God, but persevering, trusting prayer (see [[/blog/novenas-explained/|novenas explained]]).",
      ],
    },
  ],
  prayerHeading: "A prayer to the Divine Child",
  prayer:
    "Divine Child Jesus, you became small for love of us and let yourself be held by Mary and Joseph. I come to you with the trust of a child. Into your blessed hands I place the grace I need, my sorrows, and the people I love. Make me little, humble and trusting, so that I may welcome you at Christmas and never be far from you. Divine Infant Jesus, bless us. Amen.",
  related: [
    { href: "/blog/novena-de-aguinaldos/", label: "Novena de Aguinaldos in English (December 16–24)" },
    { href: "/blog/christmas-novena/", label: "The Christmas novena (December 16–24)" },
    { href: "/blog/how-to-pray-the-christmas-novena/", label: "How to pray the Christmas Novena" },
    { href: "/blog/prayer-to-baby-jesus-nativity-catholic-guide/", label: "Prayers to Baby Jesus" },
    { href: "/blog/st-andrew-christmas-novena-2026/", label: "St. Andrew Christmas Novena" },
    { href: "/blog/christmas-eve-prayer-vigil-creche-guide/", label: "Christmas Eve prayer and the crib" },
  ],
  faqs: [
    {
      question: "When is the Divine Infant Jesus Novena prayed in 2026?",
      answer:
        "Most often in the nine days before Christmas: from Wednesday, December 16, to Thursday, December 24, 2026. It can also be prayed at any time of year for an urgent need.",
    },
    {
      question: "How do you pray the Novena of Trust to the Divine Infant Jesus?",
      answer:
        "Each day, read the Scripture and meditation, then pray the four stanzas of the Prayer of Trust, followed in turn by an Our Father, a Hail Mary and a Glory Be. After the last stanza, name your favor and say seven times, \"Divine Infant Jesus, bless us.\"",
    },
    {
      question: "Where can I pray the Divine Infant Jesus Novena online?",
      answer:
        "On Catholic Bible Online, which has a page for each of the nine days with the opening prayer, the Scripture, a meditation, the full Prayer of Trust and a practice for the day.",
    },
    {
      question: "Is the Divine Infant Jesus Novena the same as the Infant of Prague novena?",
      answer:
        "No. Both honor the Child Jesus, but they are different prayers. The Infant of Prague is a statue venerated in Prague since 1628, with its own prayers, including a nine-hour novena. The Novena of Trust is tied to the devotion to the Divino Niño in Colombia and Latin America.",
    },
    {
      question: "Is it the same as the Novena de Aguinaldos?",
      answer:
        "No. The Novena de Aguinaldos is a longer Colombian Christmas novena with its own prayers, considerations and sung gozos. Both are prayed from December 16 to 24, and many families pray the Prayer of Trust as well.",
    },
    {
      question: "What is the Divino Niño?",
      answer:
        "An image of the Child Jesus in a pink tunic with open arms, venerated in the 20 de Julio neighborhood of Bogotá, Colombia. The devotion was begun there in 1935 by the Salesian priest Juan del Rizzo.",
    },
    {
      question: "What if I miss a day?",
      answer: "Pray the missed day together with the next one, or continue and add a day at the end. A novena is persevering prayer, not a formula that fails if a day is skipped.",
    },
  ],
};

export default guide;
