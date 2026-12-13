import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const NOVENA = "https://catholicbibleonline.com/novenas/st-joseph/";

const DAYS = ["March 10", "March 11", "March 12", "March 13", "March 14", "March 15", "March 16", "March 17", "March 18"];
const WEEKDAYS = ["Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday"];

const guide: LiturgicalFeastGuide = {
  slug: "st-joseph-novena",
  title: "St. Joseph Novena 2027 (March 10–18) & the Holy Cloak Prayer",
  h1: "St. Joseph Novena 2027: March 10 to 18",
  description: "Pray the St. Joseph novena from March 10 to 18, 2027, before his solemnity on Friday, March 19. Daily prayers, the 30-day Holy Cloak novena from February 18, and what to pray for.",
  keywords: "st joseph novena 2027, st joseph novena, novena to st joseph, st joseph novena march 10, st joseph novena prayer 9 days, holy cloak of st joseph novena, holy cloak novena 2027, 30 day novena to st joseph, ewtn novena to st joseph, st joseph feast day 2027, solemnity of st joseph 2027, march 19 2027, st joseph novena for work, st joseph prayer",
  readTime: "8 min",
  datePublished: "2026-12-13",
  crumb: "St. Joseph Novena 2027",
  category: "Prayers & Devotions",
  lede: "March belongs to Saint Joseph. To end on the eve of his solemnity, the nine-day novena begins on Wednesday, March 10, 2027, and closes on Thursday, March 18. Those who want a longer preparation can begin the thirty-day Holy Cloak devotion on February 18.",
  answer: "The St. Joseph novena 2027 is prayed for nine days, from Wednesday, March 10, to Thursday, March 18, so that it ends on the eve of the Solemnity of Saint Joseph, Friday, March 19, 2027. Each day has a Gospel moment from Joseph's life, a reflection and a prayer; the full daily texts are on Catholic Bible Online's St. Joseph novena. The longer Holy Cloak of Saint Joseph devotion is prayed for thirty days, in honor of the years Jesus lived with Joseph; to finish on the feast, begin it on Thursday, February 18, 2027. Because March 19 is a solemnity, Catholics may eat meat that Friday even though it falls in Lent.",
  facts: [
    { label: "Novena dates", value: "Wednesday, March 10 – Thursday, March 18, 2027" },
    { label: "Feast", value: "Solemnity of Saint Joseph, Friday, March 19, 2027" },
    { label: "Holy Cloak (30 days)", value: "February 18 – March 19, 2027" },
    { label: "Daily prayers", value: "St. Joseph novena on Catholic Bible Online" },
  ],
  timelineHeading: "St. Joseph in Lent 2027",
  timeline: [
    { when: "Wednesday, February 10", what: "[[/blog/ash-wednesday/|Ash Wednesday]]. Lent begins." },
    { when: "Thursday, February 18", what: "Begin the 30-day Holy Cloak of Saint Joseph to end on his feast." },
    { when: "Wednesday, March 10", what: `Day 1 of the St. Joseph novena. {{${NOVENA}day-1/|Pray day 1}}.` },
    { when: "Thursday, March 18", what: `Day 9. {{${NOVENA}day-9/|Pray day 9}}.` },
    { when: "Friday, March 19", what: "Solemnity of Saint Joseph. Gloria and Creed at Mass; Friday abstinence lifted. Saint Joseph's Table in many Italian parishes." },
    { when: "Monday, April 5", what: "The Annunciation, moved from March 25 (Holy Thursday) to the Monday after the Second Sunday of Easter." },
  ],
  sections: [
    {
      id: "dates",
      heading: "St. Joseph novena 2027: the nine days",
      paragraphs: [
        `Pray one day at a time. Each link opens that day's Gospel reading, reflection and prayer on the {{${NOVENA}|St. Joseph novena at Catholic Bible Online}}, which uses the Douay-Rheims Bible.`,
      ],
      table: {
        caption: "St. Joseph novena 2027",
        headers: ["Day", "Date", "Pray"],
        rows: DAYS.map((d, i) => [
          `Day ${i + 1}`,
          `${WEEKDAYS[i]}, ${d}`,
          `{{${NOVENA}day-${i + 1}/|St. Joseph novena, day ${i + 1}}}`,
        ]),
      },
      callout: {
        label: "Started late?",
        text: "Begin the day you find this page and keep going for nine days. A novena that ends after the feast is still a novena; Saint Joseph is not keeping a stopwatch.",
      },
    },
    {
      id: "how",
      heading: "How to pray the St. Joseph novena",
      list: [
        "Choose a time each day, ideally the same one: morning prayer, lunch break, or before bed.",
        "Name your intention at the start. Saint Joseph is invoked for work, a home, a happy death, families and fathers, and the Church.",
        `Read the Gospel moment of the day, for example the angel's message in a dream ({{${CBO}matthew/1/|Matthew 1:18–25}}) or the finding in the Temple ({{${CBO}luke/2/|Luke 2:41–52}}).`,
        "Pray the day's prayer slowly, then an Our Father, a Hail Mary and a Glory Be.",
        "End with a short invocation: \"Saint Joseph, pray for us.\"",
      ],
    },
    {
      id: "holy-cloak",
      heading: "The Holy Cloak of Saint Joseph (30 days)",
      paragraphs: [
        "The Holy Cloak is a traditional devotion of thirty days, one day for each year Jesus is believed to have lived under Joseph's care in Nazareth. The faithful ask to be covered by Joseph's protection as by a cloak, and offer each day a set of prayers in his honor.",
        "In 2027, to finish on the solemnity, begin on Thursday, February 18 and pray through Friday, March 19. To finish on the eve, as many prefer, begin on Wednesday, February 17. Either way, the last nine days of the Holy Cloak overlap with the nine-day novena, and both can be prayed together.",
      ],
      callout: {
        label: "30 days or 9?",
        text: "Both are good. The nine-day novena is simpler and fits a busy Lent; the thirty-day devotion suits a long, serious intention such as finding work or selling a home.",
      },
    },
    {
      id: "intentions",
      heading: "St. Joseph novenas for particular needs",
      paragraphs: [
        "Many people pray to Saint Joseph for a specific need. These guides follow the same pattern with their own prayers:",
      ],
      list: [
        "[[/blog/st-joseph-novena-for-employment/|St. Joseph novena for employment]]",
        "[[/blog/st-joseph-novena-for-buying-a-house/|St. Joseph novena for buying a house]]",
        "[[/blog/st-joseph-novena-selling-house/|St. Joseph novena for selling a house]]",
        "[[/blog/prayer-to-st-joseph/|Prayers to Saint Joseph]]",
      ],
    },
    {
      id: "feast",
      heading: "March 19, 2027: the Solemnity of Saint Joseph in Lent",
      paragraphs: [
        "Saint Joseph's day almost always falls in Lent, and in 2027 it is a Friday. A solemnity outranks the Lenten weekday: the Gloria is sung, the Creed is said, and the Friday obligation to abstain from meat does not apply. See [[/blog/solemnity-of-saint-joseph/|the Solemnity of Saint Joseph]].",
        "Italian and Italian-American parishes keep the Saint Joseph's Table, an altar of bread, fava beans and sweets blessed and shared with the poor, a custom that grew from a Sicilian famine said to have ended through his intercession. The day is not a holy day of obligation in the United States.",
      ],
    },
  ],
  prayerHeading: "A prayer to Saint Joseph",
  prayer: "Saint Joseph, guardian of the Redeemer and spouse of the Virgin Mary, to you God entrusted his only Son, and in you Mary placed her trust. Show yourself a father to us also, and guide us in the path of life. Obtain for us grace, mercy and courage, and defend us from every evil. Amen.",
  related: [
    { href: "/blog/saint-joseph-complete-guide/", label: "Saint Joseph: complete guide" },
    { href: "/blog/solemnity-of-saint-joseph/", label: "The Solemnity of Saint Joseph" },
    { href: "/blog/catholic-novena-calendar/", label: "Catholic novena calendar" },
    { href: "/blog/lent-calendar/", label: "Lent 2027 calendar, day by day" },
    { href: "/blog/our-lady-of-lourdes-novena/", label: "Our Lady of Lourdes novena 2027" },
  ],
  faqs: [
    { question: "When do you start the St. Joseph novena in 2027?", answer: "On Wednesday, March 10, 2027, to finish on Thursday, March 18, the eve of his solemnity." },
    { question: "When is the feast of Saint Joseph in 2027?", answer: "Friday, March 19, 2027. It is a solemnity, so Friday abstinence from meat is lifted that day." },
    { question: "When do you start the Holy Cloak novena to Saint Joseph?", answer: "It lasts thirty days. To end on March 19, 2027, begin on February 18; to end on the eve, begin on February 17." },
    { question: "Where can I find the daily prayers?", answer: "The full prayers for all nine days are on Catholic Bible Online's St. Joseph novena, linked in the table above." },
    { question: "Can I pray the St. Joseph novena at another time of year?", answer: "Yes. Novenas can be prayed at any time for any good intention. Many also pray to Saint Joseph before May 1, the memorial of Saint Joseph the Worker." },
  ],
};

export default guide;
