import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const novena = (slug: string, label: string) => `{{https://catholicbibleonline.com/novenas/${slug}/|${label}}}`;

const guide: LiturgicalFeastGuide = {
  slug: "novenas-explained",
  title: "Novenas Explained: The Kinds of Catholic Novenas and Where Each One Comes From",
  h1: "Novenas Explained",
  description: "The different kinds of Catholic novenas and their origins: preparation novenas before a feast (Pentecost, Christmas, the Immaculate Conception), petition novenas, mourning novenas and the papal novendiales, public novenas with an indulgence, weekly perpetual novenas, and longer forms like the 54-day Rosary, St. Michael's Lent and the St. Andrew Christmas novena.",
  keywords: "novenas explained, types of novenas, kinds of catholic novenas, origin of novenas, preparation novena, petition novena, novendiales, perpetual novena, novena history, 54 day rosary novena, st michael's lent, novena indulgence",
  readTime: "11 min",
  datePublished: "2026-04-16",
  dateModified: "2026-12-10",
  crumb: "Novenas Explained",
  category: "Prayers & Devotions",
  lede: "\"Novena\" covers more than one kind of prayer. The nine days before Pentecost, a family's nine days of Masses after a funeral, a Wednesday-night devotion that never ends, and a 54-day Rosary are all called novenas. Knowing which kind you are praying, and where it came from, helps you pray it well and avoid the myths that grow around it.",
  answer: "A novena (from the Latin novem, nine) is a prayer repeated for nine days, or nine weeks or nine first Fridays, for a particular grace or in preparation for a feast. Catholic novenas fall into a few families. Preparation novenas, the oldest model, imitate the nine days the apostles prayed with Mary between the Ascension and Pentecost (Acts 1:14). Petition novenas ask a saint's intercession for a specific need. Mourning novenas pray for the dead for nine days, a custom the Church took over from the Roman novendiale and still keeps after a pope's death. Some public novenas carry a partial indulgence, and weekly \"perpetual\" novenas repeat each week. Longer devotions, such as the 54-day Rosary or St. Michael's Lent, borrow the name. None is a sacrament, none is required, and none works automatically; all are ways of persevering in prayer.",
  facts: [
    { label: "Meaning", value: "From Latin novem, \"nine\"" },
    { label: "Biblical model", value: "Acts 1:12–14, nine days before Pentecost" },
    { label: "Main kinds", value: "Preparation, petition, mourning, perpetual" },
    { label: "Status", value: "Private or public devotion, never obligatory" },
  ],
  timelineHeading: "How novenas developed",
  timeline: [
    { when: "Ancient Rome", what: "Romans kept a novendiale, nine days of mourning ending with a rite on the ninth day after a burial. Early Christians kept the custom of praying for the dead on set days, and the Church later gave it Christian meaning." },
    { when: "c. AD 30", what: "After the Ascension, the apostles \"with one accord devoted themselves to prayer, together with the women and Mary the mother of Jesus\" (Acts 1:14) until Pentecost. This becomes the model for preparation novenas." },
    { when: "Middle Ages", what: "Nine-day preparations appear before Christmas in Spain and France, and devotion to the nine days before Pentecost spreads." },
    { when: "1600s", what: "Petition novenas to individual saints multiply. The Novena of Grace to St. Francis Xavier (March 4–12) is traditionally dated to 1633 in Naples." },
    { when: "1897", what: "Leo XIII, in the encyclical Divinum Illud Munus, asks that a novena to the Holy Spirit be held each year before Pentecost in parish churches." },
    { when: "20th century", what: "Weekly \"perpetual\" novenas, especially to Our Lady of Perpetual Help on Wednesdays and the Miraculous Medal on Mondays, draw large crowds in American parishes." },
    { when: "1996", what: "John Paul II's constitution Universi Dominici Gregis fixes nine days of funeral rites (the novendiales) after a pope's death." },
  ],
  sections: [
    {
      id: "kinds",
      heading: "The kinds of novenas at a glance",
      paragraphs: [
        "If you are new to novenas, start with [[/blog/what-is-a-novena/|what a novena is]] and [[/blog/how-to-pray-a-novena-guide/|how to pray one]]. This guide is about the different kinds and where each comes from.",
      ],
      table: {
        caption: "Kinds of Catholic novenas",
        headers: ["Kind", "Purpose", "Examples"],
        rows: [
          ["Preparation", "Get ready for a feast, ending on its eve", "[[/blog/catholic-feast-days/pentecost-novena/|Holy Spirit]], [[/blog/christmas-novena/|Christmas]], [[/blog/immaculate-conception/|Immaculate Conception]]"],
          ["Petition", "Ask a saint's intercession for a need", "[[/blog/st-jude-novena-guide/|St. Jude]], [[/blog/st-anthony-novena-lost-things/|St. Anthony]], [[/blog/novena-for-anxiety-catholic/|anxiety]], [[/blog/novena-for-exams-catholic/|exams]]"],
          ["Mourning", "Pray for someone who has died", "[[/blog/novena-for-the-dead-catholic/|novena for the dead]], papal novendiales"],
          ["Seasonal", "Pray for the dead or a cause at a set time each year", "[[/blog/holy-souls-novena-all-souls-2026/|Holy Souls before All Souls]]"],
          ["Revelation-based", "Follow a prayer received by a saint", "[[/blog/divine-mercy-novena-guide/|Divine Mercy]] (St. Faustina)"],
          ["Perpetual (weekly)", "One set day each week, without end", "[[/blog/our-lady-of-perpetual-help-novena-guide/|Our Lady of Perpetual Help]] Wednesdays"],
          ["Extended", "Longer devotions that borrow the name", "[[/blog/54-day-rosary-novena/|54-day Rosary]], [[/blog/st-michaels-lent-46-day-novena/|St. Michael's Lent]], [[/blog/st-andrew-christmas-novena-2026/|St. Andrew]]"],
        ],
      },
    },
    {
      id: "preparation",
      heading: "Preparation novenas: the oldest model",
      paragraphs: [
        "Between the Ascension and Pentecost, the apostles, Mary and the other disciples stayed in the upper room and prayed ({{" + CBO + "acts/1/|Acts 1:12–14}}). Counting from Ascension Thursday (the 40th day of Easter) to Pentecost (the 50th), there are nine full days between them. That waiting in prayer for the Holy Spirit is the pattern behind every preparation novena: nine days that end on the eve of a feast, readying the heart to receive what the feast celebrates.",
        "The Novena to the Holy Spirit is the first of these, and Leo XIII asked parishes to keep it every year in 1897 (see the {{https://catholicbibleonline.com/novenas/holy-spirit/|Holy Spirit novena on Catholic Bible Online}} and [[/blog/veni-creator-spiritus/|Veni Creator Spiritus]]). Others followed the same logic:",
      ],
      list: [
        "The Christmas novena, December 16–24, with its Latin American and Filipino forms, Las Posadas and Simbang Gabi. Pray it with the " + novena("christmas-advent", "Christmas novena on CBO") + ".",
        "The Immaculate Conception novena, November 29 to December 7 (" + novena("immaculate-conception", "pray it on CBO") + ").",
        "Novenas before the Assumption, the Sacred Heart, Our Lady of Guadalupe and many saints' feasts. The [[/blog/catholic-novena-calendar/|Catholic novena calendar]] lists the start date for each.",
      ],
    },
    {
      id: "petition",
      heading: "Petition novenas: asking a saint to pray with you",
      paragraphs: [
        "The most common novenas today are prayers for a specific need, prayed through a saint associated with it: St. Jude for desperate cases, St. Anthony for lost things, St. Joseph for work and a home, St. Gerard for mothers, St. Peregrine for cancer, St. Monica for wayward children. These spread widely from the 17th century onward, often from a shrine or a religious order. The Novena of Grace to St. Francis Xavier, prayed March 4–12, is one of the oldest; tradition dates it to a healing in Naples in 1633 (see [[/blog/saint-francis-xavier/|St. Francis Xavier]]).",
        "A petition novena can begin any day. Many people still prefer to end it on the saint's feast, which turns it into a preparation novena as well. Scripture's encouragement is perseverance: the widow who kept coming to the judge ({{" + CBO + "luke/18/|Luke 18:1–8}}) and the friend who knocked at midnight ({{" + CBO + "luke/11/|Luke 11:5–13}}).",
      ],
      callout: {
        label: "About \"never known to fail\"",
        text: "Some petition novenas circulate with promises that they always work, or must be published or copied to be effective. Those claims are not Church teaching. Thinking that the outward form of a prayer produces a result on its own is superstition (CCC 2111). A novena is persevering prayer, and God answers it as he judges best.",
      },
    },
    {
      id: "mourning",
      heading: "Mourning novenas and the papal novendiales",
      paragraphs: [
        "In ancient Rome, mourning lasted nine days and ended with a rite called the novendiale. Christians kept the custom of praying for the dead on set days and filled it with faith in the resurrection: \"it is a holy and wholesome thought to pray for the dead\" ({{" + CBO + "2-maccabees/12/|2 Maccabees 12:44–46}}). In many Catholic cultures, families still pray the Rosary or have Masses said for nine days after a death, the Filipino pasiyam and the Latin American novenario among them.",
        "The Church keeps the most visible form after a pope dies. Universi Dominici Gregis (1996) provides for nine consecutive days of Masses for the deceased pope, the novendiales, celebrated in Rome before the conclave. The nine days after Pope Francis's death in April 2025 followed this pattern.",
        "For a person you have lost, see our [[/blog/novena-for-the-dead-catholic/|novena for the dead]], the " + novena("novena-for-the-holy-souls", "Novena for the Holy Souls on CBO") + ", and the November [[/blog/holy-souls-novena-all-souls-2026/|Holy Souls novena]] before All Souls' Day.",
      ],
    },
    {
      id: "public",
      heading: "Public novenas and indulgences",
      paragraphs: [
        "A novena may be private, prayed alone or at home, or public, held in a church, often with Mass, a homily and Benediction. Parish novenas before Christmas and Pentecost were once a staple of Catholic life and are coming back in many places.",
        "The Church's handbook of indulgences, the Enchiridion Indulgentiarum, grants a partial indulgence for devoutly taking part in a public novena before Christmas, Pentecost or the Immaculate Conception. A partial indulgence is not a price for a favor; it is the Church applying the merits of Christ and the saints to the remission of temporal punishment for sins already forgiven, under the usual conditions. See our [[/blog/plenary-indulgence-guide/|guide to indulgences]].",
      ],
    },
    {
      id: "revelation",
      heading: "Novenas tied to a private revelation",
      paragraphs: [
        "A few novenas come from the writings of a saint who reported receiving them in prayer. The best known is the Divine Mercy Novena, which St. Faustina Kowalska recorded in her diary: nine days from Good Friday to the Saturday before Divine Mercy Sunday, each bringing a different group of souls to Christ (" + novena("divine-mercy", "pray it on CBO") + "). The Church approved the Divine Mercy devotion and added Divine Mercy Sunday to the calendar in 2000, but, as with every private revelation, Catholics are free to use it or not (CCC 67).",
      ],
    },
    {
      id: "perpetual",
      heading: "Perpetual novenas: every week, without end",
      paragraphs: [
        "A perpetual novena is not nine consecutive days but a short devotion held on the same weekday every week, which anyone can join or leave at any time. Each week is counted as part of a novena that never stops.",
      ],
      list: [
        "Our Lady of Perpetual Help, on Wednesdays, promoted by the Redemptorists who care for the original icon in Rome; see our [[/blog/our-lady-of-perpetual-help-novena-guide/|Perpetual Help novena guide]] and the " + novena("our-lady-of-perpetual-help", "novena on CBO") + ".",
        "The Miraculous Medal, on Mondays, popular in American parishes since the 1930s.",
        "St. Jude and St. Anthony in some shrines, on Thursdays or Tuesdays, with weekly Mass and intentions read aloud.",
      ],
    },
    {
      id: "extended",
      heading: "Extended devotions that borrow the name",
      paragraphs: [
        "Some devotions are called novenas though they last much longer than nine days. They take the idea of perseverance and stretch it:",
      ],
      list: [
        "The 54-day Rosary Novena: six novenas of the Rosary, three in petition and three in thanksgiving, whether or not the prayer seems answered. It is linked to an 1884 account from Naples connected with Our Lady of Pompeii. See the [[/blog/54-day-rosary-novena/|54-day Rosary novena guide]].",
        "St. Michael's Lent: about forty days of prayer and fasting from the Assumption (August 15) to Michaelmas (September 29), kept by St. Francis of Assisi, who received the stigmata on La Verna during it in 1224. See [[/blog/st-michaels-lent-46-day-novena/|how the days are counted]] and the " + novena("st-michaels-lent-novena", "St. Michael's Lent on CBO") + ".",
        "The St. Andrew Christmas Novena: a short prayer said fifteen times a day from November 30 to Christmas. It is not a novena in the strict sense, but it has been called one for generations. See [[/blog/st-andrew-christmas-novena-2026/|our St. Andrew guide]] and the " + novena("st-andrew-christmas-novena", "prayer on CBO") + ".",
        "The Nine First Fridays and the Five First Saturdays, linked to the Sacred Heart and Fatima, which spread the \"novena\" idea across months.",
      ],
    },
    {
      id: "which",
      heading: "Which kind should you pray?",
      list: [
        "If a feast is approaching, pray a preparation novena ending on its eve, which is the oldest and most liturgical form. Start dates are in the [[/blog/catholic-novena-calendar/|novena calendar]].",
        "If you face a particular need, pray a petition novena to a fitting patron, and consider timing it to end on their feast.",
        "If someone has died, pray a mourning novena and, if you can, have a Mass offered for them.",
        "If you want a steady weekly habit, join a parish perpetual novena.",
        "If you are not sure what to ask for, the [[/blog/novena-of-abandonment/|Novena of Abandonment]] simply hands everything to God.",
      ],
      paragraphs: [
        "Whatever kind you choose, the essentials are the same: pray every day for the nine days, unite the prayer to the Mass and the sacraments where you can, and leave the answer to God. You can browse every novena prayer on {{https://catholicbibleonline.com/novenas/|Catholic Bible Online's novena pages}}.",
      ],
    },
  ],
  prayerHeading: "A prayer before beginning any novena",
  prayer: "Holy Spirit, you came upon Mary and the apostles after nine days of prayer in the upper room. Teach me to pray as they prayed: together with the Church, with perseverance and with trust. I begin this novena for the intention you know. Keep me faithful each day, guard me from treating prayer as a bargain, and prepare my heart to receive whatever the Father gives, whether it is what I ask or something better. Mary, Mother of the Church, pray with me. Amen.",
  related: [
    { href: "/blog/what-is-a-novena/", label: "What is a novena?" },
    { href: "/blog/how-to-pray-a-novena-guide/", label: "How to pray a novena" },
    { href: "/blog/catholic-novena-calendar/", label: "Catholic novena calendar" },
    { href: "/blog/catholic-feast-days/pentecost-novena/", label: "Novena to the Holy Spirit" },
    { href: "/blog/54-day-rosary-novena/", label: "54-day Rosary novena" },
    { href: "/blog/novena-for-the-dead-catholic/", label: "Novena for the dead" },
    { href: "/blog/our-lady-of-perpetual-help-novena-guide/", label: "Our Lady of Perpetual Help novena" },
  ],
  faqs: [
    { question: "Why are novenas nine days?", answer: "The main reason is the nine days the apostles prayed with Mary between the Ascension and Pentecost (Acts 1:14). The number also echoes the Roman custom of nine days of mourning, which the Church gave a Christian meaning." },
    { question: "What are the main kinds of novenas?", answer: "Preparation novenas before a feast, petition novenas for a particular need, mourning novenas for the dead, perpetual weekly novenas, and extended devotions such as the 54-day Rosary that borrow the name." },
    { question: "Is a novena required for Catholics?", answer: "No. Novenas are devotions, not obligations. The Church recommends them as a way to persevere in prayer, but no Catholic is required to pray one." },
    { question: "What are the papal novendiales?", answer: "The nine days of funeral Masses for a pope who has died, provided for in Universi Dominici Gregis (1996). They take place in Rome before the conclave elects a successor." },
    { question: "Do novenas carry indulgences?", answer: "The Enchiridion of Indulgences grants a partial indulgence for devoutly taking part in a public novena before Christmas, Pentecost or the Immaculate Conception, under the usual conditions." },
    { question: "What is a perpetual novena?", answer: "A short devotion held on the same weekday every week, such as Our Lady of Perpetual Help on Wednesdays or the Miraculous Medal on Mondays. Anyone can join any week; it never formally ends." },
    { question: "Is the 54-day Rosary really a novena?", answer: "It is six novenas of the Rosary in a row, three in petition and three in thanksgiving, so it keeps the nine-day unit while extending it. St. Michael's Lent and the St. Andrew Christmas prayer are longer devotions that are also loosely called novenas." },
    { question: "Do novenas always work?", answer: "No prayer works automatically. Promises that a novena never fails, or must be copied or published to be effective, are not Church teaching. God hears every prayer and answers in the way he knows is best." },
  ],
};

export default guide;
