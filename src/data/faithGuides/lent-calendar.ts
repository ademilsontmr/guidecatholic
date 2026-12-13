import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const MONTHS = ["January", "February", "March", "April"];

const NOTES: Record<string, string> = {
  "2-10": "[[/blog/ash-wednesday/|Ash Wednesday]]. Fast and abstinence. Ashes.",
  "2-14": "First Sunday of Lent. Rite of Election for catechumens.",
  "2-21": "Second Sunday of Lent. The Transfiguration.",
  "2-22": "Chair of Saint Peter.",
  "2-28": "Third Sunday of Lent. First Scrutiny (Year A readings may be used).",
  "3-7": "Fourth Sunday of Lent, Laetare. Rose vestments may be worn.",
  "3-10": "The [[/blog/st-joseph-novena/|St. Joseph novena]] begins.",
  "3-14": "Fifth Sunday of Lent.",
  "3-17": "Saint Patrick.",
  "3-19": "Solemnity of Saint Joseph. Friday abstinence lifted.",
  "3-21": "Palm Sunday of the Passion of the Lord. Holy Week begins.",
  "3-25": "Holy Thursday. Lent ends at the evening Mass of the Lord's Supper.",
};

function lentRows(): string[][] {
  const rows: string[][] = [];
  const start = Date.UTC(2027, 1, 10);
  let fastDay = 0;
  for (let i = 0; i < 44; i++) {
    const d = new Date(start + i * 86400000);
    const dow = d.getUTCDay();
    const key = `${d.getUTCMonth() + 1}-${d.getUTCDate()}`;
    if (dow !== 0) fastDay += 1;
    let note = NOTES[key] ?? "";
    if (!note && dow === 5) note = "Friday of Lent: abstinence from meat.";
    rows.push([
      String(i + 1),
      `${WEEKDAYS[dow]}, ${MONTHS[d.getUTCMonth()]} ${d.getUTCDate()}`,
      dow === 0 ? "Sunday (not counted)" : String(fastDay),
      note,
    ]);
  }
  return rows;
}

