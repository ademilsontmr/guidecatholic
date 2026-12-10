import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_FINDING = "https://catholicbibleonline.com/novenas/finding-employment/";
const CBO_JOB = "https://catholicbibleonline.com/novenas/job/";
const CBO_GUIDE = "https://catholicbibleonline.com/blog/novena-finding-employment-catholic-prayer-guide/";

const guide: LiturgicalFeastGuide = {
  slug: "novena-for-finding-employment",
  title: "Novena for Finding Employment: A 9-Day Catholic Prayer for the Whole Job Search, From Résumé to Offer",
  h1: "Novena for Finding Employment",
  description: "A Catholic novena for finding a job that follows the real job search: a prayer intention and a practical step for each of the nine days (résumé, contacts, applications, interviews, rejection, waiting, choosing between offers), the saints to invoke beyond St. Joseph, including St. Cajetan, patron of the unemployed, and what the Church teaches about work and unemployment.",
  keywords: "novena for finding employment, catholic novena for a job, prayer to find a job catholic, novena for job search, st cajetan patron of the unemployed, prayer before a job interview catholic, catholic prayer after job rejection, novena for a new job",
  readTime: "11 min",
  datePublished: "2026-11-03",
  dateModified: "2026-12-10",
  crumb: "Novena for Finding Employment",
  category: "Prayers & Devotions",
  lede: "A job search has stages, and each one has its own temptation: putting off the résumé, hiding from contacts, despair after the fifth rejection, grabbing the first offer out of fear. This novena follows those stages one day at a time, so the prayer and the search move forward together.",
  answer: "The novena for finding employment is nine consecutive days of prayer for work, joined to the actual search. Each day has an intention tied to one part of the process (taking stock, the résumé, contacts, applications, interviews, rejection, waiting, choosing an offer, gratitude) and one concrete step to take that same day. Pray the day's prayer from " + `{{${CBO_FINDING}|Catholic Bible Online's Novena for Finding Employment}}` + ", an Our Father, a Hail Mary and a Glory Be, and ask the intercession of St. Joseph the Worker and of St. Cajetan, the patron of the unemployed. You can begin any day. The Church teaches that work is both a right and a duty (CCC 2427–2436), so prayer never replaces the search; it carries it. If you want a novena centered on St. Joseph alone, see the [[/blog/st-joseph-novena-for-employment/|St. Joseph novena for employment]].",
  facts: [
    { label: "Length", value: "Nine consecutive days, any time" },
    { label: "Patrons", value: "St. Joseph the Worker, St. Cajetan" },
    { label: "St. Cajetan's feast", value: "August 7 (novena July 29 – August 6)" },
    { label: "Key reading", value: "Matthew 20:1–16" },
  ],
  timelineHeading: "The Church, work and the unemployed",
  timeline: [
    { when: "c. AD 30", what: "In the parable of the workers in the vineyard, men stand idle all day because \"no one has hired us\" (Matthew 20:7). The owner hires them at the last hour and pays them a full day's wage." },
    { when: "1st century", what: "St. Paul supports himself as a tentmaker while preaching (Acts 18:3) and tells the Thessalonians to work quietly and earn their own living." },
    { when: "1524", what: "St. Cajetan (Gaetano Thiene) co-founds the Theatines, a community of priests vowed to rely entirely on providence. In Naples he helps start a Monte di Pietà, a charitable lending house that protected the poor from usurers." },
    { when: "1671", what: "Pope Clement X canonizes St. Cajetan. Devotion to him as patron of work and of the unemployed spreads, especially in Italy and later in Argentina." },
    { when: "1955", what: "Pope Pius XII institutes the memorial of St. Joseph the Worker on May 1." },
    { when: "1981", what: "St. John Paul II's encyclical Laborem Exercens calls unemployment \"in all cases an evil\" and insists that society has a duty to help the unemployed." },
  ],
  sections: [
    {
      id: "why-a-novena",
      heading: "Why pray a novena while you look for work",
      paragraphs: [
        "Losing a job, or never finding the first one, can feel like a verdict on your worth. The Church says the opposite. Work matters because the person matters: the Catechism teaches that work is a way to share in the Creator's work and to provide for one's family, and that access to employment should be open to all without unjust discrimination (CCC 2427–2433). Being without work does not make you less.",
        "A novena gives the search a shape when the days blur together. It also puts two things side by side that belong together. Psalm 127 says that \"unless the Lord builds the house, those who build it labor in vain\" (" + `{{${CBO}psalms/127/|Psalm 127:1}}` + "). St. Paul tells Christians to \"work with your hands\" so they depend on no one (" + `{{${CBO}1-thessalonians/4/|1 Thessalonians 4:11–12}}` + "). Both are true. You build, and you ask the Lord to build.",
        "There are several good employment novenas. This one is the general, practical version for the job search as a whole. " + `{{${CBO_FINDING}|Catholic Bible Online's Novena for Finding Employment}}` + " has the daily prayers, its " + `{{${CBO_JOB}|Novena for a Job}}` + " is a shorter alternative, and its " + `{{${CBO_GUIDE}|job-search guide}}` + " covers the same ground from another angle. The St. Joseph novena on this site focuses on Joseph himself and fits March 19 and May 1.",
      ],
    },
    {
      id: "nine-days",
      heading: "Nine days, nine stages of the search",
      paragraphs: [
        "Pray one row a day. The intention is what you bring to God; the step is what you do that same day. If you are further along in the search, you can still pray all nine: each stage comes around more than once.",
      ],
      table: {
        caption: "A prayer intention and a practical step for each day",
        headers: ["Day", "Intention", "Step for the day", "Read"],
        rows: [
          ["1", "Taking stock: what you lost, what you need, what you are good at", "Write down your real budget and three things you do well", `{{${CBO}matthew/25/|Matthew 25:14–30}}`],
          ["2", "An honest résumé and a clear story", "Update your résumé or profile; ask someone to read it", `{{${CBO}colossians/3/|Colossians 3:17, 23–24}}`],
          ["3", "Humility to ask for help", "Contact two people and tell them you are looking", `{{${CBO}ecclesiastes/4/|Ecclesiastes 4:9–12}}`],
          ["4", "Perseverance in applications", "Send applications you can stand behind, without inflating anything", `{{${CBO}galatians/6/|Galatians 6:9}}`],
          ["5", "Peace and truth in interviews; prayer for those who will interview you", "Prepare answers about gaps and failures truthfully", `{{${CBO}matthew/10/|Matthew 10:19–20}}`],
          ["6", "Healing after rejection", "Ask for feedback once, then let it go", `{{${CBO}2-corinthians/4/|2 Corinthians 4:8–9}}`],
          ["7", "Patience in waiting and silence", "Follow up politely on one pending application", `{{${CBO}psalms/37/|Psalm 37:3–7}}`],
          ["8", "Wisdom to choose well between offers, or to accept a smaller one", "List each option's effect on family, faith and health", `{{${CBO}james/1/|James 1:5}}`],
          ["9", "Thanksgiving, whatever the outcome so far", "Thank everyone who has helped you", `{{${CBO}matthew/20/|Matthew 20:1–16}}`],
        ],
      },
      callout: {
        label: "The last-hour workers",
        text: "The parable of the vineyard ends with the men hired at five in the afternoon receiving a full day's wage (" + `{{${CBO}matthew/20/|Matthew 20:1–16}}` + "). It is a parable about God's generosity, not a promise about any particular job, but it says something true: the Lord notices the people standing in the square whom no one has hired.",
      },
    },
    {
      id: "how-to-pray",
      heading: "How to pray it, step by step",
      paragraphs: [
        "The general method is in [[/blog/how-to-pray-a-novena-guide/|how to pray a novena]]. For this novena:",
      ],
      list: [
        "Keep a notebook just for the search. On the first page, write your intention plainly, and the names of the people who depend on your income.",
        "Pray at the same time each day, ideally before you start your job-search work, so prayer opens the day's effort.",
        "Begin with the Sign of the Cross and pray the day's text from " + `{{${CBO_FINDING}|Catholic Bible Online's Novena for Finding Employment}}` + ".",
        "Add the intention from the table above in your own words, then an Our Father, a Hail Mary and a Glory Be.",
        "Ask St. Joseph and St. Cajetan to pray for you. A short line is enough: \"St. Joseph, St. Cajetan, pray for me and for all who are looking for work.\"",
        "Read the day's Scripture passage.",
        "Do the day's step and write it in the notebook. A novena day with no action written beside it is only half prayed.",
        "Go to Mass on Sunday and, if you can, once during the week. Offer the search at the offertory.",
      ],
    },
    {
      id: "saints",
      heading: "The saints to invoke besides St. Joseph",
      paragraphs: [
        "St. Joseph is the natural patron of anyone looking for work, and the Church honors him as St. Joseph the Worker on May 1. Our [[/blog/patron-saint-of-workers/|patron saint of workers]] page explains why. But other saints know this road too.",
      ],
      table: {
        caption: "Saints to ask for help in a job search",
        headers: ["Saint", "Why invoke him", "Feast"],
        rows: [
          ["St. Cajetan (1480–1547)", "A priest of Vicenza who gave up wealth and position, co-founded the Theatines and in Naples helped establish a charitable lending house to protect the poor from usurers. Widely invoked as patron of the unemployed; in Buenos Aires, crowds visit his shrine in Liniers every August 7 to ask for \"bread and work.\"", "August 7"],
          ["St. Joseph the Worker", "A craftsman who supported his family with his hands and had to start over in Egypt. For a Joseph-centered novena, see the [[/blog/st-joseph-novena-for-employment/|St. Joseph novena for employment]].", "May 1 (and March 19)"],
          ["St. Paul the tentmaker", "He worked a trade so as not to burden the communities he served (Acts 18:3; 2 Thessalonians 3:7–9). A good patron if you take work below your training to keep going.", "June 29 (with St. Peter)"],
          ["St. Isidore the Farmer", "A twelfth-century day laborer near Madrid, canonized in 1622, whose holiness was formed in ordinary, hard, unremarkable work.", "May 15 (in the United States)"],
        ],
      },
    },
    {
      id: "rejection",
      heading: "When the rejections pile up",
      paragraphs: [
        "Most job searches include more silence and refusals than anyone expects. That is not a sign that God has forgotten you or that the novena \"didn't work.\" St. Paul describes being \"afflicted in every way, but not crushed; perplexed, but not driven to despair\" (" + `{{${CBO}2-corinthians/4/|2 Corinthians 4:8}}` + "). Saying that aloud is part of the prayer.",
        "Practical help is not a lack of faith. Ask your parish whether it has a job ministry or a St. Vincent de Paul conference; many dioceses run Catholic Charities employment services. Tell your friends specifically what you are looking for. If the stress is affecting your sleep, your marriage or your mood, the [[/blog/novena-for-anxiety-catholic/|novena for anxiety]] and the [[/blog/novena-of-abandonment/|novena of abandonment]] can sit alongside this one, and if money is running out, the [[/blog/novena-for-financial-help-catholic/|novena for financial help]] covers that need directly.",
      ],
      callout: {
        label: "Not a guarantee",
        text: "No novena obliges God to grant a particular job, salary or city, and treating the nine days as a formula that must produce an offer is what the Catechism calls superstition (CCC 2111). Pray for work, do the work of searching, and trust the Father who knows what you need (Matthew 6:32).",
      },
    },
    {
      id: "when",
      heading: "When to begin",
      paragraphs: [
        "As soon as the need is real; there is no reason to wait. If you want to end on a feast, three dates fit well in 2027:",
      ],
      list: [
        "March 10–18, ending the day before the Solemnity of St. Joseph on Friday, March 19.",
        "April 22–30, ending the day before St. Joseph the Worker on Saturday, May 1.",
        "July 29 – August 6, ending the day before St. Cajetan's feast on Saturday, August 7.",
      ],
    },
    {
      id: "after",
      heading: "After you find work",
      paragraphs: [
        "Give thanks out loud, to God and to the people who helped. Many Catholics have a Mass offered in thanksgiving. Then remember the ones still looking: pass on a lead, read someone's résumé, pray this novena for a friend. The Church teaches that work is for the person and for the common good (CCC 2428); the first fruits of a new job can include helping someone else find one.",
        "Our pages on the [[/blog/dignity-of-work/|dignity of work]] and on [[/blog/catholic-prayer-for-job-and-work/|Catholic prayers for job and work]] can help you carry the new job into prayer too.",
      ],
    },
  ],
  prayerHeading: "A prayer for finding work",
  prayer: "Lord Jesus, you worked with your hands in Nazareth and you know the worth of honest labor. You see me standing in the square, waiting to be hired. Give me courage to keep searching, honesty in every application and interview, patience in the silence, and wisdom to recognize the work you are opening for me. Provide for those who depend on me. St. Joseph the Worker and St. Cajetan, pray for me and for everyone looking for work today. Amen.",
  related: [
    { href: "/blog/st-joseph-novena-for-employment/", label: "St. Joseph novena for employment" },
    { href: "/blog/novena-for-financial-help-catholic/", label: "Novena for financial help" },
    { href: "/blog/patron-saint-of-workers/", label: "Patron saint of workers" },
    { href: "/blog/dignity-of-work/", label: "The dignity of work in Catholic teaching" },
    { href: "/blog/catholic-prayer-for-job-and-work/", label: "Catholic prayers for job and work" },
    { href: "/blog/novena-of-abandonment/", label: "Novena of abandonment" },
    { href: "/blog/catholic-novena-calendar/", label: "Catholic novena calendar" },
  ],
  faqs: [
    { question: "Is there a Catholic novena for finding a job?", answer: "Yes. Catholics often pray nine days for work, usually invoking St. Joseph the Worker or St. Cajetan. Catholic Bible Online's Novena for Finding Employment has the daily prayers; this page adds an intention and a practical step for each day." },
    { question: "Who is the patron saint of the unemployed?", answer: "St. Cajetan (1480–1547), whose feast is August 7, is widely invoked as patron of the unemployed and of job seekers. St. Joseph the Worker is the patron of workers in general." },
    { question: "How is this different from the St. Joseph novena for employment?", answer: "That novena centers on St. Joseph and fits his feasts on March 19 and May 1. This one follows the stages of the job search, from résumé to offer, and invokes several saints. You can pray either, or one after the other." },
    { question: "Will the novena get me a job?", answer: "It asks God's help and opens you to his grace; it does not guarantee a particular result. Keep praying and keep searching." },
    { question: "Should I pray instead of applying?", answer: "No. The Church teaches that work is a duty as well as a right. Prayer carries the search; it does not replace it." },
    { question: "Is there a prayer before a job interview?", answer: "Yes. Day five of this novena is for interviews. A short one: \"Holy Spirit, give me peace, clear words and honesty. Bless the people I will meet. St. Joseph, pray for me.\"" },
    { question: "What if I am offered a job I don't really want?", answer: "Bring it to prayer and to someone you trust. Day eight is for discernment between options. Daily bread is a real good, and a smaller job can be a step rather than a defeat." },
    { question: "Can I pray it for my spouse or child?", answer: "Yes. Pray it in their name and offer practical help where they want it. The daily prayers on Catholic Bible Online work just as well prayed for someone else." },
  ],
};

export default guide;
