import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const READINGS = "https://catholicbibleonline.com/daily-mass-readings/";

const guide: LiturgicalFeastGuide = {
  slug: "daily-mass-readings-catholic",
  title: "Daily Mass Readings Explained: Lectionary & Cycles",
  h1: "Catholic Daily Mass Readings: How They Work and How to Pray With Them",
  description: "Catholic daily Mass readings explained: Sunday and weekday readings, the Year A, B, C and I, II cycles, where to read today's readings, and how to pray.",
  keywords: "daily mass readings, catholic daily mass readings, mass readings today, today's mass readings, catholic readings for today, daily readings catholic, lectionary cycle, year b readings, sunday readings, weekday mass readings, liturgy of the word",
  readTime: "12 min",
  datePublished: "2026-04-24",
  dateModified: "2026-11-30",
  crumb: "Daily Mass Readings",
  category: "Bible & Faith",
  lede: "Every day of the year the Church opens the Bible at the same page in every Catholic parish on earth. The daily Mass readings are the Church's own reading plan, and you can follow them whether or not you make it to Mass.",
  answer: `The daily Mass readings are the Scripture passages the Catholic Church assigns to each day in the Lectionary. On Sundays there are three readings and a psalm: usually an Old Testament reading, a responsorial psalm, a New Testament letter, and the Gospel. Weekdays have one reading, the psalm and the Gospel. Since the First Sunday of Advent, November 29, 2026, Sundays follow Year B (Mark) and weekdays Year I. You can read {{${READINGS}|today's Mass readings at Catholic Bible Online}}.`,
  facts: [
    { label: "Sunday cycle now", value: "Year B, the Gospel of Mark, from November 29, 2026" },
    { label: "Weekday cycle now", value: "Year I, from November 29, 2026" },
    { label: "Readings on Sundays", value: "First reading, psalm, second reading, Gospel acclamation, Gospel" },
    { label: "Readings on weekdays", value: "First reading, psalm, Gospel acclamation, Gospel" },
    { label: "Book they come from", value: "The Lectionary for Mass, revised after Vatican II (1969; 2nd ed. 1981)" },
    { label: "Where to read them", value: "Catholic Bible Online, by date, Advent 2026 to Advent 2027" },
  ],
  timelineHeading: "Readings for the coming weeks",
  timeline: [
    { when: "Sunday, November 29, 2026", what: `{{${READINGS}november-29-2026/|First Sunday of Advent}}: the new liturgical year begins, Year B on Sundays and Year I on weekdays.` },
    { when: "Sunday, December 6, 2026", what: `{{${READINGS}december-6-2026/|Second Sunday of Advent}}: John the Baptist in the wilderness, from the opening of Mark's Gospel.` },
    { when: "Tuesday, December 8, 2026", what: `{{${READINGS}december-8-2026/|The Immaculate Conception}}, a Holy Day of Obligation in the United States. See our [[/blog/immaculate-conception/|guide to the feast]].` },
    { when: "Saturday, December 12, 2026", what: `{{${READINGS}december-12-2026/|Our Lady of Guadalupe}}, a feast in the United States, with its own proper readings.` },
    { when: "Friday, December 25, 2026", what: `{{${READINGS}december-25-2026/|Christmas}}: four Mass formularies (Vigil, Night, Dawn, Day), each with its own readings.` },
    { when: "Wednesday, February 10, 2027", what: `{{${READINGS}february-10-2027/|Ash Wednesday}}: Lent begins and the Alleluia is set aside until Easter.` },
    { when: "Sunday, March 28, 2027", what: `{{${READINGS}march-28-2027/|Easter Sunday}}: through the fifty days of Easter the first reading comes from the Acts of the Apostles.` },
  ],
  sections: [
    {
      id: "what-are-the-readings",
      heading: "What are the daily Mass readings?",
      paragraphs: [
        "Every Mass has two great parts: the Liturgy of the Word and the Liturgy of the Eucharist. The Second Vatican Council calls them two tables, of God's word and of Christ's body, from which the Church feeds her children (Dei Verbum 21). The daily Mass readings are what is proclaimed at the first table. They are not chosen by your priest or parish: the Church assigns them for every day of the year in a book called the Lectionary for Mass, so the same passages are read in every Catholic church using the Roman Rite.",
        "The order is always the same. The first reading is usually from the Old Testament, so that the Gospel is heard against the background of God's promises to Israel. The responsorial psalm answers it in prayer. On Sundays and solemnities a second reading follows, usually from a letter of Paul or another apostle. Then the people stand for the Gospel acclamation, normally an Alleluia, and the deacon or priest proclaims the Gospel, the high point of the Liturgy of the Word.",
      ],
      table: {
        caption: "The readings at a Sunday Mass and at a weekday Mass",
        headers: ["Reading", "Sunday and solemnities", "Weekdays"],
        rows: [
          ["First reading", "Old Testament, chosen to match the Gospel (Acts in Easter season)", "Old or New Testament, read semi-continuously"],
          ["Responsorial psalm", "Yes, responding to the first reading", "Yes"],
          ["Second reading", "A New Testament letter or Revelation", "None"],
          ["Gospel acclamation", "Alleluia, or another acclamation in Lent", "Alleluia, or another acclamation in Lent"],
          ["Gospel", "Matthew, Mark or Luke by year; John in Lent and Easter", "The same Gospel cycle every year"],
        ],
      },
    },
    {
      id: "lectionary-cycles",
      heading: "The Lectionary cycles: Year A, B, C and Year I, II",
      paragraphs: [
        "Before the Council, the Roman Missal repeated the same Sunday readings every year, and most Catholics heard only a small share of the Bible at Mass. The Council asked that \"the treasures of the Bible be opened up more lavishly\" (Sacrosanctum Concilium 51), and the new Lectionary of 1969, revised in 1981, did exactly that with two interlocking cycles.",
        "Sundays follow a three-year cycle. Year A reads mainly from Matthew, Year B from Mark, and Year C from Luke. Because Mark is the shortest Gospel, Year B borrows the Bread of Life discourse from John 6 over five summer Sundays. John's Gospel is read in all three years during Lent and the Easter season, and on certain great days such as Christmas morning.",
        "Weekdays follow a two-year cycle for the first reading only: Year I in odd-numbered years and Year II in even-numbered years, counted by the year in which the liturgical year ends. The weekday Gospels are the same every year, working through Mark, then Matthew, then Luke in Ordinary Time. Together the two cycles take you through most of the New Testament and large parts of the Old in a few years.",
      ],
      table: {
        caption: "Which cycle is used in each liturgical year",
        headers: ["Liturgical year", "Begins", "Sunday cycle", "Weekday cycle"],
        rows: [
          ["2025 to 2026", "November 30, 2025", "Year A (Matthew)", "Year II"],
          ["2026 to 2027", "November 29, 2026", "Year B (Mark)", "Year I"],
          ["2027 to 2028", "November 28, 2027", "Year C (Luke)", "Year II"],
          ["2028 to 2029", "December 3, 2028", "Year A (Matthew)", "Year I"],
        ],
      },
      callout: {
        label: "Quick rule",
        text: "The new cycle always starts on the First Sunday of Advent, not on January 1. A Sunday in December 2026 therefore already uses Year B, the cycle of 2027.",
      },
    },
    {
      id: "where-to-read",
      heading: "Where to read today's Mass readings",
      paragraphs: [
        `The simplest way is {{${READINGS}|the daily Mass readings calendar at Catholic Bible Online}}. It has a page for every day from Advent 2026 to Advent 2027, each listing the first reading, psalm, second reading when there is one, and Gospel, with the Sunday cycle marked and links into the Bible text. It also highlights the upcoming Sundays and holy days, so you can read ahead before Mass.`,
        "Other good options exist too. In the United States the bishops' conference publishes the official Lectionary text each day, and monthly missals such as Magnificat and Give Us This Day print the readings with morning and evening prayer and a short reflection. Many parishes leave a missalette in the pews. For a reflection on the Gospel alone, see our guide to [[/blog/gospel-reading-today-catholic/|today's Gospel reading]].",
        "Two practical notes. Readings sometimes change for a feast or a solemnity, and local calendars differ: a diocese may celebrate its patron, and some countries move Ascension or Epiphany to Sunday. If what you read at home does not match what you hear at Mass, that is usually why. And at weddings, funerals and other ritual Masses the celebrant may choose from a set of options.",
      ],
    },
    {
      id: "how-to-pray-with-the-readings",
      heading: "How to pray with the daily readings",
      paragraphs: [
        "Reading the day's passages is good; praying with them is better. The Church's oldest method is lectio divina, holy reading, and it fits the daily readings perfectly because the Church has already chosen the text for you. Fifteen minutes is enough. Our [[/blog/lectio-divina-how-to-practice/|step-by-step guide to lectio divina]] explains the method in depth; here is a simple version for each morning.",
      ],
      list: [
        "Begin by asking the Holy Spirit to open your heart, then read the first reading slowly, noticing any word or phrase that catches your attention.",
        "Pray the responsorial psalm as your own words to God, not just as a text, repeating the refrain once or twice.",
        "Read the Gospel twice. The second time, picture the scene and ask where you stand in it: in the crowd, with the disciples, with the one Jesus is speaking to.",
        "Stay in silence for a few minutes and ask, \"Lord, what are you saying to me today?\"",
        "Answer him in your own words: thanks, sorrow, a request, or simple praise.",
        "Choose one concrete thing to do today in response, however small, and offer it to God.",
      ],
    },
    {
      id: "readings-and-the-liturgical-year",
      heading: "The readings through the liturgical year",
      paragraphs: [
        `The Lectionary follows the [[/blog/liturgical-seasons-guide/|liturgical seasons]], and the readings change character with them. In [[/blog/advent/|Advent]] the prophet Isaiah dominates the first readings, and from December 17 the Gospels tell the events leading to Christ's birth. The Christmas season celebrates the Incarnation through Epiphany and the Baptism of the Lord.`,
        `Lent, which begins on [[/blog/ash-wednesday/|Ash Wednesday]], gathers readings on conversion, fasting and baptism; in Year A the great Gospels of the Samaritan woman, the man born blind and Lazarus are heard on the third, fourth and fifth Sundays, and parishes with people preparing for baptism may use them in any year. In the Easter season the Acts of the Apostles replaces the Old Testament, so that the Church hears how the first Christians lived the Resurrection.`,
        `Ordinary Time, the longest season, reads the Gospels semi-continuously, chapter after chapter, so that over the weeks you walk through Jesus' public ministry in order. This is where the daily readings most resemble a guided Bible study: in Year I, for example, the weekday first readings include long stretches of {{${CBO}hebrews/1/|Hebrews}}, {{${CBO}genesis/1/|Genesis}} and {{${CBO}sirach/1/|Sirach}}.`,
      ],
    },
    {
      id: "why-follow-the-readings",
      heading: "Why follow the daily readings, even without daily Mass",
      paragraphs: [
        "There is no obligation to attend Mass on weekdays, and most Catholics cannot. But reading the day's Scripture at home unites you with the whole Church at prayer, gives you a balanced diet of the Bible chosen by the Church rather than by your own preferences, and prepares you to hear the Word more attentively when you do go to Mass. Saint Jerome's warning still stands: ignorance of Scripture is ignorance of Christ.",
        "If you want to go to a weekday Mass, see our guide to finding [[/blog/daily-mass-near-me/|daily Mass near you]], or watch [[/blog/catholic-mass-online/|Mass online]] when you are homebound. For the meaning of each part of the celebration, read our [[/blog/complete-guide-to-the-catholic-mass/|complete guide to the Catholic Mass]].",
      ],
    },
  ],
  prayerHeading: "A prayer before reading the daily readings",
  prayer: "Lord Jesus Christ,\nyou opened the Scriptures to your disciples on the road to Emmaus\nand their hearts burned within them.\nOpen my mind and heart to your Word today.\nLet me hear in these readings not only words about you,\nbut your own voice speaking to me.\nGive me the humility to listen,\nthe faith to believe what you promise,\nand the courage to do what you ask.\nMay your Word, received at home and at Mass,\nbear fruit in my life for the glory of the Father.\nAmen.",
  related: [
    { href: READINGS, label: "Today's daily Mass readings at Catholic Bible Online" },
    { href: "/blog/gospel-reading-today-catholic/", label: "Today's Gospel reading and how to pray with it" },
    { href: "/blog/lectio-divina-how-to-practice/", label: "Lectio divina: how to pray with Scripture" },
    { href: "/blog/complete-guide-to-the-catholic-mass/", label: "The complete guide to the Catholic Mass" },
    { href: "/blog/liturgical-seasons-guide/", label: "The liturgical seasons explained" },
    { href: "/blog/daily-mass-near-me/", label: "How to find daily Mass near you" },
    { href: "/blog/best-catholic-bible-translations/", label: "The best Catholic Bible translations" },
  ],
  faqs: [
    {
      question: "Where can I find today's Catholic Mass readings?",
      answer: "Catholic Bible Online publishes the daily Mass readings with a page for every day from Advent 2026 to Advent 2027, including the Sunday cycle and links to the full Bible text. The US bishops' conference posts the official Lectionary text each day, and monthly missals such as Magnificat and Give Us This Day print them in a booklet.",
    },
    {
      question: "What year of the Lectionary are we in?",
      answer: "From the First Sunday of Advent, November 29, 2026, the Sunday readings follow Year B, centered on the Gospel of Mark, and the weekday readings follow Year I. The cycle changes again on November 28, 2027, when Sundays move to Year C (Luke) and weekdays to Year II.",
    },
    {
      question: "How many readings are there at a Catholic Mass?",
      answer: "On Sundays and solemnities there are three readings plus the responsorial psalm: a first reading, usually from the Old Testament, a second reading from the New Testament, and the Gospel. On ordinary weekdays there are two readings plus the psalm: one first reading and the Gospel.",
    },
    {
      question: "Are the Mass readings the same all over the world?",
      answer: "Yes, for the Roman Rite. Every parish follows the same Lectionary and calendar, so Catholics around the world hear the same readings on the same day, in their own language. Small differences come from local feasts and from countries that transfer a holy day such as the Ascension or Epiphany to a Sunday.",
    },
    {
      question: "Who chooses the readings at Mass?",
      answer: "The Church does, through the Lectionary for Mass, not the individual priest. For Sundays, feasts and most weekdays the readings are fixed. On memorials, at weddings, funerals and other ritual Masses, the celebrant, often with the family, may choose among approved options.",
    },
    {
      question: "Why is the Old Testament read at Mass?",
      answer: "Because the whole Bible speaks of Christ. On Sundays the first reading is chosen to shed light on the Gospel, showing how Jesus fulfills God's promises to Israel. As Saint Augustine put it, the New Testament is hidden in the Old, and the Old is made plain in the New.",
    },
  ],
};

export default guide;
