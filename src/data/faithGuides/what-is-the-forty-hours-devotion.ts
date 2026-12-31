import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NOVENA = "https://catholicbibleonline.com/novenas/eucharistic-adoration/";
const ENCYCLOPEDIA = "https://www.newadvent.org/cathen/06151a.htm";
const CHRC = "https://chrc-phila.org/forty-hours-devotion";
const PARISH = "https://desalesphilly.com/an-explanation-of-forty-hours-the-annual-eucharistic-devotion";
const CATECHISM = "https://www.vatican.va/archive/ENG0015/__P41.HTM";
const CATECHISM_INDULGENCE = "https://www.vatican.va/archive/ENG0015/__P4G.HTM";
const CANON = "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html";
const RITE = "https://www.ewtn.com/catholicism/library/eucharistiae-sacramentum-28947";
const REDEMPTIONIS =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20040423_redemptionis-sacramentum_en.html";
const DOMINICAE =
  "https://www.vatican.va/content/john-paul-ii/en/letters/1980/documents/hf_jp-ii_let_19800224_dominicae-cenae.html";
const ENCHIRIDION =
  "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html";
const PENITENTIARY =
  "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_pro_20000129_indulgence_en.html";
const NEUMANN_DAY = "https://www.catholicculture.org/culture/liturgicalyear/calendar/day.cfm?date=2027-01-05";

