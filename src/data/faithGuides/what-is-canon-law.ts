import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/";
const VATICAN = "https://www.vatican.va/";
const CODE = `${VATICAN}archive/cod-iuris-canonici/eng/documents/`;
const INTRO = `${CODE}cic_introduction_en.html`;
const GENERAL = `${CODE}cic_lib1-cann1-6_en.html`;
const LAWS = `${CODE}cic_lib1-cann7-22_en.html`;
const DISPENSE = `${CODE}cic_lib1-cann35-93_en.html`;
const FAITHFUL = `${CODE}cic_lib2-cann208-329_en.html`;
const PENANCE = `${CODE}cic_lib4-cann959-997_en.html`;
const TIMES = `${CODE}cic_lib4-cann1244-1253_en.html`;
const LAST = `${CODE}cic_lib7-cann1732-1752_en.html`;
const PROMULGATION = `${VATICAN}content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_25011983_sacrae-disciplinae-leges.html`;
const PENAL = `${VATICAN}content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html`;
const LAW = `${VATICAN}archive/ENG0015/__P6T.HTM`;
const DUTIES = `${VATICAN}archive/ENG0015/__P74.HTM`;
const PRECEPTS = `${VATICAN}archive/ENG0015/__P75.HTM`;
const RAYMOND = "https://www.newadvent.org/cathen/12671c.htm";
const DECRETALS = "https://www.newadvent.org/cathen/04670b.htm";
const LIFE = "https://www.ewtn.com/catholicism/saints/raymond-of-penyafort-746";
const DAY = "https://www.catholicculture.org/culture/liturgicalyear/calendar/day.cfm?date=2027-01-07";
const EASTERN = "https://encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/code-canons-eastern-churches";

