import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_DEC25 = "https://catholicbibleonline.com/calendar/december/25/";
const CBO_NATIVITY_2026 = "https://catholicbibleonline.com/blog/christmas-nativity-december-25-guide-2026/";

const guide: LiturgicalFeastGuide = {
  slug: "christmas-ideas",
  title: "Christmas Ideas for Catholics: Mass, Home, Poor & the Twelve Days",
  h1: "Christmas Ideas: A Catholic List That Is Not a Shopping List",
  description: "Catholic Christmas ideas for 2026: Mass, crib, wreath, meaningful gifts, help for the poor, the octave, Epiphany chalk, and what to do after December 25.",
  keywords: "christmas ideas, christmas ideas catholic, catholic christmas ideas, christmas ideas for families, christmas day ideas, christmas eve ideas, twelve days of christmas ideas",
  readTime: "13 min",
  datePublished: "2026-11-03",
  crumb: "Christmas Ideas",
  category: "Catholic Living",
  lede: "Search \"christmas ideas\" and the internet hands you crafts, menus, and a budget. Those can be good. They are not first. A Catholic list starts with an altar, a manger, a poor person with a name, and twelve days the shops have already ended.",
  answer: "Catholic Christmas ideas are not a Pinterest board with a cross sticker. They are concrete acts ordered to the Nativity: go to Mass, bless the tree, put the Child in the crib, read " + `{{${CBO}luke/2/|Luke 2}}` + ", give to someone who cannot repay you, and keep the feast past the 26th. Dates for 2026 are in " + `{{${CBO_NATIVITY_2026}|Catholic Bible Online's Christmas 2026 guide}}` + ". The season itself is laid out on " + `{{${CBO_DEC25}|December 25 in the Catholic calendar}}` + ".",
  facts: [
    { label: "The one required idea", value: "Mass of Christmas — Vigil of Dec 24 or any Mass of the 25th" },
    { label: "Christmas 2026", value: "Friday, December 25; Friday abstinence is lifted" },
    { label: "Season", value: "Through the Baptism of the Lord, January 10, 2027" },
    { label: "A good test", value: "Would this idea still make sense if no one posted it?" },
  ],
  timeline: [
    { when: "Now, early November", what: "Mark Mass times. Choose one work of mercy. Do not buy the whole internet. See [[/blog/advent/|Advent]]." },
    { when: "December 24 evening", what: "Vigil Mass or Night Mass. Bless the [[/blog/christmas-tree/|tree]]. Place the Child. Read Luke 2." },
    { when: "December 25", what: "Mass if you have not been. Meal. [[/blog/christmas-gifts/|Gifts]] after the Gospel. See [[/blog/christmas-day/|Christmas Day]]." },
    { when: "December 26–January 1", what: "Octave: Stephen, Holy Family, Holy Innocents, Mother of God." },
    { when: "January 3, 2027", what: "Epiphany in most U.S. dioceses. Chalk the door. Magi arrive." },
  ],
  sections: [
    {
      id: "ideas-for-the-liturgy",
      heading: "Ideas that belong at the altar first",
      paragraphs: [
        "If you only do one thing on the list, do this block. Everything else is extra. Extra is allowed. Extra is not Mass.",
      ],
      list: [
        "Find the Mass now: [[/blog/christmas-mass-near-me/|Christmas Mass near you]]. In 2026 the day is a Friday. The Vigil on Thursday evening counts.",
        "Arrive early for the Night Mass if your parish sings the Christmas Proclamation from the Martyrology.",
        "Kneel at the words of the Incarnation in the Creed. GIRM 137 asks it on Christmas and the Annunciation.",
        "Go to confession in Advent so Christmas morning is not a scramble of unread sins. [[/blog/advent/|Advent 2026]] has the weeks.",
        "If you cannot get to midnight, you have not failed. The Vigil is a Mass of Christmas. Midnight is a custom.",
      ],
      callout: {
        label: "Friday meat",
        text: "Christmas 2026 is a Friday solemnity. Canon 1251 lifts abstinence. A roast is fine. Skipping Mass for the roast is not. See [[/blog/catholic-christmas/|Catholic Christmas 2026]].",
      },
    },
    {
      id: "ideas-for-the-house",
      heading: "Ideas for the house",
      paragraphs: [
        "The house is supposed to look like waiting, then like a birth, then like a season — not like a catalogue that peaked on December 23.",
      ],
      table: {
        caption: "Household ideas, in Church order",
        headers: ["Idea", "When", "Meaning"],
        rows: [
          ["Advent wreath at dinner", "Four Sundays from November 29", "Waiting. Rose on Gaudete, December 13."],
          ["Empty crib, then the Child", "Child on the Vigil or Christmas morning", "He was not there, and then he was."],
          ["Bless the tree, then light it", "Vigil or Christmas Day", "[[/blog/christmas-tree/|Tree]] and [[/blog/christmas-lights/|lights]] after prayer."],
          ["Luke 2 aloud", "Before gifts or before leaving for Mass", `{{${CBO}luke/2/|Luke 2}}`],
          ["One window candle or a star", "Night of the 24th onward", "Room at this inn. See lights."],
          ["Chalk the door", "Epiphany, January 3, 2027 in the U.S.", "20 + C + M + B + 27"],
        ],
      },
    },
    {
      id: "ideas-for-the-poor-and-the-table",
      heading: "Ideas for the poor, the table, and the children",
      paragraphs: [
        "A Catholic Christmas idea that never leaves the postcode of the comfortable is only half an idea. The Child had no room (" + `{{${CBO}luke/2/|Luke 2:7}}` + "). Matthew still reads the hungry, the stranger, and the prisoner as Christ (" + `{{${CBO}matthew/25/|Matthew 25}}` + ").",
      ],
      list: [
        "Name one person or one pantry before you name one gadget. Put that gift in the car on December 23 so it actually leaves.",
        "Invite someone who would eat alone. An empty place at a Polish Wigilia is a theology of the unexpected guest. You can do it without the wafer.",
        "If you keep the Seven Fishes or another vigil meal, tell the children why the table is strange: it is still the night of waiting.",
        "Let children carry the Infant to the crib. Let them give one of their own things away. Do not outsource all generosity to the adults' credit card.",
        "Write a letter instead of a last-minute order. Nicholas gave in secret. See [[/blog/christmas-gifts/|Christmas gifts]].",
        "For more ethnographic customs — Las Posadas, Simbang Gabi, opłatek — use the [[/blog/catholic-christmas-traditions/|traditions guide]]. This page is the short list you can keep even if you keep nothing else.",
      ],
    },
    {
      id: "ideas-after-the-25th",
      heading: "Ideas for the days the shops think Christmas is over",
      paragraphs: [
        "The Church is just starting on the 26th. That is the most Catholic idea on the internet, and the least used.",
      ],
      list: [
        "December 26 — Saint Stephen. Give leftovers to someone. Read " + `{{${CBO}acts/7/|Acts 7}}` + " if you can find five minutes.",
        "December 27, 2026 — Holy Family Sunday this year. Bless the household. Put the phones in a basket for an hour.",
        "December 28 — Holy Innocents. Pray for children, born and unborn. Keep the day quiet.",
        "January 1, 2027 — Mary, Mother of God. Holy Day of Obligation. See [[/blog/catholic-new-year/|Catholic New Year]].",
        "January 3 — Epiphany in the U.S. Move the Magi. Chalk the door. King cake if you like. [[/blog/three-wise-men/|Wise men]].",
        "January 10 — Baptism of the Lord. The season ends. If the tree is still up, this is a late but still defensible day to take it down.",
      ],
    },
  ],
  prayer: "Lord Jesus, we have more ideas than hours. Choose for us.\nGive us Mass, a manger, one poor neighbor, and enough joy to last past the wrapping paper.\nMary and Joseph, keep our house from becoming a store. Child of Bethlehem, be the only idea we cannot do without. Amen.",
  prayerHeading: "A prayer for a simple Christmas",
  related: [
    { href: "/blog/christmas-day/", label: "Christmas Day" },
    { href: "/blog/catholic-christmas-traditions/", label: "Catholic Christmas traditions" },
    { href: "/blog/christmas-gifts/", label: "Christmas gifts" },
    { href: "/blog/christmas-tree/", label: "The Christmas tree" },
    { href: "/blog/advent/", label: "Advent" },
    { href: "/blog/christmas-mass-near-me/", label: "Find Christmas Mass" },
  ],
  faqs: [
    { question: "What are some Catholic Christmas ideas that are not shopping?", answer: "Mass, an empty crib filled on the Vigil, a blessed tree, Luke 2 read aloud, one gift that leaves the house for the poor, and keeping the octave after the 25th." },
    { question: "What should a Catholic family do on Christmas Eve?", answer: "Vigil or Night Mass, the Child in the crib, a meal that still feels like waiting, the tree blessed and then lit. Midnight is a custom, not a test." },
    { question: "What should we do on Christmas morning?", answer: "If you have not been to Mass, go. Then the Gospel, then breakfast, then gifts. The order is the idea." },
    { question: "How can I keep Christmas with small children?", answer: "One Mass they can survive, one figure they can carry to the crib, one gift they give away, lights they help switch on after a one-sentence prayer." },
    { question: "What if I live alone?", answer: "Mass is still the feast. Bring someone with you or sit where the parish actually is. Invite or accept an invitation. Loneliness is pastoral terrain, not a private failure." },
    { question: "Are crafts and recipes Catholic Christmas ideas?", answer: "They can serve the feast. They cannot replace it. Bake after you know what time Mass is." },
    { question: "When is it too late to start?", answer: "It is early November as this is written. You have weeks. If you read this on December 23, go to confession if you can, find the Vigil, and keep one work of mercy. That is enough to begin." },
    { question: "What is the difference between this list and Catholic Christmas traditions?", answer: "The traditions guide is the map of customs. This page is a short plan for 2026 that a busy house can actually keep." },
  ],
};

export default guide;
