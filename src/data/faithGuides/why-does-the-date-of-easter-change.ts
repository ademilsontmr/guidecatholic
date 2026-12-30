import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/";
const CATECHISM = "https://www.vatican.va/archive/ENG0015/__P39.HTM";
const COUNCIL =
  "https://www.vatican.va/archive/hist_councils/ii_vatican_council/documents/vat-ii_const_19631204_sacrosanctum-concilium_en.html";
const NORMS = "https://www.catholicculture.org/culture/library/view.cfm?recnum=5932";
const NICAEA_LETTER = "https://www.newadvent.org/fathers/3801.htm";
const USNO = "https://aa.usno.navy.mil/faq/easter";
const CENSUS = "https://www.census.gov/data/software/x13as/genhol/easter-dates.html";
const ALMANAC = "https://www.almanac.com/content/when-is-easter";
const PROCLAMATION =
  "https://www.catholicculture.org/culture/liturgicalyear/files/Proclamation_Date_of_Easter_2027.pdf";
const LEO =
  "https://www.vatican.va/content/leo-xiv/en/speeches/2025/june/documents/20250607-simposio-nicea.html";
const DECLARATION =
  "https://www.vatican.va/content/leo-xiv/en/travels/2025/documents/20251129-dichiarazione-congiunta.html";

