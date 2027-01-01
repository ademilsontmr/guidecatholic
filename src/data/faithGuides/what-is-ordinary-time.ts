import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_DAILY = "https://catholicbibleonline.com/blog/catholic-morning-daily-prayer-january-renewal/";
const NORMS = "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932";
const GIRM =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html";
const COUNCIL =
  "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_en.html";
const CATECHISM = "https://www.vatican.va/archive/ENG0015/__P39.HTM";
const BENEDICT = "https://www.vatican.va/content/benedict-xvi/en/angelus/2006/documents/hf_ben-xvi_ang_20060115.html";
const PAUL_VI =
  "https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html";
const APERUIT =
  "https://www.vatican.va/content/francesco/en/motu_proprio/documents/papa-francesco-motu-proprio-20190930_aperuit-illis.html";
const US_CATHOLIC = "https://uscatholic.org/articles/202306/what-is-ordinary-time/";
const YEAR_B = "https://catholic-resources.org/Lectionary/1998USL-OrdinaryB.htm";
const GOSPELS = "https://catholic-resources.org/Lectionary/Overview-Gospels.htm";
const TWO_CALENDARS = "https://www.catholicculture.org/culture/liturgicalyear/blog/index.cfm?ID=108";
const COUNTING = "https://www.ewtn.com/catholicism/library/counting-ordinary-time-4638";
const LECTIONARY = "https://catholic-resources.org/Lectionary/Overview.htm";

