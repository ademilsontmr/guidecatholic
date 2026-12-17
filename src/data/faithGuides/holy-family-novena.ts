import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const NOVENA = "https://catholicbibleonline.com/novenas/holy-family/";
const day = (n: number) => `${NOVENA}day-${n}/`;

const guide: LiturgicalFeastGuide = {
  slug: "holy-family-novena",
  title: "Holy Family Novena 2026 (December 17–25): Day-by-Day Guide and How to Pray It",
  h1: "The Holy Family Novena",
  description:
    "The Holy Family Novena runs from December 17 to Christmas Day, before the Feast of the Holy Family on Sunday, December 27, 2026. The nine days from Nazareth to the manger, the traditional prayers, how to pray it as a family, and the history of the feast.",
  keywords:
    "holy family novena, holy family novena 2026, novena to the holy family, jesus mary and joseph bless me prayer, feast of the holy family 2026, holy family sunday, novena for families, novena for my family, prayer to the holy family, december 17 novena",
  readTime: "9 min",
  datePublished: "2026-12-17",
  crumb: "Holy Family Novena",
  category: "Prayers & Devotions",
  lede:
    "God chose to come into the world inside a family. For nine days before Christmas, the Holy Family Novena follows Jesus, Mary and Joseph through the Gospels, from the Annunciation in Nazareth to the manger in Bethlehem, and brings your own family into their company. In 2026 it runs from Thursday, December 17, to Friday, December 25, Christmas Day, and leads to the Feast of the Holy Family on Sunday, December 27.",
  answer: `The Holy Family Novena is nine days of prayer to Jesus, Mary and Joseph, prayed from December 17 to December 25 in preparation for the Feast of the Holy Family. Each day follows one step of their story in the Gospels, from Mary's betrothal to Joseph ({{${CBO}luke/1/|Luke 1:26–27}}) to the shepherds who "found Mary and Joseph, and the infant lying in the manger" ({{${CBO}luke/2/|Luke 2:16}}). In 2026 the novena ends on Christmas Day, and the feast falls on Sunday, December 27, the Sunday within the Octave of Christmas. You can pray it day by day with the {{${NOVENA}|Holy Family Novena on Catholic Bible Online}}, which has each day's Scripture, meditation and prayers.`,
  facts: [
    { label: "2026 dates", value: "Thursday, December 17 – Friday, December 25" },
    { label: "Feast of the Holy Family", value: "Sunday, December 27, 2026" },
    { label: "Each day", value: "Opening prayer, a Gospel passage, the prayer of the day, \"Jesus, Mary, and Joseph, bless me\"" },
    { label: "Time needed", value: "About ten minutes" },
    { label: "Best prayed", value: "Together as a family, or for your family" },
    { label: "Obligation", value: "None; a devotion. The feast itself is a Sunday with the usual Mass obligation" },
  ],
  timelineHeading: "How the feast of the Holy Family grew",
  timeline: [
    { when: "1600s", what: "Devotion to the Holy Family spreads, especially in New France: Bishop François de Laval promotes it in Quebec, and confraternities of the Holy Family are founded." },
    { when: "1892", what: "Pope Leo XIII founds an association of Christian families consecrated to the Holy Family." },
    { when: "1893", what: "Leo XIII approves a feast of the Holy Family with its own Mass and Office, for the places that ask for it." },
    { when: "1921", what: "Benedict XV extends the feast to the whole Church, on the Sunday after Epiphany." },
    { when: "1969", what: "The reformed Roman calendar moves the feast to the Sunday within the Octave of Christmas, or to December 30 when there is no such Sunday." },
    { when: "2020–2021", what: "Pope Francis proclaims a Year of St. Joseph with the apostolic letter Patris Corde." },
  ],
  sections: [
    {
      id: "dates-2026",
      heading: "When to pray the Holy Family Novena in 2026",
      paragraphs: [
        "The novena always runs from December 17 to December 25, so that its nine days pass through the last week of Advent and end at the manger on Christmas Day. The feast it prepares for moves: it is kept on the Sunday within the Octave of Christmas, the Sunday between December 26 and December 31. When Christmas falls on a Sunday there is no such Sunday, and the feast is kept on Friday, December 30.",
        "In 2026 Christmas is a Friday, so the feast falls on Sunday, December 27. That leaves one day, Saturday, December 26, the feast of St. Stephen, between the end of the novena and the feast. Use it to pray the closing prayer of the novena once more, or simply to rest in Christmas with your family.",
      ],
      callout: {
        label: "Starting late?",
        text: "If you begin after December 17, start with Day 1 anyway and pray one day each day; you can pray two days together to catch up. A novena is persevering prayer, not a race against the calendar.",
      },
    },
    {
      id: "day-by-day",
      heading: "The nine days, from Nazareth to the manger",
      paragraphs: [
        "Each day of the novena takes one moment of the Holy Family's life as the Gospels tell it. Read the passage, then pray the prayer of the day on Catholic Bible Online, which follows the same plan.",
      ],
      table: {
        caption: "Holy Family Novena 2026: day by day",
        headers: ["Day", "Date (2026)", "Theme", "Scripture"],
        rows: [
          [`{{${day(1)}|Day 1}}`, "Thu, December 17", "A virgin espoused to a man named Joseph: God chooses a family", `{{${CBO}luke/1/|Luke 1:26–27}}`],
          [`{{${day(2)}|Day 2}}`, "Fri, December 18", "\"Be it done to me according to thy word\": Mary's yes", `{{${CBO}luke/1/|Luke 1:38}}`],
          [`{{${day(3)}|Day 3}}`, "Sat, December 19", "\"Joseph, being a just man\": his trial and obedience", `{{${CBO}matthew/1/|Matthew 1:19–20}}`],
          [`{{${day(4)}|Day 4}}`, "Sun, December 20", "\"He took unto him his wife\": the marriage of Mary and Joseph", `{{${CBO}matthew/1/|Matthew 1:24}}`],
          [`{{${day(5)}|Day 5}}`, "Mon, December 21", "Up from Galilee to Bethlehem: a family on the road", `{{${CBO}luke/2/|Luke 2:4–5}}`],
          [`{{${day(6)}|Day 6}}`, "Tue, December 22", "The Presentation: offering their Son to God", `{{${CBO}luke/2/|Luke 2:22}}`],
          [`{{${day(7)}|Day 7}}`, "Wed, December 23", "The flight into Egypt: the Holy Family as refugees", `{{${CBO}matthew/2/|Matthew 2:13–14}}`],
          [`{{${day(8)}|Day 8}}`, "Thu, December 24", "The hidden life at Nazareth: obedience, work and growth", `{{${CBO}luke/2/|Luke 2:51–52}}`],
          [`{{${day(9)}|Day 9}}`, "Fri, December 25", "Christmas Day: the Holy Family around the manger", `{{${CBO}luke/2/|Luke 2:16}}`],
        ],
      },
    },
    {
      id: "how-to-pray",
      heading: "How to pray it, step by step",
      paragraphs: [
        "The novena takes about ten minutes a day. If you can, pray it at the same time every day, after dinner or before the children go to bed, near the Advent wreath or the empty crib.",
      ],
      list: [
        "Make the Sign of the Cross and name your intention: your marriage, a child, a parent, a family that is divided, or simply your home.",
        "Pray the opening prayer, which entrusts your family, the living and the dead, to Jesus, Mary and Joseph.",
        "Read the day's Gospel passage slowly, then the short meditation and its questions.",
        "Pray the prayer of the day, asking for the grace it names.",
        "Close with the traditional prayers: the old novena prayer \"Jesus, Mary, and Joseph, bless me…\" and the prayer of the feast of the Holy Family.",
        "End with the ejaculation \"Jesus, Mary and Joseph, I give you my heart and my soul,\" and do the day's small practice.",
      ],
      callout: {
        label: "Pray today's day on Catholic Bible Online",
        text: `The {{${NOVENA}|Holy Family Novena on Catholic Bible Online}} has the full opening prayer, the Scripture of each day from the Douay-Rheims Bible, the meditation, the prayer of the day and both traditional prayers. Start with {{${day(1)}|Day 1}}.`,
      },
    },
    {
      id: "traditional-prayers",
      heading: "The two traditional prayers of the novena",
      paragraphs: [
        "The first is an old prayer found in many traditional prayer books. Each petition begins \"Jesus, Mary, and Joseph, bless me and grant me the grace…\" and asks for five graces: to love the Church above every earthly thing, to profess the faith with courage, to share in defending and spreading it, to love one's family and others in charity, and to keep God's commandments. It ends with a request for a particular favor.",
        "The second is the prayer of the feast of the Holy Family from the older Roman Missal. It recalls that Christ, \"being subject to Mary and Joseph,\" sanctified family life, and asks that we may follow their example and, at the hour of death, be met by the Virgin Mother and St. Joseph and received into heaven. It is a prayer for a holy life and a holy death, prayed as a family.",
        "Both are printed in full on the novena pages of Catholic Bible Online. The meditations and the prayer of each day are newer texts written for the novena.",
      ],
    },
    {
      id: "why-families",
      heading: "Why pray to the Holy Family?",
      paragraphs: [
        `The Son of God did not appear in the world as an adult. He was conceived in the womb of a young woman engaged to a carpenter, born on a journey, hunted by a king, raised in a small town, and for about thirty years he \"was subject to them\" ({{${CBO}luke/2/|Luke 2:51}}). Almost all of his life on earth was family life.`,
        "The Church calls the Christian family a \"domestic church,\" the first place where children hear of God and learn to pray, forgive and love (Catechism of the Catholic Church 1655–1658, 2204–2206). The home at Nazareth is its model: not a family without trials, but one that met poverty, misunderstanding, exile and grief with faith in God.",
        "That is why this novena suits every family as it really is. It is not only for families that look peaceful from outside. The Holy Family knew what it is to have no room, to flee, to search for a lost child for three days. Bring them the family you actually have.",
      ],
    },
    {
      id: "as-a-family",
      heading: "Praying it as a family",
      list: [
        "Keep it short with small children: the Sign of the Cross, one line of the Gospel, the ejaculation \"Jesus, Mary and Joseph,\" and a blessing from a parent.",
        "Give each person a role: one reads the Gospel, one leads the prayer, one names the family's intention.",
        "Use the crib. Put Mary and Joseph at the far side of the room and move them closer to the stable each day; on Christmas Day add the Child.",
        "Name one family each day to pray for: grandparents, a godchild, a neighbor who lives alone, a family that is grieving.",
        "If you live alone, pray it for your parents and siblings, living or dead, and for the families of your parish.",
      ],
    },
    {
      id: "difficulties",
      heading: "For a family in difficulty",
      paragraphs: [
        "Many people pray this novena with a heavy heart: for a marriage in trouble, a child far from the faith, a family member who is ill, a quarrel that has gone on for years. Name it honestly in the opening intention. The novena asks for the graces families most need: fidelity, patience, forgiveness and charity.",
        "Prayer goes together with action. If your family needs it, take one concrete step during the nine days: a phone call, an apology, a visit, a conversation with a priest or a counselor. For a novena focused on reconciliation at home, see the [[/blog/novena-for-family-peace-catholic/|novena for family peace]].",
      ],
    },
    {
      id: "feast",
      heading: "After the novena: the Feast of the Holy Family",
      paragraphs: [
        `On Sunday, December 27, 2026, the Church celebrates the Holy Family. In this liturgical year (Year A) the readings are {{${CBO}sirach/3/|Sirach 3:2–6, 12–14}} on honoring father and mother, {{${CBO}colossians/3/|Colossians 3:12–21}} on compassion, forgiveness and love in the home, and the Gospel of the flight into Egypt and the return to Nazareth ({{${CBO}matthew/2/|Matthew 2:13–15, 19–23}}). See the [[/daily-mass-readings/december-27-2026/|Mass readings for December 27, 2026]].`,
        "It is a Sunday, so the usual Sunday Mass obligation applies; a Mass on Saturday evening, December 26, also counts. Many parishes bless married couples or families on this day. For prayers and customs for the feast itself, see [[/blog/holy-family-sunday-prayer-feast-guide/|Holy Family Sunday: prayers and meaning]] and the [[/blog/catholic-feast-days/holy-family-sunday/|Feast of the Holy Family]].",
        "The next novena of the Christmas season begins on December 23: the [[/blog/new-year-novena/|New Year Novena]], nine days with Mary, Mother of God, ending on January 1.",
      ],
    },
  ],
  prayerHeading: "A prayer for your family",
  prayer:
    "Jesus, Mary and Joseph, holy Family of Nazareth, look on our family with love. Jesus, be the center of our home; Mary, be our Mother; Joseph, be our protector and guide. Where there is joy, keep it humble; where there is hurt, bring forgiveness; where someone is far away, bring them home. Teach us to pray together, to work with patience and to love one another as you loved one another, so that one day we may all be together in the house of the Father. Amen.",
  related: [
    { href: "/blog/holy-family-sunday-prayer-feast-guide/", label: "Holy Family Sunday: prayers and meaning" },
    { href: "/blog/catholic-feast-days/holy-family-sunday/", label: "The Feast of the Holy Family" },
    { href: "/blog/new-year-novena/", label: "The New Year Novena (December 23–31)" },
    { href: "/blog/novena-for-family-peace-catholic/", label: "Novena for family peace" },
    { href: "/blog/christmas-novena/", label: "The Christmas Novena (December 16–24)" },
    { href: "/blog/saint-joseph-complete-guide/", label: "St. Joseph: a complete guide" },
    { href: "/blog/catholic-novena-calendar/", label: "Catholic novena calendar" },
  ],
  faqs: [
    {
      question: "When does the Holy Family Novena start in 2026?",
      answer:
        "On Thursday, December 17, 2026. Pray one day each day until Friday, December 25, Christmas Day. The Feast of the Holy Family follows on Sunday, December 27.",
    },
    {
      question: "When is the Feast of the Holy Family in 2026?",
      answer:
        "Sunday, December 27, 2026. The feast is kept on the Sunday within the Octave of Christmas; when Christmas falls on a Sunday, it moves to December 30.",
    },
    {
      question: "Why does the novena end on Christmas instead of the eve of the feast?",
      answer:
        "Its nine days follow the Holy Family's story up to the manger, so they always run from December 17 to December 25. In years when the feast falls on December 26, the novena ends on its eve; in 2026 there is one day, December 26, in between.",
    },
    {
      question: "What is the \"Jesus, Mary, and Joseph, bless me\" prayer?",
      answer:
        "A traditional novena prayer in five petitions, each beginning \"Jesus, Mary, and Joseph, bless me and grant me the grace…\": to love the Church, to profess the faith with courage, to defend and spread it, to love one's family in charity, and to keep God's commandments. It ends with a particular request.",
    },
    {
      question: "Can I pray the Holy Family Novena at another time of year?",
      answer:
        "Yes. It is traditionally prayed before Christmas, but you can pray it at any time: for your marriage, a family in difficulty, children far from the faith, or a peaceful home.",
    },
    {
      question: "Who instituted the Feast of the Holy Family?",
      answer:
        "Pope Leo XIII promoted the devotion and approved the feast in 1893 for places that requested it; Benedict XV extended it to the whole Church in 1921. Since the 1969 calendar it has been kept on the Sunday after Christmas.",
    },
    {
      question: "What if I miss a day?",
      answer:
        "Simply continue the next day, or pray two days together to catch up. What matters is persevering, trusting prayer.",
    },
  ],
};

export default guide;