const guide: LiturgicalFeastGuide = {
  slug: "why-does-the-date-of-easter-change",
  title: "Why Does the Date of Easter Change Every Year?",
  h1: "Why Does the Date of Easter Change Every Year?",
  description:
    "Easter follows the Sunday after the spring full moon. See what Nicaea decided, what the Catechism teaches, why Orthodox dates differ and the years to 2030.",
  keywords:
    "why does the date of easter change every year, how is the date of easter determined, why is easter on a different date each year, easter full moon rule, council of nicaea easter date, why is orthodox easter different, earliest and latest date of easter, epiphany proclamation of easter",
  readTime: "8 min",
  datePublished: "2026-12-30",
  crumb: "Why the Date of Easter Changes",
  category: "Liturgy & Worship",
  lede:
    "Christmas is always December 25, yet Easter can arrive while there is still snow on the ground or when the lilacs are out. The reason reaches back to the Jewish Passover, to a spring moon and to a council of bishops held seventeen centuries ago.",
  answer:
    "The date of Easter changes every year because it follows the moon as well as the sun. Easter is the first Sunday after the Church's paschal full moon that falls on or after March 21. It can come as early as March 22 or as late as April 25. In 2027 it is March 28.",
  facts: [
    { label: "The rule", value: "First Sunday after the paschal full moon on or after March 21" },
    { label: "Possible range", value: "March 22 to April 25" },
    { label: "Easter 2027", value: "Sunday, March 28 (Orthodox: May 2)" },
    { label: "Agreed at", value: "The Council of Nicaea, 325" },
  ],
  timelineHeading: "How the rule took shape",
  timeline: [
    { when: "325", what: "The bishops at Nicaea settle that all should keep Easter at the same time." },
    { when: "Sixth century", what: "The monk Dionysius Exiguus draws up tables that become the standard way to work out the date." },
    { when: "1582", what: "Pope Gregory XIII reforms the calendar and issues new Easter tables." },
    { when: "1963", what: "The Second Vatican Council says it would not object to a fixed Sunday for Easter, on one condition." },
    { when: "2025", what: "East and West keep Easter on the same day, April 20, in the year of Nicaea's 1700th anniversary." },
  ],
  sections: [
    {
      id: "the-rule",
      heading: "How the date of Easter is determined",
      paragraphs: [
        `Three things fix the day: the start of spring, a full moon and a Sunday. The {{${USNO}|U.S. Naval Observatory}} sets out the ecclesiastical rule this way. The spring equinox is counted as March 21. The Church then finds the first full moon on or after that day, and Easter is the Sunday that follows it.`,
        `Both the equinox and the moon in this rule are conventional. March 21 stays put even though the astronomical equinox shifts a little from year to year. The full moon is read from tables that stay more or less in step with the real moon. So the moon you see from your yard and the date on the parish calendar can occasionally disagree. The Observatory gives 1962 as an example: the real full moon came a few hours after the equinox, while the table moon fell before March 21, so Easter waited for the next one.`,
        "The word paschal comes from the Passover, the Pasch. When people speak of the paschal full moon, they mean the one that governs Easter.",
      ],
      list: [
        "Start at March 21.",
        "Find the next ecclesiastical full moon, counting March 21 itself.",
        "Go to the following Sunday. If the full moon falls on a Sunday, Easter is a week later.",
      ],
      callout: {
        label: "In 2027",
        text: "Easter Sunday is March 28, near the early end of the range. Ash Wednesday follows from it and falls on February 10.",
      },
    },
    {
      id: "passover",
      heading: "Why Easter is tied to Passover and the full moon",
      paragraphs: [
        `Because that is when the Lord died and rose. God commanded Israel to sacrifice the Passover lamb on the fourteenth day of the first month ({{${CBO}bible/exodus/12/|Exodus 12}}). The Catechism, as we will see, joins that fourteenth day of Nisan to the full moon. Saint John notes that Jesus was condemned on the day of preparation for the Pasch ({{${CBO}bible/john/19/|John 19:14}}).`,
        `The tomb was found empty very early on the first day of the week ({{${CBO}bible/mark/16/|Mark 16:2}}). That is why the Church does not simply keep the fourteenth of the month, whatever weekday it may be. She keeps the Sunday.`,
        `Saint Paul drew the line between the two feasts in a few words: "Christ our pasch is sacrificed" ({{${CBO}bible/1-corinthians/5/|1 Corinthians 5:7}}, Douay-Rheims). Easter is the Christian Passover, the passage of Christ from death to life. A date that moves with the spring moon keeps that history in view each year.`,
      ],
    },
    {
      id: "nicaea",
      heading: "What the Council of Nicaea decided about Easter",
      paragraphs: [
        `In the early centuries Christians did not all keep Easter on the same day. After the council of 325, the bishops wrote to the Church of Alexandria that the question had been settled: those in the East who had followed the Jewish reckoning would from then on keep Easter at the same time as the Romans and the Alexandrians ({{${NICAEA_LETTER}|synodal letter of Nicaea}}).`,
        `The Catechism summarizes the result: the Churches agreed that Easter should be celebrated on the Sunday following the first full moon (14 Nisan) after the vernal equinox ({{${CATECHISM}|CCC 1170}}). Nisan is the month of Passover in the Jewish calendar.`,
        `Pope Leo XIV recalled in 2025 that one aim of the council was a common date that would express the unity of the Church throughout the world ({{${LEO}|address to the Nicaea symposium}}). The same council gave us the first form of the [[/blog/what-is-the-nicene-creed/|Nicene Creed]].`,
      ],
    },
    {
      id: "why-it-matters",
      heading: "Why Easter is the Feast of feasts",
      paragraphs: [
        `The care over one date makes sense once you see what rides on it. The Catechism says Easter is not simply one feast among others but the "Feast of feasts" and the "Solemnity of solemnities" ({{${CATECHISM}|CCC 1169}}). From the Easter Triduum, the light of the Resurrection fills the whole liturgical year ({{${CATECHISM}|CCC 1168}}).`,
        `The Second Vatican Council teaches that the Church keeps the memory of the Resurrection every week on the Lord's Day and once a year, together with the Passion, in the great festival of Easter ({{${COUNCIL}|Sacrosanctum Concilium, no. 102}}). The Church's norms for the calendar call the Easter Triduum the culmination of the entire liturgical year ({{${NORMS}|General Norms, no. 18}}).`,
        "So the moving date is a matter of calendar, which the Church can arrange. What it celebrates, the death and resurrection of the Lord, is the center of the faith.",
      ],
    },
    {
      id: "feasts-that-move",
      heading: "Which Catholic feasts move with Easter",
      paragraphs: [
        "When Easter moves, a long chain of days moves with it. Christmas, the Epiphany and the saints' days stay with the civil calendar or with a fixed rule of their own.",
        `This is why the Church announces the date in January. At Mass on the Epiphany, which in the United States is Sunday, January 3, 2027, a deacon, cantor or reader may sing the Proclamation of Easter after the Gospel, after the homily or after the Prayer after Communion. The {{${PROCLAMATION}|introduction from the Roman Missal}} explains that it dates from a time when calendars were hard to come by, and that it still reminds us of the central place of the Resurrection. Our [[/blog/epiphany/|Epiphany guide]] lists what you will hear.`,
      ],
      table: {
        caption: "Days that depend on Easter, with their 2027 dates",
        headers: ["Day", "Its place", "In 2027"],
        rows: [
          ["[[/blog/when-is-lent/|Ash Wednesday]]", "46 days before Easter", "February 10"],
          ["Easter Sunday", "After the paschal full moon", "March 28"],
          ["Ascension", "40th day, or the following Sunday in most U.S. dioceses", "May 6 or May 9"],
          ["Pentecost", "50th day of Easter", "May 16"],
          ["Corpus Christi", "Kept on a Sunday in the U.S. after Trinity Sunday", "May 30"],
        ],
      },
    },
    {
      id: "coming-years",
      heading: "Easter dates to 2030, Catholic and Orthodox",
      paragraphs: [
        `The table puts the Western dates, as published by the {{${CENSUS}|U.S. Census Bureau}}, beside the Orthodox dates listed by the {{${ALMANAC}|Old Farmer's Almanac}}.`,
      ],
      table: {
        caption: "Easter Sunday in the coming years",
        headers: ["Year", "Catholic Easter", "Orthodox Easter"],
        rows: [
          ["2027", "March 28", "May 2"],
          ["2028", "April 16", "April 16"],
          ["2029", "April 1", "April 8"],
          ["2030", "April 21", "April 28"],
        ],
      },
    },
    {
      id: "orthodox",
      heading: "Why Orthodox Easter is often on a different day",
      paragraphs: [
        `Catholics and Orthodox both look back to Nicaea, but they calculate with different calendars. In 1582 Pope Gregory XIII reformed the Julian calendar, which dated from Julius Caesar, and the West adopted new Easter tables. Many Orthodox Churches still use the older method ({{${USNO}|U.S. Naval Observatory}}). The Catechism says the reform caused a discrepancy of several days with the Eastern calendar, and that the Churches of West and East are seeking agreement on a common date ({{${CATECHISM}|CCC 1170}}).`,
        `Pope Leo XIV called the separation painful in its effects: it causes pastoral problems, divides families and weakens Christian witness. He reaffirmed that the Catholic Church is open to an ecumenical solution ({{${LEO}|June 7, 2025}}). In November of that year he and Ecumenical Patriarch Bartholomew wrote that they shared the desire to keep looking for a way to celebrate the "Feast of Feasts" together every year ({{${DECLARATION}|joint declaration}}).`,
        "If your family has Catholics and Orthodox in it, the years when the dates meet, such as 2028, are a gift. In the other years you can keep your own feast and still share a meal at theirs.",
      ],
    },
    {
      id: "fixed-date",
      heading: "Could Easter ever have a fixed date?",
      paragraphs: [
        `It could. The date is a matter of discipline and calendar, and the Second Vatican Council addressed it directly. In an appendix to its liturgy constitution, the council said it would not object if Easter were assigned to a particular Sunday of the Gregorian calendar, provided that those concerned give their assent, especially Christians not in communion with the Apostolic See ({{${COUNCIL}|Sacrosanctum Concilium, appendix}}).`,
        "Notice the two limits. Easter would still be a Sunday, and the council made the change depend on the assent of those it concerns. No such change has been made, so for now the moon still sets your spring.",
      ],
    },
    {
      id: "at-home",
      heading: "How to follow Easter's date at home",
      paragraphs: ["A moving feast rewards a family that looks ahead. In early January, take ten minutes with the new calendar."],
      list: [
        "Write down Ash Wednesday, Easter and Pentecost first, then plan school breaks and visits around Holy Week.",
        "On a clear night in late March, show the children the full moon and tell them what it has to do with Easter.",
        "Read Exodus 12 together before Holy Thursday, so the Last Supper has its background.",
        "See the [[/blog/catholic-liturgical-calendar/|Catholic liturgical calendar]] for the other feasts of the year.",
        `When Easter comes, choose a few of these [[/blog/easter-prayers/|Easter prayers]] and pray the {{${CBO}prayers/regina-caeli/|Regina Caeli}}, the Church's Marian prayer for Eastertime.`,
      ],
    },
  ],
  prayerHeading: "A prayer while waiting for Easter",
  prayer:
    "Lord Jesus, our Passover, you made the days and the seasons, and you rose on the first day of the week. Order our year around your Resurrection. Help us to prepare well for Easter, whenever it comes, and to live each Sunday in its joy. Gather all who believe in you into one, so that we may celebrate your victory together. Amen.",
  related: [
    { href: "/blog/catholic-easter/", label: "Easter 2027: the Catholic guide" },
    { href: "/blog/easter-vigil/", label: "What to expect at the Easter Vigil" },
    { href: "/blog/when-is-lent/", label: "When Lent begins and ends in 2027" },
    { href: "/blog/liturgical-seasons-guide/", label: "The liturgical seasons of the Church" },
    { href: `${CBO}novenas/easter/day-1/`, label: "Pray the Easter Novena on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "Why is Easter on a different date each year?",
      answer:
        "Easter is set by a lunar rule inside a solar calendar. It is the first Sunday after the paschal full moon on or after March 21. Since lunar months do not line up with our calendar months, the date shifts from year to year.",
    },
    {
      question: "What are the earliest and latest dates of Easter?",
      answer:
        "In the Gregorian calendar used by the Catholic Church, Easter can fall no earlier than March 22 and no later than April 25.",
    },
    {
      question: "Is Easter always the Sunday after the full moon I see in the sky?",
      answer:
        "Usually the two agree, but not always. The Church uses a full moon taken from tables and keeps the equinox on March 21, so the astronomical events can differ from the ecclesiastical ones.",
    },
    {
      question: "When is Easter 2027?",
      answer:
        "Catholics celebrate Easter on Sunday, March 28, 2027. The Orthodox Easter is Sunday, May 2, 2027.",
    },
    {
      question: "Can the Pope fix Easter on one date?",
      answer:
        "The Second Vatican Council said it would not object to a fixed Sunday if those concerned agreed, especially Christians not in communion with Rome. Pope Leo XIV has said the Catholic Church is open to a shared solution, which has not yet been adopted.",
    },
  ],
};

export default guide;
