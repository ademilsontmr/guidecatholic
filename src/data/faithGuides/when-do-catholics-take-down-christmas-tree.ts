import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const DIRECTORY =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html";
const TREE_BLESSING = "https://www.catholicculture.org/culture/liturgicalyear/prayers/view.cfm?id=957";
const NORMS = "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932";
const VATICAN_NEWS =
  "https://www.vaticannews.va/en/vatican-city/news/2026-12/nativity-scene-christmas-tree-inaugurated-in-st-peter-square.html";
const JOHN_PAUL_II =
  "https://www.vatican.va/content/john-paul-ii/en/angelus/2004/documents/hf_jp-ii_ang_20041219.html";
const ADMIRABILE_SIGNUM =
  "https://www.vatican.va/content/francesco/en/apost_letters/documents/papa-francesco-lettera-ap_20191201_admirabile-signum.html";
const EGERIA =
  "https://christianhistoryinstitute.org/dailystory/permalink/egeria-described-her-fourth-century-pilgrimage-to-the-holy-land";
const GUERANGER = "https://www.catholic.com/magazine/online-edition/catholics-keep-your-trees-up";
const NIST = "https://www.nist.gov/el/fire-research-division-73300/firegov-fire-service/video-fire-safety-holidays";
const CANON_1171 =
  "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1166-1190_en.html";
const CATECHISM_529 = "https://www.vatican.va/archive/ENG0015/__P1L.HTM";