const guide: LiturgicalFeastGuide = {
  slug: "what-is-canon-law",
  title: "What Is Canon Law? St. Raymond and the Church's Rules",
  h1: "What Is Canon Law? A Plain Guide with St. Raymond of Penyafort",
  description:
    "Canon law is the Church's own law. See what the Code contains, whom it binds, what can change, and why St. Raymond of Penyafort is its patron on January 7.",
  keywords:
    "what is canon law, canon law definition catholic church, code of canon law 1983, who does canon law apply to, can canon law change, st raymond of penyafort patron of canon lawyers, decretals of gregory ix, january 7 saint",
  readTime: "8 min",
  datePublished: "2026-12-31",
  crumb: "What Is Canon Law?",
  category: "Catholic Doctrine",
  lede:
    "A couple preparing to marry, a parent asking about a baptism and a Catholic wondering about meat on Friday all run into the same thing sooner or later: the Church has laws. On January 7 the calendar remembers the Dominican who spent much of his life putting them in order.",
  answer:
    "Canon law is the body of laws the Catholic Church makes to govern her own life: the sacraments, the rights and duties of the faithful, the work of bishops and parishes, penalties and trials. For Latin Catholics the main book is the 1983 Code of Canon Law. Eastern Catholic Churches have their own code.",
  facts: [
    { label: "Main law book (Latin Church)", value: "Code of Canon Law, promulgated January 25, 1983" },
    { label: "Eastern Catholic Churches", value: "Code of Canons of the Eastern Churches, 1990" },
    { label: "Patron of canon lawyers", value: "St. Raymond of Penyafort" },
    { label: "His optional memorial", value: "January 7 (Thursday in 2027)" },
  ],
  timelineHeading: "From St. Raymond to today's Code",
  timeline: [
    { when: "1175", what: "Raymond is born near Barcelona." },
    { when: "1230", what: "Pope Gregory IX asks him to make a new collection of Church law." },
    { when: "1234", what: "Gregory IX publishes the collection, known as the Decretals." },
    { when: "1917", what: "Benedict XV promulgates the first Code of Canon Law." },
    { when: "1983", what: "Saint John Paul II promulgates the Code now in force for the Latin Church." },
  ],
  sections: [
    {
      id: "meaning",
      heading: "What is canon law in the Catholic Church?",
      paragraphs: [
        `It is law in the ordinary sense of the word, applied to the life of the Church. The Catechism says that law is a rule of conduct enacted by competent authority for the sake of the common good ({{${LAW}|CCC 1951}}). In the Church, that authority belongs to her pastors, and the common good includes things like who may receive a sacrament, how a parish handles its money and what a Catholic can expect from a priest.`,
        `Each numbered rule is called a canon. When you see "can. 1247" in a parish bulletin, it points to one numbered law in the Code, in this case the one about Mass on Sundays and holy days.`,
        `The idea that the Church may make binding rules goes back to the Gospel. Jesus told Peter that whatever he bound on earth would be bound in heaven ([[/blog/saint-peter-apostle/|Saint Peter]] received the keys in {{${CBO}bible/matthew/16/|Matthew 16:19}}), and he spoke of binding and loosing to the disciples as well ({{${CBO}bible/matthew/18/|Matthew 18:18}}). In Acts, the apostles and elders in Jerusalem settled what to ask of Gentile converts and wrote that it seemed good to the Holy Ghost and to them ({{${CBO}bible/acts/15/|Acts 15:28}}).`,
      ],
    },
    {
      id: "why",
      heading: "Why does the Church need laws if we are saved by grace?",
      paragraphs: [
        `Saint John Paul II took up this question when he promulgated the present Code. He wrote that the Code is in no way intended as a substitute for faith, grace and the charisms. Its purpose is to create an order in the Church that gives them first place and makes it easier for them to grow ({{${PROMULGATION}|Sacrae Disciplinae Leges}}).`,
        `He also gave practical reasons. The Church is organized as a social and visible structure, so she needs norms. Sacred power and the administration of the sacraments have to be organized, and the relations among the faithful have to follow justice based on charity, with the rights of individuals guaranteed.`,
        `The last canon of the Code deals with moving pastors from one parish to another, and it closes with a principle that reaches much further: the salvation of souls must always be the supreme law in the Church ({{${LAST}|canon 1752}}).`,
      ],
      callout: {
        label: "Keep in mind",
        text: "A canon is there to serve people on the way to God. If a rule seems to stand between you and the sacraments, talk to your pastor, who can tell you what the law allows in your case.",
      },
    },
    {
      id: "contents",
      heading: "What is in the 1983 Code of Canon Law?",
      paragraphs: [
        `The Code has seven books. The {{${INTRO}|official introduction}} names them, and the table shows what a lay Catholic is likely to meet in each.`,
        `The Code does not hold everything. Canon 2 says that for the most part it does not define the rites to be observed in liturgical celebrations, so the liturgical books keep their own force ({{${GENERAL}|canons 1 and 2}}).`,
      ],
      table: {
        caption: "The seven books of the Code",
        headers: ["Book", "Title", "An example from parish life"],
        rows: [
          ["I", "General Norms", "How laws, customs and dispensations work"],
          ["II", "The People of God", "Rights and duties of the faithful, bishops and pastors"],
          ["III", "The Teaching Function of the Church", "Preaching, catechesis and Catholic schools"],
          ["IV", "The Sanctifying Function of the Church", "Sacraments, holy days and days of penance"],
          ["V", "The Temporal Goods of the Church", "Church money and property"],
          ["VI", "Sanctions in the Church", "Penalties for serious offenses"],
          ["VII", "Processes", "Church courts, including marriage cases"],
        ],
      },
    },
    {
      id: "who",
      heading: "Who does canon law apply to?",
      paragraphs: [
        `The 1983 Code is for the Latin Church, which includes Roman Rite Catholics. The Eastern Catholic Churches follow the {{${EASTERN}|Code of Canons of the Eastern Churches}}, promulgated by John Paul II on October 18, 1990.`,
        `For the purely Church rules, canon 11 sets three conditions. They bind people who were baptized in the Catholic Church or received into it, who have the use of reason and who have completed seven years of age, unless the law says otherwise ({{${LAWS}|canon 11}}). Some rules set a different age. Abstinence from meat, for example, starts at fourteen ({{${TIMES}|canon 1252}}).`,
        `Many canons touch ordinary weeks. Here are a few you may already keep without knowing their numbers. Our guide to the [[/blog/precepts-of-the-catholic-church/|precepts of the Church]] covers the basic duties, which the Catechism calls an indispensable minimum ({{${PRECEPTS}|CCC 2041}}).`,
      ],
      list: [
        `Take part in Mass on Sundays and holy days of obligation (canon 1247). See the [[/blog/holy-days-of-obligation-usa/|holy days in the United States]].`,
        `Confess grave sins at least once a year, after reaching the age of discretion ({{${PENANCE}|canon 989}}). An [[/blog/examination-of-conscience-before-confession/|examination of conscience]] helps you prepare.`,
        `Keep Fridays as days of penance. Abstinence from meat, or from another food chosen by the bishops' conference, applies unless a solemnity falls on that Friday (canons 1250 and 1251). Read how this works for [[/blog/can-catholics-eat-meat-on-fridays/|Friday meat]].`,
        `Help provide for the needs of the Church ({{${FAITHFUL}|canon 222}}).`,
      ],
    },
    {
      id: "rights",
      heading: "What rights does canon law give lay Catholics?",
      paragraphs: [
        `The law works in both directions. Canon 213 says the faithful have the right to receive help from their pastors out of the spiritual goods of the Church, especially the word of God and the sacraments. Canon 212 says they are free to make their needs and desires known to their pastors, and canon 221 says they can defend their rights before the competent Church forum ({{${FAITHFUL}|canons 208 to 223}}).`,
        `Confession is a concrete case. Those entrusted with the care of souls must see that the faithful who reasonably ask to be heard can confess (canon 986). If the posted times never work for you, you may ask your parish for an appointment. Our [[/blog/complete-guide-to-catholic-confession/|guide to confession]] explains what happens next.`,
      ],
    },
    {
      id: "change",
      heading: "Can canon law change?",
      paragraphs: [
        `Much of it can, and does. When Pope Francis revised the whole book on penalties in 2021, he wrote that these norms must take account of changes in society and new needs of the faithful ({{${PENAL}|Pascite gregem Dei}}). The new Book VI took effect on December 8 of that year.`,
        `A law can also be relaxed for one person or one case. This is called a dispensation, and canon 85 allows it for merely ecclesiastical laws, meaning laws the Church herself has made ({{${DISPENSE}|canon 85}}). A pastor, for a just cause and following the bishop's rules, can dispense someone from a holy day or a day of penance, or change it into another good work ({{${TIMES}|canon 1245}}).`,
        `God's law is another matter. The Catechism teaches that observing the precepts of the natural law is necessary for salvation ({{${DUTIES}|CCC 2036}}), and canon 1249 says that divine law binds all the faithful to do penance, each in their own way. The Church can set the day and the form of a common penance. She did not invent the duty to repent.`,
        `The Catechism adds that the faithful have the right to be instructed in God's saving commands, and the duty of observing the constitutions and decrees issued by the Church's lawful authority (CCC 2037).`,
      ],
    },
    {
      id: "raymond",
      heading: "St. Raymond of Penyafort, patron of canon lawyers",
      paragraphs: [
        `Raymond was born near Barcelona in 1175, taught canon law and then went to Bologna to study it further ({{${RAYMOND}|Catholic Encyclopedia}}). He received the Dominican habit in Barcelona in 1222, not long after the death of [[/blog/saint-dominic-founder-dominicans/|Saint Dominic]].`,
        `According to an older {{${LIFE}|life of the saint}}, he asked his superiors for a penance because he had sometimes taken vain satisfaction in teaching. They told him to write a collection of cases of conscience to help confessors. That work, his Summa, gives priests who hear confessions a claim on him too, alongside the lawyers.`,
        `In 1230 Gregory IX called him to Rome as chaplain, confessor and penitentiary. The same life says Raymond was so attentive to the poor that he gave the pope, as a penance, the task of receiving and answering all their petitions promptly.`,
        `The pope also gave him a huge job. Church law had piled up for centuries in several collections that repeated and sometimes contradicted one another. Raymond gathered these decisions into five books, which Gregory IX published by the bull Rex pacificus on September 5, 1234 ({{${DECRETALS}|history of the Decretals}}). The Code's own introduction counts that collection as part of the Corpus Iuris Canonici, the classical law of the Church. In 1917 Benedict XV promulgated the first Code, which set out the law in new, shorter canons.`,
        `Raymond declined to be archbishop of Tarragona. He was elected head of the Dominicans in 1238, resigned two years later, and asked Saint Thomas Aquinas to write the work we know as the Summa contra Gentiles. He died in Barcelona on January 6, 1275, and Clement VIII canonized him in 1601.`,
      ],
    },
    {
      id: "january-7",
      heading: "How to keep St. Raymond's day on January 7",
      paragraphs: [
        `In 2027, January 7 is the Thursday after [[/blog/epiphany/|Epiphany]], and St. Raymond has an {{${DAY}|optional memorial}} that day. Older books give January 23, so do not be surprised if a traditional calendar differs. We also keep a short [[/blog/saint-of-the-day/january-7/|page for January 7]].`,
        "Optional means the priest may celebrate Mass in his memory or keep the weekday of the Christmas season. At home, three small things fit the day.",
      ],
      list: [
        `Go to confession that week, or choose a day for it, and begin with a {{${CBO}blog/catholic-prayer-before-confession/|prayer before confession}}.`,
        "Pray by name for your diocese's canon lawyers and for those who serve on its marriage tribunal (the people who hear [[/blog/catholic-annulment-process/|annulment cases]]), whose work touches families at painful moments.",
        "If you have a question about a marriage, a baptism or a godparent that has been bothering you, write it down and take it to your pastor.",
      ],
    },
  ],
  prayer:
    "Lord God, you gave Saint Raymond a love of justice and a gentle heart for sinners. Give our pastors and all who serve the law of your Church wisdom and patience. Help us to keep that law with a willing heart, and lead us by it to you. Through Christ our Lord. Amen.",
  faqs: [
    {
      question: "Is canon law the same as Catholic doctrine?",
      answer:
        "No. Doctrine is a matter of belief. The canons of the Code are about how to live and act. The two are connected. Pope Francis wrote that the Church's norms reflect the faith all Catholics profess, and also that they sometimes need to be changed.",
    },
    {
      question: "Is it a sin to break canon law?",
      answer:
        "It depends on the law, the matter and the person's knowledge and freedom. The Catechism says that those who deliberately fail to attend Mass on a day of obligation commit a grave sin, unless they are excused for a serious reason or dispensed by their pastor (CCC 2181). Many other canons deal with the work of bishops, pastors and courts. Bring a concrete case to a confessor.",
    },
    {
      question: "Where can I read the Code of Canon Law?",
      answer:
        "The Vatican website publishes the Latin Church's Code in English, arranged book by book. Check the date of the page you are reading, since some parts, such as the book on penalties, have been revised since 1983.",
    },
    {
      question: "Who is the patron saint of canon lawyers?",
      answer:
        "St. Raymond of Penyafort, a Dominican from Catalonia. Catholic calendars mark him on January 7 as an optional memorial. He is also associated with lawyers in general.",
    },
  ],
  related: [
    { href: "/blog/precepts-of-the-catholic-church/", label: "The five precepts of the Church" },
    { href: "/blog/holy-days-of-obligation-usa/", label: "Holy days of obligation in the United States" },
    { href: "/blog/what-is-annulment-catholic-church/", label: "What an annulment is" },
    { href: "/blog/complete-guide-to-catholic-confession/", label: "Catholic confession, the complete guide" },
  ],
};

