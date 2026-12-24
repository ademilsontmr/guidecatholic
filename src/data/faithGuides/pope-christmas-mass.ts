import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_SCHEDULE = "https://catholicbibleonline.com/blog/pope-christmas-mass-schedule-vatican-times/";
const CBO_URBI = "https://catholicbibleonline.com/blog/urbi-et-orbi-pope-christmas-mass-guide/";
const CBO_READINGS = "https://catholicbibleonline.com/mass-readings/christmas/";
const CBO_TE_DEUM = "https://catholicbibleonline.com/blog/te-deum-prayer-new-years-eve-catholic/";
const CALENDAR_2026 = "https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/11/24/261124b.html";
const NOTICE_2026 = "https://press.vatican.va/content/salastampa/en/bollettino/pubblico/2026/12/03/261203d.html";
const VATICAN_CHRISTMAS = "https://www.vatican.va/content/vatican/en/special/2026/natale2026.html";
const BOOKLET_NIGHT = "https://www.vatican.va/content/dam/liturgy/pdf/2026/20261224-libretto-natale-notte.pdf";
const BOOKLET_DAY = "https://www.vatican.va/content/dam/liturgy/pdf/2026/20261225-libretto-natale-giorno.pdf";
const VATICAN_TICKETS = "https://www.vatican.va/content/vatican/en/prenotazione-celebrazioni-udienze.html";
const NIGHT_2025 = "https://www.vatican.va/content/leo-xiv/en/homilies/2025/documents/20251224-messa-notte-natale.html";
const DAY_2025 = "https://www.vatican.va/content/leo-xiv/en/homilies/2025/documents/20251225-messa-natale.html";
const URBI_2025 = "https://www.vatican.va/content/leo-xiv/en/messages/urbi/documents/20251225-urbi-et-orbi-natale.html";