const guide: LiturgicalFeastGuide = {
  slug: "when-do-catholics-take-down-christmas-tree",
  title: "When Do Catholics Take Down the Christmas Tree?",
  h1: "When Do Catholics Take Down the Christmas Tree and the Nativity Scene?",
  description:
    "Keep the tree until the Baptism of the Lord, January 10, 2027, as the Vatican does. What Church documents say about Epiphany, Candlemas and the Nativity scene.",
  keywords:
    "when do catholics take down christmas tree, when to take down christmas tree catholic, when do catholics take down christmas decorations, when does the christmas season end catholic, when to take down nativity scene, candlemas christmas decorations, baptism of the lord christmas tree, epiphany take down tree",
  readTime: "11 min",
  datePublished: "2026-12-23",
  crumb: "When to Take Down the Christmas Tree",
  category: "Catholic Living",
  lede:
    "By the evening of December 26 there are trees lying on the curb, and the radio has stopped playing carols. The shops have finished with Christmas. The Church has hardly begun. She keeps this feast for more than two weeks, and a Catholic home has every reason to keep it with her.",
  answer:
    "Keep your Christmas tree up until the Baptism of the Lord, which is Sunday, January 10, 2027. That feast closes the Christmas season, and it is the day until which the Vatican keeps its own tree in St. Peter's Square. No Church law obliges you, and two other dates have good Catholic roots: Epiphany, named in the Book of Blessings, and Candlemas, February 2, which ended the season until 1969. The one date with no Catholic reason behind it is December 26.",
  facts: [
    { label: "Our recommendation", value: "The Baptism of the Lord: Sunday, January 10, 2027" },
    { label: "Earliest traditional date", value: "Epiphany: January 6, or Sunday, January 3, 2027 in the United States" },
    { label: "Oldest custom", value: "Candlemas, February 2, forty days after Christmas" },
    { label: "Is it a law?", value: "No. No Church law sets a day for homes" },
  ],
  timelineHeading: "Four feasts, one season",
  timeline: [
    { when: "January 1", what: "The Octave ends with [[/blog/mary-mother-of-god-prayer-feast-guide/|Mary, the Holy Mother of God]]. For eight days the Church has celebrated Christmas as if it were one single day." },
    { when: "Epiphany", what: "The wise men reach the house and kneel. This feast also completes [[/blog/12-days-of-christmas/|the twelve days of Christmas]]." },
    { when: "The Baptism of the Lord", what: "The Father speaks over the Jordan, and the Christmas season ends that evening." },
    { when: "February 2, Candlemas", what: "Simeon takes the Child in his arms. Until 1969 this was the last day of the Christmas season." },
  ],
  sections: [
    {
      id: "what-the-church-says",
      heading: "What Church documents really say",
      paragraphs: [
        "Many articles repeat that \"the Church says\" one date or another. We went to the texts. None of them commands a family to do anything with its tree, but together they give a clear picture.",
      ],
      table: {
        caption: "The sources, in their own words",
        headers: ["Source", "What it says", "What it means for your tree"],
        rows: [
          [`{{${NORMS}|General Norms for the Liturgical Year}}, no. 33`, "The season runs from Christmas \"until the Sunday after Epiphany or after 6 January, inclusive\"", "Until the Baptism of the Lord it is still Christmas"],
          [`{{${DIRECTORY}|Directory on Popular Piety and the Liturgy}}, no. 119`, "\"Christmastide closes with the Baptism of the Lord\"", "The Vatican's guide to popular customs gives the same day"],
          [`{{${TREE_BLESSING}|Book of Blessings}}, blessing of a Christmas tree`, "By custom the tree \"may remain in place until the solemnity of Epiphany\"", "Epiphany is the traditional date for the tree itself"],
          [`{{${DIRECTORY}|Directory}}, no. 120`, "Until 1969 the February 2 feast \"closed the Christmas season, forty days after the Lord's birth\"", "The Candlemas custom comes from the older calendar"],
        ],
      },
      callout: {
        label: "How to read these together",
        text: "The Book of Blessings describes a custom. The General Norms describe the season. If your tree comes down at Epiphany, you are following the first. If it stays until the Baptism of the Lord, you are celebrating the second to its end. Both are Catholic.",
      },
    },
    {
      id: "why-the-baptism-of-the-lord",
      heading: "Why the Baptism of the Lord is the best day",
      paragraphs: [
        `First, because Rome does it. When the tree and the Nativity scene were inaugurated in St. Peter's Square this December, Vatican News reported that they "will remain on display" until the end of the Christmas season, on the Feast of the Baptism of the Lord ({{${VATICAN_NEWS}|Vatican News}}). A family that keeps its tree until January 10 is keeping the same calendar as the Pope's own square.`,
        "Second, because of what Christmas is. We do not celebrate only the birth of a baby. We celebrate God showing his face. He shows it to the shepherds, then to the wise men from the nations, and then at the Jordan, where the heavens open and the Father says, \"This is my beloved Son.\" If you stop on December 26, you leave after the first scene.",
        `Third, because the Church gives this season an extraordinary rank. After the yearly celebration of Easter, she "holds most sacred the memorial of Christ's birth and early manifestations" ({{${NORMS}|General Norms, no. 32}}). Note the last two words. The manifestations, Epiphany and the Baptism, are part of Christmas.`,
        "Read more about the feast, with prayers for the day, in our guide to the [[/blog/baptism-of-the-lord-prayer-feast-guide/|Baptism of the Lord]].",
      ],
    },
    {
      id: "not-december-26",
      heading: "Why not December 26?",
      paragraphs: [
        "Because the world has turned the calendar around. It begins Christmas in November and is tired of it by the afternoon of the 25th. The Church does the opposite. She waits through four weeks of Advent, often in purple and in silence, and then she feasts for more than two weeks.",
        "Our homes teach our children which of the two calendars we live by. A lit tree on January 5 says something without a word: this was not about shopping. The gifts were opened long ago, and we are still glad, because the gift was a Person and he has not left.",
        "This is not a reason to look down on a neighbor. Some people work double shifts, or grieve at Christmas, or live where the collection truck comes once. Keep your own lights on and be kind.",
      ],
    },
    {
      id: "candlemas",
      heading: "The forty days: why some Catholics wait until February 2",
      paragraphs: [
        `This is the oldest custom of all, and its roots are in Jerusalem. Near the end of the fourth century a pilgrim named Egeria described how Christians there kept the fortieth day after the Epiphany "with the very highest honor," with a procession and with preaching on Joseph and Mary bringing Jesus to the Temple ({{${EGERIA}|Christian History Institute}}). In Jerusalem at that time the Lord's birth was celebrated at Epiphany. In the West, where it is celebrated on December 25, the fortieth day is February 2.`,
        `The great French abbot Dom Prosper Guéranger, who taught generations of Catholics to love the liturgy, wrote: "We apply the name of Christmas to the forty days" from the Nativity to the Purification on February 2 ({{${GUERANGER}|quoted at Catholic Answers}}). Christmas had its forty days of joy, as Lent has its forty days of penance.`,
        `The feast itself is about light. Simeon calls the Child "a light to the revelation of the Gentiles" ({{${CBO}luke/2/|Luke 2:32}}), and the Catechism says that with Simeon and Anna "all Israel awaits its encounter with the Savior" ({{${CATECHISM_529}|CCC 529}}). That is why candles are blessed that day. A crib that waits for Simeon makes good sense.`,
        "Our suggestion for families who love this custom is to take down the tree after the Baptism of the Lord and to keep the Nativity scene, with one candle beside it, until the [[/blog/presentation-of-the-lord-prayer-catholic-guide/|Presentation of the Lord]].",
      ],
    },
    {
      id: "what-the-tree-means",
      heading: "The tree is a sign of Christ, not a decoration",
      paragraphs: [
        `It is easier to wait when you know what you are looking at. The Book of Blessings traces the tree to medieval plays about Paradise, with their tree of Eden, and to the Christmas candle that stood for Christ, the Light of the world ({{${TREE_BLESSING}|Book of Blessings}}). The Vatican's Directory joins two trees, the one in the middle of Eden and the one on Calvary, and calls Christ "the true tree of life" ({{${DIRECTORY}|no. 109}}).`,
        `St. John Paul II explained it to the crowd in St. Peter's Square in 2004. In winter, he said, the evergreen "becomes a sign of undying life." Its message is that life stays green "if we make a gift of it" ({{${JOHN_PAUL_II}|Angelus, December 19, 2004}}).`,
        "The Directory adds a detail that many families forget: among the gifts under the tree there should be something for the poor, because they belong to every Christian family. If you did not do it before Christmas, you still have time. It is another good reason to leave the tree standing. You can read the whole story in our guide to the [[/blog/christmas-tree/|meaning of the Christmas tree]].",
      ],
    },
    {
      id: "nativity-scene",
      heading: "When to put away the Nativity scene",
      paragraphs: [
        "Never before Epiphany. The wise men have been traveling across your bookshelf for two weeks, and it would be a pity to pack the stable before they arrive.",
        `St. Francis of Assisi made the first living crib at Greccio at Christmas in 1223, because he wanted to see with his own eyes the poverty in which Jesus was born. Pope Francis tells the story in his letter on the Nativity scene and says that what matters is not how it is arranged, but "that it speaks to our lives" ({{${ADMIRABILE_SIGNUM}|Admirabile Signum}}).`,
        "So let it speak for as long as it can. Epiphany is the earliest day, the Baptism of the Lord is the natural one, and February 2 is the most beautiful.",
      ],
    },
    {
      id: "dates",
      heading: "The dates for the coming years",
      paragraphs: [
        "In the United States Epiphany is celebrated on the Sunday between January 2 and January 8. The Baptism of the Lord is the Sunday after it. When Epiphany falls on January 7 or 8, the Baptism of the Lord moves to the very next day, a Monday.",
      ],
      table: {
        caption: "Last days of the Christmas season in the United States",
        headers: ["Christmas of", "Epiphany", "Baptism of the Lord", "Candlemas"],
        rows: [
          ["2026", "Sunday, January 3, 2027", "Sunday, January 10, 2027", "February 2, 2027"],
          ["2027", "Sunday, January 2, 2028", "Sunday, January 9, 2028", "February 2, 2028"],
          ["2028", "Sunday, January 7, 2029", "Monday, January 8, 2029", "February 2, 2029"],
          ["2029", "Sunday, January 6, 2030", "Sunday, January 13, 2030", "February 2, 2030"],
        ],
      },
    },
    {
      id: "safety",
      heading: "The one good reason to take it down early",
      paragraphs: [
        `A cut tree dries out. In tests by the National Institute of Standards and Technology, a dry Scotch pine was fully in flames in less than nine seconds ({{${NIST}|NIST}}). Prudence is a virtue too, so if you have a real tree:`,
      ],
      list: [
        "Add water to the stand every day, all through the season.",
        "Bend a few needles. If they snap, the tree is dry and it should go today, whatever the calendar says.",
        "Turn off the lights when you go to bed or leave the house.",
        "Do not store a dry tree in the garage or against the wall of the house.",
      ],
      callout: {
        label: "The tree is gone, and it is still Christmas",
        text: "Leave the Nativity scene, the wreath and one candle on the table. The season lives in the prayer of the house, not in the branches.",
      },
    },
    {
      id: "taking-it-down",
      heading: "A small family rite for the last evening",
      paragraphs: [
        "The Church blesses the tree when it goes up. Nothing official exists for the day it comes down, so families may do it in their own way. This one takes about fifteen minutes, on the evening of the Baptism of the Lord.",
      ],
      list: [
        "Turn off the other lights in the room and stand around the lit tree.",
        `Let someone read {{${CBO}matthew/3/|Matthew 3:13-17}}, the baptism of Jesus.`,
        "Each person names one gift of this Christmas that did not come in a box.",
        "Bless yourselves with holy water in memory of your own Baptism. Tell the children the date of theirs.",
        "Pray the prayer at the end of this page, sing one last carol, and switch off the lights.",
        "Take off the ornaments together. The youngest carries the Child Jesus, last of all.",
        "Some families save a piece of the trunk and make a plain cross from it for Lent. The wood of the crib leads to the wood of the Cross.",
      ],
    },
    {
      id: "blessed-items",
      heading: "What to do with a blessed tree or a broken statue",
      paragraphs: [
        "A blessed tree may be recycled. The blessing asks God for joy and light for the people who gather around it. It does not turn a pine into a sacred object. Take off every hook and thread of tinsel, and look for a local program that makes mulch from old trees.",
        `Statues and crucifixes blessed for prayer are different. Canon law asks for reverence toward sacred things set apart for worship, even in private hands ({{${CANON_1171}|canon 1171}}). Wrap your Nativity figures with care. When one is broken beyond repair, Catholics by custom bury it or burn it respectfully. It should not go out with the wrapping paper. See our guide to [[/blog/catholic-sacramentals-guide/|Catholic sacramentals]].`,
        "And if someone tells you that a tree left up after Twelfth Night brings bad luck, do not worry. That is a superstition. A Christian home is in the hands of God, on January 7 as on every other day.",
      ],
    },
  ],
  prayerHeading: "A prayer for taking down the tree",
  prayer:
    "Lord Jesus, true tree of life, we thank you for this Christmas, for the light in this room and for everyone who stood around this tree. Bless those who gave us joy, and those we missed. We put away the branches and the lamps, but we do not put you away. You were baptized in the Jordan, and in our Baptism you made us children of your Father. Stay with us in the ordinary days. Make this house a light for our neighbors, and bring us together again next Christmas, if it is your will. Mary and Joseph, keep our home close to your Son. Amen.",
  related: [
    { href: "/blog/christmas-tree/", label: "The Christmas tree: Catholic meaning and blessing" },
    { href: "/blog/12-days-of-christmas/", label: "The 12 days of Christmas" },
    { href: "/blog/epiphany/", label: "Epiphany: meaning and dates" },
    { href: "/blog/epiphany-prayer-three-kings-house-blessing/", label: "Epiphany house blessing with chalk" },
    { href: "/blog/baptism-of-the-lord-prayer-feast-guide/", label: "The Baptism of the Lord: prayers and feast guide" },
    { href: "/blog/presentation-of-the-lord-prayer-catholic-guide/", label: "Candlemas: the Presentation of the Lord" },
    { href: "/blog/catholic-new-years-resolutions/", label: "Catholic New Year's resolutions" },
    { href: `${CBO}luke/2/`, label: "Luke 2, the birth of Jesus and the Presentation, on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "When do Catholics take down the Christmas tree?",
      answer:
        "The best day is the Baptism of the Lord, which ends the Christmas season. In 2027 it is Sunday, January 10. Epiphany is the custom named in the Book of Blessings, and some families wait for Candlemas on February 2. No Church law sets the day.",
    },
    {
      question: "When does the Vatican take down its Christmas tree?",
      answer:
        "The tree and the Nativity scene in St. Peter's Square stay on display until the end of the Christmas season, the Feast of the Baptism of the Lord. This season that is January 10, 2027, according to Vatican News.",
    },
    {
      question: "Is it a sin to take the tree down before Epiphany?",
      answer:
        "No. There is no law, so there is no sin. But without a real reason, such as a dry tree or a trip, you would be ending the feast while the Church is still celebrating it. If the tree must go, keep the Nativity scene.",
    },
    {
      question: "When should the Nativity scene be put away?",
      answer:
        "Not before Epiphany, when the wise men arrive. The Baptism of the Lord is the natural day. Many Catholics keep it until February 2, the Presentation of the Lord, which is the older custom.",
    },
    {
      question: "Can a Christmas tree stay up until February 2?",
      answer:
        "Yes. Until 1969 the Christmas season ended on that day, forty days after the birth of the Lord. A real tree will usually be too dry by then, so many families keep only the Nativity scene and a candle.",
    },
    {
      question: "Does Christmas end on January 6?",
      answer:
        "The twelve days of Christmas lead to Epiphany, but the Christmas season goes on until the Baptism of the Lord. The General Norms for the Liturgical Year say so in number 33.",
    },
    {
      question: "Is it bad luck to leave the Christmas tree up after January 6?",
      answer:
        "No. That is a superstition with no place in Catholic faith. The Church herself is still celebrating Christmas after January 6.",
    },
  ],
};

export default guide;