const guide: LiturgicalFeastGuide = {
  slug: "lent-calendar",
  title: "Lent Calendar 2027: What Day of Lent Is It? (Day-by-Day)",
  h1: "Lent Calendar 2027: Every Day from Ash Wednesday to Easter",
  description: "A day-by-day Lent 2027 calendar from Ash Wednesday, February 10, to Easter, March 28: what day of Lent it is, how many days are left, Fridays, Sundays and Holy Week.",
  keywords: "lent calendar 2027, what day of lent is it, what day of lent is today, how many days of lent left, how many days until lent is over, lent 2027 day by day, lent countdown 2027, 40 days of lent calendar, do sundays count in lent, lent calendar for kids, lent 2027 printable calendar, holy week 2027 dates, fridays of lent 2027",
  readTime: "6 min",
  datePublished: "2026-12-13",
  crumb: "Lent Calendar 2027",
  category: "Liturgy & Worship",
  lede: "Lent 2027 runs from Ash Wednesday, February 10, to Holy Thursday, March 25, and the forty days of fasting reach to Holy Saturday, March 27. Find today's date below to see which day of Lent it is, which of the forty it counts as, and what the Church keeps that day.",
  answer: "Lent 2027 begins on Ash Wednesday, February 10, and the liturgical season ends on the evening of Holy Thursday, March 25: 44 days. The traditional \"forty days\" are counted from Ash Wednesday to Holy Saturday, March 27, leaving out the six Sundays, which are always days of the Resurrection. To find what day of Lent it is, look up the date in the calendar below: the first column counts every day of the season, and the third counts the forty days of fasting. Easter Sunday is March 28, 2027.",
  facts: [
    { label: "Lent begins", value: "Ash Wednesday, February 10, 2027" },
    { label: "Lent ends", value: "Holy Thursday evening, March 25 (day 44)" },
    { label: "The forty days", value: "February 10 – March 27, without Sundays" },
    { label: "Easter", value: "Sunday, March 28, 2027" },
  ],
  timelineHeading: "Lent 2027 at a glance",
  timeline: [
    { when: "Tuesday, February 9", what: "[[/blog/fat-tuesday/|Fat Tuesday]], the day before Lent." },
    { when: "Wednesday, February 10", what: "Ash Wednesday. Day 1." },
    { when: "Sunday, March 7", what: "Laetare Sunday, the midpoint. Day 26." },
    { when: "Sunday, March 21", what: "Palm Sunday. Holy Week begins. Day 40." },
    { when: "Thursday, March 25", what: "Holy Thursday. Lent ends at the evening Mass; the Triduum begins. Day 44." },
    { when: "Friday, March 26", what: "Good Friday. Fast and abstinence. Day 39 of the forty." },
    { when: "Saturday, March 27", what: "Holy Saturday. Day 40 of the forty. The Easter Vigil after nightfall." },
    { when: "Sunday, March 28", what: "Easter Sunday." },
  ],
  sections: [
    {
      id: "calendar",
      heading: "The Lent 2027 calendar, day by day",
      paragraphs: [
        "\"Day of Lent\" counts every day of the season from Ash Wednesday. \"Day of the forty\" skips Sundays, which is how the traditional forty days of fasting are reached by Holy Saturday.",
      ],
      table: {
        caption: "Every day of Lent 2027",
        headers: ["Day of Lent", "Date", "Day of the forty", "What the Church keeps"],
        rows: lentRows(),
      },
      callout: {
        label: "After Holy Thursday",
        text: "Good Friday, March 26, is day 39 of the forty, and Holy Saturday, March 27, is day 40. They belong to the Easter Triduum rather than to Lent, but the Paschal fast continues until the Easter Vigil.",
      },
    },
    {
      id: "count",
      heading: "Do Sundays count in Lent?",
      paragraphs: [
        "Sundays are part of the season of Lent: they are called the First, Second, Third, Fourth and Fifth Sundays of Lent, and the priest wears violet. But they are not counted among the forty days of fasting, because every Sunday celebrates the Resurrection. That is why Lent, from Ash Wednesday to Holy Saturday, is 46 days long and still makes forty.",
        "Can you break your Lenten sacrifice on Sundays? The Church's rules of fast and abstinence do not apply on Sundays, so there is no law either way. Personal sacrifices are personal: some people keep them on Sundays and some relax them. See [[/blog/what-happens-if-you-break-lent/|what happens if you break Lent]].",
      ],
    },
    {
      id: "left",
      heading: "How many days of Lent are left?",
      paragraphs: [
        "Find today's date in the calendar. The days left until Easter are the number of days between today and March 28. A quick guide for 2027:",
      ],
      list: [
        "On Ash Wednesday, February 10: 46 days to Easter.",
        "On the First Sunday, February 14: 42 days.",
        "On Laetare Sunday, March 7: 21 days, three weeks.",
        "On Saint Joseph's day, March 19: 9 days.",
        "On Palm Sunday, March 21: one week.",
        "On Holy Thursday, March 25: three days, the Triduum.",
      ],
    },
    {
      id: "kids",
      heading: "Using the calendar with children",
      list: [
        "Print the calendar and let a child color one square each evening.",
        "Mark the Fridays with a fish and the Sundays with a sun: Sundays are little Easters.",
        "Write the family's Lenten promises at the top, and the [[/blog/stations-of-the-cross/|Stations of the Cross]] on each Friday.",
        "Keep a jar for [[/blog/almsgiving-catholic-meaning/|almsgiving]] beside the calendar and bring it to Mass on Holy Thursday.",
      ],
    },
  ],
  prayerHeading: "A prayer for each day of Lent",
  prayer: "Lord Jesus, you fasted forty days in the desert for us. Walk with me through this day of Lent. Make my prayer honest, my fasting quiet, and my giving generous, so that day by day I may come closer to you and arrive at Easter with a new heart. Amen.",
  related: [
    { href: "/blog/lent-2027/", label: "Lent 2027 dates" },
    { href: "/blog/ash-wednesday/", label: "Ash Wednesday 2027" },
    { href: "/blog/can-you-eat-chicken-during-lent/", label: "Can you eat chicken during Lent?" },
    { href: "/blog/what-happens-if-you-break-lent/", label: "What happens if you break Lent?" },
    { href: "/blog/catholic-liturgical-calendar/", label: "Catholic liturgical calendar 2027" },
    { href: "/blog/stations-of-the-cross/", label: "The Stations of the Cross" },
  ],
  faqs: [
    { question: "When does Lent 2027 start and end?", answer: "It starts on Ash Wednesday, February 10, 2027, and ends on the evening of Holy Thursday, March 25. Easter is March 28." },
    { question: "How many days is Lent in 2027?", answer: "The liturgical season is 44 days, February 10 to March 25. The forty days of fasting run from February 10 to March 27, without the six Sundays." },
    { question: "Do Sundays count in Lent?", answer: "They are part of the season but are not counted among the forty days, because every Sunday celebrates the Resurrection." },
    { question: "What day of Lent is March 1, 2027?", answer: "Monday, March 1, is day 20 of Lent and day 17 of the forty." },
    { question: "What day of Lent is Saint Patrick's Day 2027?", answer: "Wednesday, March 17, is day 36 of Lent and day 31 of the forty." },
    { question: "When is Holy Week 2027?", answer: "From Palm Sunday, March 21, to Holy Saturday, March 27. Easter Sunday is March 28." },
  ],
};

export default guide;