const guide: LiturgicalFeastGuide = {
  slug: "what-is-ordinary-time",
  title: "What Is Ordinary Time in the Catholic Church? 2027 Dates",
  h1: "What Is Ordinary Time in the Catholic Church?",
  description:
    "Ordinary Time is the numbered weeks outside Advent, Christmas, Lent and Easter. See the 2027 dates, why week six is skipped, and why the priest wears green.",
  keywords:
    "what is ordinary time, when does ordinary time start 2027, why is it called ordinary time, ordinary time catholic, ordinary time color, how many weeks in ordinary time, first sunday in ordinary time, ordinary time 2027 dates",
  readTime: "8 min",
  datePublished: "2027-01-01",
  crumb: "What Is Ordinary Time?",
  category: "Liturgy & Worship",
  lede:
    "In 2027, Ordinary Time begins on Monday, January 11. The Christmas season is over, the priest puts on green, and the Gospel at Mass takes up the public life of Jesus.",
  answer:
    "Ordinary Time is the part of the Church's year outside Advent, Christmas, Lent and Easter. Its weeks are numbered, 33 or 34 of them, and its color is green. In 2027 it runs from January 11 to February 9, stops for Lent and Easter, and starts again on May 17, the day after Pentecost.",
  facts: [
    { label: "First part in 2027", value: "Monday, January 11 to Tuesday, February 9" },
    { label: "Second part in 2027", value: "Monday, May 17 to Saturday, November 27" },
    { label: "Color", value: "Green" },
    { label: "Sunday Gospel in 2027", value: "Mostly Mark (Year B)" },
  ],
  timelineHeading: "Ordinary Time through 2027",
  timeline: [
    { when: "January 11", what: "The first week opens, the day after the [[/blog/baptism-of-the-lord-prayer-feast-guide/|Baptism of the Lord]]." },
    { when: "February 10", what: "Ash Wednesday. The count stops and [[/blog/when-is-lent/|Lent]] begins." },
    { when: "May 17", what: "The day after Pentecost, the count starts again with the seventh week." },
    { when: "November 21", what: "[[/blog/christ-the-king-sunday-usa/|Christ the King]], the last Sunday of Ordinary Time." },
  ],
  sections: [
    {
      id: "meaning",
      heading: "What Ordinary Time means in the Catholic Church",
      paragraphs: [
        `The official rules of the calendar, called the General Norms, set Ordinary Time apart from the seasons that have a character of their own. In the weeks that remain, especially on Sundays, the Church is devoted "to the mystery of Christ in all its aspects" ({{${NORMS}|General Norms, no. 43}}).`,
        "Think of what that sounds like from the pew. One Sunday Jesus calls fishermen. Another Sunday he heals a sick man, tells a story about seeds or argues with people who know the Law. You hear him at work, week after week.",
        `The Catechism says that in the course of the year the Church "unfolds the whole mystery of Christ" ({{${CATECHISM}|CCC 1163}}, quoting the Second Vatican Council). The weeks in green belong to that year as much as Christmas does.`,
        `Pope Benedict XVI said in 2006 that this season "invites us to live our ordinary life as a journey of holiness, that is, of faith and friendship with Jesus" ({{${BENEDICT}|Angelus, January 15, 2006}}).`,
      ],
    },
    {
      id: "the-name",
      heading: "Why is it called Ordinary Time?",
      paragraphs: [
        `The English word can mislead, because it sounds like "nothing special." As {{${US_CATHOLIC}|US Catholic explains}}, it points to ordinal numbers, the numbers that put things in order: second, third, fourth. That is why you hear of the Fifteenth Sunday in Ordinary Time.`,
        `The Latin books call the season "tempus per annum," which can be translated as {{${TWO_CALENDARS}|time through the year}}.`,
        `The season as we keep it now belongs to the calendar that Pope Paul VI approved in 1969, in force from January 1, 1970 ({{${PAUL_VI}|Mysterii Paschalis}}). The calendar of 1962 had two separate blocks, the time after Epiphany and the time after Pentecost. The reform of 1969 gave both parts {{${TWO_CALENDARS}|one continuous numbering}}.`,
      ],
    },
    {
      id: "dates-2027",
      heading: "When does Ordinary Time start and end in 2027?",
      paragraphs: [
        `The General Norms say that Ordinary Time begins on the Monday after the Sunday following January 6. It runs through the Tuesday before Ash Wednesday, begins again on the Monday after Pentecost and ends before the first evening prayer of Advent ({{${NORMS}|no. 44}}).`,
        `There is no First Sunday in Ordinary Time. The {{${US_CATHOLIC}|feast of the Baptism of the Lord takes its place}}, and the first week starts with the weekdays after that feast. So the first green Sunday of 2027, January 17, is already the Second.`,
        "Here is the year at a glance, as the Church in the United States keeps it.",
      ],
      table: {
        caption: "Ordinary Time in the United States, 2027",
        headers: ["Dates", "Sundays", "What happens"],
        rows: [
          ["January 11 to February 9", "Second to Fifth (January 17 to February 7)", "Weeks 1 to 5"],
          ["February 10 to May 16", "None", "Lent, the Triduum and Easter"],
          ["May 17 to June 5", "Trinity on May 23 and Corpus Christi on May 30", "Weeks 7 to 9"],
          ["June 6 to November 20", "Tenth to Thirty-Third (August 15 is the Assumption)", "Green Sundays through summer and fall"],
          ["November 21 to 27", "Christ the King", "The thirty-fourth and last week"],
        ],
      },
    },
    {
      id: "week-six",
      heading: "Why does Ordinary Time skip a week in 2027?",
      paragraphs: [
        `The year ends in a fixed way: the Church wants the readings of the {{${COUNTING}|thirty-fourth week}} to be read every time. Easter moves, so the number of weeks left over changes. When only 33 weeks fit, one is dropped at the point where Ordinary Time resumes.`,
        `In 2027 it is the sixth. The Sunday readings for that week are {{${YEAR_B}|omitted this year}}. The Sunday numbered seven gives way to Pentecost, the eighth to Trinity Sunday and the ninth to Corpus Christi, so the next numbered Sunday you will hear is the Tenth, on June 6.`,
        "Nothing is wrong with your missalette if it jumps from week five in February to week seven in May. If the moving date of Easter puzzles you, read [[/blog/why-does-the-date-of-easter-change/|why Easter changes every year]].",
      ],
    },
    {
      id: "green",
      heading: "What color is Ordinary Time?",
      paragraphs: [
        `The General Instruction of the Roman Missal is short on this point: "Green is used in the Offices and Masses of Ordinary Time" ({{${GIRM}|no. 346}}). The Instruction says that the change of colors gives outward expression to the mysteries being celebrated and to a sense of the Christian life's passage through the year ({{${GIRM}|no. 345}}).`,
        `You will still see other colors on many days. The feast of a martyr is red, and feasts of Our Lady are white. A Sunday of Ordinary Time gives way only to solemnities and to feasts of the Lord ({{${NORMS}|General Norms, no. 5}}). That is why August 15, 2027, a Sunday, is kept as the Assumption.`,
        `Sunday itself keeps its full weight in the green weeks. The Second Vatican Council calls the Lord's day {{${COUNCIL}|"the original feast day"}} (Sacrosanctum Concilium, no. 106). Going to [[/blog/sunday-mass/|Sunday Mass]] in July matters as much as in December.`,
      ],
    },
    {
      id: "readings",
      heading: "Which Gospel is read in Ordinary Time?",
      paragraphs: [
        `Sunday Gospels follow a cycle of three years: mostly Matthew in Year A, Mark in Year B and Luke in Year C. The year 2027 is {{${GOSPELS}|Year B, mostly Mark}}. The Council had asked for this wider fare, so that "a more representative portion of the holy scriptures" would be read to the people over a set number of years ({{${COUNCIL}|no. 51}}).`,
        `Mark's longest pause comes in summer. From late July into August, the Sunday Gospels turn to {{${CBO}john/6/|John 6}}, the feeding of the crowd and the discourse on the bread of life ({{${YEAR_B}|Year B Sunday readings}}).`,
        `On weekdays the Gospels repeat every year: {{${LECTIONARY}|Mark in weeks 1 to 9, Matthew in weeks 10 to 21 and Luke in weeks 22 to 34}}. The first reading on weekdays follows a two-year cycle.`,
        `January also brings a special day. Pope Francis set the Third Sunday in Ordinary Time apart for {{${APERUIT}|the celebration and study of the word of God}}. In 2027 that Sunday of the Word of God is January 24.`,
      ],
    },
    {
      id: "living-it",
      heading: "How to live Ordinary Time at home",
      paragraphs: [
        "These are suggestions, and none of them is a rule. Choose one and keep it until Lent.",
      ],
      list: [
        `Read the Gospel of Mark from the beginning, a short passage each evening. {{${CBO}mark/1/|Mark 1}} opens with John the Baptist and reaches the first disciples within twenty verses.`,
        "Try [[/blog/lectio-divina-how-to-practice/|lectio divina]] with the coming Sunday's Gospel, so that you hear it twice.",
        "Start the day with the [[/blog/morning-offering-prayer/|Morning Offering]], which hands God the work, the dishes and the traffic.",
        `For a fuller plan for January, Catholic Bible Online has {{${CBO_DAILY}|a short routine of morning and evening prayer}}.`,
        "Put a green cloth or a plain green candle where the family prays, and let the children notice when the color changes.",
      ],
      callout: {
        label: "When is the next change?",
        text: "Green gives way to violet on Ash Wednesday, February 10. To follow the other seasons, see our [[/blog/liturgical-seasons-guide/|guide to the liturgical seasons]] or read [[/blog/when-does-advent-begin/|when Advent begins]].",
      },
    },
  ],
  prayerHeading: "A prayer for Ordinary Time",
  prayer:
    "Lord Jesus, you spent long years at Nazareth and walked the roads of Galilee one day at a time. Stay with us in our own days. Open our ears to your Gospel on Sunday and keep it with us on Monday. Make us patient in our work and kind at our table. When we grow tired, call us again as you called the fishermen by the sea. Amen.",
  related: [
    { href: "/blog/liturgical-seasons-guide/", label: "The liturgical seasons of the Catholic year" },
    { href: "/blog/baptism-of-the-lord-prayer-feast-guide/", label: "The Baptism of the Lord" },
    { href: "/blog/when-is-lent/", label: "When is Lent?" },
    { href: "/blog/christ-the-king-sunday-usa/", label: "Christ the King Sunday" },
    { href: `${CBO}mark/1/`, label: "Mark 1 on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "When does Ordinary Time begin in 2027?",
      answer: "It begins on Monday, January 11, the day after the Baptism of the Lord. The first green Sunday is January 17, the Second Sunday in Ordinary Time.",
    },
    {
      question: "How many weeks are in Ordinary Time?",
      answer: "There are 33 or 34 weeks, according to the General Norms, no. 43. In 2027 the sixth week is skipped.",
    },
    {
      question: "Why is there no First Sunday in Ordinary Time?",
      answer: "The feast of the Baptism of the Lord falls on that Sunday. The first week is made of the weekdays that follow it.",
    },
    {
      question: "What color do priests wear in Ordinary Time?",
      answer: "Green, as the General Instruction of the Roman Missal lays down in no. 346. Saints' days and certain feasts have their own colors.",
    },
    {
      question: "Is Ordinary Time less important than Advent or Lent?",
      answer: "It has no single mystery of its own, as those seasons do, but it celebrates the mystery of Christ in all its aspects. Its Sundays are still the Lord's day, which the Second Vatican Council calls the original feast day.",
    },
  ],
};

