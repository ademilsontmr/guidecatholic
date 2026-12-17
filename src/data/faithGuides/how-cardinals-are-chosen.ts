import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NOVENA_POPE = "https://catholicbibleonline.com/novenas/pope/";
const VATICAN_NEWS_2026 = "https://www.vaticannews.va/en/pope/news/2026-12/pope-leo-xiv-announces-7-new-cardinals.html";

const guide: LiturgicalFeastGuide = {
  slug: "how-cardinals-are-chosen",
  title: "How Cardinals Are Chosen: The Consistory, the Red Hat, and Pope Leo XIV's New Cardinals (2027)",
  h1: "How Cardinals Are Chosen",
  description:
    "How the Pope chooses cardinals, what happens at a consistory, why cardinals wear red, the 120-elector rule, cardinals \"in pectore,\" and the seven new cardinals Pope Leo XIV will create on February 22, 2027.",
  keywords:
    "how are cardinals chosen, how is a cardinal chosen, what is a consistory, new cardinals 2027, pope leo new cardinals, pope leo xiv consistory, ronald hicks cardinal, what does a cardinal do, why do cardinals wear red, cardinal electors 120, cardinal in pectore, college of cardinals, cardinal bishop priest deacon, can a layman be a cardinal",
  readTime: "10 min",
  datePublished: "2026-12-17",
  crumb: "How Cardinals Are Chosen",
  category: "Catholic Doctrine",
  lede:
    "On December 13, 2026, at the Sunday Angelus, Pope Leo XIV read out seven names: the first cardinals of his pontificate, among them the Archbishop of New York. Every time a pope does this, the same questions come up. Who picks cardinals, and how? What happens at a consistory? Why red, and why does the number of voters matter? Here is how it works, and what is happening in February 2027.",
  answer: `Cardinals are chosen by the Pope alone. Canon law says he selects them freely from men who are at least priests and outstanding in doctrine, morals, piety and prudence; a priest who is not yet a bishop is normally ordained a bishop (canon 351). The Pope usually announces the names, often at a Sunday Angelus, and then creates them at a ceremony called a consistory, where each receives the red biretta, a ring and a title church in Rome. Only cardinals under 80 may vote for a new pope. Pope Leo XIV will create seven new cardinals on February 22, 2027, the Feast of the Chair of St. Peter; afterward the College will have 246 members, 122 of them electors ({{${VATICAN_NEWS_2026}|Vatican News}}).`,
  facts: [
    { label: "Who chooses", value: "The Pope, freely (canon 351)" },
    { label: "Requirement", value: "At least a priest; normally ordained a bishop" },
    { label: "Created at", value: "A consistory: red biretta, ring, title church" },
    { label: "Electors", value: "Cardinals under 80; norm of 120 (Universi Dominici Gregis 33)" },
    { label: "Next consistory", value: "February 22, 2027: seven new cardinals" },
    { label: "Form of address", value: "Your Eminence" },
  ],
  timelineHeading: "How the College of Cardinals took shape",
  timeline: [
    { when: "Early centuries", what: "The clergy of Rome help the Bishop of Rome: the priests of the main churches (tituli), the deacons who care for the poor in the city's districts, and the bishops of the dioceses around Rome. They are the ancestors of the three orders of cardinals." },
    { when: "1059", what: "Pope Nicholas II's decree In nomine Domini gives the cardinals, led by the cardinal bishops, the main role in electing the pope." },
    { when: "1586", what: "Pope Sixtus V fixes the College at 70 cardinals, a limit that holds until the twentieth century." },
    { when: "1917", what: "The first Code of Canon Law requires every cardinal to be at least a priest. The last cardinal who was never ordained a priest, Teodolfo Mertel, a deacon, had died in 1899." },
    { when: "1970–1975", what: "St. Paul VI rules that cardinals lose the right to vote at 80 (Ingravescentem aetatem, 1970) and caps the electors at 120 (Romano Pontifici Eligendo, 1975)." },
    { when: "1996", what: "St. John Paul II's constitution Universi Dominici Gregis confirms the 120-elector norm and sets today's rules for the conclave." },
    { when: "2025", what: "The conclave that elects Leo XIV has 133 voting cardinals, above the norm because recent popes created more electors." },
    { when: "Feb 22, 2027", what: "Pope Leo XIV's first creation of cardinals: seven new cardinals at the start of a four-day consistory." },
  ],
  sections: [
    {
      id: "what",
      heading: "What is a cardinal?",
      paragraphs: [
        "A cardinal is a member of the College of Cardinals, the body that advises the Pope and, when the papacy is vacant, elects his successor (canon 349). Being a cardinal is an office, not a higher degree of the sacrament of Holy Orders. Sacramentally, almost every cardinal is a bishop, like any other bishop; what he receives is a closer share in the Pope's care for the whole Church. For where cardinals fit among popes, bishops, priests and deacons, see the [[/blog/catholic-church-hierarchy/|Catholic Church hierarchy explained]].",
        `The word comes from the Latin cardo, \"hinge\": the clergy on whom the Church of Rome turned. The Pope's ministry rests on Christ's words to Peter, \"You are Peter, and upon this rock I will build my church\" ({{${CBO}matthew/16/|Matthew 16:18–19}}), and on his command to \"strengthen your brethren\" ({{${CBO}luke/22/|Luke 22:32}}). Cardinals exist to help the Pope carry that charge. They are sometimes called \"princes of the Church,\" an old courtly phrase that recent popes have discouraged.`,
      ],
    },
    {
      id: "orders",
      heading: "Cardinal bishops, cardinal priests, cardinal deacons",
      paragraphs: [
        "Every cardinal belongs to one of three orders, which preserve the shape of the early Roman clergy. They are ranks of precedence inside the College, not degrees of ordination: a \"cardinal deacon\" today is almost always a bishop.",
        "Each cardinal is also attached to a church in Rome, so that, at least symbolically, he belongs to the clergy of the Pope's own diocese. When he takes possession of it, his coat of arms is placed at the entrance, and he often celebrates Mass there with its parishioners.",
      ],
      table: {
        caption: "The three orders of cardinals (canon 350)",
        headers: ["Order", "Attached to", "Who usually belongs"],
        rows: [
          ["Cardinal bishops", "The suburbicarian sees around Rome (such as Ostia, Albano, Frascati, Porto–Santa Rufina); the Eastern patriarchs who are cardinals also rank here", "A small group of senior cardinals, often heads of Vatican offices; the Dean of the College holds the title of Ostia"],
          ["Cardinal priests", "A titular church (titulus) in Rome", "Most diocesan archbishops around the world"],
          ["Cardinal deacons", "A deaconry (diaconia), a church in Rome", "Most officials of the Roman Curia; after ten years a cardinal deacon may ask to become a cardinal priest"],
        ],
      },
    },
    {
      id: "how-chosen",
      heading: "How the Pope chooses cardinals",
      paragraphs: [
        "There is no election, nomination process or application. Canon 351 gives the Pope a free choice among men who are \"at least in the order of the presbyterate\" and \"especially outstanding in doctrine, morals, piety, and prudence in action.\" A priest chosen as cardinal must be ordained a bishop, though popes have often dispensed elderly priests, usually theologians honored late in life, who ask to remain priests.",
        "In practice, popes weigh several things. Archbishops of large or historic sees have often, though not automatically, received the red hat. Heads of the main Vatican dicasteries are usually cardinals. Recent popes have also chosen pastors from places that never had a cardinal, to make the College reflect the universal Church, and a few elderly churchmen over 80 as a personal honor; those can never vote.",
      ],
      callout: {
        label: "No automatic red hats",
        text: "No diocese anywhere has a right to a cardinal. Even the Archbishop of New York, Paris or Westminster becomes a cardinal only if the Pope decides so, and sometimes years after taking office.",
      },
    },
    {
      id: "consistory",
      heading: "What happens at a consistory",
      paragraphs: [
        "A consistory is a meeting of the cardinals with the Pope. Some are extraordinary consistories, where the Pope consults the whole College on questions facing the Church; some are ordinary consistories for business such as approving canonizations. New cardinals are created at an ordinary public consistory, usually in St. Peter's Basilica.",
        "The Pope first announces the names, often at the Angelus or the Regina Caeli on a Sunday, with a date some weeks away. Until that date the men are cardinals-elect (or cardinals-designate). At the consistory, the rite follows a set pattern:",
      ],
      list: [
        "The Pope reads the formula creating the new cardinals and proclaims their names; from that moment they are cardinals (canon 351 §2).",
        "The new cardinals profess the faith and take an oath of fidelity and obedience to the Pope and his successors.",
        "One by one they kneel before the Pope, who places the scarlet biretta on their heads. The color, the rite explains, is a sign that a cardinal must be ready to act with courage \"even to the shedding of blood\" for the faith, the peace of God's people and the freedom of the Church.",
        "The Pope gives each the cardinal's ring and assigns him his title or deaconry in Rome, with a document called a bull.",
        "The Pope exchanges the sign of peace with each new cardinal, and so do the other cardinals present. Afterward the new cardinals receive visitors at the Vatican, the so-called courtesy visits, often with large groups of pilgrims from home.",
      ],
    },
    {
      id: "red",
      heading: "Why cardinals wear red",
      paragraphs: [
        "Cardinals wear scarlet: the zucchetto (skullcap), biretta, sash and choir cassock. The red stands for readiness to give one's life for Christ and the Church, the same color the Church uses for martyrs. For centuries a newly created cardinal also received the galero, a wide-brimmed red hat with tassels, which is why people still speak of \"getting the red hat.\" The galero is no longer conferred, but it still appears above every cardinal's coat of arms, with fifteen tassels on each side.",
        "For the biretta, the zucchetto and the other headgear of popes, bishops and priests, see our guide to [[/blog/catholic-clergy-hats/|Catholic clergy hats]].",
      ],
    },
    {
      id: "electors",
      heading: "Electors, non-electors and the 120 rule",
      paragraphs: [
        "Since St. Paul VI's reform of 1970, cardinals lose the right to vote in a conclave when they turn 80 (more exactly, those who have reached 80 before the day the Holy See falls vacant cannot vote). They remain cardinals, keep their rank and may take part in the general meetings before a conclave, but they do not enter the Sistine Chapel to vote.",
        "Paul VI also set a maximum of 120 electors, and St. John Paul II confirmed it in Universi Dominici Gregis (n. 33). Popes have nevertheless gone above it, since the norm is a papal law that the Pope himself can set aside: John Paul II did so, and Pope Francis created enough electors that 133 cardinals voted in the conclave of May 2025 that elected [[/blog/pope-leo-xiv/|Leo XIV]]. The number of electors falls on its own as cardinals reach 80.",
        "The whole College, electors and non-electors together, usually numbers between 200 and 250. The Vatican publishes the exact figures after each consistory and as cardinals turn 80 or die.",
      ],
    },
    {
      id: "in-pectore",
      heading: "Cardinals \"in pectore\": the secret cardinals",
      paragraphs: [
        "A pope may create a cardinal without publishing his name: the cardinal is then reserved in pectore, \"in the heart.\" This has been used to protect churchmen in countries where the Church is persecuted. A cardinal in pectore has none of the rights or duties of a cardinal until his name is published, but once it is, his precedence counts from the day he was reserved (canon 351 §3). If the Pope dies without revealing the name, the appointment lapses.",
        "The best-known modern case is Bishop Ignatius Kung Pin-Mei of Shanghai, imprisoned for decades in China, whom St. John Paul II reserved in pectore in 1979 and named publicly only in 1991.",
      ],
    },
    {
      id: "what-they-do",
      heading: "What cardinals actually do",
      list: [
        "Advise the Pope together, when he gathers them in consistory, and individually, when he asks.",
        "Lead dioceses: most cardinals are archbishops of major sees around the world.",
        "Run the Roman Curia: the prefects of the main dicasteries are usually cardinals, and cardinals sit as members of the Vatican's offices.",
        "Govern the Church in the ordinary affairs of the interregnum, when the papacy is vacant, without changing anything that belongs only to the Pope.",
        "Elect the Pope in a conclave, if they are under 80, by a two-thirds majority.",
      ],
      paragraphs: [
        "A cardinal has no authority over another bishop's diocese simply because he is a cardinal. His governing power comes from the office he holds, as archbishop, prefect or legate. To see how one of the electors became pope in 2025, read about [[/blog/pope-leo-xiv/|Pope Leo XIV]], whom Pope Francis had created a cardinal in 2023; for all who came before him, see the [[/blog/list-of-all-popes-catholic-complete-guide/|complete list of popes]].",
      ],
    },
    {
      id: "leo-2027",
      heading: "Pope Leo XIV's consistory of February 22, 2027",
      paragraphs: [
        `At the Angelus on Sunday, December 13, 2026, Pope Leo XIV announced that he will create seven new cardinals on Monday, February 22, 2027, the Feast of the Chair of St. Peter, on the first day of a four-day consistory of the College (February 22–25). It will be the third consistory of his pontificate, but the first in which he creates cardinals. All seven are archbishops ({{${VATICAN_NEWS_2026}|Vatican News, December 13, 2026}}).`,
      ],
      table: {
        caption: "The seven cardinals-elect announced on December 13, 2026",
        headers: ["Cardinal-elect", "Office", "Country"],
        rows: [
          ["Filippo Iannone, O.Carm.", "Prefect of the Dicastery for Bishops; President of the Pontifical Commission for Latin America", "Italy (Roman Curia)"],
          ["Laurent Ulrich", "Archbishop of Paris (since 2022)", "France"],
          ["José Manuel Imbamba", "Archbishop of Saurimo; President of the Bishops' Conference of Angola and São Tomé and Príncipe", "Angola"],
          ["Richard Moth", "Archbishop of Westminster; President of the Bishops' Conference of England and Wales", "England"],
          ["Dražen Kutleša", "Archbishop of Zagreb (since 2023); President of the Croatian Bishops' Conference", "Croatia"],
          ["Ronald Hicks", "Archbishop of New York (installed February 6, 2026), formerly Bishop of Joliet, Illinois", "United States"],
          ["Tesfaye Tadesse Gebresilasie, M.C.C.I.", "Archbishop of Addis Ababa; head of the Ethiopian Catholic Church; former Superior General of the Comboni Missionaries", "Ethiopia"],
        ],
      },
      callout: {
        label: "The College after February 22, 2027",
        text: "According to Vatican News, the College will then have 246 cardinals: 122 electors and 124 non-electors, two electors above the norm of 120. Eleven of the electors will turn 80 during 2027 and lose the vote. Figures change as cardinals age, so check the Vatican's latest numbers for any later date.",
      },
    },
    {
      id: "pray",
      heading: "Praying for the Pope and the new cardinals",
      paragraphs: [
        "When he announced the names, the Pope asked the faithful to pray for the new cardinals, entrusting them to Mary, Mother of the Church. There is a natural way to do it in 2027: the Novena for the Pope runs for the nine days before the Feast of the Chair of St. Peter, ending on the eve of the consistory.",
      ],
      callout: {
        label: "Pray the Novena for the Pope",
        text: `The {{${CBO_NOVENA_POPE}|Novena for the Pope on Catholic Bible Online}} runs from Saturday, February 13, to Sunday, February 21, 2027, following St. Peter through Scripture day by day, with a reflection and a prayer for each day. Read the promise to Peter in {{${CBO}matthew/16/|Matthew 16}} and his commission in {{${CBO}john/21/|John 21:15–17}}.`,
      },
    },
  ],
  prayerHeading: "A prayer for the Pope and the cardinals",
  prayer:
    "Lord Jesus Christ, you built your Church on Peter and asked him to strengthen his brothers. Keep our Holy Father, Pope Leo, in your grace, and give him wise and faithful counselors. Bless the cardinals, especially those about to be created: make them ready to serve you with courage, even to the shedding of blood, and to love your Church above every honor. Through the prayers of Mary, Mother of the Church, keep us one in faith and charity. Amen.",
  related: [
    { href: "/blog/catholic-church-hierarchy/", label: "The Catholic Church hierarchy explained" },
    { href: "/blog/pope-leo-xiv/", label: "Pope Leo XIV: life and pontificate" },
    { href: "/blog/catholic-clergy-hats/", label: "Catholic clergy hats: biretta, zucchetto and mitre" },
    { href: "/blog/list-of-all-popes-catholic-complete-guide/", label: "The complete list of popes" },
    { href: "/blog/pope-christmas-mass/", label: "The Pope's Christmas Mass" },
    { href: "/blog/catholic-church-history/", label: "A short history of the Catholic Church" },
  ],
  faqs: [
    {
      question: "How are cardinals chosen?",
      answer:
        "The Pope chooses them freely. Canon 351 requires that a cardinal be at least a priest and outstanding in doctrine, morals, piety and prudence; a priest who is not a bishop is normally ordained one. The Pope announces the names and creates the new cardinals at a consistory.",
    },
    {
      question: "When will Pope Leo XIV's new cardinals be created?",
      answer:
        "On Monday, February 22, 2027, the Feast of the Chair of St. Peter, at the start of a consistory that runs through February 25. The Pope announced the seven names at the Angelus on December 13, 2026.",
    },
    {
      question: "Is Archbishop Ronald Hicks becoming a cardinal?",
      answer:
        "Yes. Ronald Hicks, Archbishop of New York since February 2026 and formerly Bishop of Joliet, Illinois, is one of the seven cardinals-elect Pope Leo XIV announced on December 13, 2026. He will be created a cardinal on February 22, 2027.",
    },
    {
      question: "What is a consistory?",
      answer:
        "A meeting of the cardinals with the Pope. At an ordinary public consistory the Pope creates new cardinals, giving each the red biretta, a ring and a church in Rome. At an extraordinary consistory he consults the whole College on important questions.",
    },
    {
      question: "Why do cardinals wear red?",
      answer:
        "Red signifies their readiness to defend the faith and the Church even to the shedding of their blood. It is the color of martyrs, and the words of the rite say so when the Pope places the scarlet biretta on each new cardinal.",
    },
    {
      question: "How many cardinals are there?",
      answer:
        "The College usually has between 200 and 250 members. After the consistory of February 22, 2027, it will have 246, of whom 122 will be electors under 80, according to Vatican News. The number changes as cardinals turn 80 or die.",
    },
    {
      question: "Can a layman be a cardinal?",
      answer:
        "Not today. Since the 1917 Code of Canon Law a cardinal must be at least a priest, and the current Code adds that he is normally ordained a bishop. In earlier centuries some cardinals were deacons or in minor orders; the last who was never a priest, Teodolfo Mertel, died in 1899.",
    },
    {
      question: "What does \"in pectore\" mean?",
      answer:
        "\"In the heart.\" A pope may create a cardinal secretly, without publishing his name, usually to protect him from persecution. He becomes a cardinal with rights and duties only when the name is published; if the pope dies first, the appointment lapses.",
    },
    {
      question: "Can cardinals over 80 vote for the Pope?",
      answer:
        "No. Cardinals who have turned 80 before the Holy See falls vacant cannot vote in the conclave, a rule set by St. Paul VI in 1970. They remain cardinals and may join the meetings that precede the conclave.",
    },
  ],
};

export default guide;
