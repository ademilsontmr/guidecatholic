import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NATIVITY = "https://catholicbibleonline.com/blog/christmas-nativity-catholic-feast-guide/";
const CBO_DEC25 = "https://catholicbibleonline.com/calendar/december/25/";

const guide: LiturgicalFeastGuide = {
  slug: "christmas-lights",
  title: "Christmas Lights: Catholic Meaning of Light in the Darkness",
  h1: "Christmas Lights: Why Catholics Put Light in the Dark at the Nativity",
  description: "The Catholic meaning of Christmas lights: Christ the Light of the world, Isaiah 9, the tree candle, the parol, and lighting the house without skipping Mass.",
  keywords: "christmas lights, christmas lights meaning, catholic christmas lights, light of the world christmas, christmas tree lights, candle in the window christmas, parol",
  readTime: "11 min",
  datePublished: "2026-11-03",
  crumb: "Christmas Lights",
  category: "Catholic Living",
  lede: "Christmas lights are easy to buy and easy to misunderstand. The Church does not bless a wattage. She blesses a claim: the people who walked in darkness have seen a great light, and that Light has a face.",
  answer: "Christmas lights, at home and on the tree, are a late custom with an old meaning. The Book of Blessings ties the Christmas candle to Christ, the Light of the world. Scripture says the same without electricity: " + `{{${CBO}isaiah/9/|Isaiah 9}}` + ", " + `{{${CBO}john/1/|John 1}}` + ", " + `{{${CBO}john/8/|John 8:12}}` + ". Light the house after you have named the Child. The four Masses of Christmas move from night to dawn to day for the same reason — see " + `{{${CBO_DEC25}|December 25 on Catholic Bible Online}}` + ".",
  facts: [
    { label: "The claim", value: "Christ is the Light of the world (John 8:12; John 1:9)" },
    { label: "On the tree", value: "Lights are lit after the blessing, not before" },
    { label: "Older form", value: "A candle — on the tree, in the window, in the wreath" },
    { label: "Christmas 2026", value: "The Night Mass still begins in the dark: Friday, December 25, after the Vigil of the 24th" },
  ],
  timeline: [
    { when: "Isaiah", what: "\"The people who walked in darkness have seen a great light\" (" + `{{${CBO}isaiah/9/|Isaiah 9}}` + ") — the Night Mass of Christmas." },
    { when: "John", what: "The Word is the true light; the light shines in the darkness (" + `{{${CBO}john/1/|John 1}}` + "). Gospel of the Mass during the Day." },
    { when: "Medieval / early modern Germany", what: "Candles on evergreens. Beautiful, and a fire hazard." },
    { when: "1882", what: "Edward H. Johnson, a colleague of Edison, hangs electric lights on a tree in New York. A technical history, not a feast." },
    { when: "Book of Blessings", what: "The Christmas light or candle symbolized Christ. Tree lights go on after the prayer." },
  ],
  sections: [
    {
      id: "light-of-the-world",
      heading: "The Light is a Person, not a display",
      paragraphs: [
        "Jesus says, \"I am the light of the world\" (" + `{{${CBO}john/8/|John 8:12}}` + "). John's Prologue says the light shines in the darkness, and the darkness has not overcome it (" + `{{${CBO}john/1/|John 1:5}}` + "). Christmas lights are allowed to be pretty. They are not allowed to be the point. If the house is bright and no one can name why, the custom has been secularized without anyone meaning to.",
        "The liturgy already stages this. The Vigil still sounds like waiting: tomorrow you will see his glory. The Mass during the Night prays that this most sacred night may be radiant with true light, and reads Isaiah 9. The Mass at Dawn begins, \"Today a light will shine upon us.\" The Mass during the Day is full day: the Word became flesh. Four Masses, one rising of the sun. Details are in the [[/blog/christmas-day/|Christmas Day guide]] and in " + `{{${CBO_NATIVITY}|the Nativity feast guide on Catholic Bible Online}}` + ".",
      ],
      callout: {
        label: "Advent wreath first",
        text: "The first Catholic lights of the season are the four candles of Advent, one more each Sunday, rose on Gaudete. Outdoor displays in November that skip the wreath have jumped the season. See [[/blog/advent/|Advent 2026]].",
      },
    },
    {
      id: "candles-windows-parol",
      heading: "Candles, windows, and the parol",
      paragraphs: [
        "Before strings of LEDs there was a flame. A candle in an Irish window is a custom of welcome: if Mary and Joseph were still looking for a room, this house would not be shut. It is hospitality, not folklore as magic. Water the idea with a real act — a spare seat, a plate sent next door, a name on a parish giving tree.",
        "In the Philippines the parol, a star lantern, hangs in windows through Simbang Gabi and Christmas. It is the star of " + `{{${CBO}matthew/2/|Matthew 2}}` + " made of bamboo and light. A Catholic in Cleveland does not have to buy one. A Catholic anywhere can learn what it is for: the star that leads to a Child, not to a mall. See [[/blog/three-wise-men/|the Magi and the Star of Bethlehem]].",
      ],
      table: {
        caption: "Lights Catholics actually mean",
        headers: ["Light", "What it is", "What it is not"],
        rows: [
          ["Advent wreath", "Four candles of waiting, rose on Gaudete", "A countdown gadget"],
          ["Tree lights", "Lit after the blessing of the [[/blog/christmas-tree/|Christmas tree]]", "A substitute for the crib"],
          ["Window candle", "A sign that there is room", "A charm against winter"],
          ["Parol / star", "The Magi's star, especially in Filipino homes", "A generic holiday shape"],
          ["Church candles at the Night Mass", "The night made radiant, as the Collect says", "Stage lighting for a concert"],
        ],
      },
    },
    {
      id: "how-to-light-the-house",
      heading: "How to light a Catholic house",
      paragraphs: [
        "Keep it small enough to mean something. One window that is actually for the Holy Family is better than a roof that looks like an airport. Bless the tree. Put the Child in the crib. Then switch the lights on. If you walk the neighborhood, you can enjoy other people's displays without needing them to be a creed. If you hang your own, let a passerby be able to find a crib or a star, not only icicles.",
      ],
      list: [
        "Do not leave candles unattended. The Light of the world does not require you to burn the house down.",
        "Outdoor lights on a timer are fine. They are not a substitute for being at Mass.",
        "If the display is for the street, add one sign the street can read: a crib, a star, a \"Glory to God.\"",
        "Take lights down with the tree, or at Epiphany, unless you are keeping the crib to Candlemas. A house still blazing in March is no longer talking about Christmas.",
      ],
    },
  ],
  prayer: "Christ our Light, the night of your birth was not empty. Angels sang, shepherds walked, and a star was enough for men who were paying attention.\nLight this house. Disperse what we will not name. Make our windows a welcome, our tree a sign, and our eyes able to see you in the poor who still have no room. Amen.",
  prayerHeading: "A prayer when the lights go on",
  related: [
    { href: "/blog/christmas-tree/", label: "The Christmas tree" },
    { href: "/blog/christmas-day/", label: "Christmas Day" },
    { href: "/blog/three-wise-men/", label: "The Magi and the Star" },
    { href: "/blog/advent/", label: "Advent" },
    { href: "/blog/catholic-christmas/", label: "Catholic Christmas" },
  ],
  faqs: [
    { question: "What do Christmas lights mean for Catholics?", answer: "They are a sign of Christ, the Light of the world. The custom is later than the feast. The meaning is as old as Isaiah 9 and John 1." },
    { question: "Should the tree lights be on during Advent?", answer: "The rite lights them after the Christmas blessing. An unlit tree in late Advent is a form of waiting. A fully lit tree in November is the shop's season." },
    { question: "Is a candle in the window Catholic?", answer: "It is a Christian custom of welcome, strong in Irish homes: room for the Holy Family. Pair it with actual hospitality." },
    { question: "What is a parol?", answer: "A Filipino star lantern hung for Christmas, recalling the star of Bethlehem. It is popular piety, not a requirement of the Roman Missal." },
    { question: "Did Catholics invent electric Christmas lights?", answer: "No. Edward Johnson hung electric lights on a tree in 1882. Catholics may use them. The invention is not a feast." },
    { question: "Are outdoor light displays too worldly?", answer: "They can be. They can also be a quiet witness if the Child is findable. Wattage is not holiness." },
    { question: "Which Christmas Mass is about light?", answer: "All of them, in sequence: Night (Isaiah 9), Dawn (\"a light will shine upon us\"), Day (John 1). The Vigil still sounds like tomorrow." },
    { question: "When do the lights come down?", answer: "With the tree, usually by Epiphany. The liturgical season lasts until the Baptism of the Lord, January 10, 2027." },
  ],
};

export default guide;
