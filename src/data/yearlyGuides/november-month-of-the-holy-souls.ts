import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const HOME = "https://catholicbibleonline.com";
const NOV_HOLY = `${HOME}/novenas/novena-for-the-holy-souls/`;
const BLOG_REST = `${HOME}/blog/eternal-rest-prayer/`;
const BLOG_NOVEMBER = `${HOME}/blog/november-month-of-the-holy-souls/`;
const BLOG_FEAST = `${HOME}/blog/all-souls-day-catholic-feast-guide/`;
const BLOG_2026 = `${HOME}/blog/all-souls-day-november-2-guide-2026/`;
const NOV_GRIEF = `${HOME}/novenas/grief-loss/`;
const CAL = `${HOME}/catholic-calendar/`;

const guide: LiturgicalFeastGuide = {
  slug: "november-month-of-the-holy-souls",
  title: "November: Catholic Month of the Holy Souls",
  h1: "November, Month of the Holy Souls: A Catholic Guide to the Whole Month",
  description: "Why Catholics keep November for the Holy Souls: All Souls' Day, the Nov. 1–8 cemetery indulgence, daily prayers, and a month-long plan for 2026.",
  keywords: "november month of the holy souls, month of the holy souls, november catholic dead, all souls november, cemetery indulgence november 1-8, prayers for the holy souls november",
  readTime: "11 min",
  datePublished: "2026-11-03",
  crumb: "Month of the Holy Souls",
  category: "Prayers & Devotions",
  lede: "All Souls' Day is one date. November is a whole month the Church gives to the dead. After the feast, the work of suffrage continues: Masses, the cemetery indulgence through November 8, and daily prayer for people who have no one left to remember them.",
  answer: "Catholics keep November as the month of the Holy Souls because the Commemoration of All the Faithful Departed falls on November 2 and the Church grants a plenary indulgence, applicable only to the souls in purgatory, for a cemetery visit each day from November 1 to 8. The month is not a second Halloween. It is a school of the communion of saints: Mass, the Eternal Rest, almsgiving, and a novena. All Souls' Day 2026 was Monday, November 2; the cemetery indulgence still runs through Sunday, November 8, 2026.",
  facts: [
    { label: "Dedication", value: "November: month of the Holy Souls" },
    { label: "All Souls' Day 2026", value: "Monday, November 2" },
    { label: "Cemetery indulgence", value: "Plenary, November 1–8, for the souls in purgatory" },
    { label: "Color", value: "Violet or black at Masses for the Dead" },
    { label: "Obligation on Nov 2", value: "Not a Holy Day of Obligation" },
  ],
  timeline: [
    { when: "Sunday, November 1, 2026", what: "All Saints' Day. Holy Day of Obligation. Cemetery visits for the plenary indulgence may begin. See [[/blog/all-saints-day/|All Saints' Day]]." },
    { when: "Monday, November 2, 2026", what: "All Souls' Day. See [[/blog/all-souls-day/|All Souls' Day]] and " + `{{${BLOG_2026}|Catholic Bible Online's 2026 All Souls' guide}}.` },
    { when: "November 1–8", what: "One plenary indulgence a day for visiting a cemetery and praying for the dead, under the usual conditions." },
    { when: "Through November 30", what: "Parish Books of the Dead remain on the altar; Masses for the departed continue." },
    { when: "Tuesday, November 2, 2027", what: "Next All Souls' Day." },
  ],
  sections: [
    {
      id: "why-november",
      heading: "Why the Church gives November to the dead",
      paragraphs: [
        "The Roman calendar places the saints in glory on November 1 and the souls still being purified on November 2. Popular Catholic usage then took the rest of the month for the same work. That monthly dedication is a devotion, not a separate liturgical season like Advent. Ordinary Time continues. What changes is the Church's public memory: Books of the Dead, extra Masses for the departed, and the cemetery indulgence in the first eight days.",
        "The doctrine underneath does not belong to November alone. \"It is a holy and wholesome thought to pray for the dead, that they might be loosed from their sins\" is the Church's long reading of " + `{{${CBO}2-maccabees/12/|2 Maccabees 12}}` + ". The Catechism teaches that those who die in God's grace but are still imperfectly purified undergo purgation, and that our prayers help them (CCC 1030–1032). For the feast itself, start with the [[/blog/all-souls-day/|All Souls' Day guide]] and with " + `{{${BLOG_FEAST}|Catholic Bible Online's All Souls' feast guide}}.`,
      ],
      callout: {
        label: "November is not a season of the Missal",
        text: "You will not find \"Month of the Holy Souls\" as a season in the General Roman Calendar. The season in early November is Ordinary Time, interrupted by All Saints and All Souls. The month-long focus is a Catholic custom the Church blesses with indulgences and Masses. For the shape of the year, see " + `{{${CAL}|the Catholic liturgical calendar on Catholic Bible Online}}.`,
      },
    },
    {
      id: "the-eight-days",
      heading: "The eight days that matter most: November 1–8",
      paragraphs: [
        "The Enchiridion of Indulgences grants a plenary indulgence, applicable only to the souls in purgatory, to the faithful who devoutly visit a cemetery and pray, even mentally, for the dead, each day from November 1 to 8. A second plenary indulgence, also only for the departed, is granted on All Souls' Day itself (or, with the bishop's consent, the Sunday before or after, or All Saints' Day) for visiting a church or oratory and praying the Our Father and the Creed.",
        "Only one plenary indulgence can be gained a day, except at the hour of death. Confession can cover several days; Communion and prayer for the Pope's intentions belong to each plenary indulgence; freedom from attachment to even venial sin is required, or the gift becomes partial. Details are in the [[/blog/plenary-indulgence-guide/|plenary indulgence guide]].",
      ],
      table: {
        caption: "November 2026 at a glance",
        headers: ["Date", "What the Church keeps", "What you can do"],
        rows: [
          ["Nov 1, Sunday", "All Saints, Holy Day of Obligation", "Mass of obligation; first cemetery visit of the octave"],
          ["Nov 2, Monday", "All Souls' Day", "Mass for the dead; church visit for the All Souls indulgence"],
          ["Nov 3–8", "Ordinary Time, cemetery grant still open", "One cemetery visit a day; name a different soul, or the most forgotten"],
          ["Nov 9–30", "No special plenary grant for cemeteries", "Mass intentions, Eternal Rest, alms, the Office of the Dead"],
        ],
      },
    },
    {
      id: "a-month-long-plan",
      heading: "A month-long plan, not only one crowded Monday",
      paragraphs: [
        "If you missed Mass on November 2, the month is not over. The dead are not honored only on their feast. " + `{{${BLOG_NOVEMBER}|Catholic Bible Online's November guide for the Holy Souls}}` + " lays out the month; this is a plan you can still keep in the days that remain.",
      ],
      list: [
        "Have at least one Mass offered this month for a person by name, and one for \"the souls most forgotten.\"",
        "Pray the Eternal Rest at grace after meals through November. The text and its history are on " + `{{${BLOG_REST}|the Eternal Rest page at Catholic Bible Online}}` + " and in our [[/blog/eternal-rest-prayer-catholic/|Eternal Rest prayer guide]].",
        "Use a printed or parish Book of the Dead. Write the names. Bring the list to Mass.",
        "Give alms in someone's memory. Suffrage is prayer, the Eucharist, almsgiving, and works of penance (CCC 1032).",
        "Start or finish a nine-day novena. The day-by-day text is on " + `{{${NOV_HOLY}|the Novena for the Holy Souls at Catholic Bible Online}}.`,
        "Keep a candle or a photograph near the crucifix at home — a reminder, not a séance. Catholics pray for the dead; they do not attempt to summon them.",
      ],
      callout: {
        label: "If you are also grieving",
        text: "Praying for the dead is not the same as healing from a death. You may need both. For the living who mourn, " + `{{${NOV_GRIEF}|the novena for healing after loss on Catholic Bible Online}}` + " is directed to your grief. See also the [[/blog/catholic-guide-to-grief-and-loss/|Catholic guide to grief and loss]].",
      },
    },
    {
      id: "scripture-for-the-month",
      heading: "Scripture to read in November",
      paragraphs: [
        "A month of prayer for the dead should include the chapters the liturgy itself uses, not only a caption on a candle.",
      ],
      list: [
        `{{${CBO}2-maccabees/12/|2 Maccabees 12}} — sacrifice offered for the fallen.`,
        `{{${CBO}wisdom/3/|Wisdom 3}} — \"The souls of the just are in the hand of God.\"`,
        `{{${CBO}psalms/130/|Psalm 130}} — the De Profundis.`,
        `{{${CBO}1-corinthians/3/|1 Corinthians 3}} — saved \"as through fire.\"`,
        `{{${CBO}john/11/|John 11}} — \"I am the resurrection and the life.\"`,
        `{{${CBO}1-thessalonians/4/|1 Thessalonians 4}} — do not grieve as those who have no hope.`,
      ],
    },
  ],
  prayer: "Lord of the living and the dead, we offer you this November: our Masses, our visits to the graves, our poor prayers for people we loved and for people no one names. Purify them in your mercy. Teach us to die in your friendship, and to live this month as members of one Body that death does not tear apart. Eternal rest grant unto them, O Lord, and let perpetual light shine upon them. Amen.",
  related: [
    { href: "/blog/all-souls-day/", label: "All Souls' Day: meaning, Mass, and indulgences" },
    { href: "/blog/how-to-pray-for-the-dead/", label: "How to pray for the dead" },
    { href: "/blog/catholic-prayers-for-the-dead/", label: "Catholic prayers for the dead" },
    { href: "/blog/holy-souls-novena-all-souls/", label: "Novena for the Holy Souls" },
    { href: "/blog/plenary-indulgence-guide/", label: "How to gain a plenary indulgence" },
  ],
  faqs: [
    { question: "Why is November the month of the Holy Souls?", answer: "Because All Souls' Day falls on November 2, and the Church grants special indulgences for the dead in early November. The rest of the month is a Catholic custom of keeping that commemoration going." },
    { question: "Is the month of the Holy Souls a liturgical season?", answer: "No. Early November is Ordinary Time, with All Saints and All Souls inserted. The monthly dedication is a devotion supported by indulgences and Masses for the dead." },
    { question: "Until when can I gain the cemetery indulgence in 2026?", answer: "Through Sunday, November 8, 2026. One plenary indulgence a day, applicable only to the souls in purgatory, with the usual conditions." },
    { question: "What if I missed All Souls' Day Mass?", answer: "Have a Mass offered, pray the Eternal Rest, visit a cemetery while the November 1–8 grant lasts, and keep the rest of the month. The dead are not limited to one Monday." },
    { question: "Do I have to visit a Catholic cemetery?", answer: "The grant says \"a cemetery,\" not only a Catholic one. Pray for the dead wherever they are buried." },
    { question: "Can I apply the indulgence to a living person?", answer: "These November plenary indulgences are granted only for the souls in purgatory, by way of suffrage." },
    { question: "What is the best daily prayer for November?", answer: "The Eternal Rest, Psalm 130, and the offering of the day's work for the dead. Add Mass whenever you can." },
    { question: "When is All Souls' Day in 2027?", answer: "Tuesday, November 2, 2027." },
  ],
};

export default guide;
