import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CCC = "https://www.vatican.va/archive/ENG0015/";
const IMITATION = "https://www.gutenberg.org/ebooks/1653";
const SALES_2 =
  "https://kolbefoundation.org/gbookswebsite/studentlibrary/greatestbooks/aaabooks/francisdesales/devoutlife2.html";
const SALES_3 =
  "https://kolbefoundation.org/gbookswebsite/studentlibrary/greatestbooks/aaabooks/francisdesales/devoutlife3.html";
const SALES_5 =
  "https://kolbefoundation.org/gbookswebsite/studentlibrary/greatestbooks/aaabooks/francisdesales/devoutlife5.html";
const GAUDETE =
  "https://www.vatican.va/content/francesco/en/apost_exhortations/documents/papa-francesco_esortazione-ap_20180319_gaudete-et-exsultate.html";
const DIRECTORY =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html";
const FAUSTINA = "https://www.saint-faustina.org/patron-saint-for-the-draw/";
const INDULGENCES =
  "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html";
const USCCB_HOLY_DAYS =
  "https://www.usccb.org/beliefs-and-teachings/what-we-believe/canon-law/complementary-norms/canon-1246";

const guide: LiturgicalFeastGuide = {
  slug: "catholic-new-years-resolutions",
  title: "Catholic New Year's Resolutions You Can Actually Keep",
  h1: "Catholic New Year's Resolutions: What the Saints Did, and How to Do It",
  description:
    "One fault, one habit: Catholic New Year's resolutions as the saints advised, a patron saint for the year, and what to do when you fail.",
  keywords:
    "catholic new years resolutions, catholic new year's resolution ideas, spiritual new year's resolutions, christian resolutions for the new year, patron saint for the year, how to choose a saint for the year, saint francis de sales resolutions, imitation of christ resolutions, catholic goals for the new year",
  readTime: "12 min",
  datePublished: "2026-12-23",
  crumb: "Catholic New Year's Resolutions",
  category: "Catholic Living",
  lede:
    "The saints made resolutions long before there were gyms to join in January. They made them often, wrote about them carefully, and failed at them, as we do. What they left us is better than a list of ideas. It is a method: one fault at a time, a promise small enough to keep, and a great deal of trust in the grace of God.",
  answer:
    "A good Catholic New Year's resolution names one fault to fight and one good habit to build, says exactly when and where, and leans on grace through prayer, confession and the Eucharist. If you do not go to Mass every Sunday, begin there, because nothing else on any list matters more. If you do, choose one small daily act and keep it for the whole year. Ask a patron saint to walk with you. And when you fail, begin again the same day, gently and without drama.",
  facts: [
    { label: "How many?", value: "One fault, one habit. The Imitation of Christ asks for one fault a year" },
    { label: "Where to begin", value: "Sunday Mass, then confession, then daily prayer" },
    { label: "Best helpers", value: "God's grace, the sacraments and a patron saint for the year" },
    { label: "When you fail", value: "\"A quiet, steady, firm displeasure,\" says St. Francis de Sales, and then begin again" },
  ],
  timelineHeading: "How to choose your resolution in one evening",
  timeline: [
    { when: "Thank God", what: "Write down five things from the year that is ending. Gratitude comes first, because resolutions made in disgust with ourselves do not last." },
    { when: "Look honestly", what: "Pray through an [[/blog/examination-of-conscience-before-confession/|examination of conscience]]. Ask which fault does the most harm to the people who live with you. That is usually the one." },
    { when: "Choose the opposite", what: "If the fault is anger, the habit may be silence for ten seconds. If it is laziness in prayer, the habit may be five minutes before breakfast." },
    { when: "Make it exact", what: "Write one sentence with a time and a place in it. If you cannot tell in the evening whether you did it, it is still too vague." },
    { when: "Take it to the sacraments", what: "Go to [[/blog/how-to-go-to-confession/|confession]] with that fault, and offer the resolution at Mass on January 1." },
  ],
  sections: [
    {
      id: "are-they-catholic",
      heading: "Are New Year's resolutions Catholic?",
      paragraphs: [
        `Yes, deeply. The Catechism teaches that true repentance includes "the desire and resolution to change one's life, with hope in God's mercy and trust in the help of his grace" ({{${CCC}__P4A.HTM|CCC 1431}}). You already make a resolution each time you go to confession and promise to amend your life. January 1 only gives it a date.`,
        `What makes it Catholic is the second half of that sentence. The world says, "Believe in yourself." The Church says that it is not easy for us, wounded by sin, to keep our moral balance, and that Christ's gift gives us "the grace necessary to persevere" ({{${CCC}__P65.HTM|CCC 1811}}). So she tells us where to find it: ask for it, receive the sacraments often, and work with the Holy Spirit.`,
        `St. Paul says it in one line. "He who hath begun a good work in you will perfect it" ({{${CBO}philippians/1/|Philippians 1:6}}). God began it. That is why there is hope for it.`,
      ],
    },
    {
      id: "what-the-saints-advise",
      heading: "Four rules from the masters",
      paragraphs: [
        `One fault at a time. The Imitation of Christ, which has formed Catholics for nearly six hundred years, makes a surprising promise: "If each year should see one fault rooted out from us, we should go quickly on to perfection" ({{${IMITATION}|Book I, chapter 11}}). One fault, not ten. Most of us have never tried even that.`,
        `Be exact. St. Francis de Sales warns that warm feelings in prayer are not enough. We must turn them into "special resolutions." He gives an example. Do not only wish to forgive. Say, "I will not be angered any more by the annoying things said of me by such or such a neighbour," and then decide on something kind to do for that person ({{${SALES_2}|Introduction to the Devout Life, Part II, chapter 6}}).`,
        `Stay small. Pope Francis wrote that holiness "will grow through small gestures." His example is a woman who goes shopping, meets a neighbor, feels the gossip begin, and says in her heart, "No, I will not speak badly of anyone" ({{${GAUDETE}|Gaudete et Exsultate, no. 16}}). Then she goes home tired and listens to her child. That is a saint in the making, and nobody noticed.`,
        `Begin every day, not every January. "We ought daily to renew our vows," says the Imitation, "as if each day were the first day of our conversion" ({{${IMITATION}|Book I, chapter 19}}). A resolution is not a contract that is broken on the first bad day. It is a direction.`,
      ],
    },
    {
      id: "vague-to-exact",
      heading: "From a vague wish to a real resolution",
      paragraphs: [
        "Here is the advice of St. Francis de Sales applied to the promises people make most often.",
      ],
      table: {
        caption: "Make it exact",
        headers: ["What we usually say", "What we can keep"],
        rows: [
          ["I will pray more", "I will pray for five minutes in the kitchen before I look at my phone"],
          ["I will go to church more often", "Every Sunday at 9 o'clock, with the car keys ready on Saturday night"],
          ["I will be more patient", "When a child interrupts me, I will put down what I am holding and look at him before I answer"],
          ["I will read the Bible", "One chapter of the Gospel of Mark after dinner, Monday to Friday"],
          ["I will be more generous", "On the first day of each month, a set amount for the poor, before anything else is paid"],
          ["I will stop gossiping", "When it starts, I will say one good thing about that person, or be silent"],
        ],
      },
    },
    {
      id: "where-to-begin",
      heading: "Where to begin: an honest order",
      paragraphs: [
        "Most lists treat every idea as equal. They are not equal. If you are not sure what to choose, take the first line here that you are not yet living.",
      ],
      list: [
        "Sunday Mass, every week. It is the center of the Christian life and a serious obligation (CCC 2180-2181). No amount of reading or journaling takes its place.",
        "Confession, if it has been a long time. Then once a month. Our guide on [[/blog/how-to-go-to-confession/|how to go to confession]] will take you through it, even after twenty years away.",
        "Daily prayer at a fixed time. Start with a [[/blog/morning-offering-prayer/|Morning Offering]] or with [[/daily-verses/|the verse of the day]].",
        "Peace at home. Ask forgiveness from the person you have hurt. Do this one before January 1 if you can.",
        "The poor. Give a fixed amount each month and one hour of your time. A simple [[/blog/catholic-family-budget/|family budget]] makes it possible.",
        "Something deeper: a weekly hour of [[/blog/eucharistic-adoration/|Eucharistic adoration]], a daily decade of the [[/rosary/|Rosary]], or [[/blog/lectio-divina-how-to-practice/|lectio divina]] with the Sunday Gospel.",
      ],
      callout: {
        label: "What about losing weight or saving money?",
        text: "They can be good resolutions. The body is a gift, and debts should be paid. Only ask what they are for. \"I want to be healthy so that I can play with my grandchildren\" is already close to a prayer.",
      },
    },
    {
      id: "saint-for-the-year",
      heading: "Choose a patron saint for the year",
      paragraphs: [
        `This is a real Catholic custom, and an approved one. The Vatican's Directory on Popular Piety lists it among the traditions of Epiphany: in many religious communities "patron saints are assigned to the members for the coming year" ({{${DIRECTORY}|no. 118}}).`,
        `St. Faustina loved it. In her convent the names were drawn at the New Year, and her congregation still does this every year. The sisters write that she expected "great help from heaven" from the patron she received ({{${FAUSTINA}|Congregation of the Sisters of Our Lady of Mercy}}). In her Diary she tells of the draw on January 1, 1935.`,
        `It is not fortune-telling, and the saint is not a lucky charm. The Catechism explains what is happening: the saints in heaven "constantly care for those whom they have left on earth," and we can and should ask them to pray for us ({{${CCC}__P9H.HTM|CCC 2683}}). St. Thérèse promised that she would spend her heaven doing good on earth ({{${CCC}__P2B.HTM|CCC 956}}). Take her at her word.`,
        "Here is how to do it at home. Write the names of saints on slips of paper, pray one Our Father together, and let each person draw. Or choose the saint of your birthday from the [[/blog/saint-of-the-day/|Saint of the Day]] calendar. Or choose by need:",
      ],
      table: {
        caption: "A saint for the year ahead",
        headers: ["If this year brings", "Walk with", "Because"],
        rows: [
          ["A new job, or the search for one", "[[/blog/saint-joseph-complete-guide/|St. Joseph]]", "He supported the Holy Family with the work of his hands"],
          ["Worry about a son or daughter", "[[/blog/saint-monica/|St. Monica]]", "She prayed for years for her son Augustine, and he became a saint and a Doctor of the Church"],
          ["Exams or studies", "[[/blog/saint-thomas-aquinas/|St. Thomas Aquinas]]", "He is the patron of students, and he prayed before he studied"],
          ["Anxiety or depression", "[[/blog/saint-dymphna-mental-health/|St. Dymphna]]", "Catholics ask her prayers for those who suffer in mind. See a doctor too"],
          ["A problem that seems hopeless", "[[/blog/saint-jude-thaddeus/|St. Jude]]", "He is the well-known friend of desperate cases"],
          ["Healing from a painful past", "[[/blog/saint-josephine-bakhita/|St. Josephine Bakhita]]", "She was enslaved as a child, became free, and learned to forgive"],
        ],
      },
      callout: {
        label: "Then keep the friendship",
        text: "Read a short life of your saint this week. Write the feast day on the calendar and go to Mass on it. Each morning say, \"Pray for me today.\" In December, sit down and look back at the year together.",
      },
    },
    {
      id: "december-31-and-january-1",
      heading: "December 31 and January 1: two graces many Catholics miss",
      paragraphs: [
        "The Church opens her treasury on these two days, and many Catholics have never been told.",
      ],
      list: [
        `On December 31, a plenary indulgence is granted to those who devoutly take part in the public singing or recitation of the [[/blog/te-deum-prayer-catholic/|Te Deum]] in a church or oratory, to thank God for the whole year ({{${INDULGENCES}|Enchiridion of Indulgences, grant 26}}, in Latin).`,
        "On January 1, the same is granted for the [[/blog/veni-creator-spiritus/|Veni Creator Spiritus]], to ask God's help for the whole year.",
        "The usual conditions apply: confession, Holy Communion, prayer for the Pope's intentions, and no attachment to sin. Ask your parish whether it will pray these hymns.",
        `January 1 is the Solemnity of [[/blog/mary-mother-of-god-prayer-feast-guide/|Mary, the Holy Mother of God]] and a holy day of obligation in the United States. The obligation is lifted only when it falls on a Saturday or a Monday ({{${USCCB_HOLY_DAYS}|US bishops}}). In 2027 it is a Friday, so go to Mass.`,
      ],
    },
    {
      id: "when-you-fail",
      heading: "When you fail, and you will",
      paragraphs: [
        `Here St. Francis de Sales is at his best. He had seen people who were "angry because they have been angry, vexed because they have given way to vexation." He says that this bitterness against ourselves comes from pride, and that it prepares the next fall. What we need is "a quiet, steady, firm displeasure at our own faults" ({{${SALES_3}|Introduction to the Devout Life, Part III, chapter 9}}).`,
        "So do not make a scene. Say, \"Lord, I did it again. I am sorry. Help me.\" Then do the next right thing, before the day is over. If it was a serious sin, go to confession this week. If you only missed a habit, start again tonight.",
        `St. Paul was in prison when he wrote, "Forgetting the things that are behind and stretching forth myself to those that are before, I press towards the mark" ({{${CBO}philippians/3/|Philippians 3:13-14}}). And from the ruins of Jerusalem someone wrote that the mercies of the Lord "are new every morning" ({{${CBO}lamentations/3/|Lamentations 3:22-23}}). Every morning. The Bible never asks you to wait for next January.`,
      ],
      callout: {
        label: "If you fail every day for two weeks",
        text: "The resolution is probably too big. Cut it in half and keep that. Five minutes kept until December will change you more than an hour kept until Epiphany.",
      },
    },
    {
      id: "year-plan",
      heading: "Wind the clock: a plan for the whole year",
      paragraphs: [
        `"There is no clock, however good, but must be continually wound up," writes St. Francis de Sales. The heart is the same. Wind it morning and evening, and once a year take it apart to clean it, with confession and the Eucharist as the oil ({{${SALES_5}|Part V}}). He adds that the first Christians renewed their baptismal promises on the feast of the Lord's Baptism. The Church year gives you these days for free:`,
      ],
      table: {
        caption: "Five days to renew your resolution",
        headers: ["Day", "What to do"],
        rows: [
          ["[[/blog/baptism-of-the-lord-prayer-feast-guide/|The Baptism of the Lord]], in January", "Renew your baptismal promises. If the resolution was too big, correct it now"],
          ["Ash Wednesday", "Take it up again for forty days, and add one sacrifice. See [[/blog/what-to-give-up-for-lent/|what to give up for Lent]]"],
          ["Easter", "Renew your promises with the whole Church, and thank God for what has changed"],
          ["The feast of your patron saint", "Go to Mass and ask for the grace to go on"],
          ["The First Sunday of Advent", "Look back. Which fault is weaker? Then prepare for the new year"],
        ],
      },
    },
  ],
  prayerHeading: "A prayer for the new year",
  prayer:
    "Father, this year is yours before it is mine. Thank you for every day that brought me here. I give you what I did badly, and I ask you to heal it. Show me the one fault you want to take from me this year, and the one good habit you want to give me. I cannot do it alone. Give me your Spirit in the morning, your pardon when I fall, and your Son in the Eucharist. Bless my family, and those who begin this year in sorrow. Mary, Mother of God, hold my hand on the way. My patron saint, pray for me. Amen.",
  related: [
    { href: "/blog/new-year-novena/", label: "New Year novena" },
    { href: "/blog/catholic-new-year/", label: "How Catholics begin the New Year" },
    { href: "/blog/te-deum-prayer-catholic/", label: "The Te Deum: text and meaning" },
    { href: "/blog/patron-saints/", label: "Patron saints and what they are known for" },
    { href: "/blog/how-to-go-to-confession/", label: "How to go to confession" },
    { href: "/blog/when-do-catholics-take-down-christmas-tree/", label: "When do Catholics take down the Christmas tree?" },
    { href: `${CBO}philippians/3/`, label: "Philippians 3 on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "What is a good New Year's resolution for a Catholic?",
      answer:
        "If you do not go to Mass every Sunday, start there. If you do, choose one fault to fight and one small daily habit of prayer, with a fixed time and place. The Imitation of Christ says that rooting out one fault each year would lead us quickly to holiness.",
    },
    {
      question: "How do I choose a patron saint for the year?",
      answer:
        "Pray first. Then draw a name at random, take the saint of your birthday, or choose a saint whose life is close to your own situation. Read about that saint, keep the feast day, and ask for his or her prayers every day.",
    },
    {
      question: "Is choosing a saint for the year superstitious?",
      answer:
        "No. The Vatican's Directory on Popular Piety mentions the custom in number 118, and St. Faustina practiced it in her convent. It would become superstition only if you treated the draw as a prediction or the saint as a lucky charm.",
    },
    {
      question: "Is it a sin to break a New Year's resolution?",
      answer:
        "Not in itself. A resolution is not a vow. If what you did was sinful, bring it to confession. If you only missed a good habit, begin again today.",
    },
    {
      question: "Is January 1 a holy day of obligation?",
      answer:
        "Yes, in the United States it is the Solemnity of Mary, the Holy Mother of God. The obligation is lifted when the day falls on a Saturday or a Monday. In 2027 it falls on a Friday, so Catholics are obliged to go to Mass.",
    },
    {
      question: "Can I receive a plenary indulgence at the New Year?",
      answer:
        "Yes. One is granted for taking part in the public recitation of the Te Deum on December 31, and one for the Veni Creator on January 1, in a church or oratory. You also need confession, Communion, prayer for the Pope's intentions and freedom from attachment to sin.",
    },
    {
      question: "How many resolutions should I make?",
      answer:
        "One fault and one habit are enough for a year. Long lists usually end in January, and the saints advised against them by their example.",
    },
  ],
};

export default guide;
