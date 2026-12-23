import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const NOVENA = "https://catholicbibleonline.com/novenas/new-year/";
const day = (n: number) => `${NOVENA}day-${n}/`;

const guide: LiturgicalFeastGuide = {
  slug: "new-year-novena",
  title: "New Year Novena 2026 (December 23–31): Nine Days with Mary, Mother of God",
  h1: "The New Year Novena",
  description:
    "The New Year Novena runs from Wednesday, December 23, to Thursday, December 31, 2026, through Christmas and its octave, and ends on the eve of the Solemnity of Mary, Mother of God, on Friday, January 1, 2027. The nine days, how to pray it, the Te Deum and Veni Creator, and the January 1 obligation.",
  keywords:
    "new year novena, new year novena 2026, novena for the new year, mary mother of god novena, novena december 23, novena before january 1, te deum new years eve indulgence, veni creator january 1, solemnity of mary mother of god 2027, catholic new year prayer",
  readTime: "9 min",
  datePublished: "2026-12-17",
  crumb: "New Year Novena",
  category: "Prayers & Devotions",
  lede:
    "Christians have always begun the new year with Mary. On January 1, the octave day of Christmas, the Church celebrates her as the Mother of God, and asks God's blessing on the year ahead. The New Year Novena prepares for that day: nine days that pass through Christmas and its octave, giving thanks for the year that is ending and entrusting the next one to God. In 2026 it runs from Wednesday, December 23, to Thursday, December 31.",
  answer: `The New Year Novena is nine days of prayer from December 23 to December 31, ending on the eve of the Solemnity of Mary, the Holy Mother of God, on January 1. Each day has a Scripture passage on time, Christmas, Mary or peace, from "All things have their season" ({{${CBO}ecclesiastes/3/|Ecclesiastes 3:1}}) to the priestly blessing "The Lord bless thee, and keep thee" ({{${CBO}numbers/6/|Numbers 6:24–26}}), and each day closes with the Sub Tuum Praesidium and the Memorare. In 2026 it runs from Wednesday, December 23, to Thursday, December 31; January 1, 2027, is a Friday and a holy day of obligation in the United States. You can pray it day by day with the {{${NOVENA}|New Year Novena on Catholic Bible Online}}.`,
  facts: [
    { label: "2026 dates", value: "Wednesday, December 23 – Thursday, December 31" },
    { label: "Feast", value: "Mary, the Holy Mother of God: Friday, January 1, 2027" },
    { label: "Each day", value: "Opening prayer, Scripture, prayer of the day, Sub Tuum Praesidium, Memorare" },
    { label: "Dec 31", value: "Te Deum in thanksgiving for the year" },
    { label: "Jan 1, 2027", value: "Holy day of obligation (USA); no Friday abstinence; World Day of Peace" },
    { label: "Time needed", value: "About ten minutes" },
  ],
  timelineHeading: "How January 1 became Mary's day",
  timeline: [
    { when: "Early centuries", what: "The Sub Tuum Praesidium, the oldest known prayer to Mary, already calls her Theotokos, Mother of God. A Greek papyrus of it is often dated to the third or fourth century." },
    { when: "431", what: "The Council of Ephesus confirms the title Theotokos: the child born of Mary is one Person, the eternal Son of God made man." },
    { when: "600s", what: "Rome keeps January 1, the octave day of Christmas, in honor of the Mother of God, one of the oldest Marian celebrations of the Roman Church." },
    { when: "Middle Ages", what: "January 1 becomes the feast of the Circumcision of the Lord, with the Holy Name of Jesus close by." },
    { when: "1931", what: "Pius XI institutes a feast of the Divine Motherhood on October 11, for the 1,500th anniversary of Ephesus." },
    { when: "1968", what: "St. Paul VI makes January 1 the World Day of Peace." },
    { when: "1969", what: "The reformed Roman calendar restores January 1 as the Solemnity of Mary, the Holy Mother of God." },
  ],
  sections: [
    {
      id: "dates-2026",
      heading: "The New Year Novena in 2026: day by day",
      paragraphs: [
        "The novena has the same dates every year: December 23 to December 31, ending the evening before January 1. It begins in the last days of Advent, passes through Christmas Eve and Christmas Day, and continues through the octave, so each day meets the feast the Church is keeping. In 2026 the Feast of the Holy Family falls on Sunday, December 27, Day 5.",
      ],
      table: {
        caption: "New Year Novena 2026: day by day",
        headers: ["Day", "Date (2026)", "Theme", "Scripture"],
        rows: [
          [`{{${day(1)}|Day 1}}`, "Wed, December 23", "All things have their season: time as a gift from God", `{{${CBO}ecclesiastes/3/|Ecclesiastes 3:1–2}}`],
          [`{{${day(2)}|Day 2}}`, "Thu, December 24", "Christmas Eve: \"the fulness of the time,\" God enters time", `{{${CBO}galatians/4/|Galatians 4:4–5}}`],
          [`{{${day(3)}|Day 3}}`, "Fri, December 25", "Christmas Day: \"the Word was made flesh\"", `{{${CBO}john/1/|John 1:14}}`],
          [`{{${day(4)}|Day 4}}`, "Sat, December 26", "\"He was subject to them\": God's blessing on our homes", `{{${CBO}luke/2/|Luke 2:51–52}}`],
          [`{{${day(5)}|Day 5}}`, "Sun, December 27", "\"The mother of my Lord\": why Mary is the Mother of God", `{{${CBO}luke/1/|Luke 1:43}}`],
          [`{{${day(6)}|Day 6}}`, "Mon, December 28", "Holy Innocents: entrusting the future to Providence", `{{${CBO}matthew/6/|Matthew 6:33–34}}`],
          [`{{${day(7)}|Day 7}}`, "Tue, December 29", "\"Our refuge from generation to generation\": looking back over the year", `{{${CBO}psalms/89/|Psalm 89:1–2 (90:1–2)}}`],
          [`{{${day(8)}|Day 8}}`, "Wed, December 30", "\"Peace I leave with you\": praying for peace", `{{${CBO}john/14/|John 14:27}}`],
          [`{{${day(9)}|Day 9}}`, "Thu, December 31", "New Year's Eve: thanksgiving and God's blessing on the year to come", `{{${CBO}numbers/6/|Numbers 6:24–26}}`],
        ],
      },
      callout: {
        label: "A note on the 2026 calendar",
        text: "Catholic Bible Online pairs Day 4 with the Holy Family and Day 5 with St. John the Apostle, as in years when the Holy Family is kept on December 26. In 2026 the Holy Family falls on Sunday, December 27, Day 5, and St. John is not celebrated that year. The themes still fit: both days look at Mary and the home at Nazareth.",
      },
    },
    {
      id: "how-to-pray",
      heading: "How to pray the New Year Novena",
      list: [
        "Make the Sign of the Cross and name your intention: thanksgiving for the year, a decision you face, your family, or peace in the world.",
        "Pray the opening prayer, which places you under Mary's protection, thanks God for the year that is ending, asks mercy for its failures and entrusts the new year to him.",
        "Read the day's Scripture passage, then the meditation and its questions.",
        "Pray the prayer of the day.",
        "Close with two Marian prayers: the [[/blog/sub-tuum-praesidium-prayer/|Sub Tuum Praesidium]] (\"We fly to thy patronage, O holy Mother of God\") and the [[/blog/the-memorare-prayer/|Memorare]].",
        "Finish with the invocations \"Holy Mary, Mother of God, pray for us; Queen of Peace, pray for us,\" and do the day's small practice.",
      ],
      callout: {
        label: "Pray each day on Catholic Bible Online",
        text: `The {{${NOVENA}|New Year Novena on Catholic Bible Online}} has the full opening prayer, each day's Scripture from the Douay-Rheims Bible, a reflection, the prayer of the day and the closing prayers. Begin with {{${day(1)}|Day 1}} on December 23.`,
      },
    },
    {
      id: "with-mary",
      heading: "Why begin the year with Mary?",
      paragraphs: [
        `January 1 is the eighth day of Christmas. On it the Church looks at the Child of Bethlehem through his mother's eyes: \"Mary kept all these words, pondering them in her heart\" ({{${CBO}luke/2/|Luke 2:19}}). That line, from the Gospel of the day, is a program for a new year: not anxious planning, but keeping and pondering what God has done.`,
        "Calling Mary the Mother of God is first of all a statement about Jesus. The child she bore is not a man who later became close to God, but the eternal Son of God made man, one divine Person; so his mother is truly the Mother of God (Catechism of the Catholic Church 495, 509). For the doctrine and its history, see [[/blog/mary-mother-of-god-catholic-dogma/|Mary, Mother of God: the dogma explained]].",
        "Entrusting a year to her is an old Christian instinct. The novena turns the noise of New Year resolutions into prayer: gratitude for the past, trust for the future, and peace, asked for every home and every nation. If you also want to choose one small habit for the year, see [[/blog/catholic-new-years-resolutions/|Catholic New Year's resolutions]].",
      ],
    },
    {
      id: "te-deum",
      heading: "December 31: the Te Deum, and January 1: the Veni Creator",
      paragraphs: [
        "The novena ends on New Year's Eve, and many parishes end the year with Mass or Eucharistic adoration and the singing of the [[/blog/te-deum-prayer-catholic/|Te Deum]], the ancient hymn of thanksgiving, \"We praise thee, O God.\" On January 1 the Church asks the Holy Spirit's help for the year ahead with the [[/blog/veni-creator-spiritus/|Veni Creator Spiritus]].",
        "The Church's handbook of indulgences grants a plenary indulgence, under the usual conditions (sacramental confession, Holy Communion, prayer for the intentions of the Pope, and detachment from all sin), to the faithful who take part in the public recitation or singing of the Te Deum in a church or oratory on December 31, in thanksgiving for the year, and of the Veni Creator on January 1. Praying the Te Deum privately in thanksgiving gains a partial indulgence. A plenary indulgence can be gained only once a day.",
      ],
    },
    {
      id: "january-1",
      heading: "January 1, 2027: Mass, abstinence and peace",
      paragraphs: [
        "The Solemnity of Mary, the Holy Mother of God, is a holy day of obligation. In the United States the obligation is lifted only when January 1 falls on a Saturday or a Monday. In 2027 it is a Friday, so the obligation applies; many parishes offer a vigil Mass on the evening of Thursday, December 31. See [[/blog/holy-days-of-obligation-2027-usa/|holy days of obligation in 2027]].",
        "January 1, 2027, is also a Friday, but Friday abstinence does not bind when a solemnity falls on a Friday (canon 1251). You may eat meat on New Year's Day.",
        `The readings of the day are the priestly blessing of {{${CBO}numbers/6/|Numbers 6:22–27}}, {{${CBO}galatians/4/|Galatians 4:4–7}} (\"God sent his Son, made of a woman\") and the shepherds at the manger and the naming of Jesus in {{${CBO}luke/2/|Luke 2:16–21}}. See the [[/daily-mass-readings/january-1-2027/|Mass readings for January 1, 2027]].`,
        "Since 1968 January 1 has also been the World Day of Peace, for which the Pope publishes a message each year. Day 8 of the novena prays for that intention.",
      ],
    },
    {
      id: "family",
      heading: "Praying it as a family",
      list: [
        "On New Year's Eve, before any celebration, gather for Day 9: read the blessing of Numbers 6 aloud, and let a parent bless each child with it.",
        "Look back together: each person names one thing to thank God for this year, and one thing to ask for the next.",
        "Write the family's intentions for the new year on a card and keep it by the crib until Epiphany.",
        "Pray the short Sub Tuum Praesidium together each day; children learn it quickly.",
      ],
    },
    {
      id: "season",
      heading: "Part of a season of novenas",
      paragraphs: [
        "The New Year Novena is the last of the Christmas novenas. The [[/blog/christmas-novena/|Christmas Novena]] runs from December 16 to 24, and the [[/blog/holy-family-novena/|Holy Family Novena]] from December 17 to 25, so for a few days they overlap: pray the one that fits your intention, or combine them. After January 1 the season continues to the [[/blog/catholic-feast-days/epiphany/|Epiphany]].",
        "For the feast itself, see [[/blog/mary-mother-of-god-prayer-feast-guide/|Mary, Mother of God: prayers and feast]] and the [[/blog/catholic-feast-days/mary-mother-of-god/|Solemnity of Mary, Mother of God]]; for the first days of the year, [[/blog/catholic-prayers-january-new-year-epiphany-guide/|Catholic prayers for January, New Year and Epiphany]].",
      ],
    },
  ],
  prayerHeading: "A prayer for the new year",
  prayer:
    "Holy Mary, Mother of God, at the end of this year I thank God with you for every gift he has given, and I ask his mercy for all I have done wrong. Into your hands I place the year that is coming: my family, my work, my health, my plans and my fears. Teach me to keep God's word in my heart as you did. Lord, bless us and keep us; let your face shine upon us and give us peace, in our homes and among the nations. Amen.",
  related: [
    { href: "/blog/mary-mother-of-god-prayer-feast-guide/", label: "Mary, Mother of God: prayers and feast" },
    { href: "/blog/catholic-feast-days/mary-mother-of-god/", label: "The Solemnity of Mary, Mother of God" },
    { href: "/blog/holy-family-novena/", label: "The Holy Family Novena (December 17–25)" },
    { href: "/blog/te-deum-prayer-catholic/", label: "The Te Deum prayer" },
    { href: "/blog/veni-creator-spiritus/", label: "Veni Creator Spiritus" },
    { href: "/blog/holy-days-of-obligation-2027-usa/", label: "Holy days of obligation 2027 (USA)" },
    { href: "/blog/catholic-prayers-january-new-year-epiphany-guide/", label: "Catholic prayers for January and the New Year" },
  ],
  faqs: [
    {
      question: "When does the New Year Novena start in 2026?",
      answer:
        "On Wednesday, December 23, 2026. Pray one day each day until Thursday, December 31, the eve of the Solemnity of Mary, Mother of God, on Friday, January 1, 2027.",
    },
    {
      question: "Why does the New Year Novena end on the feast of Mary, Mother of God?",
      answer:
        "January 1 is the octave day of Christmas and the Solemnity of Mary, the Holy Mother of God, one of the oldest Marian feasts of the Roman Church. Beginning the civil year with her entrusts the year to the one who gave birth to its Lord.",
    },
    {
      question: "Is January 1, 2027, a holy day of obligation?",
      answer:
        "Yes, in the United States. The obligation is lifted only when January 1 falls on a Saturday or a Monday; in 2027 it is a Friday. A vigil Mass on the evening of December 31 also fulfills it.",
    },
    {
      question: "Can Catholics eat meat on January 1, 2027?",
      answer:
        "Yes. It is a Friday, but Friday abstinence does not apply when a solemnity falls on a Friday (canon 1251), and Mary, Mother of God, is a solemnity.",
    },
    {
      question: "Is there an indulgence for the Te Deum on New Year's Eve?",
      answer:
        "Yes. A plenary indulgence, under the usual conditions, is granted to those who take part in the public recitation or singing of the Te Deum in a church or oratory on December 31 in thanksgiving for the year, and likewise for the Veni Creator on January 1. Praying the Te Deum privately gains a partial indulgence.",
    },
    {
      question: "Can I pray the New Year Novena at another time?",
      answer:
        "Yes. Its prayers fit any new beginning: a birthday, a new job, a move, the start of a school year. The traditional dates are December 23 to 31.",
    },
    {
      question: "What if I miss a day?",
      answer:
        "Simply continue the next day, or pray two days together to catch up. What matters is persevering, trusting prayer.",
    },
  ],
};

export default guide;
