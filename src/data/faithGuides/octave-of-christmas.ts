import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const BABY_JESUS = "https://catholicbibleonline.com/blog/prayer-to-baby-jesus-nativity-catholic-guide/";
const NORMS = "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932";
const COMMENTARY = "https://www.catholicculture.org/commentary/octave-christmas/";
const CCC_EIGHTH = "https://www.vatican.va/archive/ENG0015/__P1A.HTM";
const CCC_INFANCY = "https://www.vatican.va/archive/ENG0015/__P1L.HTM";
const CCC_YEAR = "https://www.vatican.va/archive/ENG0015/__P39.HTM";
const CANONS = "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html";
const GIRM = "https://www.usccb.org/prayer-and-worship/the-mass/general-instruction-of-the-roman-missal/girm-chapter-2";
const PENANCE =
  "https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/lent/us-bishops-pastoral-statement-on-penance-and-abstinence";
const MISSAL = "https://www.liturgies.net/Liturgies/Catholic/roman_missal/christmasmass.htm";
const ENCYCLOPEDIA = "https://www.newadvent.org/cathen/11204a.htm";
const NLM = "https://www.newliturgicalmovement.org/2016/12/some-rubrical-notes-on-octave-of.html";

const guide: LiturgicalFeastGuide = {
  slug: "octave-of-christmas",
  title: "What Is the Octave of Christmas? The Eight Days Explained",
  h1: "What Is the Octave of Christmas, and Why Does the Feast Last Eight Days?",
  description:
    "The Octave of Christmas runs from December 25 to January 1. What the Church celebrates each day, why it lasts eight days, and whether Friday penance applies.",
  keywords:
    "octave of christmas, what is the octave of christmas, christmas octave catholic, days within the octave of christmas, christmas octave feasts, octave day of christmas, is every day of the christmas octave a solemnity, friday abstinence christmas octave, gloria during christmas octave",
  readTime: "8 min",
  datePublished: "2026-12-28",
  crumb: "Octave of Christmas",
  category: "Liturgy & Worship",
  lede:
    "The presents were opened days ago, many people are back at work, and the priest is still in white, singing the Gloria on an ordinary Tuesday. The Church has not lost track of the date. She is still celebrating Christmas.",
  answer:
    "The Octave of Christmas is the eight days from December 25 to January 1, during which the Church prolongs the celebration of the Lord's birth. Christmas Day is the first day, and the Solemnity of Mary, Mother of God, is the eighth. Between them come the Holy Family, three feasts of saints and the remaining days within the octave.",
  facts: [
    { label: "Dates", value: "December 25 through January 1, every year" },
    { label: "Eighth day", value: "Solemnity of Mary, Mother of God" },
    { label: "Other octave", value: "Easter, the only other one in the general calendar" },
    { label: "Season ends", value: "Later: the Baptism of the Lord, January 10, 2027" },
  ],
  timelineHeading: "How the octave took its place in the Church",
  timeline: [
    { when: "Old Testament", what: "The eighth day is already marked out: a boy is circumcised on it, and the Feast of Tabernacles closes with a solemn eighth day." },
    { when: "4th century", what: `Easter and Pentecost receive octaves. The first Christian octave on record is the dedication of churches at Tyre and Jerusalem under Constantine, according to the {{${ENCYCLOPEDIA}|Catholic Encyclopedia article on octaves}}.` },
    { when: "Early Roman books", what: "The octave day of Christmas is treated as a feast, and the feasts of Stephen, John and the Innocents already follow December 25." },
    { when: "1969", what: "The revised calendar gives an octave to only two solemnities, Easter and Christmas." },
  ],
  sections: [
    {
      id: "what-it-is",
      heading: "What the Octave of Christmas means",
      paragraphs: [
        "An octave is a feast stretched over eight days, counting the feast itself. The word comes from the Latin for eighth. The last day is called the octave day, and the days in between are said to fall within the octave.",
        `The {{${NORMS}|General Norms for the Liturgical Year}} give the rule in no. 12: Easter and Christmas, the two greatest solemnities, continue for eight days, and each octave has its own rules. Earlier centuries added many more, including octaves for saints. Today these two remain.`,
        `No. 32 of the same document explains the weight of the season. After the yearly celebration of the paschal mystery, the Church holds nothing more sacred than the memorial of Christ's birth and early manifestations. A mystery that large is hard to take in on one crowded day, and the octave gives you a week to return to it.`,
        `The Octave is shorter than [[/blog/12-days-of-christmas/|the twelve days of Christmas]], which lead to Epiphany, and shorter than the Christmas season, which this year closes with the [[/blog/baptism-of-the-lord-prayer-feast-guide/|Baptism of the Lord]].`,
      ],
    },
    {
      id: "each-day",
      heading: "The days within the Octave of Christmas in 2026 and 2027",
      paragraphs: [
        `The pattern comes from {{${NORMS}|General Norms, no. 35}}. This is how it falls now, in the calendar used in the United States.`,
      ],
      table: {
        caption: "The eight days this Christmas",
        headers: ["Day", "What the Church celebrates", "Rank"],
        rows: [
          ["Friday, December 25", "The Nativity of the Lord", "Solemnity"],
          ["Saturday, December 26", "[[/blog/st-stephen-prayer-catholic-guide/|Saint Stephen, the first martyr]]", "Feast"],
          ["Sunday, December 27", "[[/blog/holy-family-sunday-prayer-feast-guide/|The Holy Family]]", "Feast"],
          ["Monday, December 28", "[[/blog/holy-innocents-prayer-catholic-guide/|The Holy Innocents]]", "Feast"],
          ["Tuesday, December 29", "Fifth day in the octave (optional memorial of Saint Thomas Becket)", "Day within the octave"],
          ["Wednesday, December 30", "Sixth day in the octave", "Day within the octave"],
          ["Thursday, December 31", "Seventh day in the octave (optional memorial of Saint Sylvester I)", "Day within the octave"],
          ["Friday, January 1", "[[/blog/mary-mother-of-god-prayer-feast-guide/|Mary, the Holy Mother of God]]", "Solemnity"],
        ],
      },
      callout: {
        label: "Where is Saint John?",
        text: "The Apostle John is kept on December 27. In 2026 that date is a Sunday, so the Feast of the Holy Family takes its place at Mass.",
      },
    },
    {
      id: "why-eight",
      heading: "Why does the Church celebrate for eight days?",
      paragraphs: [
        `The habit has deep biblical roots. God's law ordered that a newborn boy be circumcised on the eighth day ({{${CBO}leviticus/12/|Leviticus 12:3}}), and at the Feast of Tabernacles it said that "the eighth day also shall be most solemn and most holy" ({{${CBO}leviticus/23/|Leviticus 23:36}}).`,
        `The Child of Bethlehem kept that law. "And after eight days were accomplished, that the child should be circumcised, his name was called Jesus" ({{${CBO}luke/2/|Luke 2:21}}). The Catechism calls his circumcision "the sign of his incorporation into Abraham's descendants" and says it prefigures Baptism ({{${CCC_INFANCY}|CCC 527}}). That is why the eighth day of Christmas is also tied to the [[/blog/holy-name-of-jesus/|Holy Name given to Jesus]].`,
        `Christians also came to see the eighth day as the day beyond the old week. The Catechism uses the image for the day of the Resurrection: the seventh day completes the first creation, and "the eighth day begins the new creation" ({{${CCC_EIGHTH}|CCC 349}}).`,
        "The octave itself is a matter of liturgical law and custom, which the Church has arranged differently over the centuries. What it celebrates, that the Son of God truly became man, is dogma and does not change.",
      ],
    },
    {
      id: "teaching",
      heading: "What the Church teaches through these days",
      paragraphs: [
        `"And the Word was made flesh, and dwelt among us" ({{${CBO}john/1/|John 1:14}}). The whole octave rests on that sentence. The Catechism calls Christmas the mystery of a "marvellous exchange": the Creator has become man so that we may share in his divinity ({{${CCC_INFANCY}|CCC 525 and 526}}). To receive it, it says, we must become little.`,
        `The liturgical year does more than remember dates. The Annunciation, Christmas and Epiphany "commemorate the beginning of our salvation and communicate to us the first fruits of the Paschal mystery" ({{${CCC_YEAR}|CCC 1171}}). The manger already points to the cross and the empty tomb.`,
        `You can see this in the company the Child keeps. Stephen dies forgiving ({{${CBO}acts/7/|Acts 7}}). John bears witness to the Word. The children of Bethlehem are killed in Herod's search for Jesus ({{${CBO}matthew/2/|Matthew 2}}), and the Catechism says that the flight into Egypt and their massacre show the opposition of darkness to the light ({{${CCC_INFANCY}|CCC 530}}). These first three days form an ancient group, sometimes called the Companions of Christ ({{${NLM}|notes on the Christmas octave at New Liturgical Movement}}). Our page on [[/blog/saint-john-the-apostle/|Saint John the Apostle]] tells more about the second of them.`,
        "So the joy of Christmas is not fragile. If someone at your table is grieving this week, the Church's own calendar has room for tears beside the carols.",
      ],
    },
    {
      id: "at-mass",
      heading: "What is different at Mass during the Christmas octave?",
      paragraphs: [
        `Even the plain weekdays of December 29 to 31 sound festive. The {{${MISSAL}|Christmas Time texts of the Roman Missal}} include the Gloria on those days. They also direct that when the Roman Canon (Eucharistic Prayer I) is used, it takes a special form of the passage that begins "In communion with those," recalling the Lord's birth.`,
        `The Creed follows its ordinary rule. It is said on Sundays and solemnities, and may be said at more solemn celebrations ({{${GIRM}|General Instruction of the Roman Missal, no. 68}}). So you will hear it on Christmas, Holy Family Sunday and January 1, and usually not on December 29.`,
      ],
      list: [
        "Listen for the Gloria, which was silent on the Sundays of Advent.",
        "Look for white vestments on most days. Stephen and the Innocents, as martyrs, bring red.",
        "Notice that the Gospels keep circling the Child: the shepherds, the Temple, the prologue of John.",
        "Go to one weekday Mass this week if you can. It costs half an hour and changes how long Christmas feels.",
      ],
    },
    {
      id: "friday",
      heading: "Is every day of the Christmas octave a solemnity?",
      paragraphs: [
        `No. Here Christmas differs from Easter. The {{${NORMS}|General Norms}} say in no. 24 that the first eight days of Easter are celebrated as solemnities of the Lord. At Christmas, only December 25 and January 1 are solemnities. The other days are feasts or days within the octave.`,
        `This matters for Friday penance. {{${CANONS}|Canon 1251}} requires abstinence from meat, or from another food set by the bishops' conference, on Fridays, unless a solemnity falls on that day. A Friday within the Christmas octave is therefore still a Friday of penance. In the United States, outside Lent, the bishops ask Catholics to keep Friday with self-denial and give first place to giving up meat, though that choice does not bind under pain of sin ({{${PENANCE}|statement on penance and abstinence, nos. 23 and 24}}).`,
        "This year both Fridays of the octave, December 25 and January 1, are solemnities, so no penance is required on either. In 2028, Friday, December 29, will be a day within the octave, and the usual Friday practice will apply. For this year's feast table, see [[/blog/can-catholics-eat-meat-on-christmas/|eating meat on Christmas Friday]].",
      ],
    },
    {
      id: "at-home",
      heading: "How to keep the Christmas octave at home",
      paragraphs: [
        "A family does not need a program. Keep the crib where people pass it, and give the same short time each evening to the Child.",
      ],
      list: [
        `Light the tree or a candle at supper and read a few verses of {{${CBO}luke/2/|the Christmas story in Luke 2}}.`,
        `Pray before the crib. You can find words in this {{${BABY_JESUS}|prayer to the Baby Jesus}} on Catholic Bible Online.`,
        "Keep the saint of the day with one concrete act: forgive someone on Stephen's day, bless the children on the Innocents'.",
        "Say the grace before meals standing, and sing one verse of a carol after it.",
        "Plan Mass for January 1 now. In 2027 it is a holy day of obligation in the United States.",
        "Leave the decorations up. Here is [[/blog/when-do-catholics-take-down-christmas-tree/|when Catholics take down the Christmas tree]].",
      ],
      callout: {
        label: "If you missed the first days",
        text: "Start tonight. The octave is one celebration, and you can join it on any of its days.",
      },
    },
  ],
  prayerHeading: "A short prayer for the days of the octave",
  prayer:
    "Lord Jesus, born for us at Bethlehem, do not let our joy end with the meal and the gifts. Stay in this house through these eight days. Give us Stephen's readiness to forgive, comfort those who mourn a child, and make our family a place where you are welcome. Mary, Mother of God, and Saint Joseph, teach us to look at him and to keep what we see in our hearts. Amen.",
  related: [
    { href: "/blog/12-days-of-christmas/", label: "The 12 days of Christmas, day by day" },
    { href: "/blog/mary-mother-of-god-prayer-feast-guide/", label: "January 1: Mary, Mother of God" },
    { href: "/blog/holy-innocents-prayer-catholic-guide/", label: "The Holy Innocents, December 28" },
    { href: "/blog/when-do-catholics-take-down-christmas-tree/", label: "When to take down the Christmas tree" },
    { href: `${CBO}luke/2/`, label: "Luke 2 on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "When does the Octave of Christmas start and end?",
      answer:
        "It starts with Christmas, on December 25, and ends on January 1, the Solemnity of Mary, Mother of God. The celebration of a solemnity begins the evening before, so Christmas opens with Evening Prayer on December 24.",
    },
    {
      question: "Does Christmas end when the octave ends?",
      answer:
        "No. The Christmas season continues until the Sunday after Epiphany or after January 6. In the United States in 2027 it ends with the Baptism of the Lord on Sunday, January 10.",
    },
    {
      question: "Do Catholics have to go to Mass every day of the octave?",
      answer:
        "No. In the United States this Christmas, the obligation applies to December 25, to the Sunday of the Holy Family and to January 1, which falls on a Friday. Weekday Mass on the other days is a good custom that is freely chosen.",
    },
    {
      question: "Can Catholics eat meat during the Christmas octave?",
      answer:
        "Yes on every day that is not a Friday. On a Friday that is a solemnity, December 25 or January 1, no abstinence is required. Another Friday within the octave keeps the ordinary Friday penance of your country.",
    },
  ],
};

export default guide;
