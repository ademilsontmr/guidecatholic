import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";

const guide: LiturgicalFeastGuide = {
  slug: "ash-wednesday",
  title: "Ash Wednesday 2027 (Feb 10): Date, Mass & Lent Calendar",
  h1: "Ash Wednesday 2027: Wednesday, February 10",
  description: "Ash Wednesday 2027 is Wednesday, February 10. Mass and ashes, this year's fast day, the readings, and every Lent date through Easter on March 28.",
  keywords: "ash wednesday 2027, when is ash wednesday 2027, february 10 2027, ash wednesday mass 2027, lent 2027 calendar, fridays of lent 2027, easter 2027 march 28",
  readTime: "8 min",
  crumb: "Ash Wednesday 2027",
  category: "Liturgy & Worship",
  lede: "Lent 2027 begins on Wednesday, February 10. Here is what that day looks like at church, what it asks of you, and every date between the ashes and Easter on March 28.",
  answer: "Ash Wednesday is Wednesday, February 10, 2027, and Easter Sunday follows on March 28, 2027. It is not a Holy Day of Obligation, so Mass is encouraged rather than required, but it is a day of fasting and abstinence for Latin Catholics of the required ages. Most U.S. parishes offer several Masses with ashes, plus short services of the Word for people who cannot stay for a full Mass.",
  facts: [
    { label: "Date", value: "Wednesday, February 10, 2027" },
    { label: "Obligation", value: "Not a Holy Day of Obligation" },
    { label: "Penance", value: "Fast (ages 18 to 59) and abstinence (14 and older)" },
    { label: "Easter Sunday", value: "March 28, 2027" },
  ],
  timeline: [
    { when: "Tuesday, February 9, 2027", what: "Mardi Gras, or Shrove Tuesday: the last day before Lent, traditionally a day to go to confession." },
    { when: "Wednesday, February 10, 2027", what: "Ash Wednesday. Ashes, fast, and abstinence." },
    { when: "Friday, February 12, 2027", what: "First Friday of Lent. Abstinence from meat." },
    { when: "Sunday, February 14, 2027", what: "First Sunday of Lent; catechumens are usually sent to the bishop for the Rite of Election." },
    { when: "Thursday, March 25, 2027", what: "Holy Thursday. Lent ends as the evening Mass of the Lord's Supper begins." },
    { when: "Sunday, March 28, 2027", what: "Easter Sunday." },
  ],
  sections: [
    {
      id: "planning-the-day",
      heading: "Planning February 10, 2027",
      paragraphs: [
        "Ash Wednesday 2027 is an ordinary working and school day in the United States, which is why parishes spread their liturgies across it. A typical schedule includes an early morning Mass before work, a noon Mass, and an evening Mass, with a bilingual or Spanish Mass in many dioceses. Catholic schools often hold their own Mass in the morning. Check your parish bulletin or website in late January; schedules for Ash Wednesday are usually posted with the rest of the Lent calendar.",
        "If you cannot get to a full Mass, ask whether the parish offers a Liturgy of the Word with the distribution of ashes. The Church allows ashes to be blessed and given outside Mass in this way, with Scripture readings and prayer. Hospitals, nursing homes, and college campus ministries frequently arrange visits so that the sick and the busy can receive them. Ashes are not a ticket to collect, though; if you can attend Mass, the full liturgy is the better way to begin.",
        "Remember that the fast starts at midnight, not at Mass time. Plan your one full meal for the part of the day when you will need it most, and keep the meatless menu in mind before you shop on Tuesday. Families with children can talk through the day at dinner on Mardi Gras so the change on Wednesday morning makes sense to them.",
      ],
    },
    {
      id: "the-mass",
      heading: "What happens at Ash Wednesday Mass",
      paragraphs: [
        "The priest wears violet, the color of Lent. The Gloria is not sung, and the Alleluia before the Gospel is replaced by a Lenten acclamation; both return at Easter. Instead of the usual Penitential Act at the start of Mass, the rite of ashes takes its place after the homily: the priest blesses the ashes with holy water and a prayer, and then the people come forward.",
        "The minister traces a cross on each forehead and says one of the two formulas from the Missal, either the call to repent from Mark 1:15 or the words from Genesis 3:19 about dust. Lay ministers often help in large parishes. After everyone has received ashes, Mass continues with the Prayer of the Faithful and the Liturgy of the Eucharist. Expect a crowded church and allow extra time for parking; Ash Wednesday draws some of the largest weekday attendance of the year.",
        "Communion is received as on any day, and the usual one-hour Eucharistic fast applies. For a fuller explanation of why the Church uses ashes and what the words mean, see [[/blog/ash-wednesday-guide/|what Ash Wednesday means]].",
      ],
    },
    {
      id: "readings",
      heading: "The readings at Mass",
      paragraphs: [
        "The readings for Ash Wednesday are the same every year. They set the terms of the next forty days: return to God with the whole heart, be reconciled, and do good works for the Father who sees in secret rather than for an audience.",
      ],
      list: [
        `First reading: {{${CBO}joel/2/|Joel 2:12-18}}, "Rend your hearts, not your garments."`,
        `Responsorial psalm: [[/blog/psalm-51/|Psalm 51]], "Be merciful, O Lord, for we have sinned."`,
        `Second reading: {{${CBO}2-corinthians/5/|2 Corinthians 5:20 to 6:2}}, "Now is a very acceptable time; behold, now is the day of salvation."`,
        `Gospel: {{${CBO}matthew/6/|Matthew 6:1-6, 16-18}}, almsgiving, prayer, and fasting done in secret.`,
      ],
    },
    {
      id: "penance-this-year",
      heading: "Fasting and abstinence in Lent 2027",
      paragraphs: [
        "On February 10 and on Good Friday, March 26, Catholics aged 18 through 59 fast and everyone 14 and older abstains from meat; the sick, pregnant and nursing women, and others with a serious reason are excused. Abstinence also applies on every Friday of Lent. That is the short version. The full rules, including what counts as a smaller meal and as meat, are on the [[/blog/ash-wednesday-fasting-rules/|fasting and abstinence rules]] page.",
        "One date needs attention this year. March 19, 2027 is a Friday in Lent and also the Solemnity of Saint Joseph. Canon 1251 lifts Friday abstinence when a solemnity falls on a Friday, so meat is permitted that day, though many people keep another penance in its place.",
      ],
      table: {
        caption: "Days of abstinence in Lent 2027",
        headers: ["Date", "Day", "What applies"],
        rows: [
          ["February 10", "Ash Wednesday", "Fast and abstinence"],
          ["February 12, 19, 26", "Fridays of Lent", "Abstinence"],
          ["March 5 and 12", "Fridays of Lent", "Abstinence"],
          ["March 19", "Saint Joseph (solemnity)", "Abstinence lifted"],
          ["March 26", "Good Friday", "Fast and abstinence"],
        ],
      },
    },
    {
      id: "lent-2027-calendar",
      heading: "The Lent 2027 calendar",
      paragraphs: [
        "Lent runs from Ash Wednesday until the evening Mass of the Lord's Supper on Holy Thursday, when the Easter Triduum begins. Sundays keep their Lenten readings and violet vestments, except Laetare Sunday, when rose may be worn, but they are not fast days.",
        "Because March 25 falls on Holy Thursday in 2027, the Solemnity of the Annunciation is moved to Monday, April 5, 2027, after the Easter Octave.",
        "For every Friday, the counting of the forty days and the dates of Orthodox Great Lent, see [[/blog/when-is-lent/|Lent 2027 dates]].",
      ],
      table: {
        caption: "Lent and Holy Week 2027",
        headers: ["Date", "Day"],
        rows: [
          ["Wednesday, February 10", "Ash Wednesday"],
          ["Sunday, February 14", "First Sunday of Lent"],
          ["Sunday, February 21", "Second Sunday of Lent"],
          ["Sunday, February 28", "Third Sunday of Lent"],
          ["Sunday, March 7", "Fourth Sunday of Lent (Laetare)"],
          ["Sunday, March 14", "Fifth Sunday of Lent"],
          ["Friday, March 19", "Solemnity of Saint Joseph"],
          ["Sunday, March 21", "Palm Sunday of the Passion of the Lord"],
          ["Thursday, March 25", "Holy Thursday; Lent ends at the evening Mass"],
          ["Friday, March 26", "Good Friday"],
          ["Saturday, March 27", "Holy Saturday and the Easter Vigil after nightfall"],
          ["Sunday, March 28", "Easter Sunday"],
        ],
      },
    },
    {
      id: "overlaps",
      heading: "Valentine's Day, Mardi Gras, and Saint Patrick in 2027",
      paragraphs: [
        "Valentine's Day falls on Sunday, February 14, 2027, the First Sunday of Lent. Sundays are not days of fasting or abstinence, so there is no conflict with the law of the Church, though some couples choose to keep the celebration simple in the spirit of the season. Mardi Gras is Tuesday, February 9, the day before the ashes.",
        "Saint Patrick's Day, Wednesday, March 17, 2027, is a Lenten weekday. It is not a day of abstinence, since it is not a Friday, and the usual Lenten character of the day remains. Parishes with Irish traditions often celebrate with a Mass and a parish dinner.",
      ],
    },
    {
      id: "a-plan",
      heading: "A simple plan for Lent 2027",
      paragraphs: [
        "Choose one practice for each of the three works named in the Ash Wednesday Gospel and decide it before February 10 rather than at the end of Mass. Keep it small enough to last until March 25. For fifty ideas and a way to choose, see [[/blog/what-to-give-up-for-lent/|what to give up for Lent]].",
      ],
      list: [
        "Prayer: the [[/blog/stations-of-the-cross/|Stations of the Cross]] on Fridays of Lent, or the daily Mass readings each morning.",
        "Fasting: one meal simplified each week, or one habit set aside until Easter.",
        "Almsgiving: a fixed sum set aside each week for the poor or a parish collection.",
        "Confession: book it early in Lent; see [[/blog/how-to-go-to-confession/|how to go to confession]].",
      ],
    },
  ],
  prayer: "Merciful Father, as we begin this Lent marked with ashes, remind us that we are dust and that you love us still. Give us honest repentance, steady prayer, and open hands, and bring us with joy to Easter. Amen.",
  related: [
    { href: "/blog/when-is-lent/", label: "Lent dates: start, end and every Friday" },
    { href: "/blog/fat-tuesday/", label: "Fat Tuesday, the day before" },
    { href: "/blog/lent-calendar/", label: "Lent calendar, day by day" },
    { href: "/blog/can-you-eat-chicken-during-lent/", label: "Can you eat chicken during Lent?" },
    { href: "/blog/ash-wednesday-guide/", label: "What Ash Wednesday means" },
    { href: "/blog/ash-wednesday-fasting-rules/", label: "Ash Wednesday fasting rules" },
    { href: "/blog/ash-wednesday-prayer-catholic-guide/", label: "Ash Wednesday prayers" },
    { href: "/blog/what-to-give-up-for-lent/", label: "What to give up for Lent" },
    { href: "/blog/complete-catholic-lent-guide/", label: "The complete Catholic Lent guide" },
    { href: "/blog/catholic-fasting-rules/", label: "Catholic fasting rules" },
    { href: "/blog/catholic-easter/", label: "Catholic Easter" },
    { href: "/blog/lent-prayers/", label: "Prayers for Lent" },
  ],
  faqs: [
    { question: "When is Ash Wednesday in 2027?", answer: "Wednesday, February 10, 2027." },
    { question: "Is Ash Wednesday 2027 a Holy Day of Obligation?", answer: "No. Mass on February 10 is strongly encouraged but not required. The fast and abstinence of the day still apply." },
    { question: "When is Easter 2027?", answer: "Sunday, March 28, 2027. Ash Wednesday falls 46 days earlier, on February 10." },
    { question: "Can I receive ashes without going to Mass?", answer: "Yes. Many parishes hold a short Liturgy of the Word with ashes, and ministers bring ashes to hospitals and nursing homes. Mass remains the fuller way to begin Lent." },
    { question: "Can Catholics eat meat on March 19, 2027?", answer: "Yes. It is the Solemnity of Saint Joseph, and canon 1251 lifts Friday abstinence on a solemnity." },
    { question: "Is Valentine's Day 2027 a day of fasting?", answer: "No. February 14, 2027 is the First Sunday of Lent, and Sundays are not days of fasting or abstinence." },
    { question: "When does Lent 2027 end?", answer: "At the beginning of the evening Mass of the Lord's Supper on Holy Thursday, March 25, 2027." },
  ],
};

export default guide;
