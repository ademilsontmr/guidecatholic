import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

/** Catholic Bible Online novena guides (published December 9, 2026) */
const CBO_BLOG = "https://catholicbibleonline.com/blog/";
const CBO_IMMACULATE_CONCEPTION = `${CBO_BLOG}immaculate-conception-novena-guide/`;
const CBO_CHRISTMAS = `${CBO_BLOG}christmas-novena-2026-meaning-how-to-pray-guide/`;
const CBO_DIVINE_INFANT = `${CBO_BLOG}divine-infant-jesus-novena-guide/`;
const CBO_ST_JOSEPH = `${CBO_BLOG}st-joseph-novena-guide/`;
const CBO_ST_RITA = `${CBO_BLOG}st-rita-novena-guide/`;
const CBO_SACRED_HEART = `${CBO_BLOG}sacred-heart-novena-guide/`;
const CBO_ST_ANTHONY = `${CBO_BLOG}st-anthony-novena-guide/`;
const CBO_ST_JUDE = `${CBO_BLOG}st-jude-novena-guide/`;
const CBO = "https://catholicbibleonline.com/bible/";

/** Catholic Bible Online novena prayer pages (/novenas/<slug>/, with /day-N/ pages) */
const novena = (slug: string, label = "Pray it day by day (CBO)") =>
  `{{https://catholicbibleonline.com/novenas/${slug}/|${label}}}`;