export default guide;

/* FACTS
[
 {
  "claim": "In the weeks that remain, especially on Sundays, the Church is devoted \"to the mystery of Christ in all its aspects\" (General Norms, no. 43).",
  "source": "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932",
  "evidence": "43. Apart from those seasons having their own distinctive character, thirty-three or thirty-four weeks remain in the yearly cycle",
  "scope": "universal Church"
 },
 {
  "claim": "In the weeks that remain, especially on Sundays, the Church is devoted \"to the mystery of Christ in all its aspects\"",
  "source": "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932",
  "evidence": "especially on the Sundays, they are devoted to the mystery of Christ in all its aspects",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that in the course of the year the Church \"unfolds the whole mystery of Christ\" (CCC 1163, quoting the Second Vatican Council).",
  "source": "https://www.vatican.va/archive/ENG0015/__P39.HTM",
  "evidence": "1163 \"Holy Mother Church believes that she should celebrate the saving work of her divine Spouse",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that in the course of the year the Church \"unfolds the whole mystery of Christ\"",
  "source": "https://www.vatican.va/archive/ENG0015/__P39.HTM",
  "evidence": "In the course of the year, moreover, she unfolds the whole mystery of Christ",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Benedict XVI said in 2006 that this season \"invites us to live our ordinary life as a journey of holiness, that is, of faith and friendship with Jesus\" (Angelus, January 15, 2006).",
  "source": "https://www.vatican.va/content/benedict-xvi/en/angelus/2006/documents/hf_ben-xvi_ang_20060115.html",
  "evidence": "invites us to live our ordinary life as a journey of holiness, that is, of faith and friendship with Jesus",
  "scope": "not about a rule"
 },
 {
  "claim": "Pope Benedict XVI said in 2006 that this season \"invites us to live our ordinary life as a journey of holiness",
  "source": "https://www.vatican.va/content/benedict-xvi/en/angelus/2006/documents/hf_ben-xvi_ang_20060115.html",
  "evidence": "BENEDICT XVI ANGELUS Saint Peter's Square Sunday, 15 January 2006",
  "scope": "not about a rule"
 },
 {
  "claim": "The Latin books call the season \"tempus per annum,\" which can be translated as time through the year.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/blog/index.cfm?ID=108",
  "evidence": "Tempus “per annum” which can be literally translated as Time/Season through the Year",
  "scope": "not about a rule"
 },
 {
  "claim": "The season as we keep it now belongs to the calendar that Pope Paul VI approved in 1969, in force from January 1, 1970 (Mysterii Paschalis).",
  "source": "https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html",
  "evidence": "by Our apostolic authority we approve the new Roman Universal Calendar",
  "scope": "universal Church"
 },
 {
  "claim": "the calendar that Pope Paul VI approved in 1969, in force from January 1, 1970",
  "source": "https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html",
  "evidence": "We establish that they will go into effect on January 1, 1970",
  "scope": "universal Church"
 },
 {
  "claim": "the calendar that Pope Paul VI approved in 1969",
  "source": "https://www.vatican.va/content/paul-vi/en/motu_proprio/documents/hf_p-vi_motu-proprio_19690214_mysterii-paschalis.html",
  "evidence": "Given at Rome, at Saint Peter's, February 14, 1969, the sixth year of Our pontificate. PAUL VI, POPE",
  "scope": "universal Church"
 },
 {
  "claim": "The calendar of 1962 had two separate blocks, the time after Epiphany and the time after Pentecost.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/blog/index.cfm?ID=108",
  "evidence": "In the 1962 Calendar, the Tempus “per Annum “ is divided into two sections.",
  "scope": "former calendar"
 },
 {
  "claim": "The reform of 1969 gave both parts one continuous numbering.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/blog/index.cfm?ID=108",
  "evidence": "The 1969 reorganization of the calendar decided to have continuous numbering",
  "scope": "universal Church"
 },
 {
  "claim": "The General Norms say that Ordinary Time begins on the Monday after the Sunday following January 6.",
  "source": "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932",
  "evidence": "44. Ordinary Time begins on Monday after the Sunday following 6 January",
  "scope": "universal Church"
 },
 {
  "claim": "It runs through the Tuesday before Ash Wednesday, begins again on the Monday after Pentecost and ends before the first evening prayer of Advent (no. 44).",
  "source": "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932",
  "evidence": "44. Ordinary Time begins on Monday after the Sunday following 6 January and continues until Tuesday before Ash Wednesday inclusive. It begins again on Monday after Pentecost and ends before Evening Prayer I of the First Sunday of Advent",
  "scope": "universal Church"
 },
 {
  "claim": "There is no First Sunday in Ordinary Time.",
  "source": "https://uscatholic.org/articles/202306/what-is-ordinary-time/",
  "evidence": "there is no First Sunday in Ordinary Time in the liturgical calendar, because it is replaced by the Feast of the Baptism of the Lord",
  "scope": "universal Church"
 },
 {
  "claim": "The feast of the Baptism of the Lord takes its place, and the first week starts with the weekdays after that feast.",
  "source": "https://www.ewtn.com/catholicism/library/counting-ordinary-time-4638",
  "evidence": "There is a 1st week of ordinary time but no 1st Sunday of ordinary time.",
  "scope": "universal Church"
 },
 {
  "claim": "The year ends in a fixed way: the Church wants the readings of the thirty-fourth week to be read every time.",
  "source": "https://www.ewtn.com/catholicism/library/counting-ordinary-time-4638",
  "evidence": "the Church wishes to ensure that the readings for the 34th week of ordinary time are always read",
  "scope": "universal Church"
 },
 {
  "claim": "When only 33 weeks fit, one is dropped at the point where Ordinary Time resumes.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/blog/index.cfm?ID=108",
  "evidence": "if a year has only 33 Sundays, one week of Ordinary Time will be omitted after Pentecost",
  "scope": "universal Church"
 },
 {
  "claim": "In 2027 it is the sixth.",
  "source": "https://catholic-resources.org/Lectionary/1998USL-OrdinaryB.htm",
  "evidence": "6 th Sunday in Ordinary Time - B [ omitted in 2027 ]",
  "scope": "not about a rule"
 },
 {
  "claim": "The Sunday numbered seven gives way to Pentecost, the eighth to Trinity Sunday and the ninth to Corpus Christi, so the next numbered Sunday you will hear is the Tenth, on June 6.",
  "source": "https://catholic-resources.org/Lectionary/1998USL-OrdinaryB.htm",
  "evidence": "9 th Sunday in Ordinary Time - B [2027: Body & Blood of Christ ]",
  "scope": "United States"
 },
 {
  "claim": "Green is used in the Offices and Masses of Ordinary Time\" (no. 346).",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "346. As to the color of sacred vestments, the traditional usage is to be retained",
  "scope": "universal Church"
 },
 {
  "claim": "\"Green is used in the Offices and Masses of Ordinary Time\"",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "Green is used in the Offices and Masses of Ordinary Time.",
  "scope": "universal Church"
 },
 {
  "claim": "The Instruction says that the change of colors gives outward expression to the mysteries being celebrated and to a sense of the Christian life's passage through the year (no. 345).",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "345. The purpose of a variety in the color of the sacred vestments is to give effective expression even outwardly",
  "scope": "universal Church"
 },
 {
  "claim": "The feast of a martyr is red, and feasts of Our Lady are white.",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "on the feasts of the Apostles and Evangelists, and on celebrations of Martyr Saints",
  "scope": "universal Church"
 },
 {
  "claim": "A Sunday of Ordinary Time gives way only to solemnities and to feasts of the Lord (General Norms, no. 5).",
  "source": "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932",
  "evidence": "5. Because of its special importance, the Sunday celebration gives way only to solemnities or feasts of the Lord.",
  "scope": "universal Church"
 },
 {
  "claim": "That is why August 15, 2027, a Sunday, is kept as the Assumption.",
  "source": "https://catholic-resources.org/Lectionary/1998USL-OrdinaryB.htm",
  "evidence": "20 th Sunday in Ordinary Time - B [2027: Assumption",
  "scope": "United States"
 },
 {
  "claim": "The Second Vatican Council calls the Lord's day \"the original feast day\" (Sacrosanctum Concilium, no. 106).",
  "source": "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_en.html",
  "evidence": "106. By a tradition handed down from the apostles",
  "scope": "universal Church"
 },
 {
  "claim": [
   "The Second Vatican Council calls the Lord's day \"the original feast day\"",
   "Its Sundays are still the Lord's day, which the Second Vatican Council calls the original feast day."
  ],
  "source": "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_en.html",
  "evidence": "Hence the Lord's day is the original feast day",
  "scope": "universal Church"
 },
 {
  "claim": "Sunday Gospels follow a cycle of three years: mostly Matthew in Year A, Mark in Year B and Luke in Year C.",
  "source": "https://catholic-resources.org/Lectionary/Overview-Gospels.htm",
  "evidence": "Year A: mostly Matthew",
  "scope": "not about a rule"
 },
 {
  "claim": "The year 2027 is Year B, mostly Mark.",
  "source": "https://catholic-resources.org/Lectionary/Overview-Gospels.htm",
  "evidence": "Year B: mostly Mark (2021, 2024, 2027",
  "scope": "not about a rule"
 },
 {
  "claim": "The Council had asked for this wider fare, so that \"a more representative portion of the holy scriptures\" would be read to the people over a set number of years (no. 51).",
  "source": "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_en.html",
  "evidence": "51. The treasures of the bible are to be opened up more lavishly",
  "scope": "universal Church"
 },
 {
  "claim": "so that \"a more representative portion of the holy scriptures\" would be read to the people over a set number of years",
  "source": "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_en.html",
  "evidence": "a more representative portion of the holy scriptures will be read to the people in the course of a prescribed number of years",
  "scope": "universal Church"
 },
 {
  "claim": "On weekdays the Gospels repeat every year: Mark in weeks 1 to 9, Matthew in weeks 10 to 21 and Luke in weeks 22 to 34.",
  "source": "https://catholic-resources.org/Lectionary/Overview.htm",
  "evidence": "semi-continuous readings from Mark (Weeks 1-9), Matthew (Weeks 10-21), and Luke (Weeks 22-34)",
  "scope": "universal Church"
 },
 {
  "claim": "The first reading on weekdays follows a two-year cycle.",
  "source": "https://catholic-resources.org/Lectionary/Overview.htm",
  "evidence": "alternating between OT & NT, on a two-year cycle in Ordinary Time",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Francis set the Third Sunday in Ordinary Time apart for the celebration and study of the word of God.",
  "source": "https://www.vatican.va/content/francesco/en/motu_proprio/documents/papa-francesco-motu-proprio-20190930_aperuit-illis.html",
  "evidence": "I hereby declare that the Third Sunday in Ordinary Time is to be devoted to the celebration, study and dissemination of the word of God.",
  "scope": "universal Church"
 },
 {
  "claim": [
   "There are 33 or 34 weeks, according to the General Norms, no. 43."
  ],
  "source": "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932",
  "evidence": "43. Apart from those seasons having their own distinctive character, thirty-three or thirty-four weeks remain",
  "scope": "universal Church"
 },
 {
  "claim": "Green, as the General Instruction of the Roman Missal lays down in no. 346.",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "346. As to the color of sacred vestments, the traditional usage is to be retained: namely,",
  "scope": "universal Church"
 },
 {
  "claim": "Green, as the General Instruction of the Roman Missal lays down in no. 346.",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "Green is used in the Offices and Masses of Ordinary Time.",
  "scope": "universal Church"
 }
]
*/
