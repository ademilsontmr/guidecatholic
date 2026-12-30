import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const BLESSINGS = "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=729";
const DIRECTORY = "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html";

const guide: LiturgicalFeastGuide = {
  slug: "advent-wreath-prayers-blessing-catholic-guide",
  title: "Advent Wreath Blessing and Candle Prayers, Week by Week",
  h1: "How to Bless an Advent Wreath and What to Say Each Week",
  description: "Words to bless an Advent wreath at home and light it each of the four weeks, who may give the blessing, the candle colors and the 2026 dates.",
  keywords: "advent wreath blessing catholic, advent wreath prayers, blessing of advent wreath, how to bless an advent wreath, advent wreath prayer each sunday, catholic advent wreath, advent wreath meaning",
  readTime: "7 min",
  datePublished: "2026-11-07",
  dateModified: "2026-12-30",
  crumb: "Advent Wreath",
  category: "Prayers & Devotions",
  lede: "A parent can bless the family's Advent wreath. Do it on the first Sunday of Advent or the evening before, then light one more candle each week. The words for all of it are below.",
  answer: "To bless the wreath, make the Sign of the Cross and say: \"Lord God, bless this wreath and all of us who gather around it. As its light grows, make us ready to welcome your Son. Through Christ our Lord. Amen.\" When you have said it, light one of the violet candles. We wrote this short blessing for this page.",
  facts: [
    { label: "When to bless", value: "First Sunday of Advent, or the evening before" },
    { label: "Who", value: "A parent or another member of the family" },
    { label: "Candles", value: "Three violet and one rose" },
    { label: "Rose candle", value: "Third Sunday; December 13 in 2026" },
    { label: "Next Advent", value: "Begins Sunday, November 28, 2027" },
    { label: "Also at Catholic Bible Online", value: "{{https://catholicbibleonline.com/blog/advent-wreath-prayers-blessing-catholic-guide/|Advent wreath blessing guide}}" },
  ],
  timelineHeading: "Lighting days in 2026",
  timeline: [
    { when: "Saturday evening, November 28, or Sunday, November 29", what: "Bless the wreath and light the first candle." },
    { when: "Sunday, December 6", what: "Two candles." },
    { when: "Sunday, December 13", what: "Three candles, the rose one for the first time." },
    { when: "Sunday, December 20", what: "All four." },
  ],
  sections: [
    {
      id: "bless",
      heading: "Blessing the wreath, step by step",
      paragraphs: [
        `The Church has an order for this in the {{${BLESSINGS}|Book of Blessings}}. It says that at home the wreath is suitably blessed by a parent or another member of the family, using the shorter rite. A priest, deacon or lay minister may also bless it. If you have the book or your parish gives you a sheet, use those words. If you do not, this simple order will serve:`,
      ],
      list: [
        "Gather around the table with the candles unlit and make the Sign of the Cross.",
        `Someone reads: \"The people that walked in darkness, have seen a great light: to them that dwelt in the region of the shadow of death, light is risen\" ({{${CBO}isaiah/9/|Isaiah 9:2}}).`,
        "Name the people you want to pray for this Advent.",
        "Pray the Our Father together.",
        "A parent says the blessing at the top of this page, or one in their own words.",
        "Light the first candle and sing a verse of an Advent hymn.",
      ],
      callout: {
        label: "You bless it once",
        text: "The blessing belongs to the first week. On the other Sundays you simply light the candles and pray.",
      },
    },
    {
      id: "weekly",
      heading: "Words for lighting, week by week",
      paragraphs: [
        "Let one person light, another read the verse and a third say the prayer. The prayers are ours, and the verses are from the Douay-Rheims Bible.",
      ],
    },
    {
      id: "week-one",
      heading: "First week: one candle",
      list: [
        `Verse: \"Watch ye therefore, because you know not what hour your Lord will come\" ({{${CBO}matthew/24/|Matthew 24:42}}).`,
        "Prayer: \"Jesus, we tend to put you off until later. Wake us up, and help us notice you today. Amen.\"",
      ],
    },
    {
      id: "week-two",
      heading: "Second week: two candles",
      list: [
        `Verse: \"Be you therefore also patient and strengthen your hearts: for the coming of the Lord is at hand\" ({{${CBO}james/5/|James 5:8}}).`,
        "Prayer: \"Lord, clear the road to us. Show us the grudge or the habit that stands in the way, and give us the courage to move it. Amen.\"",
      ],
    },
    {
      id: "week-three",
      heading: "Third week: the rose candle",
      list: [
        `Verse: \"Rejoice in the Lord always: again, I say, rejoice\" ({{${CBO}philippians/4/|Philippians 4:4}}).`,
        "Prayer: \"Father, you are close. Give joy to this house, and gentleness toward anyone among us who finds joy hard this year. Amen.\"",
      ],
      paragraphs: [
        "The third Sunday is called {{https://www.newadvent.org/cathen/06394b.htm|Gaudete, \"rejoice\"}}, from the first word of the entrance chant at Mass. The priest {{https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html|may wear rose vestments}}, and the rose candle matches them. See [[/blog/gaudete-sunday/|Gaudete Sunday]].",
      ],
    },
    {
      id: "week-four",
      heading: "Fourth week: all four",
      list: [
        `Verse: \"Behold a virgin shall conceive, and bear a son and his name shall be called Emmanuel\" ({{${CBO}isaiah/7/|Isaiah 7:14}}).`,
        "Prayer: \"Mary, you waited for your child. Wait with us, and teach us to say yes to God as you did. Amen.\"",
      ],
      paragraphs: [
        "From December 17 you can add the [[/blog/o-antiphons-advent-prayer-guide/|O Antiphon]] of the day, or pray the [[/blog/how-to-pray-the-christmas-novena/|Christmas Novena]] by the wreath.",
      ],
    },
    {
      id: "making",
      heading: "What goes into the wreath",
      paragraphs: [
        `You need a ring of evergreen branches and four candles. By tradition {{${BLESSINGS}|three candles are violet and one is rose}}, and the same book allows four violet or white ones. In the store the rose candle is often sold as pink.`,
        `The Vatican's {{${DIRECTORY}|Directory on Popular Piety}} (no. 98) calls the wreath a symbol of Advent in many Christian homes, especially in Germanic countries and North America. It sees in the candles lit Sunday after Sunday the stages of salvation history before Christ came. You will hear them named hope, peace, joy and love. That is a popular custom, and you can use it or not; our page on [[/blog/advent-candles-colors-meaning/|candle colors and meaning]] goes into it.`,
        "Some families add a white candle in the middle and light it at Christmas. Put the wreath where no sleeve or curtain can reach it, blow the candles out before you leave the room, and use battery candles where flames are not allowed. Dry branches catch fire quickly, so replace them when they turn brittle.",
      ],
    },
    {
      id: "late",
      heading: "If you start late or miss a week",
      paragraphs: [
        "Bless the wreath the day you set it up and light as many candles as the week calls for. A missed Sunday needs no repair. The wreath is a household custom and Sunday Mass comes first, so on a crowded evening light the candles, say one verse and eat.",
      ],
    },
  ],
  prayerHeading: "A closing prayer for any week (ours)",
  prayer: "Lord Jesus, light of the world, we have waited another week for you.\nStay in this house when the candles are out.\nBe with those who have no one to light a candle with.\nCome, and find us ready.\nAmen.",
  related: [
    { href: "/blog/advent/", label: "Advent" },
    { href: "/blog/advent-bible-verses-catholic-scripture-guide/", label: "Advent Bible verses by week" },
    { href: "/blog/advent-candles-colors-meaning/", label: "Advent candle colors" },
    { href: "/blog/o-antiphons-advent-prayer-guide/", label: "The O Antiphons" },
    { href: "/blog/how-to-pray-the-christmas-novena/", label: "The Christmas Novena" },
  ],
  faqs: [
    { question: "Can a lay person bless an Advent wreath?", answer: "Yes. At home a parent or another family member can do it, and the Book of Blessings also provides for a lay minister." },
    { question: "Which candle do you light on the third Sunday of Advent?", answer: "The two violet candles already used and the rose one. In 2026 that was December 13." },
    { question: "Why is one Advent candle pink?", answer: "It is really rose, the color a priest may wear on Gaudete Sunday, when the Church rejoices that Christmas is near." },
    { question: "Do we need holy water?", answer: "The shorter rite in the Book of Blessings does not mention it. What blesses the wreath at home is the prayer, so you can do without." },
  ],
};