const guide: LiturgicalFeastGuide = {
  slug: "catholic-novena-calendar",
  title: "Catholic Novena Calendar 2027: When to Start Every Major Novena (and What to Pray Now)",
  h1: "Catholic Novena Calendar",
  description: "When to start every major Catholic novena: the novenas being prayed in December 2026, a month-by-month calendar for 2027 with start dates and feast days (St. Joseph, Divine Mercy, Pentecost, St. Rita, Sacred Heart, St. Anthony, St. Jude, the Immaculate Conception, Christmas and more), how to count the nine days and which novena fits which need.",
  keywords: "novena calendar, catholic novena calendar 2027, when to start a novena, novena start dates, novenas in december, st joseph novena dates, st jude novena dates, st anthony novena dates, st rita novena dates, sacred heart novena 2027, christmas novena dates, novena list",
  readTime: "11 min",
  datePublished: "2026-12-09",
  crumb: "Novena Calendar",
  category: "Prayers & Devotions",
  lede: "A novena is nine days of prayer, and most of the great ones end on the eve of a feast. Knowing when to begin is half the work. This calendar gathers the novenas Catholics pray through the year, the dates for 2027, the ones you can still join this December, and the full guides for each.",
  answer: "Most Catholic novenas are prayed on the nine days before a feast, ending on its eve: St. Joseph from March 10 to 18, St. Rita from May 13 to 21, St. Anthony from June 4 to 12, St. Jude from October 19 to 27, the Immaculate Conception from November 29 to December 7, and Christmas from December 16 to 24. Moveable novenas follow Easter: in 2027 the Divine Mercy novena runs from Good Friday, March 26, to Saturday, April 3, the Pentecost novena from May 7 to 15, and the Sacred Heart novena from May 26 to June 3. To time any novena, count back nine days from the feast. Many novenas, such as those to St. Jude, St. Rita or Mary, Undoer of Knots, may also be prayed at any time of year for a particular need.",
  facts: [
    { label: "Length", value: "Nine consecutive days" },
    { label: "Usual timing", value: "Ends on the eve of the feast" },
    { label: "Now praying", value: "Guadalupe (Dec 3–11), St. Andrew (to Dec 24)" },
    { label: "Next", value: "Christmas Novena, Dec 16–24, 2026" },
  ],
  timelineHeading: "Where novenas come from",
  timeline: [
    { when: "About AD 30", what: "Between the Ascension and Pentecost the apostles \"devoted themselves with one accord to prayer,\" together with Mary (Acts 1:14). The Church has long seen these days as the first novena." },
    { when: "Early centuries", what: "Christians take over the Roman custom of nine days of mourning, the novendialis, and turn it into nine days of prayer for the dead. The novendiales, nine days of Masses after the death of a pope, still follow it." },
    { when: "Middle Ages", what: "Nine days of preparation before Christmas, often linked to the nine months Mary carried Jesus, spread in Spain, France and beyond." },
    { when: "1633", what: "In Naples the Jesuit Marcello Mastrilli, gravely injured, recovers after praying to St. Francis Xavier. The Novena of Grace, March 4–12, spreads from his cure." },
    { when: "1930s", what: "Jesus asks St. Faustina to make a novena of mercy beginning on Good Friday (Diary 1209), now the Divine Mercy novena." },
    { when: "Today", what: "Novenas to saints, to Mary and to the Holy Spirit remain among the most popular private devotions, prayed alone, in families and in parishes." },
  ],
  sections: [
    {
      id: "now",
      heading: "Novenas you can pray now (December 2026)",
      paragraphs: [
        "December is the busiest month of the novena year. Two novenas are already under way, one has just ended, and the two Christmas novenas begin next week:",
      ],
      list: [
        "Our Lady of Guadalupe: Thursday, December 3, to Friday, December 11, before the feast on Saturday, December 12. If you start late, pray the remaining days and finish after the feast: " + novena("our-lady-of-guadalupe", "pray the Guadalupe novena day by day") + ". See the [[/blog/our-lady-of-guadalupe-novena-guide/|Guadalupe novena guide]] and the [[/blog/prayer-to-our-lady-of-guadalupe/|prayer to Our Lady of Guadalupe]].",
        "St. Andrew Christmas Novena: every day from November 30 to December 24, the prayer \"Hail and blessed be the hour\" said fifteen times a day. It is not too late to begin: " + novena("st-andrew-christmas-novena", "the daily St. Andrew novena prayers") + ". See the [[/blog/st-andrew-christmas-novena-2026/|St. Andrew Christmas Novena guide]].",
        "Immaculate Conception: November 29 to December 7, ended on the eve of the solemnity. Keep it for next year with the " + novena("immaculate-conception", "nine days of prayers") + ", the {{" + CBO_IMMACULATE_CONCEPTION + "|Immaculate Conception novena guide on Catholic Bible Online}}, our [[/blog/immaculate-conception/|guide to the Immaculate Conception]] and the [[/blog/hour-of-grace/|Hour of Grace]] of December 8.",
        "Christmas Novena: Wednesday, December 16, to Thursday, December 24. It follows the O Antiphons and the last days of Advent. Pray it with the " + novena("christmas-advent", "Christmas novena prayers for all nine days") + ", our [[/blog/christmas-novena/|Christmas novena guide]] and the {{" + CBO_CHRISTMAS + "|Christmas Novena 2026 day-by-day guide on Catholic Bible Online}}.",
        "Divine Infant Jesus (Novena of Trust): also December 16 to 24, a short prayer of trust to the Child Jesus that families often pray together. Pray it with the " + novena("divine-infant-jesus", "nine days of the Novena of Trust") + "; full meaning in the {{" + CBO_DIVINE_INFANT + "|Divine Infant Jesus novena guide on Catholic Bible Online}}. See also our [[/blog/divine-infant-jesus-novena/|Divine Infant Jesus novena guide]]; in Colombian homes the same nine nights belong to the [[/blog/novena-de-aguinaldos/|Novena de Aguinaldos]].",
        "Holy Family: December 17 to 25, before the Feast of the Holy Family on Sunday, December 27. Pray it with the " + novena("holy-family", "Holy Family novena prayers") + " and our [[/blog/holy-family-novena/|Holy Family Novena guide]].",
        "New Year (Mary, Mother of God): December 23 to 31, before the solemnity on Friday, January 1, 2027. Pray it with the " + novena("new-year", "New Year novena prayers") + " and our [[/blog/new-year-novena/|New Year Novena guide]].",
      ],
    },
    {
      id: "calendar",
      heading: "The novena calendar for 2027",
      paragraphs: [
        "The dates below are for 2027. Fixed novenas fall on the same days every year; the novenas tied to Easter move with it (Easter 2027 is March 28). Where a feast falls on a Sunday, the novena still ends on the eve.",
      ],
      table: {
        caption: "Major Catholic novenas in 2027",
        headers: ["Novena", "Pray it", "Feast", "Guides"],
        rows: [
          ["Our Lady of Lourdes", "February 2–10", "Thursday, February 11 (World Day of the Sick)", novena("our-lady-of-lourdes") + " · " + "[[/blog/our-lady-of-lourdes-novena/|Lourdes novena 2027]] · [[/blog/our-lady-of-lourdes-guide/|Our Lady of Lourdes]]"],
          ["Novena of Grace (St. Francis Xavier)", "March 4–12", "Anniversary of his canonization, March 12", "[[/blog/saint-francis-xavier/|St. Francis Xavier]]"],
          ["St. Joseph", "Wednesday, March 10 – Thursday, March 18", "Friday, March 19", novena("st-joseph") + " · " + "{{" + CBO_ST_JOSEPH + "|St. Joseph novena 2027 (CBO)}} · [[/blog/st-joseph-novena/|dates and Holy Cloak]] · [[/blog/solemnity-of-saint-joseph/|Solemnity of St. Joseph]] · [[/blog/st-joseph-novena-for-employment/|for work]]"],
          ["Divine Mercy", "Good Friday, March 26 – Saturday, April 3", "Divine Mercy Sunday, April 4", novena("divine-mercy") + " · " + "[[/blog/divine-mercy-novena-guide/|Divine Mercy novena]] · [[/blog/catholic-feast-days/divine-mercy-sunday/|Divine Mercy Sunday]]"],
          ["Our Lady of Fatima", "May 4–12", "Thursday, May 13", novena("our-lady-of-fatima") + " · " + "[[/blog/our-lady-of-fatima-novena-guide/|Fatima novena]]"],
          ["Holy Spirit (Pentecost)", "Friday, May 7 – Saturday, May 15", "Pentecost, Sunday, May 16", novena("holy-spirit") + " · " + "[[/blog/catholic-feast-days/pentecost-novena/|Pentecost novena]] · [[/blog/veni-creator-spiritus/|Veni Creator Spiritus]]"],
          ["St. Rita", "Thursday, May 13 – Friday, May 21", "Saturday, May 22", novena("st-rita-cascia") + " · " + "{{" + CBO_ST_RITA + "|St. Rita novena 2027 (CBO)}} · [[/blog/st-rita-novena-impossible-causes/|St. Rita novena]]"],
          ["Sacred Heart", "Wednesday, May 26 – Thursday, June 3", "Friday, June 4", novena("sacred-heart") + " · " + "{{" + CBO_SACRED_HEART + "|Sacred Heart novena 2027 (CBO)}} · [[/blog/sacred-heart-novena-guide/|Sacred Heart novena]] · [[/blog/litany-of-the-sacred-heart/|Litany]]"],
          ["St. Anthony", "Friday, June 4 – Saturday, June 12", "Sunday, June 13", novena("st-anthony") + " · " + "{{" + CBO_ST_ANTHONY + "|St. Anthony novena 2027 (CBO)}} · [[/blog/st-anthony-novena-lost-things/|St. Anthony novena]]"],
          ["Our Lady of Perpetual Help", "June 18–26", "June 27", novena("our-lady-of-perpetual-help") + " · " + "[[/blog/our-lady-of-perpetual-help-novena-guide/|Perpetual Help novena]]"],
          ["Our Lady of Mount Carmel", "July 7–15", "Friday, July 16", novena("our-lady-of-mount-carmel")],
          ["Assumption", "Friday, August 6 – Saturday, August 14", "Sunday, August 15", novena("assumption") + " · " + "[[/blog/dogma-of-the-assumption/|Dogma of the Assumption]]"],
          ["St. Michael's Lent", "August 15 – September 29", "Michaelmas, Wednesday, September 29", novena("st-michaels-lent-novena") + " · " + "[[/blog/st-michaels-lent-46-day-novena/|St. Michael's Lent]]"],
          ["St. Monica", "August 18–26", "Friday, August 27", novena("st-monica") + " · " + "[[/blog/st-monica-novena-for-children/|St. Monica novena]]"],
          ["St. Padre Pio", "September 14–22", "Thursday, September 23", novena("st-padre-pio") + " · " + "[[/blog/st-padre-pio-novena-healing/|Padre Pio novena]]"],
          ["St. Thérèse of Lisieux", "September 22–30", "Friday, October 1", novena("st-therese-lisieux") + " · " + "[[/blog/saint-therese-of-lisieux/|St. Thérèse]]"],
          ["Guardian Angels", "September 23 – October 1", "Saturday, October 2", novena("guardian-angel") + " · " + "[[/blog/guardian-angel-novena-guide/|Guardian angel novena]]"],
          ["St. Gerard Majella", "October 7–15", "Saturday, October 16", novena("st-gerard") + " · " + "[[/blog/st-gerard-novena-pregnancy/|St. Gerard novena]]"],
          ["St. Jude", "Tuesday, October 19 – Wednesday, October 27", "Thursday, October 28", novena("st-jude") + " · " + "{{" + CBO_ST_JUDE + "|St. Jude novena 2027 (CBO)}} · [[/blog/st-jude-novena-guide/|St. Jude novena]]"],
          ["Holy Souls", "October 24 – November 1", "All Souls' Day, Tuesday, November 2", "[[/blog/holy-souls-novena-all-souls-2026/|Holy souls novena]]"],
          ["Immaculate Conception", "Monday, November 29 – Tuesday, December 7", "Wednesday, December 8", novena("immaculate-conception") + " · " + "{{" + CBO_IMMACULATE_CONCEPTION + "|Immaculate Conception novena (CBO)}} · [[/blog/immaculate-conception/|the dogma]]"],
          ["St. Andrew Christmas Novena", "November 30 – December 24", "Christmas", novena("st-andrew-christmas-novena") + " · " + "[[/blog/st-andrew-christmas-novena-2026/|St. Andrew novena]]"],
          ["Our Lady of Guadalupe", "December 3–11", "December 12 (the Third Sunday of Advent in 2027)", novena("our-lady-of-guadalupe") + " · " + "[[/blog/our-lady-of-guadalupe-novena-guide/|Guadalupe novena]]"],
          ["Christmas and Divine Infant Jesus", "Thursday, December 16 – Friday, December 24", "Christmas, Saturday, December 25", novena("christmas-advent") + " · " + "[[/blog/christmas-novena/|Christmas novena]] · {{" + CBO_DIVINE_INFANT + "|Divine Infant guide (CBO)}} · " + novena("divine-infant-jesus", "Divine Infant prayers (CBO)")],
        ],
      },
      callout: {
        label: "Feasts on a Sunday",
        text: "In 2027 St. Anthony (June 13), the Assumption (August 15) and Our Lady of Guadalupe (December 12) fall on Sundays. The Assumption replaces the Sunday; Guadalupe yields in the United States to the Third Sunday of Advent. The novena is unaffected: pray it on the nine days before and keep the saint's day in your prayer even when the parish Mass is of the Sunday.",
      },
    },
    {
      id: "partner-guides",
      heading: "Eight new novena guides from Catholic Bible Online",
      paragraphs: [
        "Our partner site Catholic Bible Online has just published a full guide for eight of the novenas above, each with the 2026 or 2027 dates, a Scripture passage or theme for every day and the traditional prayers. They pair well with the guides on this site, and each links to the novena itself on " + "{{https://catholicbibleonline.com/novenas/|Catholic Bible Online's novena pages}}" + ", where every day of the novena has its own page:",
      ],
      list: [
        "{{" + CBO_ST_JOSEPH + "|St. Joseph Novena 2027 (March 10–18)}}: the nine days through St. Joseph in the Gospels, the prayer of Leo XIII and intentions for a house, work, family and a holy death. Read with our [[/blog/saint-joseph-complete-guide/|complete guide to St. Joseph]].",
        "{{" + CBO_ST_RITA + "|St. Rita Novena 2027 (May 13–21)}}: the life of the saint of impossible causes, the roses of Cascia and a word for those in difficult marriages.",
        "{{" + CBO_SACRED_HEART + "|Sacred Heart Novena 2027 (May 26–June 3)}}: the Efficacious Novena prayed daily by Padre Pio, the promises to St. Margaret Mary and the dates of the solemnity through 2029.",
        "{{" + CBO_ST_ANTHONY + "|St. Anthony Novena 2027 (June 4–12)}}: the Si Quaeris responsory, the trezena and St. Anthony's Bread.",
        "{{" + CBO_ST_JUDE + "|St. Jude Novena 2027 (October 19–27)}}: who St. Jude was, why he became patron of hopeless causes and the traditional prayer.",
        "{{" + CBO_IMMACULATE_CONCEPTION + "|Immaculate Conception Novena (November 29–December 7)}}: the dogma, its roots in Scripture and the novena's daily themes.",
        "{{" + CBO_CHRISTMAS + "|Christmas Novena 2026 (December 16–24)}}: the O Antiphons day by day and how to pray it as a family.",
        "{{" + CBO_DIVINE_INFANT + "|Divine Infant Jesus Novena 2026 (December 16–24)}}: the Novena of Trust, stanza by stanza, and how to pray it with children.",
      ],
    },
    {
      id: "count",
      heading: "How to work out the dates of any novena",
      paragraphs: [
        "The rule is simple: the ninth day is the eve of the feast, so the first day is nine days before it. For a feast on June 13, begin on June 4. Moveable novenas are counted from Easter: the Divine Mercy novena begins on Good Friday, the Pentecost novena on the day after Ascension Thursday, and the Sacred Heart novena nine days before the Friday nineteen days after Pentecost.",
        "Some traditions end the novena on the feast itself, so you will find the Holy Souls novena, for example, prayed from October 25 to November 2. Both customs are legitimate. What matters is nine days of persevering prayer, the same perseverance Jesus asks for in the parable of the persistent widow ({{" + CBO + "luke/18/|Luke 18}}).",
        "If you discover a novena late, begin anyway and finish after the feast, or start nine days before a later date that has meaning for you. If you miss a day, do not start over; add the missed day at the end and keep going.",
      ],
    },
    {
      id: "anytime",
      heading: "Novenas you can pray at any time",
      paragraphs: [
        "A novena does not need a feast. These are prayed all year, whenever a need arises:",
      ],
      list: [
        "[[/blog/54-day-rosary-novena/|The 54-day Rosary novena]]: three novenas in petition and three in thanksgiving, whether or not the prayer seems answered.",
        "[[/blog/undoer-of-knots-novena-guide/|Mary, Undoer of Knots]]: for tangled situations, marriages and family wounds. " + novena("our-lady-undoer-of-knots", "Pray it (CBO)") + ".",
        "[[/blog/novena-of-abandonment/|The Surrender Novena]]: \"O Jesus, I surrender myself to you, take care of everything.\" " + novena("novena-of-abandonment", "Pray it (CBO)") + ".",
        "[[/blog/st-jude-novena-guide/|St. Jude]] and [[/blog/st-rita-novena-impossible-causes/|St. Rita]]: for cases that seem beyond help.",
        "[[/blog/st-michael-novena-protection/|St. Michael]]: for protection in spiritual struggle. " + novena("st-michael-archangel", "Pray it (CBO)") + ".",
        "Novenas for a specific need: [[/blog/novena-for-anxiety-catholic/|anxiety]], [[/blog/novena-for-finding-employment/|finding work]], [[/blog/novena-for-marriage-catholic/|marriage]], [[/blog/novena-for-fertility-catholic/|fertility]], [[/blog/novena-before-surgery-catholic/|before surgery]] and [[/blog/novena-for-the-dead-catholic/|for the dead]].",
      ],
    },
    {
      id: "need",
      heading: "Which novena for which need",
      table: {
        caption: "Traditional patrons and their novenas",
        headers: ["If you are praying for…", "Many Catholics turn to"],
        rows: [
          ["Something lost, or a lost faith", "St. Anthony of Padua (June 4–12, or any time)"],
          ["A desperate or hopeless situation", "St. Jude (October 19–27, or any time)"],
          ["An impossible cause, a hard marriage", "St. Rita of Cascia (May 13–21, or any time)"],
          ["A home, a job, the family, a holy death", "St. Joseph (March 10–18, or any time)"],
          ["Conversion of a child or spouse", "St. Monica (August 18–26)"],
          ["Pregnancy and childbirth", "St. Gerard Majella (October 7–15)"],
          ["Healing and the sick", "Our Lady of Lourdes (February 2–10), St. Padre Pio (September 14–22)"],
          ["Mercy, for yourself and the world", "Divine Mercy (Good Friday to the Saturday after Easter)"],
          ["Guidance and the gifts of the Spirit", "The Holy Spirit (the nine days before Pentecost)"],
          ["The souls of the dead", "The Holy Souls (late October to All Souls' Day)"],
        ],
      },
    },
    {
      id: "pray",
      heading: "How to pray a novena well",
      list: [
        "Choose one intention and name it plainly to God on the first day.",
        "Fix a time: after morning prayer, at lunch or before bed. A novena takes five to fifteen minutes a day.",
        "Pray the novena prayer for the day, then an Our Father, a Hail Mary and a Glory Be. Many add a short reading of Scripture.",
        "If you can, go to Mass and Confession during the nine days, and end with Mass on the feast.",
        "Close with thanksgiving, whatever the outcome.",
      ],
      paragraphs: [
        "For a fuller step-by-step, see [[/blog/how-to-pray-a-novena-guide/|how to pray a novena]]; for the meaning and history, [[/blog/what-is-a-novena/|what is a novena]] and [[/blog/novenas-explained/|novenas explained]].",
      ],
      callout: {
        label: "A novena is not a formula",
        text: "No novena is \"guaranteed\" or \"never known to fail,\" and chain-letter warnings that something bad will happen if you do not share a prayer have nothing to do with Catholic devotion. A novena is persevering, trusting prayer, made in union with the saints and offered to God, who answers as a Father who knows what we need (Matthew 7:7–11).",
      },
    },
  ],
  prayerHeading: "A prayer to begin any novena",
  prayer: "Lord Jesus, for nine days I want to stay close to you and to ask with confidence, as you taught me. I place before you this intention: (name it). Let the prayers of Mary and of the saints go with mine. Give me perseverance when I am tired, peace while I wait, and a heart ready to accept your will, which is always for my good. Whatever you give, let me end these nine days more grateful and more yours. Amen.",
  related: [
    { href: "/blog/what-is-a-novena/", label: "What is a novena?" },
    { href: "/blog/how-to-pray-a-novena-guide/", label: "How to pray a novena" },
    { href: "/blog/christmas-novena/", label: "The Christmas novena" },
    { href: "/blog/our-lady-of-guadalupe-novena-guide/", label: "Our Lady of Guadalupe novena" },
    { href: "/blog/st-jude-novena-guide/", label: "St. Jude novena" },
    { href: "/blog/sacred-heart-novena-guide/", label: "Sacred Heart novena" },
  ],
  faqs: [
    { question: "When should I start a novena?", answer: "Nine days before the feast, so that the ninth day falls on its eve. For a feast on March 19, begin on March 10. Many novenas may also be started on any day for a particular need." },
    { question: "What novenas are prayed in December?", answer: "The Immaculate Conception (November 29–December 7), Our Lady of Guadalupe (December 3–11), the St. Andrew Christmas Novena (November 30–December 24), and the Christmas and Divine Infant Jesus novenas (December 16–24)." },
    { question: "When is the St. Joseph novena in 2027?", answer: "Wednesday, March 10, to Thursday, March 18, before the Solemnity of St. Joseph on Friday, March 19, 2027." },
    { question: "When is the Sacred Heart novena in 2027?", answer: "Wednesday, May 26, to Thursday, June 3, before the Solemnity of the Most Sacred Heart of Jesus on Friday, June 4, 2027." },
    { question: "When is the St. Jude novena in 2027?", answer: "Tuesday, October 19, to Wednesday, October 27, before the feast of Saints Simon and Jude on Thursday, October 28. It may also be prayed at any time." },
    { question: "When does the Divine Mercy novena start in 2027?", answer: "On Good Friday, March 26, 2027. It ends on Saturday, April 3, the eve of Divine Mercy Sunday." },
    { question: "What if I miss a day of a novena?", answer: "Do not start over. Pray the missed day when you remember, or add it at the end, and continue. A novena is about perseverance, not a perfect record." },
    { question: "Can I pray two novenas at the same time?", answer: "Yes. In December many Catholics pray the St. Andrew Christmas Novena together with the Guadalupe or Christmas novena. Choose what you can pray attentively." },
  ],
};

export default guide;
