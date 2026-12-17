import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const VATICAN_TICKETS = "https://www.vatican.va/content/vatican/en/prenotazione-celebrazioni-udienze.html";
const VATICAN_LITURGY = "https://www.vatican.va/content/liturgy/en.html";
const NIGHT_2025 = "https://www.vatican.va/content/leo-xiv/en/homilies/2025/documents/20251224-messa-notte-natale.html";
const DAY_2025 = "https://www.vatican.va/content/leo-xiv/en/homilies/2025/documents/20251225-messa-natale.html";
const URBI_2025 = "https://www.vatican.va/content/leo-xiv/en/messages/urbi/documents/20251225-urbi-et-orbi-natale.html";

const guide: LiturgicalFeastGuide = {
  slug: "pope-christmas-mass",
  title: "Pope Leo XIV Christmas Mass 2026: Time, How to Watch, and the Urbi et Orbi Blessing",
  h1: "The Pope's Christmas Mass 2026",
  description:
    "Pope Leo XIV's second Christmas: when the Vatican Christmas Masses and the Urbi et Orbi blessing take place, how to watch from the U.S., time zones, tickets and the indulgence.",
  keywords:
    "pope leo christmas mass, vatican christmas mass 2026, pope christmas mass time, urbi et orbi 2026, watch pope christmas mass, christmas mass st peter's basilica, papal christmas mass",
  readTime: "10 min",
  datePublished: "2026-12-10",
  dateModified: "2026-12-10",
  crumb: "Pope's Christmas Mass",
  category: "Liturgy & Worship",
  lede:
    "Christmas 2026 is the second Christmas of Pope Leo XIV, the Chicago-born Augustinian elected on May 8, 2025. Each year the pope celebrates Christmas in St. Peter's Basilica and gives the Urbi et Orbi blessing on Christmas Day, and millions follow from home. Here is what happens, how the schedule is announced, and how to watch from the United States.",
  answer: `The pope's Christmas celebrations take place at the Vatican on December 24 and 25. In 2025, Pope Leo XIV celebrated the {{${NIGHT_2025}|Mass during the Night}} in St. Peter's Basilica on Wednesday, December 24, the {{${DAY_2025}|Mass during the Day}} on December 25, and gave the {{${URBI_2025}|Urbi et Orbi blessing}} from the central loggia of the Basilica the same day. The Holy See publishes the exact times for 2026 on its {{${VATICAN_LITURGY}|papal liturgical calendar}}; until then, treat any time you see as provisional. You can watch live on Vatican Media and EWTN, but watching does not replace going to Mass yourself: for that, see [[/blog/christmas-mass-near-me/|Christmas Mass near me]].`,
  facts: [
    { label: "Pope", value: "Leo XIV (Robert Francis Prevost), elected May 8, 2025" },
    { label: "Christmas Eve 2026", value: "Thursday, December 24: Mass during the Night, St. Peter's Basilica" },
    { label: "Christmas Day 2026", value: "Friday, December 25: Urbi et Orbi from the central loggia" },
    { label: "Official times", value: "Published by the Holy See on the papal liturgical calendar" },
  ],
  timelineHeading: "The pope's Christmas season, as celebrated in 2025–26",
  timeline: [
    { when: "Dec 24, 2025", what: "Pope Leo XIV's first Christmas: Mass during the Night in St. Peter's Basilica. He first greeted, in the rain, the crowd who could not fit inside and followed on screens in the Square." },
    { when: "Dec 25, 2025", what: "Mass during the Day in St. Peter's Basilica, and the Urbi et Orbi message and blessing from the central loggia." },
    { when: "Dec 31, 2025", what: "First Vespers of Mary, Mother of God and the Te Deum in thanksgiving for the year." },
    { when: "Jan 1, 2026", what: "Mass of Mary, Mother of God, in St. Peter's Basilica." },
    { when: "Jan 6, 2026", what: "Epiphany: closing of the Holy Door of the 2025 Jubilee and Mass in St. Peter's Basilica." },
  ],
  sections: [
    {
      id: "schedule",
      heading: "When is the pope's Christmas Mass in 2026?",
      paragraphs: [
        `Christmas Eve 2026 falls on Thursday, December 24, and Christmas Day on Friday, December 25. As of December 10, the Vatican had not yet confirmed the times for Pope Leo XIV's Christmas 2026 celebrations on the pages we could check. The Office of the Liturgical Celebrations of the Supreme Pontiff posts them on the Holy See's {{${VATICAN_LITURGY}|liturgical celebrations}} page, usually in the weeks before Christmas, and Vatican News announces them as well.`,
        "What we can say with confidence comes from last year. On his first Christmas as pope, Leo XIV kept the pattern of recent pontificates: the Mass during the Night on the evening of December 24 in St. Peter's Basilica, then on December 25 the Mass during the Day and the Urbi et Orbi message and blessing from the central loggia, the balcony above the Basilica's main door.",
        "Under Pope Francis the night Mass was moved well before midnight, commonly 7:30 p.m. Rome time in recent years, and in 2024 it began with the opening of the Holy Door for the Jubilee. Times can change from year to year, so check the official calendar before you plan your evening around a broadcast.",
      ],
      callout: {
        label: "Recent practice, not a promise",
        text: "Pattern of recent years: Mass during the Night on the evening of December 24 in St. Peter's Basilica; Urbi et Orbi around midday on December 25 from the central loggia. The exact 2026 times are whatever the Holy See publishes.",
      },
    },
    {
      id: "time-zones",
      heading: "What time is that in the United States?",
      paragraphs: [
        "In late December, Rome is on Central European Time (UTC+1), six hours ahead of Eastern Time and nine hours ahead of Pacific Time. Once the Vatican publishes the 2026 times, find the matching row below. The rows show times the papal Christmas celebrations have used in recent years; they are a conversion aid, not an announcement.",
      ],
      table: {
        caption: "Rome time converted to U.S. time zones (late December)",
        headers: ["If Rome time is", "Eastern (ET)", "Central (CT)", "Mountain (MT)", "Pacific (PT)"],
        rows: [
          ["7:00 p.m., Dec 24", "1:00 p.m.", "12:00 noon", "11:00 a.m.", "10:00 a.m."],
          ["7:30 p.m., Dec 24", "1:30 p.m.", "12:30 p.m.", "11:30 a.m.", "10:30 a.m."],
          ["10:00 p.m., Dec 24", "4:00 p.m.", "3:00 p.m.", "2:00 p.m.", "1:00 p.m."],
          ["10:00 a.m., Dec 25", "4:00 a.m.", "3:00 a.m.", "2:00 a.m.", "1:00 a.m."],
          ["12:00 noon, Dec 25", "6:00 a.m.", "5:00 a.m.", "4:00 a.m.", "3:00 a.m."],
        ],
      },
      callout: {
        label: "Tip for U.S. viewers",
        text: "Because of the time difference, the pope's Christmas Eve Mass airs in the U.S. on the afternoon or early evening of December 24, before most parish Christmas Eve Masses, and the Urbi et Orbi airs early on Christmas morning. Both are usually available to replay later the same day.",
      },
    },
    {
      id: "watch",
      heading: "How to watch the pope's Christmas Mass",
      paragraphs: [
        "The Holy See's own channels carry every papal celebration live, free and with commentary in several languages:",
      ],
      list: [
        "Vatican Media and Vatican News: live streams on vaticannews.va and on the Vatican News YouTube channel, with English commentary.",
        `The Holy See's website: the {{${VATICAN_TICKETS}|audiences and celebrations page}} on vatican.va embeds the live stream of the Holy Father's ceremonies.`,
        "EWTN: in the United States, EWTN usually carries the papal Christmas Mass and the Urbi et Orbi live on its television network and on its website and app, often with a replay later in the day. Check your provider's listing or EWTN's online schedule for the exact slot.",
        "Many Catholic radio stations and diocesan channels also relay the Vatican feed.",
      ],
    },
    {
      id: "what-happens",
      heading: "What happens at the pope's Christmas Mass",
      paragraphs: [
        `The Mass during the Night is the Christmas Mass most people picture. Before it begins, the Christmas Proclamation, often called the Kalenda, may be sung: an ancient text from the Roman Martyrology that places the birth of Christ within the whole history of salvation, from creation through Abraham, Moses, David and the founding of Rome, to the night in Bethlehem. At the papal Mass the image of the Child Jesus is unveiled and honored, and children have often brought flowers to it.`,
        `The readings are those of every Catholic parish that night: {{${CBO}isaiah/9/|Isaiah 9}} ("The people who walked in darkness have seen a great light"), {{${CBO}titus/2/|Titus 2}}, and the Gospel of the birth of Jesus in {{${CBO}luke/2/|Luke 2:1–14}}, with the angels' song "Glory to God in the highest." The pope preaches the homily, which the Holy See publishes the same night in several languages. In 2025, Pope Leo XIV began his by recalling how people across the earth have looked up at the night sky and named the stars.`,
        `The Mass during the Day on December 25 uses the Gospel of {{${CBO}john/1/|John 1:1–18}}, "the Word became flesh," with {{${CBO}isaiah/52/|Isaiah 52}} as the first reading. In 2025 Pope Leo XIV opened his homily with that reading's cry to "break forth together into songs of joy."`,
      ],
    },
    {
      id: "urbi-et-orbi",
      heading: "The Urbi et Orbi blessing on Christmas Day",
      paragraphs: [
        "Urbi et Orbi is Latin for \"to the city and to the world.\" Twice a year, on Christmas and Easter, the pope comes out on the central loggia of St. Peter's Basilica, gives a message to Rome and the whole world, and imparts his solemn apostolic blessing. A pope also gives it on the day of his election. The Christmas message usually surveys the world's wars and sufferings and prays for peace in each place by name.",
        "The blessing carries a plenary indulgence. The Church grants it to the faithful who receive the papal blessing devoutly, including those who follow it live by radio, television or other media, and the announcement read before the blessing says so. The usual conditions apply: being free of attachment to sin, sacramental confession, Holy Communion and prayer for the pope's intentions, within the period the Church allows. Our [[/blog/plenary-indulgence-guide/|guide to plenary indulgences]] explains those conditions.",
      ],
      callout: {
        label: "Following it live",
        text: "To receive the blessing through the media, follow it live, not as a later replay, and pray with attention when the pope gives it.",
      },
    },
    {
      id: "obligation",
      heading: "Does watching the pope's Mass count for Christmas?",
      paragraphs: [
        "No. Christmas is a holy day of obligation, and in 2026 it falls on Friday, December 25. The obligation is fulfilled by taking part in person in a Mass celebrated in a Catholic rite, either on the day itself or on the evening before (Code of Canon Law, can. 1248 §1). A broadcast, however beautiful, is not attendance.",
        "Those who truly cannot go, such as the sick, the homebound, people caring for them, or those who would face a grave difficulty, are excused, and for them a televised Mass is a real help to prayer. Everyone else can watch the pope and still go to Mass at their parish: the Vatican's night Mass usually ends before U.S. Christmas Eve Masses begin. To find your parish's times, see [[/blog/christmas-mass-near-me/|Christmas Mass near me]]. On Christmas, which is a solemnity, Friday abstinence does not apply.",
      ],
    },
    {
      id: "attend",
      heading: "Attending in Rome: tickets",
      paragraphs: [
        `If you will be in Rome, tickets for the Holy Father's liturgical celebrations are always free. Lay faithful request them from the Prefecture of the Papal Household through the Holy See's {{${VATICAN_TICKETS}|tickets page}}; bishops and priests who wish to concelebrate apply through the Office of the Liturgical Celebrations of the Supreme Pontiff. Seats inside St. Peter's Basilica are limited, so apply early. Anyone selling tickets is not acting for the Vatican.`,
        "In 2025 the Basilica could not hold everyone, and many followed the Mass on large screens in St. Peter's Square. Before the Mass, Pope Leo XIV went out to greet them in the rain, telling them the Basilica was very large but not large enough to receive them all. If you go, dress warmly, arrive early for security checks, and expect a long wait.",
      ],
    },
    {
      id: "season",
      heading: "The pope's other celebrations of the Christmas season",
      paragraphs: [
        "Christmas at the Vatican does not end on December 25. In recent years the pope's Christmas season has included these celebrations; the 2026–27 dates and times will be confirmed by the Holy See.",
      ],
      list: [
        "December 31: First Vespers of Mary, Mother of God, with the Te Deum in thanksgiving for the year, in St. Peter's Basilica (Leo XIV, 2025).",
        "January 1: Mass of Mary, Mother of God, also the World Day of Peace, in St. Peter's Basilica (Leo XIV, 2026). In the U.S., January 1, 2027 is a Friday and a holy day of obligation.",
        "January 6: the Epiphany. In 2026 Leo XIV closed the Holy Door of the 2025 Jubilee and celebrated Mass that day. In the U.S. the Epiphany moves to the Sunday between January 2 and 8, which is January 3 in 2027.",
        "The Baptism of the Lord: in recent years the pope has baptized infants in the Sistine Chapel on this Sunday.",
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
        "Pray for Pope Leo XIV by name; the Christmas season is his second as Bishop of Rome.",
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
    { href: "/blog/who-is-pope-leo-xiv/", label: "Who is Pope Leo XIV?" },
    { href: "/blog/how-cardinals-are-chosen/", label: "Pope Leo XIV's new cardinals and how cardinals are chosen" },
    { href: "/blog/plenary-indulgence-guide/", label: "Plenary indulgences: how they work" },
  ],
  faqs: [
    {
      question: "What time is Pope Leo XIV's Christmas Mass in 2026?",
      answer:
        "The Holy See publishes the official times on its papal liturgical calendar, usually in December. In recent years the Mass during the Night has been on the evening of December 24 in St. Peter's Basilica; under Pope Francis it commonly began at 7:30 p.m. Rome time, which is 1:30 p.m. Eastern. Check the official calendar or Vatican News for the 2026 time.",
    },
    {
      question: "How can I watch the pope's Christmas Mass in the United States?",
      answer:
        "Vatican News streams it live with English commentary on its website and YouTube channel, and EWTN usually carries it live on television, online and in its app, often with a replay later the same day.",
    },
    {
      question: "What time is the Urbi et Orbi blessing on Christmas Day?",
      answer:
        "It is traditionally given around midday Rome time on December 25 from the central loggia of St. Peter's Basilica. Midday in Rome is 6 a.m. Eastern and 3 a.m. Pacific. The Holy See confirms the time each year.",
    },
    {
      question: "Does watching the pope's Christmas Mass on TV fulfill my obligation?",
      answer:
        "No. The Christmas obligation is fulfilled by attending Mass in person on December 25 or on the evening of December 24. People who cannot go because of illness or another serious reason are excused, and for them a broadcast is a good way to pray.",
    },
    {
      question: "Can I get a plenary indulgence from the Urbi et Orbi blessing on TV?",
      answer:
        "Yes. The Church grants a plenary indulgence to those who receive the papal blessing devoutly, including through radio, television or other media when following it live, under the usual conditions of confession, Communion, prayer for the pope's intentions and freedom from attachment to sin.",
    },
    {
      question: "Did Pope Leo XIV celebrate Christmas Mass in 2025?",
      answer:
        "Yes. On December 24, 2025 he celebrated the Mass during the Night in St. Peter's Basilica, after greeting the crowd in the rain-soaked Square, and on December 25 he celebrated the Mass during the Day and gave the Urbi et Orbi message and blessing.",
    },
    {
      question: "How do I get tickets for Christmas Mass at the Vatican?",
      answer:
        "Tickets for papal celebrations are always free. Lay faithful request them from the Prefecture of the Papal Household through the tickets page on vatican.va. Space inside the Basilica is limited, so apply well in advance.",
    },
    {
      question: "Is the pope's Christmas Eve Mass at midnight?",
      answer:
        "Not anymore. It is the Mass during the Night, which the Church does not require to begin at midnight. Recent popes have celebrated it in the evening of December 24, and the exact time is announced by the Holy See each year.",
    },
  ],
};

export default guide;