const guide: LiturgicalFeastGuide = {
  slug: "what-is-the-forty-hours-devotion",
  title: "What Is the Forty Hours Devotion? History and How to Pray",
  h1: "What Is the Forty Hours Devotion, and How Do You Take Part?",
  description:
    "The Forty Hours Devotion is a long period of Eucharistic adoration in a parish. Its history from Milan to St. John Neumann, what happens and how to pray it.",
  keywords:
    "forty hours devotion, what is forty hours devotion, 40 hours devotion catholic, quarant ore, st john neumann forty hours, why forty hours adoration, forty hours indulgence, annual solemn exposition",
  readTime: "8 min",
  datePublished: "2026-12-31",
  crumb: "The Forty Hours Devotion",
  category: "Prayers & Devotions",
  lede:
    "A parish bulletin announces Forty Hours, and newer members wonder whether they are expected to stay up for two nights. They are not. You may come for a quarter of an hour or for a whole afternoon, and Jesus in the Blessed Sacrament is the reason for coming.",
  answer:
    "The Forty Hours Devotion is a time of prayer lasting about forty hours before the Blessed Sacrament exposed on the altar. It began in northern Italy in the sixteenth century, recalls the time Christ's body lay in the tomb, and was organized in the Diocese of Philadelphia by St. John Neumann in 1853. Today many parishes keep it as their yearly time of solemn adoration.",
  facts: [
    { label: "Other name", value: "Quarant'Ore, Italian for forty hours" },
    { label: "Why forty", value: "The time Christ's body rested in the tomb" },
    { label: "In the United States", value: "First diocesan observance: Philadelphia, May 26, 1853" },
    { label: "Obligation", value: "None. It is a devotion, and you may come for any length of time" },
  ],
  timelineHeading: "From Milan to Philadelphia",
  timeline: [
    { when: "1537", what: "A chronicler in Milan describes as a new thing the exposing of the Blessed Sacrament in one church after another." },
    { when: "1592", what: "Pope Clement VIII orders an unbroken round of the Forty Hours in the churches of Rome." },
    { when: "1731", what: "Pope Clement XII issues detailed instructions for the devotion as it was then celebrated." },
    { when: "1853", what: "St. John Neumann begins the diocesan schedule in Philadelphia." },
    { when: "1866", what: "The Plenary Council of Baltimore approves it for all dioceses of the United States." },
  ],
  sections: [
    {
      id: "what-it-is",
      heading: "What is the Forty Hours Devotion?",
      paragraphs: [
        `It is continuous prayer before the Eucharist, which is placed where everyone can see it, usually in a monstrance (a vessel with a small window for the Host). The old {{${ENCYCLOPEDIA}|Catholic Encyclopedia}} describes the traditional form: a solemn Mass and a procession to begin, another Mass and procession to close, and the Litany of the Saints chanted at both. In some places the devotion passed from church to church, so that one parish began as its neighbor finished.`,
        `The number was never kept with a stopwatch. The same article says that the closing Mass was generally sung two mornings after the opening one. Today a parish may spread the hours over three days, and the {{${RITE}|Church's rite for exposition}} (no. 88) allows the Blessed Sacrament to be returned to the tabernacle at announced hours when there are not enough people to keep watch without a break.`,
        `St. John Paul II named it among the forms of devotion to the Eucharist: {{${DOMINICAE}|Dominicae Cenae}}, no. 3, speaks of periods of exposition that are short, prolonged and "annual (Forty Hours)". If you have only ever stopped in at a weekly chapel, this is the larger, festive version, when a whole parish is invited at once. For the ordinary visit, see our guide to [[/blog/how-to-do-a-holy-hour/|making a holy hour]].`,
      ],
    },
    {
      id: "why-adore",
      heading: "Why Catholics adore the Eucharist: what the Church teaches",
      paragraphs: [
        `The devotion rests on a doctrine. The Church teaches that in the Eucharist "the body and blood, together with the soul and divinity, of our Lord Jesus Christ and, therefore, the whole Christ is truly, really, and substantially contained" ({{${CATECHISM}|Catechism, no. 1374}}, quoting the Council of Trent). This is defined faith. The presence begins at the consecration and lasts as long as the appearances of bread and wine remain (no. 1377).`,
        `That is why adoration does not stop when Mass ends. The Catechism says that the Church has always offered to this sacrament the worship of adoration, "not only during Mass, but also outside of it" (no. 1378), and it lists exposing the Host to the veneration of the faithful and carrying it in procession. The tabernacle was first meant for taking Communion to the sick. As faith in the real presence deepened, the Church saw the value of praying in silence beside it (no. 1379).`,
        `The adoration leads back to the altar. The {{${RITE}|rite of exposition}} (no. 82) says that seeing the Sacrament invites us to the union with Christ that reaches its height in Communion, and that nothing in the arrangement should obscure its link with the Mass. Jesus said, "I am the living bread which came down from heaven" ({{${CBO}john/6/|John 6:51}}). He gave himself to be eaten, and those who kneel before him for an hour are preparing to receive him better. Our [[/blog/complete-guide-to-the-eucharist/|guide to the Eucharist]] goes further into this teaching.`,
      ],
      callout: {
        label: "A line to take with you",
        text: "The Catechism, at no. 1380, quotes St. John Paul II, who says that Jesus awaits us in this sacrament of love and ends with the words \"Let our adoration never cease.\"",
      },
    },
    {
      id: "why-forty",
      heading: "Why forty hours?",
      paragraphs: [
        `The most likely reason is the tomb. The {{${ENCYCLOPEDIA}|Catholic Encyclopedia}} says the period was probably chosen because it is about the length of time the body of Christ lay buried, from Good Friday afternoon to Easter morning. St. Charles Borromeo, the great archbishop of Milan, spoke of the practice as very old and connected it with those hours, when the disciples watched and waited.`,
        `In the thirteenth or fourteenth century some churches began to keep the Eucharist with special honor in an "Easter Sepulchre" during the last days of Holy Week. In some places, such as Zara in Dalmatia, this was called the prayer of the forty hours. Later, Christians carried that vigil over to other times of the year, especially times of danger.`,
        `Another scene belongs to these hours. In Gethsemane Jesus found his friends asleep and asked Peter, "Could you not watch one hour with me?" ({{${CBO}matthew/26/|Matthew 26:40}}). Many Catholics take that question to adoration and answer it with an hour of their own.`,
      ],
    },
    {
      id: "history",
      heading: "Where the devotion began: Milan and Rome",
      paragraphs: [
        `Its exact origin is unclear, and historians disagree about the founder. A chronicler of Milan, writing at the time, describes as a novelty that began there in May 1537 the custom of exposing the Blessed Sacrament in one church after another. The {{${ENCYCLOPEDIA}|Catholic Encyclopedia}} judges that the evidence on the whole favors a Capuchin, Father Joseph of Fermo, as the first to organize that rotation, and records other candidates, among them St. Anthony Maria Zaccaria.`,
        "Its first purpose was to beg God's mercy in a frightening time. Pope Paul III, granting an indulgence for the practice in Milan less than two years later, wrote of prayers offered day and night, the faithful relieving one another, against the offenses of Christians and the Turkish advance.",
        `In Rome, St. Philip Neri had introduced this or a similar exposition for a confraternity before 1550. Then on November 25, 1592, Pope Clement VIII published the constitution Graves et diuturnae, which set up an unbroken course of prayer through the churches of the city, "at every hour of the day and night, the whole year round". He asked the people to pray for peace among Christian rulers and for France, then torn by war. In 1731 Clement XII added minute rules for the devotion as it was then celebrated, known as the Clementine Instruction ({{${ENCYCLOPEDIA}|history of the devotion}}).`,
      ],
    },
    {
      id: "st-john-neumann",
      heading: "St. John Neumann and the Forty Hours in America",
      paragraphs: [
        `St. John Neumann was the fourth bishop of Philadelphia and a Redemptorist, a member of the order founded by St. Alphonsus Liguori, for whom this devotion was a favorite. Some parishes had held the Forty Hours before, but the diocese had no common plan. When Neumann raised the idea, many priests feared that the Sacrament would be insulted. Anti-Catholic rioters had destroyed two Philadelphia churches in 1844 ({{${CHRC}|Catholic Historical Research Center}}).`,
        `A story kept in parish history says that Neumann fell asleep at his desk, that his candle burned some papers without destroying the writing, and that he understood this as God telling him not to fear. You are free to take or leave that account, which is no part of the faith. What is certain is that he went ahead. The diocese took up the plan in April 1853, and the first celebration opened on May 26, the feast of Corpus Christi, at St. Philip Neri Church ({{${CHRC}|archdiocesan archives}}).`,
        `No disturbance followed. A year later Neumann wrote to his sister about the Forty Hours at St. Paul's church nearby: it was always crowded, fourteen priests heard confessions and about three thousand people received Communion ({{${PARISH}|an account published by a Philadelphia parish}}). Other dioceses copied the schedule, and in 1866 the bishops at Baltimore approved the devotion for all dioceses in the United States. The Church in the United States keeps his memorial on January 5, which in 2027 is a Tuesday ({{${NEUMANN_DAY}|liturgical calendar}}). There is more about the saint, with a prayer, on our page for [[/blog/st-john-neumann-prayer-catholic-guide/|St. John Neumann]].`,
      ],
    },
    {
      id: "what-happens",
      heading: "What happens at Forty Hours today?",
      paragraphs: [
        `Each parish sets its own schedule, so read the bulletin. The {{${CANON}|Code of Canon Law}}, canon 942, recommends that churches where the Eucharist is reserved hold a solemn exposition once a year for a suitable time, even if not continuous, so that the community may meditate on the mystery and adore it. It is to be held only if a fitting number of people can be expected. The Forty Hours is a well-loved way of following that advice.`,
        "These are the rules you are likely to see at work:",
      ],
      table: {
        caption: "Norms for exposition of the Blessed Sacrament",
        headers: ["What you may notice", "The norm", "Source"],
        rows: [
          ["Candles and incense around the monstrance", "Four to six candles are lit, as at Mass, and incense is used", `{{${RITE}|Rite of exposition}}, no. 85`],
          ["People kneeling on one knee", "Genuflection before the Sacrament, exposed or in the tabernacle, is on one knee", "Rite of exposition, no. 84"],
          ["Someone always in the pews", "The exposed Sacrament is never left unattended, even briefly", `{{${REDEMPTIONIS}|Redemptionis Sacramentum}}, no. 138`],
          ["A pause for Mass", "Mass is not celebrated in the same area while the Sacrament is exposed, so exposition is interrupted", "Canon 941; Rite of exposition, no. 83"],
          ["A priest or deacon giving the blessing", "The minister of Eucharistic Benediction is a priest or deacon", "Canon 943"],
        ],
      },
    },
    {
      id: "how-to-pray",
      heading: "How to pray during the Forty Hours Devotion",
      paragraphs: [
        "Choose your time in advance and, if the parish has a sign-up sheet, put your name on it, because the people who take the early morning hours make the rest possible. Then keep it simple:",
      ],
      list: [
        "Genuflect when you come in, and give yourself a minute of silence before opening any book.",
        `Read slowly one passage, such as {{${CBO}john/6/|John 6}} or the agony in the garden, and stop at the sentence that holds you.`,
        "Thank God for particular things from the past week.",
        "Name the people you are praying for: the sick, the dead, your family, your parish and its priests.",
        `Use the {{${CBO_NOVENA}|nine days of adoration prayers at Catholic Bible Online}}, which you can pray at any time of year, taking one day for your visit.`,
        "Stay a few minutes more without saying anything.",
      ],
      callout: {
        label: "If you cannot get there",
        text: "Visit a tabernacle on your way home, or pray at the same hour from your sickbed. Our guide to finding [[/blog/eucharistic-adoration-near-me/|adoration near you]] can help on other weeks.",
      },
    },
    {
      id: "indulgence",
      heading: "Is there an indulgence for Forty Hours adoration?",
      paragraphs: [
        `Yes, under the general grant for adoration. The {{${ENCHIRIDION}|Enchiridion of Indulgences}} (grant 7) gives a plenary indulgence to the faithful who visit the Blessed Sacrament to adore it for at least half an hour. A shorter visit carries a partial one. You do not need a special Forty Hours decree for this.`,
        `An indulgence does not forgive sin. The Catechism calls it a remission before God of the temporal punishment for sins whose guilt is already forgiven ({{${CATECHISM_INDULGENCE}|no. 1471}}). For a plenary indulgence you need to be in the state of grace, to be detached from all sin, even venial, to go to sacramental confession, to receive Communion and to pray for the Pope's intentions. Confession and Communion may fall within several days (about 20) of the visit, and one Our Father and one Hail Mary are suggested for the Pope ({{${PENITENTIARY}|Apostolic Penitentiary}}).`,
        `The days of Forty Hours are a good time for confession in any case. Our [[/blog/examination-of-conscience-before-confession/|examination of conscience]] will help you prepare, and the [[/blog/plenary-indulgence-guide/|guide to plenary indulgences]] explains the conditions one by one.`,
      ],
    },
  ],
  prayerHeading: "A short prayer before the Blessed Sacrament",
  prayer:
    "Lord Jesus, I believe that you are here. I have brought you my tiredness and my distractions, because they are what I have today. Keep me awake with you for this little while. Have mercy on the people I love, on those who have died and on those who do not yet know you. Give peace where there is war. Let me receive you worthily at your altar, and send me home kinder than I came. Amen.",
  related: [
    { href: "/blog/eucharistic-adoration/", label: "Eucharistic adoration: time with Jesus" },
    { href: "/blog/how-to-do-a-holy-hour/", label: "How to make a holy hour" },
    { href: "/blog/corpus-christi-catholic/", label: "Corpus Christi, the feast of the Body and Blood of Christ" },
    { href: "/blog/st-john-neumann-prayer-catholic-guide/", label: "St. John Neumann: life and prayer" },
    { href: CBO_NOVENA, label: "Eucharistic adoration novena on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "Do I have to stay for all forty hours?",
      answer:
        "No. It is a devotion, with no obligation. People take turns, so that someone is always present while the Sacrament is exposed. Come for as long as you can, even a short visit.",
    },
    {
      question: "What does Quarant'Ore mean?",
      answer:
        "It is the Italian name of the devotion and means forty hours. The practice took shape in northern Italy in the sixteenth century, and the name traveled with it.",
    },
    {
      question: "How often does a parish hold Forty Hours?",
      answer:
        "Usually once a year. Canon 942 recommends an annual solemn exposition of the Blessed Sacrament, and many parishes keep it in this form. It is a recommendation, so not every parish holds one.",
    },
    {
      question: "Can children come to Forty Hours?",
      answer:
        "Yes. A few quiet minutes are enough for a small child. Show them how to genuflect, tell them in simple words who is there, and leave before they are worn out.",
    },
    {
      question: "Is adoration the same as Mass?",
      answer:
        "No. At Mass the sacrifice of Christ is offered and the bread and wine are consecrated. In adoration we worship Christ present in the Host consecrated at Mass. The Church asks that exposition always show this link.",
    },
  ],
};