export default guide;

/* FACTS
[
 {
  "claim": "For Latin Catholics the main book is the 1983 Code of Canon Law.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_25011983_sacrae-disciplinae-leges.html",
  "evidence": "I order today, January 25, 1983, the promulgation of the revised Code of Canon Law",
  "scope": "universal Church"
 },
 {
  "claim": "For Latin Catholics the main book is the 1983 Code of Canon Law.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_25011983_sacrae-disciplinae-leges.html",
  "evidence": "it is to have the force of law for the whole Latin Church",
  "scope": "universal Church"
 },
 {
  "claim": "Eastern Catholic Churches have their own code.",
  "source": "https://encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/code-canons-eastern-churches",
  "evidence": "is the first complete code of the Eastern Catholic Churches",
  "scope": "not about a rule"
 },
 {
  "claim": "Pope Gregory IX asks him to make a new collection of Church law.",
  "source": "https://www.newadvent.org/cathen/04670b.htm",
  "evidence": "Gregory IX, in 1230, ordered his chaplain and confessor, St. Raymond",
  "scope": "not about a rule"
 },
 {
  "claim": "Gregory IX publishes the collection, known as the Decretals.",
  "source": "https://www.newadvent.org/cathen/12671c.htm",
  "evidence": "The pope announced the new publication in a Bull directed to the doctors and students of Paris and Bologna",
  "scope": "not about a rule"
 },
 {
  "claim": "Gregory IX publishes the collection, known as the Decretals.",
  "source": "https://www.newadvent.org/cathen/04670b.htm",
  "evidence": "Gregory IX, in 1230, ordered his chaplain and confessor, St. Raymond",
  "scope": "not about a rule"
 },
 {
  "claim": "Benedict XV promulgates the first Code of Canon Law.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_introduction_en.html",
  "evidence": "this universal, exclusive, and authentic collection was promulgated on May 27, 1917 by his successor Benedict XV",
  "scope": "universal Church"
 },
 {
  "claim": "Saint John Paul II promulgates the Code now in force for the Latin Church.",
  "source": "https://www.vatican.va/content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html",
  "evidence": "the Code of Canon Law promulgated by Saint John Paul II on 25 January 1983",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that law is a rule of conduct enacted by competent authority for the sake of the common good (CCC 1951).",
  "source": "https://www.vatican.va/archive/ENG0015/__P6T.HTM",
  "evidence": "1951 Law is a rule of conduct enacted by competent authority for the sake of the common good.",
  "scope": "universal Church"
 },
 {
  "claim": "When you see \"can. 1247\" in a parish bulletin, it points to one numbered law in the Code, in this case the one about Mass on Sundays and holy days.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
  "evidence": "Can. 1247 On Sundays and other holy days of obligation, the faithful are obliged to participate in the Mass.",
  "scope": "universal Church"
 },
 {
  "claim": "Saint John Paul II took up this question when he promulgated the present Code.",
  "source": "https://www.vatican.va/content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html",
  "evidence": "the Code of Canon Law promulgated by Saint John Paul II on 25 January 1983",
  "scope": "universal Church"
 },
 {
  "claim": "Saint John Paul II took up this question when he promulgated the present Code.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_25011983_sacrae-disciplinae-leges.html",
  "evidence": "the Code is in no way intended as a substitute for faith, grace and the charisms",
  "scope": "universal Church"
 },
 {
  "claim": "Its purpose is to create an order in the Church that gives them first place and makes it easier for them to grow (Sacrae Disciplinae Leges).",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_25011983_sacrae-disciplinae-leges.html",
  "evidence": "its purpose is rather to create such an order in the ecclesial society that, while assigning the primacy to faith, grace and the charisms",
  "scope": "universal Church"
 },
 {
  "claim": "The last canon of the Code deals with moving pastors from one parish to another, and it closes with a principle that reaches much further: the salvation of souls must always be the supreme law in the Church (canon 1752).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib7-cann1732-1752_en.html",
  "evidence": "Can. 1752 In cases of transfer the prescripts of can. 1747 are to be applied, canonical equity is to be observed, and the salvation of souls, which must always be the supreme law in the Church",
  "scope": "universal Church"
 },
 {
  "claim": "Canon 2 says that for the most part it does not define the rites to be observed in liturgical celebrations, so the liturgical books keep their own force (canons 1 and 2).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib1-cann1-6_en.html",
  "evidence": "Can. 1 The canons of this Code regard only the Latin Church. Can. 2 For the most part the Code does not define the rites which must be observed in celebrating liturgical actions. Therefore, liturgical laws in force until now retain their force",
  "scope": "universal Church"
 },
 {
  "claim": "The 1983 Code is for the Latin Church, which includes Roman Rite Catholics.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_25011983_sacrae-disciplinae-leges.html",
  "evidence": "I promulgate the present Code as it has been set in order and revised. I command that for the future it is to have the force of law for the whole Latin Church",
  "scope": "universal Church"
 },
 {
  "claim": "The 1983 Code is for the Latin Church, which includes Roman Rite Catholics.",
  "source": "https://www.vatican.va/content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html",
  "evidence": "the Code of Canon Law promulgated by Saint John Paul II on 25 January 1983",
  "scope": "universal Church"
 },
 {
  "claim": "The Eastern Catholic Churches follow the Code of Canons of the Eastern Churches, promulgated by John Paul II on October 18, 1990.",
  "source": "https://encyclopedia.com/religion/encyclopedias-almanacs-transcripts-and-maps/code-canons-eastern-churches",
  "evidence": "promulgated by John Paul II on Oct. 18, 1990, is the first complete code of the Eastern Catholic Churches",
  "scope": "not about a rule"
 },
 {
  "claim": "For the purely Church rules, canon 11 sets three conditions.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib1-cann7-22_en.html",
  "evidence": "Can. 11 Merely ecclesiastical laws bind those who have been baptized in the Catholic Church or received into it",
  "scope": "universal Church"
 },
 {
  "claim": "They bind people who were baptized in the Catholic Church or received into it, who have the use of reason and who have completed seven years of age, unless the law says otherwise (canon 11).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib1-cann7-22_en.html",
  "evidence": "Can. 11 Merely ecclesiastical laws bind those who have been baptized in the Catholic Church or received into it",
  "scope": "universal Church"
 },
 {
  "claim": "Abstinence from meat, for example, starts at fourteen (canon 1252).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
  "evidence": "Can. 1252 The law of abstinence binds those who have completed their fourteenth year.",
  "scope": "universal Church"
 },
 {
  "claim": "Our guide to the precepts of the Church covers the basic duties, which the Catechism calls an indispensable minimum (CCC 2041).",
  "source": "https://www.vatican.va/archive/ENG0015/__P75.HTM",
  "evidence": "2041 The precepts of the Church are set in the context of a moral life bound to and nourished by liturgical life. the obligatory character of these positive laws decreed by the pastoral authorities is meant to guarantee to the faithful the indispensable minimum",
  "scope": "universal Church"
 },
 {
  "claim": "Take part in Mass on Sundays and holy days of obligation (canon 1247).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
  "evidence": "Can. 1247 On Sundays and other holy days of obligation, the faithful are obliged to participate in the Mass.",
  "scope": "universal Church"
 },
 {
  "claim": "Confess grave sins at least once a year, after reaching the age of discretion (canon 989).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann959-997_en.html",
  "evidence": "989 After having reached the age of discretion, each member of the faithful is ob-liged to confess faithfully his or her grave sins at least once a year.",
  "scope": "universal Church"
 },
 {
  "claim": "Abstinence from meat, or from another food chosen by the bishops' conference, applies unless a solemnity falls on that Friday (canons 1250 and 1251).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
  "evidence": "Can. 1250 The penitential days and times in the universal Church are every Friday of the whole year and the season of Lent. Can. 1251 Abstinence from meat, or from some other food as determined by the Episcopal Conference",
  "scope": "universal Church"
 },
 {
  "claim": "Help provide for the needs of the Church (canon 222).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann208-329_en.html",
  "evidence": "Can. 222 §1. The Christian faithful are obliged to assist with the needs of the Church",
  "scope": "universal Church"
 },
 {
  "claim": "Canon 213 says the faithful have the right to receive help from their pastors out of the spiritual goods of the Church, especially the word of God and the sacraments.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann208-329_en.html",
  "evidence": "Can. 213 The Christian faithful have the right to receive assistance from the sacred pastors out of the spiritual goods of the Church",
  "scope": "universal Church"
 },
 {
  "claim": "Canon 212 says they are free to make their needs and desires known to their pastors, and canon 221 says they can defend their rights before the competent Church forum (canons 208 to 223).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann208-329_en.html",
  "evidence": "The Christian faithful are free to make known to the pastors of the Church their needs, especially spiritual ones, and their desires.",
  "scope": "universal Church"
 },
 {
  "claim": "Canon 212 says they are free to make their needs and desires known to their pastors, and canon 221 says they can defend their rights before the competent Church forum (canons 208 to 223).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann208-329_en.html",
  "evidence": "Can. 221 §1. The Christian faithful can legitimately vindicate and defend the rights which they possess in the Church",
  "scope": "universal Church"
 },
 {
  "claim": "Canon 212 says they are free to make their needs and desires known to their pastors, and canon 221 says they can defend their rights before the competent Church forum (canons 208 to 223).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann208-329_en.html",
  "evidence": "Can. 208 From their rebirth in Christ, there exists among all the Christian faithful a true equality",
  "scope": "universal Church"
 },
 {
  "claim": "Canon 212 says they are free to make their needs and desires known to their pastors, and canon 221 says they can defend their rights before the competent Church forum (canons 208 to 223).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann208-329_en.html",
  "evidence": "Can. 223 §1. In exercising their rights, the Christian faithful, both as individuals and gathered together in associations, must take into account the common good of the Church, the rights of others, and their ow",
  "scope": "universal Church"
 },
 {
  "claim": "Those entrusted with the care of souls must see that the faithful who reasonably ask to be heard can confess (canon 986).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann959-997_en.html",
  "evidence": "986 §1. All to whom the care of souls has been entrusted in virtue of some function are obliged to make provision so that the confessions of the faithful entrusted to them are heard",
  "scope": "universal Church"
 },
 {
  "claim": "When Pope Francis revised the whole book on penalties in 2021, he wrote that these norms must take account of changes in society and new needs of the faithful (Pascite gregem Dei).",
  "source": "https://www.vatican.va/content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html",
  "evidence": "reforming Book VI of the Code of Canon Law (23 May 2021)",
  "scope": "universal Church"
 },
 {
  "claim": "When Pope Francis revised the whole book on penalties in 2021, he wrote that these norms must take account of changes in society and new needs of the faithful (Pascite gregem Dei).",
  "source": "https://www.vatican.va/content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html",
  "evidence": "they must take account of changes in society and new needs of the People of God",
  "scope": "universal Church"
 },
 {
  "claim": "This is called a dispensation, and canon 85 allows it for merely ecclesiastical laws, meaning laws the Church herself has made (canon 85).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib1-cann35-93_en.html",
  "evidence": "Can. 85 A dispensation, or the relaxation of a merely ecclesiastical law in a particular case",
  "scope": "universal Church"
 },
 {
  "claim": "A pastor, for a just cause and following the bishop's rules, can dispense someone from a holy day or a day of penance, or change it into another good work (canon 1245).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
  "evidence": "Can. 1245 Without prejudice to the right of diocesan bishops mentioned in can. 87, for a just cause and according to the prescripts of the diocesan bishop, a pastor can grant in individual cases a dispensation",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism teaches that observing the precepts of the natural law is necessary for salvation (CCC 2036), and canon 1249 says that divine law binds all the faithful to do penance, each in their own way.",
  "source": "https://www.vatican.va/archive/ENG0015/__P74.HTM",
  "evidence": "2036 The authority of the Magisterium extends also to the specific precepts of the natural law, because their observance, demanded by the Creator, is necessary for salvation.",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism teaches that observing the precepts of the natural law is necessary for salvation (CCC 2036), and canon 1249 says that divine law binds all the faithful to do penance, each in their own way.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
  "evidence": "Can. 1249 The divine law binds all the Christian faithful to do penance each in his or her own way.",
  "scope": "universal Church"
 },
 {
  "claim": "The Church can set the day and the form of a common penance.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann1244-1253_en.html",
  "evidence": "In order for all to be united among themselves by some common observance of penance, however, penitential days are prescribed",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism adds that the faithful have the right to be instructed in God's saving commands, and the duty of observing the constitutions and decrees issued by the Church's lawful authority (CCC 2037).",
  "source": "https://www.vatican.va/archive/ENG0015/__P74.HTM",
  "evidence": "2037 The law of God entrusted to the Church is taught to the faithful as the way of life and truth. the faithful therefore have the right to be instructed in the divine saving precepts",
  "scope": "universal Church"
 },
 {
  "claim": "Raymond was born near Barcelona in 1175, taught canon law and then went to Bologna to study it further (Catholic Encyclopedia).",
  "source": "https://www.newadvent.org/cathen/12671c.htm",
  "evidence": "Born at Villafranca de Benadis, near Barcelona, in 1175; died at Barcelona, 6 January, 1275. He became professor of canon law in 1195",
  "scope": "not about a rule"
 },
 {
  "claim": "He received the Dominican habit in Barcelona in 1222, not long after the death of Saint Dominic.",
  "source": "https://www.ewtn.com/catholicism/saints/raymond-of-penyafort-746",
  "evidence": "In 1222 he took the religious habit of St. Dominick at Barcelona, eight months after the death of the holy founder",
  "scope": "not about a rule"
 },
 {
  "claim": "In 1230 Gregory IX called him to Rome as chaplain, confessor and penitentiary.",
  "source": "https://www.ewtn.com/catholicism/saints/raymond-of-penyafort-746",
  "evidence": "Pope Gregory IX. having called St. Raymund to Rome in 1230, nominated him his chaplain",
  "scope": "not about a rule"
 },
 {
  "claim": "In 1230 Gregory IX called him to Rome as chaplain, confessor and penitentiary.",
  "source": "https://www.ewtn.com/catholicism/saints/raymond-of-penyafort-746",
  "evidence": "as also grand penitentiary. He made him likewise his own confessarius",
  "scope": "not about a rule"
 },
 {
  "claim": "Raymond gathered these decisions into five books, which Gregory IX published by the bull Rex pacificus on September 5, 1234 (history of the Decretals).",
  "source": "https://www.newadvent.org/cathen/04670b.htm",
  "evidence": "the pope himself gives in the Bull \"Rex pacificus\" of 5 September, 1234",
  "scope": "not about a rule"
 },
 {
  "claim": "Raymond gathered these decisions into five books, which Gregory IX published by the bull Rex pacificus on September 5, 1234 (history of the Decretals).",
  "source": "https://www.newadvent.org/cathen/04670b.htm",
  "evidence": "Gregory IX, in 1230, ordered his chaplain and confessor, St. Raymond",
  "scope": "not about a rule"
 },
 {
  "claim": "Raymond gathered these decisions into five books, which Gregory IX published by the bull Rex pacificus on September 5, 1234 (history of the Decretals).",
  "source": "https://www.ewtn.com/catholicism/saints/raymond-of-penyafort-746",
  "evidence": "Raymund compiled this work in three years, in five books, commonly called the Decretals",
  "scope": "not about a rule"
 },
 {
  "claim": "In 1917 Benedict XV promulgated the first Code, which set out the law in new, shorter canons.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_introduction_en.html",
  "evidence": "this universal, exclusive, and authentic collection was promulgated on May 27, 1917 by his successor Benedict XV",
  "scope": "universal Church"
 },
 {
  "claim": "In 1917 Benedict XV promulgated the first Code, which set out the law in new, shorter canons.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_introduction_en.html",
  "evidence": "Hence texts containing and proposing a precept were expressed in a new and briefer form.",
  "scope": "universal Church"
 },
 {
  "claim": "He was elected head of the Dominicans in 1238, resigned two years later, and asked Saint Thomas Aquinas to write the work we know as the Summa contra Gentiles.",
  "source": "https://www.newadvent.org/cathen/12671c.htm",
  "evidence": "he was elected General of the Order in 1238; but he resigned two years later",
  "scope": "not about a rule"
 },
 {
  "claim": "He was elected head of the Dominicans in 1238, resigned two years later, and asked Saint Thomas Aquinas to write the work we know as the Summa contra Gentiles.",
  "source": "https://www.newadvent.org/cathen/12671c.htm",
  "evidence": "it was at his request that St. Thomas wrote the Summa Contra Gentiles",
  "scope": "not about a rule"
 },
 {
  "claim": "He died in Barcelona on January 6, 1275, and Clement VIII canonized him in 1601.",
  "source": "https://www.newadvent.org/cathen/12671c.htm",
  "evidence": "died at Barcelona, 6 January, 1275",
  "scope": "not about a rule"
 },
 {
  "claim": "He died in Barcelona on January 6, 1275, and Clement VIII canonized him in 1601.",
  "source": "https://www.newadvent.org/cathen/12671c.htm",
  "evidence": "St. Raymond was canonized by Clement VIII in 1601.",
  "scope": "not about a rule"
 },
 {
  "claim": "Check the date of the page you are reading, since some parts, such as the book on penalties, have been revised since 1983.",
  "source": "https://www.vatican.va/content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html",
  "evidence": "revision of the penal discipline in the Code of Canon Law promulgated by Saint John Paul II on 25 January 1983",
  "scope": "universal Church"
 },
 {
  "claim": "Each numbered rule is called a canon.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib1-cann1-6_en.html",
  "evidence": "Can. 1 The canons of this Code regard only the Latin Church.",
  "scope": "universal Church"
 },
 {
  "claim": "Jesus told Peter that whatever he bound on earth would be bound in heaven",
  "source": "https://catholicbibleonline.com/bible/matthew/16/",
  "evidence": "whatsoever thou shalt bind upon earth, it shall be bound also in heaven",
  "scope": "not about a rule"
 },
 {
  "claim": "and he spoke of binding and loosing to the disciples as well (Matthew 18:18).",
  "source": "https://catholicbibleonline.com/bible/matthew/18/",
  "evidence": "whatsoever you shall bind upon earth, shall be bound also in heaven",
  "scope": "not about a rule"
 },
 {
  "claim": "In Acts, the apostles and elders in Jerusalem settled what to ask of Gentile converts and wrote that it seemed good to the Holy Ghost and to them (Acts 15:28).",
  "source": "https://catholicbibleonline.com/bible/acts/15/",
  "evidence": "For it hath seemed good to the Holy Ghost and to us to lay no further burden upon you",
  "scope": "not about a rule"
 },
 {
  "claim": "The Church is organized as a social and visible structure, so she needs norms.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_25011983_sacrae-disciplinae-leges.html",
  "evidence": "Since, indeed, it is organized as a social and visible structure, it must also have norms",
  "scope": "universal Church"
 },
 {
  "claim": "Sacred power and the administration of the sacraments have to be organized, and the relations among the faithful have to follow justice based on charity, with the rights of individuals guaranteed.",
  "source": "https://www.vatican.va/content/john-paul-ii/en/apost_constitutions/documents/hf_jp-ii_apc_25011983_sacrae-disciplinae-leges.html",
  "evidence": "in order that the mutual relations of the faithful may be regulated according to justice based upon charity, with the rights of individuals guaranteed",
  "scope": "universal Church"
 },
 {
  "claim": "The Code has seven books.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_introduction_en.html",
  "evidence": "The new Code therefore consists of seven books which are entitled: General Norms, The People of God",
  "scope": "universal Church"
 },
 {
  "claim": "The Code's own introduction counts that collection as part of the Corpus Iuris Canonici, the classical law of the Church.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_introduction_en.html",
  "evidence": "The ecclesiastical law which this Corpus embraces constitutes the classical law of the Catholic Church",
  "scope": "universal Church"
 },
 {
  "claim": "The Code's own introduction counts that collection as part of the Corpus Iuris Canonici, the classical law of the Church.",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_introduction_en.html",
  "evidence": "the Corpus consists of the Liber Extra of Gregory IX",
  "scope": "not about a rule"
 },
 {
  "claim": "Raymond declined to be archbishop of Tarragona.",
  "source": "https://www.newadvent.org/cathen/12671c.htm",
  "evidence": "the pope appointed him Archbishop of Tarragona, but the saint declined the honour",
  "scope": "not about a rule"
 },
 {
  "claim": "According to an older life of the saint, he asked his superiors for a penance because he had sometimes taken vain satisfaction in teaching.",
  "source": "https://www.ewtn.com/catholicism/saints/raymond-of-penyafort-746",
  "evidence": "enjoin him some severe penance, to expiate the vain satisfaction and complacency which he said he had sometimes taken in teaching",
  "scope": "not about a rule"
 },
 {
  "claim": "They told him to write a collection of cases of conscience to help confessors.",
  "source": "https://www.ewtn.com/catholicism/saints/raymond-of-penyafort-746",
  "evidence": "It was to write a collection of cases of conscience for the instruction and conveniency of confessors and moralists.",
  "scope": "not about a rule"
 },
 {
  "claim": "The same life says Raymond was so attentive to the poor that he gave the pope, as a penance, the task of receiving and answering all their petitions promptly.",
  "source": "https://www.ewtn.com/catholicism/saints/raymond-of-penyafort-746",
  "evidence": "He enjoined the pope, for a penance, to receive, hear, and expedite immediately all petitions presented by them.",
  "scope": "not about a rule"
 },
 {
  "claim": "In 2027, January 7 is the Thursday after [[/blog/epiphany/|Epiphany]], and St. Raymond has an optional memorial that day.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/calendar/day.cfm?date=2027-01-07",
  "evidence": "Thursday after Epiphany; Opt. Mem. of St. Raymond of Penyafort, Priest - January 07, 2027",
  "scope": "not about a rule"
 },
 {
  "claim": "Older books give January 23, so do not be surprised if a traditional calendar differs.",
  "source": "https://www.newadvent.org/cathen/12671c.htm",
  "evidence": "His feast is 23 January.",
  "scope": "former calendar"
 },
 {
  "claim": "Catholic calendars mark him on January 7 as an optional memorial.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/calendar/day.cfm?date=2027-01-07",
  "evidence": "Opt. Mem. of St. Raymond of Penyafort, Priest - January 07, 2027",
  "scope": "not about a rule"
 },
 {
  "claim": "He is also associated with lawyers in general.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/calendar/day.cfm?date=2027-01-07",
  "evidence": "Patronage: Attorneys; barristers; canon lawyers; lawyers",
  "scope": "not about a rule"
 },
 {
  "claim": "St. Raymond of Penyafort, a Dominican from Catalonia.",
  "source": "https://www.catholicculture.org/culture/liturgicalyear/calendar/day.cfm?date=2027-01-07",
  "evidence": "Patronage: Attorneys; barristers; canon lawyers; lawyers",
  "scope": "not about a rule"
 },
 {
  "claim": "Canon 212 says they are free to make their needs and desires known to their pastors, and canon 221 says they can defend their rights before the competent Church forum (canons 208 to 223).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann208-329_en.html",
  "evidence": "Can. 212 §1. Conscious of their own responsibility, the Christian faithful are bound to follow with Christian obedience",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Francis wrote that the Church's norms reflect the faith all Catholics profess, and also that they sometimes need to be changed.",
  "source": "https://www.vatican.va/content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html",
  "evidence": "these rules be obeyed, for they reflect the faith that we all profess",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Francis wrote that the Church's norms reflect the faith all Catholics profess, and also that they sometimes need to be changed.",
  "source": "https://www.vatican.va/content/francesco/en/apost_constitutions/documents/papa-francesco_costituzione-ap_20210523_pascite-gregem-dei.html",
  "evidence": "it is at times necessary to modify and adapt them to changed circumstances",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that those who deliberately fail to attend Mass on a day of obligation commit a grave sin, unless they are excused for a serious reason or dispensed by their pastor (CCC 2181).",
  "source": "https://www.vatican.va/archive/ENG0015/__P7O.HTM",
  "evidence": "2181 The Sunday Eucharist is the foundation and confirmation of all Christian practice. For this reason the faithful are obliged to participate in the Eucharist on days of obligation, unless excused for a serious reason (for example, illness, the care of infants) or dispensed by their own pastor.119 Those who deliberately fail in this obligation commit a grave sin.",
  "scope": "universal Church"
 }
]
*/
