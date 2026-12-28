import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NATIVITY = "https://catholicbibleonline.com/blog/christmas-nativity-catholic-feast-guide/";
const CBO_DEC25 = "https://catholicbibleonline.com/calendar/december/25/";

const guide: LiturgicalFeastGuide = {
  slug: "christmas-day",
  title: "Christmas Day: What Catholics Celebrate on December 25",
  h1: "Christmas Day: The Nativity of the Lord, Hour by Hour",
  description: "Christmas Day 2026 is Friday, December 25. What the solemnity means: four Masses, the Incarnation, kneeling at the Creed, the octave, and how to keep the day.",
  keywords: "christmas day, christmas day 2026, christmas day catholic, nativity of the lord, december 25, what is christmas day, christmas day mass, christmas day meaning",
  readTime: "13 min",
  datePublished: "2026-11-03",
  crumb: "Christmas Day",
  category: "Liturgy & Worship",
  lede: "Christmas Day is not a morning of paper. It is the solemnity of the Nativity of the Lord: God the Son, born of Mary, in time. The Church is so unwilling to rush it that she gives the day four Masses, from the Vigil through the night, the dawn, and the full light of day.",
  answer: "Christmas Day is December 25 every year. In 2026 it falls on Friday and remains a Holy Day of Obligation. Any Mass of Christmas fulfills it, from the evening of December 24. The day proclaims the Incarnation: the Word became flesh (" + `{{${CBO}john/1/|John 1}}` + "). The Night Gospel is " + `{{${CBO}luke/2/|Luke 2}}` + ". The season begins at First Vespers of the 24th and runs to the Baptism of the Lord, January 10, 2027. " + `{{${CBO_DEC25}|December 25 on Catholic Bible Online}}` + " and " + `{{${CBO_NATIVITY}|the Nativity feast guide}}` + " walk the same day from the calendar side.",
  facts: [
    { label: "Date", value: "Friday, December 25, 2026" },
    { label: "Rank", value: "Solemnity of the Nativity of the Lord" },
    { label: "Obligation", value: "Yes; Vigil of the 24th or any Christmas Mass" },
    { label: "Friday abstinence", value: "Lifted — canon 1251 on solemnities" },
    { label: "Color", value: "White or gold; Gloria returns; kneel at the Incarnation in the Creed" },
  ],
  timeline: [
    { when: "Thursday evening, December 24", what: "First Vespers. Advent ends. Vigil Mass: \"tomorrow you will see his glory.\"" },
    { when: "Night of December 24–25", what: "Mass during the Night. Isaiah 9. Luke 2. Angels and shepherds. Often called Midnight Mass; midnight is a custom." },
    { when: "Dawn, December 25", what: "Mass at Dawn. The shepherds go to Bethlehem. \"Today a light will shine upon us.\"" },
    { when: "Day, December 25", what: "Mass during the Day. " + `{{${CBO}hebrews/1/|Hebrews 1}}` + " and John 1: the Child is the eternal Word." },
    { when: "Evening of the 25th", what: "The octave has begun. The Church is not finished. See [[/blog/catholic-christmas/|the 2026 octave and obligation guide]]." },
  ],
  sections: [
    {
      id: "what-the-day-is",
      heading: "What Christmas Day is",
      paragraphs: [
        "The USCCB calls Christmas one of the most important days of the Church year, second only to Easter, the feast of God becoming flesh. The Latin in carne is the point: not a metaphor, not a seasonal mood. The eternal Son, remaining God, takes a human nature from Mary (CCC 456–483). On this day the Creed pauses. All kneel at \"and by the Holy Spirit was incarnate of the Virgin Mary, and became man\" (GIRM 137).",
        "That kneeling is the meaning of Christmas Day in one gesture. Gifts, trees, and lights are allowed to stand around it. They are not allowed to replace it. " + `{{${CBO_NATIVITY}|Catholic Bible Online's Nativity guide}}` + " says the same in calendar language: God enters history — poverty, census, manger — to redeem it from within.",
      ],
      callout: {
        label: "Every Eucharist is a little Christmas",
        text: "The USCCB notes that every Mass is like Christmas: bread and wine become his Body and Blood, and in a sense he is born anew on the altar. If you only unwrap boxes and never go to the altar, you have kept the shadow of the day.",
      },
    },
    {
      id: "four-masses-slow-motion",
      heading: "Four Masses: the day in slow motion",
      paragraphs: [
        "Most feasts have a Vigil and a Day, or only a Day. Christmas has four distinct formularies. Vatican commentary has called them a way of savoring the event slowly. You are not required to attend four. One fulfills the precept. Priests may celebrate up to three on Christmas.",
      ],
      table: {
        caption: "The four Masses of Christmas Day",
        headers: ["Mass", "The hour it means", "What you hear"],
        rows: [
          ["Vigil (evening of the 24th)", "Tomorrow you will know; still on the threshold", `{{${CBO}matthew/1/|Matthew 1}}` + " — Joseph takes Mary; the Child is named Jesus"],
          ["During the Night", "The birth announced in the dark", `{{${CBO}isaiah/9/|Isaiah 9}}` + "; " + `{{${CBO}titus/2/|Titus 2}}` + "; " + `{{${CBO}luke/2/|Luke 2:1–14}}`],
          ["At Dawn", "Shepherds walking; first light", "Luke 2:15–20; \"Today a light will shine upon us\""],
          ["During the Day", "Full sun: who this Child is", `{{${CBO}isaiah/52/|Isaiah 52}}` + "; " + `{{${CBO}hebrews/1/|Hebrews 1}}` + "; " + `{{${CBO}john/1/|John 1:1–18}}`],
        ],
      },
      callout: {
        label: "Midnight is not a test of faith",
        text: "The Missal says Mass during the Night, not \"must be 12:00.\" A parish at 10 p.m. has not failed. Families with small children may choose the Vigil and still keep Christmas Day whole. Find a time with [[/blog/christmas-mass-near-me/|Christmas Mass near me]].",
      },
    },
    {
      id: "how-to-keep-the-day",
      heading: "How to keep Christmas Day 2026",
      paragraphs: [
        "The day is a Friday. Abstinence does not bind. Obligation does. After Mass, the day can be quiet or crowded; it cannot be Christless. Place the Child if he is not yet in the crib. Read Luke 2 if it was not read at home. Open [[/blog/christmas-gifts/|gifts]] after the Gospel, not as a rival liturgy. Light the [[/blog/christmas-tree/|tree]] if you waited for the blessing. Eat. Sleep. The octave is still coming.",
      ],
      list: [
        "Morning: Mass, unless you went at night. Do not skip because cooking started early.",
        "If someone in the house is angry or grieving, say so to God. The day can hold sorrow. It does not require fake cheer.",
        "Telephone the person who is alone. The shepherds went in haste. You can dial.",
        "Leave the TV's \"Christmas movie\" until after you can still name the Collect.",
        "At some hour, kneel at the crib with no audience. One minute is enough if it is honest.",
      ],
    },
    {
      id: "the-day-is-not-the-season",
      heading: "The day is not the whole season",
      paragraphs: [
        "Christmas Time runs from First Vespers of the Nativity through the Baptism of the Lord (Universal Norms 33). The octave — eight days as one feast — holds Stephen, the Holy Family (Sunday, December 27, 2026), the Holy Innocents, and Mary, Mother of God on January 1. Epiphany in the United States is Sunday, January 3, 2027. Taking the decorations down on the 26th because work resumes is understandable. Calling the feast over is a mistake the shops taught us.",
        "For Mass times, Friday meat, and the octave table, the companion page is [[/blog/catholic-christmas/|Catholic Christmas 2026]]. For customs, [[/blog/catholic-christmas-traditions/|traditions]]. For a plan you can keep, [[/blog/christmas-ideas/|Christmas ideas]]. This page is the day itself.",
      ],
    },
  ],
  prayer: "Word of the Father, you were born this day of the Virgin Mary.\nWe have known nights that felt empty. You filled one of them, in Bethlehem, and you fill this altar still.\nGive us the shepherds' haste, Joseph's obedience, Mary's memory, and the poor a place at our table.\nGlory to God in the highest, and on earth peace. Amen.",
  prayerHeading: "A prayer for Christmas Day",
  related: [
    { href: "/blog/catholic-christmas/", label: "Catholic Christmas: Mass, octave, obligation" },
    { href: "/blog/christmas-ideas/", label: "Catholic Christmas ideas" },
    { href: "/blog/christmas-tree/", label: "The Christmas tree" },
    { href: "/blog/christmas-lights/", label: "Christmas lights" },
    { href: "/blog/christmas-gifts/", label: "Christmas gifts" },
    { href: "/blog/advent/", label: "Advent" },
    { href: "/blog/three-wise-men/", label: "The Magi" },
  ],
  faqs: [
    { question: "When is Christmas Day 2026?", answer: "Friday, December 25, 2026. It is always December 25. The weekday changes; the solemnity does not." },
    { question: "Is Christmas Day a Holy Day of Obligation?", answer: "Yes, every year, including when it is a Friday, Saturday, or Monday. Any Mass of Christmas from the evening of December 24 fulfills it." },
    { question: "What is Christmas Day about, for Catholics?", answer: "The Nativity of the Lord: the eternal Word became flesh and was born of the Virgin Mary. It is the Incarnation made visible in a Child." },
    { question: "Why are there four Christmas Masses?", answer: "So the Church can linger: Vigil (threshold), Night (the birth), Dawn (the shepherds), Day (John 1 — who the Child is). One Mass fulfills the obligation." },
    { question: "Can Catholics eat meat on Christmas Day 2026?", answer: "Yes. It is a Friday solemnity. Canon 1251 lifts abstinence." },
    { question: "Does Christmas Eve Mass count for Christmas Day?", answer: "Yes. The Vigil Mass is a Mass of the Nativity. So is the Mass during the Night." },
    { question: "Why do we kneel during the Creed on Christmas?", answer: "At the words of the Incarnation. GIRM 137 asks for a genuflection on Christmas and on the Annunciation." },
    { question: "When does Christmas Day end and the season continue?", answer: "The day is December 25. The octave and Christmas Time continue. The season ends at the Baptism of the Lord, January 10, 2027." },
  ],
};

export default guide;