export default guide;

/* FACTS
[
 {
  "claim": "It began in northern Italy in the sixteenth century, recalls the time Christ's body lay in the tomb, and was organized in the Diocese of Philadelphia by St. John Neumann in 1853.",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "The devotion began in Milan, Italy, in memory of the forty hours that the Sacred Body of Jesus laid in the tomb.",
  "scope": "not about a rule"
 },
 {
  "claim": "It began in northern Italy in the sixteenth century, recalls the time Christ's body lay in the tomb, and was organized in the Diocese of Philadelphia by St. John Neumann in 1853.",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "This was done at the Fourth Diocesan Council, held on April 20",
  "scope": "one place"
 },
 {
  "claim": "Pope Clement VIII orders an unbroken round of the Forty Hours in the churches of Rome.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "the Constitution \"Graves et diuturnae\" of Pope Clement VIII , 25 Nov., 1592.",
  "scope": "one place"
 },
 {
  "claim": "Pope Clement XII issues detailed instructions for the devotion as it was then celebrated.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "Pope Clement XII , in 1731, issued a very minute code of instructions",
  "scope": "not about a rule"
 },
 {
  "claim": "The old Catholic Encyclopedia describes the traditional form: a solemn Mass and a procession to begin, another Mass and procession to close, and the Litany of the Saints chanted at both.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "both these Masses are accompanied by a procession of the Blessed Sacrament and by the chanting of the litanies of the saints",
  "scope": "former calendar"
 },
 {
  "claim": "The same article says that the closing Mass was generally sung two mornings after the opening one.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "the Mass of Deposition is generally sung, at about the same hour of the morning, two days after the Mass of Exposition",
  "scope": "former calendar"
 },
 {
  "claim": "Today a parish may spread the hours over three days, and the Church's rite for exposition (no. 88) allows the Blessed Sacrament to be returned to the tabernacle at announced hours when there are not enough people to keep watch without a break.",
  "source": "https://www.ewtn.com/catholicism/library/eucharistiae-sacramentum-28947",
  "evidence": "88. Where there cannot be uninterrupted exposition because there is not a sufficient number of worshipers, it is permissible to replace the blessed sacrament in the tabernacle",
  "scope": "universal Church"
 },
 {
  "claim": "St. John Paul II named it among the forms of devotion to the Eucharist: Dominicae Cenae, no. 3, speaks of periods of exposition that are short, prolonged and \"annual (Forty Hours)\".",
  "source": "https://www.vatican.va/content/john-paul-ii/en/letters/1980/documents/hf_jp-ii_let_19800224_dominicae-cenae.html",
  "evidence": "periods of exposition-short, prolonged and annual (Forty Hours)",
  "scope": "universal Church"
 },
 {
  "claim": "The Church teaches that in the Eucharist \"the body and blood, together with the soul and divinity, of our Lord Jesus Christ and, therefore, the whole Christ is truly, really, and substantially contained\" (Catechism, no. 1374, quoting the Council of Trent).",
  "source": "https://www.vatican.va/archive/ENG0015/__P41.HTM",
  "evidence": "1374 The mode of Christ's presence under the Eucharistic species is unique.",
  "scope": "universal Church"
 },
 {
  "claim": "This is defined faith.",
  "source": "https://www.vatican.va/archive/ENG0015/__P41.HTM",
  "evidence": "The Council of Trent summarizes the Catholic faith by declaring",
  "scope": "universal Church"
 },
 {
  "claim": "The presence begins at the consecration and lasts as long as the appearances of bread and wine remain (no. 1377).",
  "source": "https://www.vatican.va/archive/ENG0015/__P41.HTM",
  "evidence": "1377 The Eucharistic presence of Christ begins at the moment of the consecration and endures as long as the Eucharistic species subsist.",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that the Church has always offered to this sacrament the worship of adoration, \"not only during Mass, but also outside of it\" (no. 1378), and it lists exposing the Host to the veneration of the faithful and carrying it in procession.",
  "source": "https://www.vatican.va/archive/ENG0015/__P41.HTM",
  "evidence": "1378 Worship of the Eucharist. In the liturgy of the Mass we express our faith",
  "scope": "universal Church"
 },
 {
  "claim": "As faith in the real presence deepened, the Church saw the value of praying in silence beside it (no. 1379).",
  "source": "https://www.vatican.va/archive/ENG0015/__P41.HTM",
  "evidence": "1379 The tabernacle was first intended for the reservation of the Eucharist in a worthy place",
  "scope": "universal Church"
 },
 {
  "claim": "The rite of exposition (no. 82) says that seeing the Sacrament invites us to the union with Christ that reaches its height in Communion, and that nothing in the arrangement should obscure its link with the Mass.",
  "source": "https://www.ewtn.com/catholicism/library/eucharistiae-sacramentum-28947",
  "evidence": "82. Exposition of the holy eucharist, either in a ciborium or in a monstrance, leads us to acknowledge Christ's marvelous presence",
  "scope": "universal Church"
 },
 {
  "claim": "The Church asks that exposition always show this link.",
  "source": "https://www.ewtn.com/catholicism/library/eucharistiae-sacramentum-28947",
  "evidence": "In such exposition care must be taken that everything clearly brings out the meaning of eucharistic worship in its correlation with the Mass.",
  "scope": "universal Church"
 },
 {
  "claim": "Jesus said, \"I am the living bread which came down from heaven\" (John 6:51).",
  "source": "https://catholicbibleonline.com/bible/john/6/",
  "evidence": "I am the living bread which came down from heaven",
  "scope": "not about a rule"
 },
 {
  "claim": "The Catechism, at no. 1380, quotes St. John Paul II, who says that Jesus awaits us in this sacrament of love and ends with the words \"Let our adoration never cease.\"",
  "source": "https://www.vatican.va/archive/ENG0015/__P41.HTM",
  "evidence": "1380 It is highly fitting that Christ should have wanted to remain present to his Church in this unique way.",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism, at no. 1380, quotes St. John Paul II, who says that Jesus awaits us in this sacrament of love and ends with the words \"Let our adoration never cease.\"",
  "source": "https://www.vatican.va/archive/ENG0015/__P41.HTM",
  "evidence": "Let our adoration never cease.",
  "scope": "universal Church"
 },
 {
  "claim": "The Catholic Encyclopedia says the period was probably chosen because it is about the length of time the body of Christ lay buried, from Good Friday afternoon to Easter morning.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "this was about the length of time that the Body of Christ remained in the tomb",
  "scope": "not about a rule"
 },
 {
  "claim": "St. Charles Borromeo, the great archbishop of Milan, spoke of the practice as very old and connected it with those hours, when the disciples watched and waited.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "St. Charles Borromeo speaks as if this practice of praying for forty hours was of very ancient date",
  "scope": "not about a rule"
 },
 {
  "claim": "In the thirteenth or fourteenth century some churches began to keep the Eucharist with special honor in an \"Easter Sepulchre\" during the last days of Holy Week.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "The practice of reserving the Blessed Sacrament with some solemnity in the Easter Sepulchre began in the thirteenth or fourteenth century",
  "scope": "one place"
 },
 {
  "claim": "In some places, such as Zara in Dalmatia, this was called the prayer of the forty hours.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "at Zara in Dalmatia , to have been popularly known as the \"Prayer [or Supplication] of the Forty Hours\".",
  "scope": "one place"
 },
 {
  "claim": "A chronicler of Milan, writing at the time, describes as a novelty that began there in May 1537 the custom of exposing the Blessed Sacrament in one church after another.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "the custom of exposing the Blessed Sacrament in one church after another as a novelty which began at Milan , in May, 1537",
  "scope": "one place"
 },
 {
  "claim": "The Catholic Encyclopedia judges that the evidence on the whole favors a Capuchin, Father Joseph of Fermo, as the first to organize that rotation, and records other candidates, among them St. Anthony Maria Zaccaria.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "the evidence seems to favour the conclusion that a Capuchin Father, Joseph Piantanida da Fermo, was the first to organise",
  "scope": "one place"
 },
 {
  "claim": "Pope Paul III, granting an indulgence for the practice in Milan less than two years later, wrote of prayers offered day and night, the faithful relieving one another, against the offenses of Christians and the Turkish advance.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "Less than two years afterwards, we have the reply of Pope Paul III to a petition soliciting indulgences for the practice.",
  "scope": "one place"
 },
 {
  "claim": "Pope Paul III, granting an indulgence for the practice in Milan less than two years later, wrote of prayers offered day and night, the faithful relieving one another, against the offenses of Christians and the Turkish advance.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "in order to bring to nought the efforts and machinations of the Turks who are pressing forward to the destruction of Christendom",
  "scope": "one place"
 },
 {
  "claim": "In Rome, St. Philip Neri had introduced this or a similar exposition for a confraternity before 1550.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "Already before the year 1550 this, or some analogous exposition, had been established by St. Philip Neri",
  "scope": "one place"
 },
 {
  "claim": "Then on November 25, 1592, Pope Clement VIII published the constitution Graves et diuturnae, which set up an unbroken course of prayer through the churches of the city, \"at every hour of the day and night, the whole year round\".",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "the Constitution \"Graves et diuturnae\" of Pope Clement VIII , 25 Nov., 1592.",
  "scope": "one place"
 },
 {
  "claim": "Then on November 25, 1592, Pope Clement VIII published the constitution Graves et diuturnae, which set up an unbroken course of prayer through the churches of the city, \"at every hour of the day and night, the whole year round\".",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "at every hour of the day and night, the whole year round, the incense of prayer shall ascend",
  "scope": "one place"
 },
 {
  "claim": "He asked the people to pray for peace among Christian rulers and for France, then torn by war.",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "for the concord of Christian princes, pray for France",
  "scope": "one place"
 },
 {
  "claim": "In 1731 Clement XII added minute rules for the devotion as it was then celebrated, known as the Clementine Instruction (history of the devotion).",
  "source": "https://www.newadvent.org/cathen/06151a.htm",
  "evidence": "Pope Clement XII , in 1731, issued a very minute code of instructions",
  "scope": "not about a rule"
 },
 {
  "claim": "St. John Neumann was the fourth bishop of Philadelphia and a Redemptorist, a member of the order founded by St. Alphonsus Liguori, for whom this devotion was a favorite.",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "The devotion was a favorite of Saint Alphonsus Liguori, founder of the Redemptorist Order",
  "scope": "not about a rule"
 },
 {
  "claim": "Some parishes had held the Forty Hours before, but the diocese had no common plan.",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "The devotion had been held in individual churches in Philadelphia, but never on a diocesan-wide level.",
  "scope": "one place"
 },
 {
  "claim": "Anti-Catholic rioters had destroyed two Philadelphia churches in 1844 (Catholic Historical Research Center).",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "Nearly a decade earlier in 1844, the Nativist Riots saw the destruction of Catholic businesses and two churches",
  "scope": "one place"
 },
 {
  "claim": "A story kept in parish history says that Neumann fell asleep at his desk, that his candle burned some papers without destroying the writing, and that he understood this as God telling him not to fear.",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "a candle burned down and charred some papers, but they were still readable.",
  "scope": "not about a rule"
 },
 {
  "claim": "The diocese took up the plan in April 1853, and the first celebration opened on May 26, the feast of Corpus Christi, at St. Philip Neri Church (archdiocesan archives).",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "This was done at the Fourth Diocesan Council, held on April 20",
  "scope": "one place"
 },
 {
  "claim": "The diocese took up the plan in April 1853, and the first celebration opened on May 26, the feast of Corpus Christi, at St. Philip Neri Church (archdiocesan archives).",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "The first celebration of the Forty Hours Devotion took place on May 26, 1853, the Feast of Corpus Christi.",
  "scope": "one place"
 },
 {
  "claim": "A year later Neumann wrote to his sister about the Forty Hours at St. Paul's church nearby: it was always crowded, fourteen priests heard confessions and about three thousand people received Communion (an account published by a Philadelphia parish).",
  "source": "https://desalesphilly.com/an-explanation-of-forty-hours-the-annual-eucharistic-devotion",
  "evidence": "The church was always crowded. Fourteen priests heard confessions, and about three thousand people received Holy Communion",
  "scope": "one place"
 },
 {
  "claim": "No disturbance followed.",
  "source": "https://desalesphilly.com/an-explanation-of-forty-hours-the-annual-eucharistic-devotion",
  "evidence": "There were no disturbances, and the devotions spread from parish to parish.",
  "scope": "one place"
 },
 {
  "claim": "Other dioceses copied the schedule, and in 1866 the bishops at Baltimore approved the devotion for all dioceses in the United States.",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "in 1866, the Plenary Council of Baltimore approved the Forty Hours Devotion for all dioceses in the United States.",
  "scope": "United States"
 },
 {
  "claim": "The Church in the United States keeps his memorial on January 5, which in 2027 is a Tuesday (liturgical calendar).",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/calendar/day.cfm?date=2027-01-05",
  "evidence": "In the USA today is the Memorial of St. John Nepomucene Neumann",
  "scope": "United States"
 },
 {
  "claim": "The Code of Canon Law, canon 942, recommends that churches where the Eucharist is reserved hold a solemn exposition once a year for a suitable time, even if not continuous, so that the community may meditate on the mystery and adore it.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html",
  "evidence": "Can. 942 It is recommended that in these churches and oratories an annual solemn exposition of the Most Blessed Sacrament be held",
  "scope": "universal Church"
 },
 {
  "claim": "It is to be held only if a fitting number of people can be expected.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html",
  "evidence": "is to be held, however, only if a suitable gathering of the faithful is foreseen",
  "scope": "universal Church"
 },
 {
  "claim": "Canon 942 recommends an annual solemn exposition of the Blessed Sacrament, and many parishes keep it in this form.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html",
  "evidence": "Can. 942 It is recommended that in these churches and oratories an annual solemn exposition of the Most Blessed Sacrament be held",
  "scope": "universal Church"
 },
 {
  "claim": "It is a devotion, with no obligation.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html",
  "evidence": "Can. 942 It is recommended that in these churches and oratories an annual solemn exposition",
  "scope": "universal Church"
 },
 {
  "claim": "The Enchiridion of Indulgences (grant 7) gives a plenary indulgence to the faithful who visit the Blessed Sacrament to adore it for at least half an hour.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Sacramentum visitaverit ad adorandum per dimidiam saltem horam",
  "scope": "universal Church"
 },
 {
  "claim": "A shorter visit carries a partial one.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "§ 2. Partialis indulgentia conceditur christifideli qui 1° 13 Ss.mum Sacramentum visitaverit ad adorandum;",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism calls it a remission before God of the temporal punishment for sins whose guilt is already forgiven (no. 1471).",
  "source": "https://www.vatican.va/archive/ENG0015/__P4G.HTM",
  "evidence": "1471 The doctrine and practice of indulgences in the Church are closely linked",
  "scope": "universal Church"
 },
 {
  "claim": "For a plenary indulgence you need to be in the state of grace, to be detached from all sin, even venial, to go to sacramental confession, to receive Communion and to pray for the Pope's intentions.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_pro_20000129_indulgence_en.html",
  "evidence": "have the interior disposition of complete detachment from sin, even venial sin",
  "scope": "universal Church"
 },
 {
  "claim": "For a plenary indulgence you need to be in the state of grace, to be detached from all sin, even venial, to go to sacramental confession, to receive Communion and to pray for the Pope's intentions.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_pro_20000129_indulgence_en.html",
  "evidence": "receive the Holy Eucharist (it is certainly better to receive it while participating in Holy Mass",
  "scope": "universal Church"
 },
 {
  "claim": "Confession and Communion may fall within several days (about 20) of the visit, and one Our Father and one Hail Mary are suggested for the Pope (Apostolic Penitentiary).",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_pro_20000129_indulgence_en.html",
  "evidence": "be carried out within several days (about 20) before or after the indulgenced act.",
  "scope": "universal Church"
 },
 {
  "claim": "The exposed Sacrament is never left unattended",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20040423_redemptionis-sacramentum_en.html",
  "evidence": "the Most Holy Sacrament, when exposed, must never be left unattended even for the briefest space of time.",
  "scope": "universal Church"
 },
 {
  "claim": "Four to six candles are lit, as at Mass, and incense is used",
  "source": "https://www.ewtn.com/catholicism/library/eucharistiae-sacramentum-28947",
  "evidence": "four to six candles are lighted, as at Mass, and incense is used.",
  "scope": "universal Church"
 },
 {
  "claim": "Genuflection before the Sacrament, exposed or in the tabernacle, is on one knee",
  "source": "https://www.ewtn.com/catholicism/library/eucharistiae-sacramentum-28947",
  "evidence": "whether reserved in the tabernacle or exposed for public adoration, is on one knee.",
  "scope": "universal Church"
 },
 {
  "claim": "Mass is not celebrated in the same area while the Sacrament is exposed, so exposition is interrupted",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html",
  "evidence": "Exposition of the Most Blessed Sacrament is not to be held in the same area of the church or oratory during the celebration of Mass.",
  "scope": "universal Church"
 },
 {
  "claim": "The minister of Eucharistic Benediction is a priest or deacon",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann879-958_en.html",
  "evidence": "The minister of exposition of the Most Blessed Sacrament and of eucharistic benediction is a priest or deacon",
  "scope": "universal Church"
 },
 {
  "claim": "It began in northern Italy in the sixteenth century, recalls the time Christ's body lay in the tomb, and was organized in the Diocese of Philadelphia by St. John Neumann in 1853.",
  "source": "https://chrc-phila.org/forty-hours-devotion",
  "evidence": "The first celebration of the Forty Hours Devotion took place on May 26, 1853, the Feast of Corpus Christi.",
  "scope": "one place"
 },
 {
  "claim": "St. John Paul II named it among the forms of devotion to the Eucharist: Dominicae Cenae, no. 3, speaks of periods of exposition that are short, prolonged and \"annual (Forty Hours)\".",
  "source": "https://www.vatican.va/content/john-paul-ii/en/letters/1980/documents/hf_jp-ii_let_19800224_dominicae-cenae.html",
  "evidence": "LETTER DOMINICAE CENAE OF THE SUPREME PONTIFF JOHN PAUL II TO ALL THE BISHOPS",
  "scope": "universal Church"
 },
 {
  "claim": "St. John Paul II named it among the forms of devotion to the Eucharist: Dominicae Cenae, no. 3, speaks of periods of exposition that are short, prolonged and \"annual (Forty Hours)\".",
  "source": "https://www.vatican.va/content/john-paul-ii/en/letters/1980/documents/hf_jp-ii_let_19800224_dominicae-cenae.html",
  "evidence": "Eucharistic Mystery 3. This worship is directed towards God the Father through Jesus Christ",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism, at no. 1380, quotes St. John Paul II, who says that Jesus awaits us in this sacrament of love and ends with the words \"Let our adoration never cease.\"",
  "source": "https://www.vatican.va/archive/ENG0015/__P41.HTM",
  "evidence": "209 John Paul II, Dominicae cenae, 3.",
  "scope": "universal Church"
 }
]
*/
