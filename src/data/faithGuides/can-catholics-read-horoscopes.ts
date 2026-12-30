import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const ACTS_OF_HOPE = "https://catholicbibleonline.com/prayers/acts-of-faith-hope-love/";
const CCC_2110 = "https://www.vatican.va/archive/ENG0015/__P7E.HTM";
const CCC_528 = "https://www.vatican.va/archive/ENG0015/__P1L.HTM";
const CCC_1857 = "https://www.vatican.va/archive/ENG0015/__P6C.HTM";
const SPE_SALVI = "https://www.vatican.va/content/benedict-xvi/en/encyclicals/documents/hf_ben-xvi_enc_20071130_spe-salvi.html";
const MATTHEW_NOTE = "https://bible.usccb.org/bible/matthew/2";
const AQUINAS = "https://www.newadvent.org/summa/3095.htm";
const CONFESSIONS_4 = "https://www.newadvent.org/fathers/110104.htm";
const CONFESSIONS_7 = "https://www.newadvent.org/fathers/110107.htm";
const CITY_OF_GOD = "https://www.newadvent.org/fathers/120105.htm";
const CHRYSOSTOM = "https://www.newadvent.org/fathers/200106.htm";

const guide: LiturgicalFeastGuide = {
  slug: "can-catholics-read-horoscopes",
  title: "Can Catholics Read Horoscopes? What the Church Teaches",
  h1: "Can Catholics Read Horoscopes and Follow Astrology?",
  description:
    "The Catechism rejects consulting horoscopes and astrology. See why, what Augustine and Aquinas argued, what the Magi's star means and what to do instead.",
  keywords:
    "can catholics read horoscopes, is astrology a sin, catholic view of astrology, are zodiac signs a sin catholic, is reading your horoscope a sin, what does the bible say about horoscopes, were the magi astrologers, catholic church horoscopes",
  readTime: "8 min",
  datePublished: "2026-12-30",
  crumb: "Horoscopes and Astrology",
  category: "Catholic Doctrine",
  lede:
    "Every January the forecasts for the new year arrive, one for each sign of the zodiac. A friend asks what yours says. The question for a Catholic is an old one, and the Church has answered it clearly, with reasons that have more to do with trust and freedom than with fear.",
  answer:
    "Catholics should not read horoscopes as guidance, because the Catechism names consulting horoscopes and astrology among the forms of divination to be rejected (no. 2116). They seek hidden knowledge of the future apart from God and clash with the trust we owe him. Astronomy, the scientific study of the stars, is a different thing and is welcome.",
  facts: [
    { label: "Church teaching", value: "Horoscopes and astrology are forms of divination to be rejected (Catechism, no. 2116)" },
    { label: "Commandment involved", value: "The First: worship and trust belong to God alone" },
    { label: "What is allowed", value: "Astronomy and forecasts from natural causes, such as eclipses or rain" },
    { label: "If you have done it", value: "Stop, turn back to God, and speak of it in confession" },
  ],
  timelineHeading: "An old question, answered many times",
  timeline: [
    { when: "The Law of Moses", what: `Israel is told not to consult soothsayers or observe omens ({{${CBO}deuteronomy/18/|Deuteronomy 18:10-14}}).` },
    { when: "The prophets", what: `Isaiah mocks Babylon's astrologers, who cannot save the city ({{${CBO}isaiah/47/|Isaiah 47:13-15}}).` },
    { when: "The birth of Christ", what: `Wise men follow a star and end on their knees before a Child ({{${CBO}matthew/2/|Matthew 2:1-12}}).` },
    { when: "Saint Augustine", what: "A former reader of astrologers explains why he gave them up." },
    { when: "Saint Thomas Aquinas", what: "He separates lawful forecasting from superstitious divination." },
    { when: "The Church today", what: "The Catechism rejects horoscopes and astrology by name." },
  ],
  sections: [
    {
      id: "what-the-catechism-says",
      heading: "What the Catechism says about horoscopes",
      paragraphs: [
        `The teaching sits under the First Commandment. The sentence to know is in number 2116: "All forms of divination are to be rejected." Among the examples are "consulting horoscopes, astrology, palm reading, interpretation of omens and lots," and recourse to mediums ({{${CCC_2110}|Catechism, nos. 2110 to 2117}}).`,
        "The Catechism also says why. These practices conceal a wish for power over time, over history and finally over other people, together with a wish to win over hidden powers. It adds that they contradict the honor, respect and loving fear that we owe to God alone.",
        "The number just before it gives the positive side. God can reveal the future to his prophets and saints. The Christian's part is to put the future with confidence into the hands of Providence and to give up unhealthy curiosity about it. That does not excuse carelessness: the same paragraph warns that failing to plan ahead can be a lack of responsibility. Saving money, seeing a doctor and checking the weather are prudence.",
        `If you want to see where this fits, our guide to the [[/blog/ten-commandments-catholic/|Ten Commandments]] sets the First Commandment beside the other nine.`,
      ],
      table: {
        caption: "Telling apart things that are often confused",
        headers: ["Practice", "What it claims", "How the sources treat it"],
        rows: [
          ["Astronomy", "To study what the heavenly bodies are and how they move", "Natural knowledge, not divination"],
          ["Forecasting from causes", "An eclipse, drought or rain can be foreseen", `Lawful, says {{${AQUINAS}|Saint Thomas}}`],
          ["Horoscopes and birth charts", "The stars reveal your character choices or future", "Rejected as divination (Catechism, no. 2116)"],
          ["Tarot, palm reading, mediums", "Hidden knowledge through signs or spirits", "Rejected (Catechism, no. 2116)"],
        ],
      },
    },
    {
      id: "bible",
      heading: "What the Bible says about astrology",
      paragraphs: [
        `God gave the lights of the sky a job. In Genesis they divide day from night and mark seasons, days and years ({{${CBO}genesis/1/|Genesis 1:14-18}}). They are creatures, made to serve. Nothing there asks us to consult them about a marriage or a job.`,
        `The Law is direct. Moses tells Israel that the nations around them listen to soothsayers and diviners, "but thou art otherwise instructed by the Lord thy God" ({{${CBO}deuteronomy/18/|Deuteronomy 18:14}}). The next verse promises what Israel receives in their place: a prophet, whom they are to hear. Saint Peter applied that promise to Jesus ({{${CBO}acts/3/|Acts 3:22}}).`,
        `Jeremiah speaks to the fear underneath: "be not afraid of the signs of heaven, which the heathens fear" ({{${CBO}jeremiah/10/|Jeremiah 10:2}}). In Ephesus, new believers who had practiced curious arts brought their books and burned them publicly ({{${CBO}acts/19/|Acts 19:19}}). And Jesus tells his disciples not to be anxious about tomorrow, because their Father knows what they need ({{${CBO}matthew/6/|Matthew 6:25-34}}). If worry is what sends you to the forecast, these [[/blog/bible-verses-about-trusting-god/|Bible verses about trusting God]] are a better place to go.`,
      ],
    },
    {
      id: "magi",
      heading: "Were the Magi astrologers, and what was the star?",
      paragraphs: [
        `Yes, in the sense of students of the stars. The note in the bishops' Bible says that "magi" first meant a Persian priestly caste, later meant people thought to have more than human knowledge, and that "Matthew's magi are astrologers" ({{${MATTHEW_NOTE}|USCCB, note on Matthew 2:1}}). So some people ask whether the Gospel approves of astrology.`,
        `Look at where the story goes. The star leads the Magi to Jerusalem, where they learn from the Scriptures of Israel that the Messiah is to be born in Bethlehem. Then they adore the Child. The Catechism sees in them the first of the nations to welcome salvation, and says that pagans find Jesus by turning toward the Jews and receiving from them the promise ({{${CCC_528}|no. 528}}).`,
        `Saint John Chrysostom met the objection head on in the fourth century. Astrology, he said, claims to predict from the hour of a birth what will happen to a person. The Magi did nothing of the kind: they did not know the hour, and they came to see someone already born. He even argued that this was no ordinary star, given its strange course, and held that Christ put down astrology and took away fate ({{${CHRYSOSTOM}|Homily 6 on Matthew}}).`,
        `Pope Benedict XVI passed on an image from Saint Gregory Nazianzen: at the moment the Magi adored Christ, astrology came to an end, because the stars now moved in the orbit set by him. The Pope drew the lesson that a personal God governs the universe, so we are not slaves of its laws. We are free ({{${SPE_SALVI}|Spe Salvi, no. 5}}).`,
        `That makes Epiphany, Sunday, January 3, 2027 in the United States, a good day to talk about this at home. Read about [[/blog/epiphany/|the feast of the Epiphany]] or meet the [[/blog/three-wise-men/|three wise men and their star]].`,
      ],
    },
    {
      id: "augustine",
      heading: "Why Saint Augustine gave up astrology",
      paragraphs: [
        `Augustine had been a keen client. As a young teacher he consulted astrologers freely, since they offered no sacrifices and called on no spirit. Looking back, he saw the harm: by saying that the cause of your sin is fixed in heaven, they excuse the sinner and put the blame on the God who made the stars ({{${CONFESSIONS_4}|Confessions, Book 4, chapter 3}}).`,
        `A respected physician advised him to throw the books away. He had studied the art himself and found it false. Augustine did not listen at once. What finally broke its hold was a story told by a man named Firminius. A rich family's son and a slave in another house were born at the same moment, under the same sky. One rose to honors. The other stayed in slavery. An astrologer reading the two identical charts would have had to say the same thing about both ({{${CONFESSIONS_7}|Confessions, Book 7, chapter 6}}).`,
        `He pressed the point with twins, and with Esau and Jacob, born one holding the other's heel, whose lives ran very differently ({{${CITY_OF_GOD}|City of God, Book 5}}). And when astrologers do get something right? The physician had told him it was chance, much as a book opened at random can seem to speak to your situation. Augustine came to agree that true predictions came by chance and not by any art.`,
      ],
    },
    {
      id: "aquinas",
      heading: "Saint Thomas Aquinas: the stars and free will",
      paragraphs: [
        `Aquinas asked whether divination by the stars is unlawful. His answer draws a line that still helps. Whatever follows necessarily from a natural cause can be foreseen, as astronomers foresee an eclipse. Chance events and free human acts cannot be read from the sky ({{${AQUINAS}|Summa Theologiae, II-II, question 95, article 5}}).`,
        "He accepted that the heavenly bodies might affect the human body, and so incline a person one way or another. An inclination is still no command. Reason and will are not material things that a planet can push, and anyone can act against an impulse. So someone who studies the stars to learn what you will certainly do, or what luck will bring, rests on a false opinion, and Aquinas calls that superstitious and unlawful. He also warned that such curiosity can open a door to the demons.",
        `This matters for how we speak about ourselves. "I'm stubborn because of my sign" hands away something God gave you. You may well have a stubborn temperament. With grace you can also learn to yield. A concrete way to start is one of these [[/blog/catholic-new-years-resolutions/|Catholic New Year's resolutions]].`,
      ],
    },
    {
      id: "is-it-a-mortal-sin",
      heading: "Is reading your horoscope a mortal sin?",
      paragraphs: [
        `The Catechism rejects consulting horoscopes, and it does not attach the same weight to every case. A mortal sin needs three things together: grave matter, full knowledge and deliberate consent ({{${CCC_1857}|Catechism, nos. 1857 to 1860}}). Ignorance that is not one's fault can lessen or even remove responsibility.`,
        "The text does not treat separately the person who sees a column in passing and believes none of it. What it names is consulting these things. Someone who plans decisions around a chart, pays for readings or fears a date because of the planets is plainly relying on something other than God.",
        `If that has been you, there is no need to panic. Stop the practice, and bring it to [[/blog/how-to-go-to-confession/|confession]] in plain words, saying how often and how seriously you took it. The priest can help you judge it. An [[/blog/examination-of-conscience-before-confession/|examination of conscience]] beforehand helps, and our page on [[/blog/mortal-vs-venial-sin-catholic/|mortal and venial sin]] explains the difference.`,
      ],
      callout: {
        label: "A simple test",
        text: "Would you change a plan, hold back a yes or feel afraid because of what it said? Then you have given it an authority that belongs to God.",
      },
    },
    {
      id: "instead",
      heading: "What to do instead when you worry about the future",
      paragraphs: [
        "The wish behind a horoscope is often a decent one. People want to know that the year will be all right and that their choices matter. Faith answers that wish with a Person who can be trusted. Try these this week:",
      ],
      list: [
        "Delete the astrology app or unfollow the accounts that send daily forecasts.",
        "Read the Gospel of the day each morning before you look at anything about your own day.",
        "Before a decision, pray, gather the facts and ask someone wise. Our [[/blog/complete-guide-to-discernment/|guide to Catholic discernment]] shows how.",
        "When fear about tomorrow rises at night, use a short [[/blog/catholic-prayer-for-anxiety/|Catholic prayer for anxiety]] and tell God the exact thing you fear.",
        `Pray the {{${ACTS_OF_HOPE}|Act of Hope}} at the start of the year and on the first day of each month.`,
        "If a friend shares your sign's forecast, answer kindly. You can say that you leave your year with God, and ask how you can pray for theirs.",
      ],
    },
  ],
  prayerHeading: "The Act of Hope",
  prayer:
    "O my God, relying on Thy almighty power and infinite mercy and promises, I hope to obtain pardon of my sins, the help of Thy grace and life everlasting, through the merits of Jesus Christ, my Lord and Redeemer. Amen.",
  related: [
    { href: "/blog/epiphany/", label: "Epiphany: meaning, date and Mass" },
    { href: "/blog/three-wise-men/", label: "The three wise men and the star of Bethlehem" },
    { href: "/blog/ten-commandments-catholic/", label: "The Ten Commandments explained" },
    { href: "/blog/prayer-of-trust-in-god/", label: "A prayer of trust in God" },
    { href: "/blog/catholic-sacramentals-guide/", label: "Catholic sacramentals: holy water, rosaries and scapulars" },
    { href: `${CBO}matthew/2/`, label: "Matthew 2, the visit of the Magi, on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "Is it a sin to read horoscopes for fun?",
      answer:
        "The Catechism rejects consulting horoscopes and does not give a separate rule for reading them as a joke. How serious a sin is depends on the matter, on knowledge and on consent. The sensible choice is to leave them alone, so that curiosity does not grow into reliance.",
    },
    {
      question: "Are zodiac signs against the Catholic faith?",
      answer:
        "The names of constellations are part of the history of astronomy. The problem begins when a sign is said to reveal your character or your future. That is astrology, which the Catechism names among the practices to be rejected.",
    },
    {
      question: "Can a Catholic study astronomy?",
      answer:
        "Yes. Studying what the stars are and how they move is natural science. Saint Thomas Aquinas held that foreseeing things from their natural causes, such as an eclipse, is not superstitious.",
    },
    {
      question: "Did the star of Bethlehem prove that astrology works?",
      answer:
        "No. Saint John Chrysostom answered that the Magi did not cast a birth chart or predict the Child's fate. The star led them to seek him, the Scriptures of Israel showed them where, and they adored him.",
    },
    {
      question: "What about tarot cards and palm reading?",
      answer:
        "Palm reading is named in the same sentence as horoscopes. Tarot is not named, but reading cards to learn the future is divination, and the Catechism rejects all forms of it, along with recourse to mediums and conjuring up the dead.",
    },
  ],
};

export default guide;
