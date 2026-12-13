import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const NOVENA = "https://catholicbibleonline.com/novenas/our-lady-of-lourdes/";

const DAYS = ["February 2", "February 3", "February 4", "February 5", "February 6", "February 7", "February 8", "February 9", "February 10"];
const WEEKDAYS = ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "Monday", "Tuesday", "Wednesday"];

const guide: LiturgicalFeastGuide = {
  slug: "our-lady-of-lourdes-novena",
  title: "Our Lady of Lourdes Novena 2027 (Feb 2–10): Prayers for Healing",
  h1: "Our Lady of Lourdes Novena 2027: February 2 to 10",
  description: "Pray the Our Lady of Lourdes novena from February 2 to 10, 2027, before her feast on Thursday, February 11, the World Day of the Sick. All nine days, prayers for healing, and the story of Lourdes.",
  keywords: "our lady of lourdes novena 2027, our lady of lourdes novena, lourdes novena, novena to our lady of lourdes, our lady of lourdes novena for healing, our lady of lourdes novena february 2, our lady of lourdes feast day 2027, february 11 2027, world day of the sick 2027, lourdes prayer for healing, novena for the sick, saint bernadette, i am the immaculate conception",
  readTime: "8 min",
  datePublished: "2026-12-13",
  crumb: "Our Lady of Lourdes Novena 2027",
  category: "Prayers & Devotions",
  lede: "On February 11, 1858, a poor girl named Bernadette Soubirous saw a Lady in a grotto by the river at Lourdes. To prepare for that anniversary, the Church's memorial of Our Lady of Lourdes, the novena begins on February 2, 2027, the feast of the Presentation, and ends on February 10, Ash Wednesday.",
  answer: "The Our Lady of Lourdes novena 2027 runs for nine days, from Tuesday, February 2, to Wednesday, February 10, ending the day before the memorial of Our Lady of Lourdes on Thursday, February 11, 2027. February 11 is also the World Day of the Sick, so the novena is prayed above all for the sick and for healing of body and soul. The full prayers for each day, with a passage from Scripture, a moment from Bernadette's story and the opening and closing prayers, are on Catholic Bible Online's Our Lady of Lourdes novena. In 2027 the last day of the novena is Ash Wednesday, so its final prayer opens Lent.",
  facts: [
    { label: "Novena dates", value: "Tuesday, February 2 – Wednesday, February 10, 2027" },
    { label: "Feast", value: "Our Lady of Lourdes, Thursday, February 11, 2027" },
    { label: "Also", value: "World Day of the Sick (February 11)" },
    { label: "Daily prayers", value: "Our Lady of Lourdes novena on Catholic Bible Online" },
  ],
  timelineHeading: "Lourdes in early 2027",
  timeline: [
    { when: "Tuesday, February 2", what: `[[/blog/presentation-of-the-lord-prayer-catholic-guide/|The Presentation of the Lord]]. Day 1 of the novena: {{${NOVENA}day-1/|pray day 1}}.` },
    { when: "Tuesday, February 9", what: "[[/blog/fat-tuesday/|Fat Tuesday]]. Day 8 of the novena." },
    { when: "Wednesday, February 10", what: "[[/blog/ash-wednesday/|Ash Wednesday]]. Day 9 of the novena, and Lent begins." },
    { when: "Thursday, February 11", what: "Our Lady of Lourdes and the World Day of the Sick. Many parishes offer the Anointing of the Sick." },
    { when: "Thursday, March 25", what: "Anniversary of the sixteenth apparition (1858), when the Lady said, \"I am the Immaculate Conception.\"" },
    { when: "Friday, April 16", what: "Saint Bernadette Soubirous." },
  ],
  sections: [
    {
      id: "days",
      heading: "Our Lady of Lourdes novena 2027: the nine days",
      paragraphs: [
        `Pray one day at a time. Each link opens that day's reading, reflection and prayer in the {{${NOVENA}|Our Lady of Lourdes novena at Catholic Bible Online}}, with the opening and closing prayers for every day.`,
      ],
      table: {
        caption: "Our Lady of Lourdes novena 2027",
        headers: ["Day", "Date", "Pray"],
        rows: DAYS.map((d, i) => [
          `Day ${i + 1}`,
          `${WEEKDAYS[i]}, ${d}`,
          `{{${NOVENA}day-${i + 1}/|Our Lady of Lourdes novena, day ${i + 1}}}`,
        ]),
      },
      callout: {
        label: "Praying for someone who is sick",
        text: "Write the person's name down and say it aloud each day. If they are seriously ill, the novena is also a good moment to ask a priest to bring them the Anointing of the Sick.",
      },
    },
    {
      id: "how",
      heading: "How to pray the novena",
      list: [
        "Choose a set time each day and, if you can, a place with an image of Our Lady or a candle.",
        `Begin with the opening prayer, then read the day's passage. The water of Lourdes recalls the water of baptism and the pool of healing in {{${CBO}john/5/|John 5:1–9}}.`,
        "Pray the day's prayer and name your intention.",
        "Close with the closing prayers, a Hail Mary, and the invocation \"Our Lady of Lourdes, pray for us. Saint Bernadette, pray for us.\"",
        "If you can, pray a decade of the [[/rosary/|Rosary]]: Bernadette was praying the Rosary when the Lady appeared, and the Lady prayed it with her.",
      ],
    },
    {
      id: "story",
      heading: "What happened at Lourdes",
      paragraphs: [
        "Bernadette Soubirous was fourteen, sickly and barely schooled, from the poorest family in the town. On February 11, 1858, gathering firewood near the grotto of Massabielle, she saw a young Lady dressed in white with a blue sash and a rosary. Between February 11 and July 16 the Lady appeared to her eighteen times.",
        "The Lady asked for prayer and penance for sinners, for a chapel to be built and for processions to come. On February 25 she told Bernadette to dig in the ground, and a spring appeared that still flows. On March 25, the feast of the Annunciation, asked for her name, she said: \"I am the Immaculate Conception,\" four years after Pope Pius IX had defined that dogma, a word Bernadette did not understand.",
        "The bishop approved the apparitions in 1862. Millions of pilgrims now visit Lourdes each year, many of them sick. The Church has recognized around seventy healings there as miracles after strict medical and theological review, and countless more conversions. Bernadette became a nun, suffered much, and died in 1879; she was canonized in 1933. See [[/blog/our-lady-of-lourdes-guide/|Our Lady of Lourdes: the complete guide]].",
      ],
    },
    {
      id: "world-day",
      heading: "February 11: the World Day of the Sick",
      paragraphs: [
        "In 1992 Pope John Paul II, himself ill with Parkinson's disease, established the World Day of the Sick on the memorial of Our Lady of Lourdes, first kept in 1993. Each year the Pope publishes a message for it, and many parishes celebrate the Anointing of the Sick at Mass that day.",
        `The Church asks two things on this day: that the sick be cared for, and that their suffering, united to Christ's, be seen as fruitful. Saint Paul writes, "I fill up those things that are wanting of the sufferings of Christ, in my flesh, for his body, which is the church" ({{${CBO}colossians/1/|Colossians 1:24}}).`,
      ],
    },
    {
      id: "more",
      heading: "Other prayers for healing",
      list: [
        "[[/blog/our-lady-of-lourdes-guide/|Our Lady of Lourdes: history, prayers and the feast]]",
        "[[/blog/catholic-novena-calendar/|The Catholic novena calendar]]",
        "{{https://catholicbibleonline.com/novenas/sick/|Novena for the sick}} on Catholic Bible Online",
        "{{https://catholicbibleonline.com/novenas/physical-healing/|Novena for physical healing}} on Catholic Bible Online",
      ],
    },
  ],
  prayerHeading: "A prayer to Our Lady of Lourdes",
  prayer: "O Immaculate Virgin Mary, Our Lady of Lourdes, you appeared to Saint Bernadette and opened a spring of healing for the sick and the sinner. Look with love on all who suffer, and on [name] for whom I pray. Obtain for them, if it is God's will, health of body, and above all peace of soul and strength to unite their suffering to your Son. Our Lady of Lourdes, pray for us. Saint Bernadette, pray for us. Amen.",
  related: [
    { href: "/blog/our-lady-of-lourdes-guide/", label: "Our Lady of Lourdes guide" },
    { href: "/blog/catholic-novena-calendar/", label: "Catholic novena calendar" },
    { href: "/blog/presentation-of-the-lord-prayer-catholic-guide/", label: "The Presentation of the Lord, February 2" },
    { href: "/blog/st-joseph-novena/", label: "St. Joseph novena 2027" },
    { href: "/blog/ash-wednesday/", label: "Ash Wednesday 2027" },
  ],
  faqs: [
    { question: "When do you start the Our Lady of Lourdes novena in 2027?", answer: "On Tuesday, February 2, 2027, finishing on Wednesday, February 10, the day before her feast." },
    { question: "When is the feast of Our Lady of Lourdes in 2027?", answer: "Thursday, February 11, 2027. It is an optional memorial and the World Day of the Sick." },
    { question: "Where can I find the prayers for each day?", answer: "On Catholic Bible Online's Our Lady of Lourdes novena; the table above links each of the nine days." },
    { question: "Is February 11 a holy day of obligation?", answer: "No. Our Lady of Lourdes is a memorial, not a holy day of obligation." },
    { question: "The last day of the novena is Ash Wednesday. Is that a problem?", answer: "No. Pray day 9 as usual. Many people add the novena's intention to their Lenten prayer." },
    { question: "What did Our Lady say at Lourdes?", answer: "She asked for prayer and penance for sinners, for a chapel and processions, and on March 25, 1858, she named herself: \"I am the Immaculate Conception.\"" },
  ],
};

export default guide;