export default guide;




/* FACTS
[
 {
  "claim": "Someone reads: \"The people that walked in darkness, have seen a great light: to them that dwelt in the region of the shadow of death, light is risen\" (Isaiah 9:2).",
  "source": "https://catholicbibleonline.com/bible/isaiah/9/",
  "evidence": "The people that walked in darkness, have seen a great light: to them that dwelt in the region of the shadow of death, light is risen",
  "scope": "not about a rule"
 },
 {
  "claim": "Verse: \"Watch ye therefore, because you know not what hour your Lord will come\" (Matthew 24:42).",
  "source": "https://catholicbibleonline.com/bible/matthew/24/",
  "evidence": "Watch ye therefore, because you know not what hour your Lord will come",
  "scope": "not about a rule"
 },
 {
  "claim": "Verse: \"Be you therefore also patient and strengthen your hearts: for the coming of the Lord is at hand\" (James 5:8).",
  "source": "https://catholicbibleonline.com/bible/james/5/",
  "evidence": "Be you therefore also patient and strengthen your hearts: for the coming of the Lord is at hand",
  "scope": "not about a rule"
 },
 {
  "claim": "Verse: \"Rejoice in the Lord always: again, I say, rejoice\" (Philippians 4:4).",
  "source": "https://catholicbibleonline.com/bible/philippians/4/",
  "evidence": "Rejoice in the Lord always: again, I say, rejoice",
  "scope": "not about a rule"
 },
 {
  "claim": "Verse: \"Behold a virgin shall conceive, and bear a son and his name shall be called Emmanuel\" (Isaiah 7:14).",
  "source": "https://catholicbibleonline.com/bible/isaiah/7/",
  "evidence": "Behold a virgin shall conceive, and bear a son and his name shall be called Emmanuel",
  "scope": "not about a rule"
 },
 {
  "claim": "The shorter rite in the Book of Blessings does not mention it.",
  "source": "https://www.ewtn.com/catholicism/library/blessings-for-advent-4209",
  "evidence": "ADVENT WREATH - SHORTER RITE 950 All make the sign of cross as the minister says",
  "scope": "not about a rule"
 },
 {
  "claim": "A parent can bless the family's Advent wreath.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=729",
  "evidence": "When the blessing of the Advent Wreath is celebrated in the home, it is appropriate that it be blessed by a parent or another member of the family",
  "scope": "universal Church"
 },
 {
  "claim": "Do it on the first Sunday of Advent or the evening before, then light one more candle each week.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=729",
  "evidence": "The blessing of an Advent Wreath takes place on the First Sunday of Advent or on the evening before the First Sunday of Advent.",
  "scope": "universal Church"
 },
 {
  "claim": "It says that at home the wreath is suitably blessed by a parent or another member of the family, using the shorter rite.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=729",
  "evidence": "it is appropriate that it be blessed by a parent or another member of the family; the shorter rite may appropriately be used for this purpose",
  "scope": "universal Church"
 },
 {
  "claim": "A priest, deacon or lay minister may also bless it.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=729",
  "evidence": "The present order may be used by a priest or a deacon, and also by a layperson",
  "scope": "universal Church"
 },
 {
  "claim": "On the other Sundays you simply light the candles and pray.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=729",
  "evidence": "When the Advent Wreath is used in the home, the opening prayer of the Sunday Mass is recited when the candles are lighted.",
  "scope": "universal Church"
 },
 {
  "claim": "The third Sunday is called Gaudete, \"rejoice\", from the first word of the entrance chant at Mass.",
  "source": "https://www.newadvent.org/cathen/06394b.htm",
  "evidence": "The third Sunday of Advent, so called from the first word of the Introit at Mass (Gaudete, i.e. Rejoice).",
  "scope": "not about a rule"
 },
 {
  "claim": "The priest may wear rose vestments, and the rose candle matches them.",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "Rose may be used, where it is the practice, on Gaudete Sunday (Third Sunday of Advent)",
  "scope": "universal Church"
 },
 {
  "claim": "By tradition three candles are violet and one is rose, and the same book allows four violet or white ones.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=729",
  "evidence": "According to tradition, three of the candles are violet and the fourth is rose. However, four violet or white candles may be used.",
  "scope": "universal Church"
 },
 {
  "claim": "The Vatican's Directory on Popular Piety (no. 98) calls the wreath a symbol of Advent in many Christian homes, especially in Germanic countries and North America.",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html",
  "evidence": "98. Placing four candles on green fronds has become a symbol of Advent in many Christian home, especially in the Germanic countries and in North America.",
  "scope": "not about a rule"
 },
 {
  "claim": "It sees in the candles lit Sunday after Sunday the stages of salvation history before Christ came.",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html",
  "evidence": "is a recollection of the various stages of salvation history prior to Christ's coming",
  "scope": "not about a rule"
 },
 {
  "claim": "The wreath is a household custom and Sunday Mass comes first, so on a crowded evening light the candles, say one verse and eat.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
  "evidence": "On Sundays and other holy days of obligation, the faithful are obliged to participate in the Mass.",
  "scope": "universal Church"
 },
 {
  "claim": "At home a parent or another family member can do it, and the Book of Blessings also provides for a lay minister.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=729",
  "evidence": "it is appropriate that it be blessed by a parent or another member of the family",
  "scope": "universal Church"
 },
 {
  "claim": "It is really rose, the color a priest may wear on Gaudete Sunday, when the Church rejoices that Christmas is near.",
  "source": "https://www.newadvent.org/cathen/06394b.htm",
  "evidence": "signifies the nearness of the Lord's coming",
  "scope": "not about a rule"
 },
 {
  "claim": "It is really rose, the color a priest may wear on Gaudete Sunday, when the Church rejoices that Christmas is near.",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "Rose may be used, where it is the practice, on Gaudete Sunday (Third Sunday of Advent)",
  "scope": "universal Church"
 }
]
*/