const guide: LiturgicalFeastGuide = {
  slug: "pope-christmas-mass",
  title: "Pope's Christmas Mass 2026: Time, Schedule and How to Watch",
  h1: "The Pope's Christmas Mass 2026: Times, Schedule and What Happens",
  description:
    "Pope Leo XIV's Christmas Mass is December 24, 2026 at 10 p.m. in Rome (4 p.m. ET). The official Vatican schedule in U.S. times, how to watch, and what happens at each Mass.",
  keywords:
    "pope christmas mass 2026, pope leo christmas mass, what time is the pope's christmas mass, vatican christmas mass schedule, vatican midnight mass time, urbi et orbi 2026 time, watch pope christmas mass, ewtn vatican christmas mass, christmas mass st peter's basilica, papal christmas mass",
  readTime: "14 min",
  datePublished: "2026-12-10",
  dateModified: "2026-12-24",
  crumb: "Pope's Christmas Mass",
  category: "Liturgy & Worship",
  lede:
    "On Christmas Eve, while it is still afternoon in the United States, a cantor in St. Peter's Basilica sings the birth of Christ into the history of the world, and the pope begins the Mass during the Night. Christmas 2026 is the second for Pope Leo XIV. Here is the schedule the Vatican published, in Rome and U.S. time, with what happens at each celebration, taken from the Vatican's own Mass booklets.",
  answer: `Pope Leo XIV celebrates the Christmas Mass during the Night on Thursday, December 24, 2026, at 10:00 p.m. in Rome, which is 4:00 p.m. Eastern, 3:00 p.m. Central, 2:00 p.m. Mountain and 1:00 p.m. Pacific. On Friday, December 25, he celebrates the Mass during the Day at 10:00 a.m. Rome time (4:00 a.m. Eastern) and gives the Urbi et Orbi blessing at noon (6:00 a.m. Eastern). The times come from the {{${CALENDAR_2026}|calendar the Holy See published on November 24}}. For the hours at a glance, see the {{${CBO_SCHEDULE}|Pope's Christmas Mass schedule on Catholic Bible Online}}.`,
  facts: [
    { label: "Mass during the Night", value: "Thu, Dec 24, 2026: 10 p.m. Rome, 4 p.m. ET, 1 p.m. PT" },
    { label: "Mass during the Day", value: "Fri, Dec 25, 2026: 10 a.m. Rome, 4 a.m. ET, 1 a.m. PT" },
    { label: "Urbi et Orbi", value: "Fri, Dec 25, 2026: noon in Rome, 6 a.m. ET, 3 a.m. PT" },
    { label: "Where", value: "St. Peter's Basilica; the blessing from its central loggia" },
  ],
  timelineHeading: "How the hour of the pope's Christmas Mass has changed",
  timeline: [
    { when: "Until 2008", what: "The pope's Christmas Eve Mass in St. Peter's begins at midnight." },
    { when: "1994", what: "St. John Paul II celebrates the Christmas Day Mass in the Basilica. For the next three decades popes leave that Mass to a cardinal and appear at noon for the blessing." },
    { when: "2009", what: "Benedict XVI's night Mass is moved to 10:00 p.m. so that he can rest before the noon message of Christmas Day, the Vatican spokesman explains." },
    { when: "2013", what: "In Pope Francis's first Christmas, the Mass begins at 9:30 p.m." },
    { when: "2020", what: "Italy's pandemic curfew brings it forward to 7:30 p.m., and it stays in the early evening for the rest of Francis's pontificate." },
    { when: "2025", what: "Leo XIV returns the night Mass to 10:00 p.m. and celebrates the Christmas Day Mass himself, the first pope to do so since 1994." },
    { when: "2026", what: "He keeps both: 10:00 p.m. on December 24 and 10:00 a.m. on December 25." },
  ],
  sections: [
    {
      id: "schedule",
      heading: "The Vatican's Christmas schedule 2026–27 in U.S. time",
      paragraphs: [
        `The Master of Pontifical Liturgical Celebrations, Archbishop Diego Ravelli, signed the {{${CALENDAR_2026}|official calendar}} on November 24, 2026. A {{${NOTICE_2026}|notice of December 3}} added the practical details, and the Vatican's {{${VATICAN_CHRISTMAS}|Christmas 2026 page}} gives the same hours for both Christmas Masses and the blessing. In late December Rome is six hours ahead of Eastern Time and nine hours ahead of Pacific Time.`,
      ],
      table: {
        caption: "Pope Leo XIV's celebrations from Christmas Eve to the Baptism of the Lord",
        headers: ["Celebration", "Rome", "Eastern", "Central", "Mountain", "Pacific"],
        rows: [
          ["Thu, Dec 24: Mass during the Night", "10:00 p.m.", "4:00 p.m.", "3:00 p.m.", "2:00 p.m.", "1:00 p.m."],
          ["Fri, Dec 25: Mass during the Day", "10:00 a.m.", "4:00 a.m.", "3:00 a.m.", "2:00 a.m.", "1:00 a.m."],
          ["Fri, Dec 25: Urbi et Orbi", "12:00 noon", "6:00 a.m.", "5:00 a.m.", "4:00 a.m.", "3:00 a.m."],
          ["Thu, Dec 31: First Vespers and Te Deum", "5:00 p.m.", "11:00 a.m.", "10:00 a.m.", "9:00 a.m.", "8:00 a.m."],
          ["Fri, Jan 1: Mary, Mother of God", "10:00 a.m.", "4:00 a.m.", "3:00 a.m.", "2:00 a.m.", "1:00 a.m."],
          ["Wed, Jan 6: Epiphany", "10:00 a.m.", "4:00 a.m.", "3:00 a.m.", "2:00 a.m.", "1:00 a.m."],
          ["Sun, Jan 10: Baptism of the Lord", "9:30 a.m.", "3:30 a.m.", "2:30 a.m.", "1:30 a.m.", "12:30 a.m."],
        ],
      },
      callout: {
        label: "Tune in 20 minutes early",
        text: `On December 24 the preparation begins at 9:40 p.m. in Rome, 3:40 p.m. Eastern. That is when the prophecies are read and the Kalenda is sung, and many viewers miss it. Catholic Bible Online keeps a short {{${CBO_SCHEDULE}|list of the Vatican Christmas times}} you can open next to the broadcast.`,
      },
    },
    {
      id: "watch",
      heading: "How to watch the pope's Christmas Mass from the United States",
      paragraphs: [
        "The Vatican's own cameras film every celebration, and the picture is free to follow live:",
      ],
      list: [
        "Vatican News: live on vaticannews.va and on its YouTube channel, with English commentary for the main celebrations.",
        `The Holy See's website: its {{${VATICAN_TICKETS}|audiences and celebrations page}} carries the live stream of the pope's ceremonies.`,
        "EWTN, Christmas Eve: its December 2026 guide for the U.S. and Canada lists the Mass from St. Peter's on December 24 at 3:45 p.m. Eastern.",
        "EWTN, Christmas Day: the Mass during the Day at 4:00 a.m., repeated at 6:30 p.m. Eastern, and Urbi et Orbi at 6:00 a.m., repeated at 3:00 p.m. and 10:30 p.m. Eastern.",
        `To follow the words: the Vatican has posted the full {{${BOOKLET_NIGHT}|booklet for the Mass during the Night}} and the {{${BOOKLET_DAY}|booklet for the Mass during the Day}}, with English translations of most texts.`,
      ],
    },
    {
      id: "preparation",
      heading: "Before Mass: the prophecies and the Kalenda",
      paragraphs: [
        `The celebration does not open with the entrance procession. For twenty minutes the Basilica listens and waits. According to the {{${BOOKLET_NIGHT}|2026 booklet}}, four promises from the Old Testament are read in four languages: the scepter that will not depart from Judah ({{${CBO}genesis/49/|Genesis 49}}, in Italian), the shoot from the stump of Jesse ({{${CBO}isaiah/11/|Isaiah 11}}, in English), little Bethlehem from which a ruler will come (Micah 5, in French), and the call to Zion to rejoice (Zephaniah 3, in Spanish). After each one the people answer in Latin, inviting one another to adore the King who is coming.`,
        `Next come prayers built on the [[/blog/o-sapientia-o-wisdom-antiphon/|O Antiphons]] of the last week of Advent, from "O Wisdom" to "O Emmanuel," and the Gospel of the angel's message to Joseph in {{${CBO}matthew/1/|Matthew 1:18–24}}.`,
        "Then a cantor sings the Kalenda, the Christmas Proclamation from the Roman Martyrology. Its name comes from its first line, which dates Christmas in the Roman way, as the eighth day before the Kalends of January. It counts the ages from creation to the flood, to Abraham, the Exodus and King David, then by the Olympiads of the Greeks, the founding of Rome and the reign of Augustus. The whole of history is made to lead to one line: Jesus Christ, eternal God, born in Bethlehem of the Virgin Mary.",
        "As it ends, the image of the Child Jesus is uncovered. Children bring him flowers, and the image is honored with incense while the people sing the Noel.",
      ],
    },
    {
      id: "night-mass",
      heading: "The Mass during the Night, step by step",
      paragraphs: [
        "At 10:00 p.m. the Mass itself begins. It is the same Mass your parish celebrates on Christmas night, with the same readings, sung largely in Latin and prayed in many languages. These are the moments to look for:",
      ],
      list: [
        "The Gloria: silent on the Sundays of Advent, it returns in full on the night the angels first sang it. The booklet uses the simple chant setting known as the Missa de Angelis, which many parishes know.",
        `The readings: {{${CBO}isaiah/9/|Isaiah 9}}, on the people who walked in darkness; Psalm 96; {{${CBO}titus/2/|Titus 2}}, on the grace of God that has appeared; and {{${CBO}luke/2/|Luke 2:1–14}}, the birth in Bethlehem and the message to the shepherds.`,
        "The homily: the Holy See publishes the text on vatican.va, in English and other languages.",
        "The Creed: everyone kneels at the words that say the Son of God became man. On most Sundays Catholics only bow there; on Christmas and the Annunciation they kneel.",
        "The Prayer of the Faithful: five intentions, in Polish, French, Chinese, Portuguese and Swahili.",
        "The Eucharistic Prayer: the First, the ancient Roman Canon, which on this night has its own words for Christmas.",
        "The end: the Marian hymn Alma Redemptoris Mater, then O Come, All Ye Faithful in Latin. Children with flowers accompany the image of the Child Jesus to the Basilica's Nativity scene, where the pope stops to venerate it.",
      ],
      callout: {
        label: "Pray along",
        text: `Keep the {{${CBO_READINGS}|Christmas Mass readings}} open while you watch. The Mass during the Night and the Mass during the Day do not have the same readings.`,
      },
    },
    {
      id: "why-10pm",
      heading: "Why isn't the pope's Midnight Mass at midnight?",
      paragraphs: [
        `Because the Church does not ask for it. The Roman Missal calls it the Mass during the Night and sets no hour. "Midnight Mass" is the popular name, and the Vatican's own English agenda still uses it. Our [[/blog/catholic-feast-days/christmas-midnight-mass/|guide to Midnight Mass]] tells where the custom came from.`,
        "In St. Peter's the Mass did begin at midnight until 2009, when the Vatican moved it to 10:00 p.m. The spokesman at the time, Fr. Federico Lombardi, said there was no health alarm: Benedict XVI, then 82, would simply be less tired for the noon message on Christmas Day. Under Pope Francis it began at 9:30 p.m. in 2013 and at 7:30 p.m. in 2020, when Italy was under a pandemic curfew, and it remained in the early evening after the curfew was gone.",
        "In 2025 Leo XIV took it back to 10:00 p.m., and in 2026 he keeps that hour. For viewers in the United States the change is a welcome one: the Mass now falls in the middle of the afternoon on Christmas Eve, and it ends before many parishes begin their evening Masses.",
      ],
    },
    {
      id: "day-mass",
      heading: "Christmas morning: the Mass Leo XIV brought back",
      paragraphs: [
        `For about thirty years a viewer who turned on the television on Christmas morning saw the pope only at noon, on the balcony. The last pope to celebrate the Mass of Christmas Day had been St. John Paul II, in 1994. Leo XIV took it up again in his first year, and on December 25, 2026, he celebrates it once more at 10:00 a.m. in the Basilica.`,
        `This Mass has a different character. There is no stable and there are no shepherds in its Gospel. The Church reads the opening of St. John, {{${CBO}john/1/|John 1:1–18}}: the Word who was with God in the beginning became flesh and lived among us. The first reading is {{${CBO}isaiah/52/|Isaiah 52}}, on the messenger who brings good news over the mountains, and the second is {{${CBO}hebrews/1/|Hebrews 1}}, on the God who spoke through the prophets and now speaks through his Son. The night tells what happened; the day tells who he is.`,
        `The {{${BOOKLET_DAY}|2026 booklet}} has the faithful pray in Tagalog, Portuguese, Hindi, French and Arabic. One of the intentions is for those who have become instruments of hatred and war, that they may be converted and put an end to the noise of weapons.`,
      ],
    },
    {
      id: "urbi-et-orbi",
      heading: "Urbi et Orbi: the blessing at noon",
      paragraphs: [
        "At noon on Christmas Day the pope comes out on the central loggia, the balcony above the main doors of the Basilica. He gives a message about the state of the world and then the solemn blessing Urbi et Orbi, \"to the city and to the world.\" It is given at Christmas, at Easter and when a new pope is elected.",
        `The blessing carries a plenary indulgence, and you do not have to be in the Square. The Church's handbook of indulgences grants it also to those who, for a good reason, cannot be there and follow the rite devoutly by television or radio while it is taking place. A replay is worth watching, but the grant is for the live blessing. The usual conditions apply: confession, Communion, prayer for the pope's intentions and no attachment to sin. See our [[/blog/plenary-indulgence-guide/|guide to plenary indulgences]] and Catholic Bible Online's {{${CBO_URBI}|guide to Urbi et Orbi}}.`,
      ],
    },
    {
      id: "leo-2025",
      heading: "What Pope Leo XIV said on his first Christmas",
      paragraphs: [
        `On the night of December 24, 2025, it was raining in Rome. Before Mass the pope went out to the people in the Square who could not get in, thanked them for their courage and told them that the Basilica, large as it is, was not large enough for them all. Inside, his {{${NIGHT_2025}|homily}} began with the stars. For thousands of years people had searched the sky for answers, he said, and on this night the sign is given lower down, in a manger. He took from Benedict XVI a warning that runs through the whole text: where there is no room for the human person, there is no room for God.`,
        `The next morning his {{${DAY_2025}|homily on St. John's Gospel}} turned to the Word who comes into the world as a baby and cannot yet speak. He connected that silence with people whom no one hears, and named the families living in tents in Gaza, refugees, the homeless in our own cities and young people sent to fight.`,
        `At noon, in the {{${URBI_2025}|Urbi et Orbi message}}, he repeated a line of St. Leo the Great, the fifth-century pope whose name he bears: "The Lord's birth is the birth of peace." He prayed for the Middle East, Ukraine, Sudan, Congo, Haiti, Myanmar and other places in conflict, and said that peace begins when each person takes responsibility instead of accusing others.`,
      ],
    },
    {
      id: "obligation",
      heading: "Does watching the pope's Mass count for Christmas?",
      paragraphs: [
        "No. Christmas is a holy day of obligation, and in 2026 it falls on Friday, December 25. The obligation is fulfilled by taking part in person in a Mass celebrated in a Catholic rite, either on the day itself or on the evening before (Code of Canon Law, can. 1248 §1). A broadcast, however beautiful, is not attendance.",
        "Those who truly cannot go, such as the sick, the homebound, people caring for them, or those who would face a grave difficulty, are excused, and for them a televised Mass is a real help to prayer. Everyone else can watch the pope and still go to Mass at their parish: the night Mass from Rome is over before many U.S. evening Masses begin. To find your parish's times, see [[/blog/christmas-mass-near-me/|Christmas Mass near me]]. On Christmas, which is a solemnity, Friday abstinence does not apply.",
      ],
    },
    {
      id: "attend",
      heading: "Attending in Rome: tickets and what to expect",
      paragraphs: [
        `Tickets for the pope's celebrations are always free. The Vatican says so on its {{${VATICAN_TICKETS}|tickets page}}, where lay people apply through the Prefecture of the Papal Household. Bishops, priests and deacons use a separate form of the Office for Liturgical Celebrations. Never pay someone who offers to sell you a place.`,
        `For Christmas 2026 it is late to ask: Catholic Bible Online {{${CBO_SCHEDULE}|checked on December 24}} and found that the Prefecture had closed its December requests. The noon blessing is different. It is given over St. Peter's Square, in the open air. Come early, allow time for the security checks and dress for a Roman winter. If you hope to be inside for a future Christmas, watch the tickets page from the autumn on.`,
      ],
    },
    {
      id: "season",
      heading: "From New Year's Eve to the Baptism of the Lord",
      paragraphs: [
        "Christmas is a season, and the pope's calendar shows it. Four more celebrations follow the blessing:",
      ],
      list: [
        `December 31, 5:00 p.m. in Rome: First Vespers of Mary, Mother of God, with the {{${CBO_TE_DEUM}|Te Deum}}, the hymn of thanks for the year that is ending. It is evening prayer, not a Mass.`,
        "January 1, 10:00 a.m.: Mass of [[/blog/mary-mother-of-god-prayer-feast-guide/|Mary, Mother of God]], on the eighth day of Christmas and the 60th World Day of Peace.",
        "January 6, 10:00 a.m.: Mass of the Epiphany. The Vatican keeps the traditional date; in the United States the [[/blog/epiphany/|Epiphany]] is celebrated on Sunday, January 3, 2027.",
        "January 10, 9:30 a.m.: Mass of the [[/blog/baptism-of-the-lord-prayer-feast-guide/|Baptism of the Lord]] in the Sistine Chapel, where the pope baptizes babies. This feast closes the Christmas season. The hour is the one in the signed calendar; the Vatican's general agenda has shown 10:30 a.m., so check again closer to the day.",
      ],
    },
    {
      id: "pray",
      heading: "How to pray with the pope this Christmas",
      paragraphs: [
        "Watching can be more than background noise. A few simple ways to make it prayer:",
      ],
      list: [
        `Read {{${CBO}luke/2/|Luke 2}} as a family before the broadcast, so the Gospel is familiar when it is sung.`,
        "Listen to the Kalenda in silence. It is the shortest history of the world you will ever hear, and it ends in Bethlehem.",
        "When the Urbi et Orbi message lists the places at war, pray a Hail Mary for each one.",
        "Then go to your own parish, take part in Mass in person, and bring the pope's intentions with you.",
      ],
    },
  ],
  prayerHeading: "A prayer for the pope at Christmas",
  prayer:
    "Lord Jesus, born in Bethlehem for the whole world, bless your servant Pope Leo, the Bishop of Rome. As he celebrates your birth in St. Peter's this Christmas, give him strength, wisdom and joy. Let the peace the angels sang reach every place he names, every family that watches, and every heart that feels far from you. Make us one with him in faith and charity, and bring us to your altar this Christmas to receive you ourselves. Amen.",
  related: [
    { href: "/blog/christmas-mass-near-me/", label: "Christmas Mass near me: times and what to expect" },
    { href: "/blog/catholic-feast-days/christmas-midnight-mass/", label: "Christmas Midnight Mass: meaning and readings" },
    { href: "/blog/christmas-day/", label: "Christmas Day: what Catholics celebrate" },
    { href: "/blog/12-days-of-christmas/", label: "The 12 days of Christmas" },
    { href: "/blog/who-is-pope-leo-xiv/", label: "Who is Pope Leo XIV?" },
    { href: "/blog/plenary-indulgence-guide/", label: "Plenary indulgences: how they work" },
  ],
  faqs: [
    {
      question: "What time is the pope's Christmas Eve Mass in 2026?",
      answer:
        "It begins at 10:00 p.m. in Rome on Thursday, December 24, 2026. That is 4:00 p.m. Eastern, 3:00 p.m. Central, 2:00 p.m. Mountain and 1:00 p.m. Pacific. The preparation, with the singing of the Kalenda, starts 20 minutes earlier.",
    },
    {
      question: "What time is Urbi et Orbi on Christmas Day 2026?",
      answer:
        "At 12:00 noon in Rome on Friday, December 25, 2026, which is 6:00 a.m. Eastern, 5:00 a.m. Central, 4:00 a.m. Mountain and 3:00 a.m. Pacific. The pope gives it from the central loggia of St. Peter's Basilica.",
    },
    {
      question: "How can I watch the pope's Christmas Mass in the United States?",
      answer:
        "Vatican News streams it live on its website and YouTube channel. EWTN lists the Christmas Eve Mass at 3:45 p.m. Eastern on December 24, and the Christmas Day Mass at 4:00 a.m. Eastern on December 25 with a repeat at 6:30 p.m.",
    },
    {
      question: "Is the pope's Midnight Mass at midnight?",
      answer:
        "No. In 2026 it begins at 10:00 p.m. Rome time. The papal Mass has not started at midnight since 2008. Its liturgical name is the Mass during the Night, and the Missal does not set an hour for it.",
    },
    {
      question: "Does the pope celebrate Mass on Christmas Day?",
      answer:
        "Yes. Pope Leo XIV celebrates the Mass during the Day at 10:00 a.m. in St. Peter's Basilica. He restored the custom in 2025; the last pope to do it before him was St. John Paul II in 1994.",
    },
    {
      question: "What is the Kalenda sung before the pope's Christmas Mass?",
      answer:
        "It is the Christmas Proclamation from the Roman Martyrology. It places the birth of Jesus in the history of the world, counting from creation, Abraham, Moses and David to the reign of the emperor Augustus. At the Vatican it is sung in Latin just before the Mass during the Night.",
    },
    {
      question: "Does watching the pope's Christmas Mass on TV fulfill my obligation?",
      answer:
        "No. The Christmas obligation is fulfilled by attending Mass in person on December 25 or on the evening of December 24. People who cannot go because of illness or another serious reason are excused, and for them a broadcast is a good way to pray.",
    },
    {
      question: "Can I receive the Urbi et Orbi indulgence through television?",
      answer:
        "Yes, if you cannot be there in person and follow the blessing devoutly while it is being given. The usual conditions also apply: confession, Communion, prayer for the pope's intentions and freedom from attachment to sin.",
    },
    {
      question: "How much do tickets for Christmas Mass at the Vatican cost?",
      answer:
        "Nothing. Tickets for papal celebrations are always free. Lay people request them from the Prefecture of the Papal Household through the Vatican website, well before Christmas.",
    },
  ],
};

export default guide;
