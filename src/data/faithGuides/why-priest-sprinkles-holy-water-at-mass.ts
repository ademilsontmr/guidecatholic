import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com";
const GIRM =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html";
const CCC = "https://www.vatican.va/archive/ENG0015/";
const RUBRIC = "https://www.ewtn.com/catholicism/library/sprinkling-by-a-deacon-or-lay-minister-4812";
const OLD_AND_NEW = "https://www.ewtn.com/catholicism/library/rite-of-sprinkling-with-holy-water-4358";
const ADOREMUS = "https://adoremus.org/2020/10/the-asperges-rite/";
const ASPERGES = "https://www.newadvent.org/cathen/01793a.htm";
const HOLY_WATER = "https://www.newadvent.org/cathen/07432a.htm";
const VIGIL = "https://www.liturgies.net/Liturgies/Catholic/roman_missal/eastervigil.htm";
const OLD_TRANSLATION = "https://liturgies.net/Liturgies/Catholic/NovusOrdo.htm";
const REVIVAL = "https://www.eucharisticrevival.org/post/do-this-in-remembrance-of-me-part-8-penitential-act";

const guide: LiturgicalFeastGuide = {
  slug: "why-priest-sprinkles-holy-water-at-mass",
  title: "Why Does the Priest Sprinkle Holy Water at Mass?",
  h1: "Why Does the Priest Sprinkle Holy Water on the People at Mass?",
  description:
    "The sprinkling rite recalls your Baptism and takes the place of the Penitential Act. When it happens at Sunday Mass, what is sung and what you can do.",
  keywords:
    "why does the priest sprinkle holy water at mass, sprinkling rite catholic mass, asperges, asperges me, vidi aquam, rite of sprinkling holy water, penitential act holy water",
  readTime: "8 min",
  datePublished: "2027-01-02",
  crumb: "Holy Water Sprinkling at Mass",
  category: "Mass & Sacraments",
  lede:
    "The priest walks down the aisle with a bucket, shakes water over the pews, and people cross themselves as the drops reach them. Children love it. Adults with glasses are less sure. What is going on?",
  answer:
    "The priest sprinkles holy water at Mass to remind you of your Baptism. This sprinkling rite may replace the usual Penitential Act at the start of Sunday Mass, including the Saturday evening Mass, especially in Easter Time. The priest blesses water, sprinkles himself, the ministers and the people while a chant is sung, and then prays that God will cleanse us of our sins.",
  facts: [
    { label: "What it recalls", value: "Your Baptism" },
    { label: "When", value: "Sundays, including the Saturday evening Mass, especially in Easter Time" },
    { label: "What it replaces", value: "The usual Penitential Act" },
    { label: "Older name", value: "Asperges, from the Latin for sprinkle" },
  ],
  timelineHeading: "How the sprinkling rite developed",
  timeline: [
    { when: "Ninth century", what: "Pope Leo IV orders priests to bless water every Sunday and sprinkle the people with it." },
    { when: "Before the reform of the Missal", what: "The Asperges is sung before the principal Sunday Mass, without being part of the Mass itself." },
    { when: "Today", what: "The blessing and sprinkling may be done inside Sunday Mass, in place of the Penitential Act." },
  ],
  sections: [
    {
      id: "meaning",
      heading: "What the holy water sprinkled at Mass means",
      paragraphs: [
        `The Church's own instruction for Mass answers in one line. On Sundays, especially in Easter Time, the blessing and sprinkling of water "to recall Baptism" may take place from time to time in place of the usual act of penitence ({{${GIRM}|General Instruction of the Roman Missal, no. 51}}).`,
        `You were washed once, with water and the name of the Trinity. The Catechism teaches that by Baptism all sins are forgiven, original sin and every personal sin ({{${CCC}__P3N.HTM|Catechism, no. 1263}}). It also says that Baptism leaves a permanent mark and cannot be repeated ({{${CCC}__P3N.HTM|no. 1272}}). So the drops on your coat are no second baptism. They point back to the first one, which [[/blog/catholic-baptism-explained/|made you a member of Christ and of his Church]].`,
        `The water itself is a sacramental, a sacred sign instituted by the Church. The Catechism gives the sprinkling of holy water as an example and says that it recalls Baptism ({{${CCC}__P58.HTM|no. 1668}}). Sacramentals do not give the grace of the Holy Spirit the way the sacraments do. Through the Church's prayer they prepare us to receive grace and to cooperate with it ({{${CCC}__P58.HTM|no. 1670}}). Our guide to [[/blog/catholic-sacramentals-guide/|Catholic sacramentals]] explains the difference with more examples.`,
      ],
    },
    {
      id: "when",
      heading: "When the sprinkling rite is used at Mass",
      paragraphs: [
        `The Roman Missal places the rite in an appendix. It allows it on Sundays, especially in Easter Time, "in all churches and chapels," even at Masses anticipated on Saturday evening. When it is celebrated during Mass, it "takes the place of the usual Penitential Act" ({{${RUBRIC}|the rubric, quoted by EWTN}}).`,
        `The Missal says it "may" take place, so nothing is wrong if your parish rarely does it. Father Edward McNamara, a professor of liturgy, has suggested that a parish could use it about once a month, so that everyone gets to experience it ({{${OLD_AND_NEW}|his answer on the rite}}).`,
        `The Sunday of the [[/blog/baptism-of-the-lord-prayer-feast-guide/|Baptism of the Lord]], January 10 in 2027, is a fitting day to watch for it, since that feast turns our eyes to water and Baptism. The choice belongs to your parish.`,
        `At the Easter Vigil the sprinkling has a place of its own. The people renew their baptismal promises, and the priest sprinkles them with the blessed water while a baptismal chant is sung ({{${VIGIL}|Easter Vigil, Roman Missal}}).`,
      ],
    },
    {
      id: "steps",
      heading: "What happens during the rite, step by step",
      paragraphs: [
        `It comes right after the sign of the cross and the greeting. The full order is described by Monsignor Marc Caron in {{${ADOREMUS}|Adoremus}}, a Catholic journal on the liturgy.`,
      ],
      list: [
        "The priest stands at his chair and invites the people to ask God to bless the water.",
        "After a short silence he prays the blessing and makes the sign of the cross over the water.",
        "Where it is wanted, he may bless salt and pour it into the water. This is optional.",
        "He sprinkles himself, the other ministers and then the people, often walking down the aisle, while a chant is sung.",
        "Back at his chair, he asks God to cleanse us of our sins and, through this Eucharist, to make us worthy to share the table of his Kingdom.",
        "Mass goes on with the Gloria when the day calls for it, or with the opening prayer in Advent and Lent.",
      ],
      callout: {
        label: "What you can do",
        text: "The priest makes the sign of the cross when he sprinkles himself, and you can make it too as the water comes your way. Think of the day you were baptized, thank God for it, and join the singing.",
      },
    },
    {
      id: "asperges",
      heading: "Asperges me and Vidi aquam: what is sung",
      paragraphs: [
        `Older Catholics may call the rite the Asperges, from the Latin word for sprinkle. The name comes from the first words of the chant, a line of the penitential psalm that we now number 51: "Thou shalt sprinkle me with hyssop, and I shall be cleansed" ({{${CBO}/bible/psalms/50/|Psalm 50:9 in the Douay-Rheims numbering}}). Hyssop was a plant, and its branch served to sprinkle, much as the priest's sprinkler does now ({{${REVIVAL}|National Eucharistic Revival}}). You can pray the whole of [[/blog/psalm-51/|Psalm 51, the Miserere]], before Mass.`,
        `In Easter Time the song changes. The chant called Vidi aquam, "I saw water," describes water flowing from the right side of the Temple and saving all whom it reaches ({{${VIGIL}|the chant at the Easter Vigil}}). It draws on the vision of the prophet Ezekiel, who saw water come out from the Temple on the right side ({{${CBO}/bible/ezekiel/47/|Ezekiel 47:1-2}}).`,
      ],
      table: {
        caption: "Two chants you are likely to hear",
        headers: ["Time of year", "Chant", "Where it comes from"],
        rows: [
          ["Outside Easter Time", "\"Sprinkle me with hyssop\" (Asperges me)", "Psalm 51 (50):9"],
          ["Outside Easter Time, another choice", "\"I will pour clean water\"", "Ezekiel 36:25-26"],
          ["Easter Time", "\"I saw water\" (Vidi aquam)", "Based on Ezekiel 47"],
        ],
      },
    },
    {
      id: "bible",
      heading: "Where the sprinkling of water comes from in the Bible",
      paragraphs: [
        `God promises through Ezekiel: "I will pour upon you clean water, and you shall be cleansed," and then a new heart and a new spirit ({{${CBO}/bible/ezekiel/36/|Ezekiel 36:25-26}}). This is one of the texts that can be sung while the priest sprinkles ({{${OLD_TRANSLATION}|Order of Mass, earlier English translation}}).`,
        `The Catechism reads the story of water across the whole Bible: the Spirit over the waters at creation, Noah's ark, the crossing of the Red Sea and of the Jordan all prefigure Baptism ({{${CCC}__P3I.HTM|nos. 1217 to 1222}}). Then comes the Cross. Blood and water flowed from the pierced side of Jesus ({{${CBO}/bible/john/19/|John 19:34}}), and the Catechism calls them types, or figures, of Baptism and the Eucharist ({{${CCC}__P3I.HTM|no. 1225}}). Water also signifies the action of the Holy Spirit in Baptism ({{${CCC}__P21.HTM|no. 694}}).`,
        `The salt has its own story. The prophet Eliseus, whom many Bibles call Elisha, threw salt into a spring and the Lord healed the water ({{${CBO}/bible/2-kings/2/|4 Kings 2:19-22, numbered 2 Kings in most Bibles}}). The blessing of salt in the rite recalls him ({{${OLD_TRANSLATION}|Order of Mass, earlier translation}}).`,
      ],
    },
    {
      id: "sins",
      heading: "Does the sprinkling rite forgive sins?",
      paragraphs: [
        `It does not replace confession. Even the ordinary Penitential Act, whose place the sprinkling takes, ends with an absolution that "lacks the efficacy of the Sacrament of Penance" ({{${GIRM}|General Instruction, no. 51}}).`,
        `For everyday faults, the Eucharist you are about to celebrate matters greatly: the charity it strengthens "wipes away venial sins" ({{${CCC}__P42.HTM|Catechism, no. 1394}}). Mortal sin is different. Someone who is aware of one must not receive Communion without first receiving sacramental absolution, unless there is a grave reason and no possibility of confessing ({{${CCC}__P4D.HTM|no. 1457}}). You can prepare with an [[/blog/examination-of-conscience-before-confession/|examination of conscience]], and if it has been a long time, here is [[/blog/how-to-go-to-confession-guide/|what to say in confession]].`,
      ],
    },
    {
      id: "history",
      heading: "How old is the Sunday sprinkling?",
      paragraphs: [
        `Very old. The Catholic Encyclopedia of 1907 reports that in the ninth century Pope Leo IV ordered each priest to bless water every Sunday in his church and sprinkle the people with it ({{${HOLY_WATER}|Holy Water}}). Another article in the same work says the ceremony was in use at least from the tenth century and grew out of an earlier custom of blessing water for the faithful on Sundays ({{${ASPERGES}|Asperges}}).`,
        `Before the present reform of the Missal, the Asperges was done before the principal Mass each Sunday and was not considered part of the Mass. The rite used today is joined to the Mass, includes the blessing of the water and was designed to recall Baptism ({{${OLD_AND_NEW}|Father Edward McNamara, EWTN}}).`,
        `You also meet blessed water at the church door, and our page on [[/blog/holy-water-sacramental/|holy water as a sacramental]] covers its use at home. There you also make [[/blog/sign-of-the-cross-catholic/|the sign of the cross]], the same gesture with which the whole Mass begins.`,
      ],
    },
    {
      id: "at-home",
      heading: "How to carry the reminder of Baptism home",
      paragraphs: [
        `Find out the date of your Baptism and mark it on the calendar. Our guide shows [[/blog/how-to-celebrate-your-baptism-anniversary/|how to celebrate your baptism anniversary]] with a candle, a prayer and the promises.`,
        `Until the feast on January 10 you can also pray the {{${CBO}/novenas/baptism/|Baptism Novena on Catholic Bible Online}}, which runs from January 1 to January 9 in 2027 and may be prayed at other times before a Baptism. Families with questions about the Jordan can read [[/blog/why-was-jesus-baptized/|why Jesus was baptized though he had no sin]]. To see where the sprinkling fits among everything else on Sunday, follow [[/blog/complete-guide-to-the-catholic-mass/|each part of the Mass]].`,
      ],
    },
  ],
  prayerHeading: "A short prayer when the water reaches you",
  prayer:
    "Father, I thank you for my Baptism, when you made me your child. Wash me of my sins, renew the gift of your Holy Spirit in me, and keep me faithful to your Son until I see you. Amen.",
  related: [
    { href: "/blog/holy-water-sacramental/", label: "Holy water: the sacramental" },
    { href: "/blog/how-to-celebrate-your-baptism-anniversary/", label: "How to celebrate your baptism anniversary" },
    { href: "/blog/baptism-of-the-lord-prayer-feast-guide/", label: "Baptism of the Lord: prayers and readings" },
    { href: "/blog/complete-guide-to-the-catholic-mass/", label: "Every part of the Mass explained" },
    { href: `${CBO}/novenas/baptism/`, label: "Baptism Novena on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "What is the sprinkling rite called?",
      answer:
        "The Missal calls it the Rite for the Blessing and Sprinkling of Water. Many Catholics call it the Asperges, after the Latin chant that begins \"Sprinkle me\".",
    },
    {
      question: "Why was there no \"Lord, I confess\" at Mass today?",
      answer:
        "If the priest sprinkled holy water, that rite took the place of the usual Penitential Act, the moment when you might otherwise have prayed \"I confess\".",
    },
    {
      question: "Can the sprinkling rite be done at a Saturday evening Mass?",
      answer:
        "Yes. The Missal allows it even at Masses anticipated on Saturday evening.",
    },
    {
      question: "Is the sprinkling of holy water a new baptism?",
      answer:
        "No. The Church teaches that Baptism cannot be repeated. The sprinkling is a sacramental that recalls the Baptism you have already received.",
    },
    {
      question: "Should I make the sign of the cross when I am sprinkled?",
      answer:
        "It is a fitting thing to do, just as you do with holy water at the church door. If the drops do not reach you, you can still pray with everyone and remember your Baptism.",
    },
  ],
};

export default guide;

/* FACTS
[
 {
  "claim": [
   "The priest sprinkles holy water at Mass to remind you of your Baptism.",
   "The sprinkling rite recalls your Baptism and takes the place of the Penitential Act."
  ],
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "in place of the customary Act of Penitence, from time to time the blessing and sprinkling of water to recall Baptism may take place",
  "scope": "universal Church"
 },
 {
  "claim": "This sprinkling rite may replace the usual Penitential Act at the start of Sunday Mass, including the Saturday evening Mass, especially in Easter Time.",
  "source": "https://www.ewtn.com/catholicism/library/sprinkling-by-a-deacon-or-lay-minister-4812",
  "evidence": "even in Masses anticipated on Saturday evenings. If this rite is celebrated during Mass, it takes the place of the usual Penitential Act",
  "scope": "universal Church"
 },
 {
  "claim": "The priest blesses water, sprinkles himself, the ministers and the people while a chant is sung, and then prays that God will cleanse us of our sins.",
  "source": "https://adoremus.org/2020/10/the-asperges-rite/",
  "evidence": "May almighty God cleanse us of our sins, and through the celebration of this Eucharist make us worthy to share at the table of his Kingdom",
  "scope": "universal Church"
 },
 {
  "claim": "Pope Leo IV orders priests to bless water every Sunday and sprinkle the people with it.",
  "source": "https://www.newadvent.org/cathen/07432a.htm",
  "evidence": "At that time Pope Leo IV ordered that each priest bless water every Sunday in his own church and sprinkle the people with it",
  "scope": "not about a rule"
 },
 {
  "claim": "The Asperges is sung before the principal Sunday Mass, without being part of the Mass itself.",
  "source": "https://www.ewtn.com/catholicism/library/rite-of-sprinkling-with-holy-water-4358",
  "evidence": "was done before the principal Mass every Sunday. It was not considered as being part of the Mass in any way",
  "scope": "former calendar"
 },
 {
  "claim": "On Sundays, especially in Easter Time, the blessing and sprinkling of water \"to recall Baptism\" may take place from time to time in place of the usual act of penitence (General Instruction of the Roman Missal, no. 51).",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "51. Then the priest invites those present to take part in the Act of Penitence",
  "scope": "universal Church"
 },
 {
  "claim": "On Sundays, especially in Easter Time, the blessing and sprinkling of water \"to recall Baptism\" may take place from time to time in place of the usual act of penitence (General Instruction of the Roman Missal, no. 51).",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "On Sundays, especially in the Season of Easter, in place of the customary Act of Penitence, from time to time the blessing and sprinkling of water to recall Baptism may take place",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism teaches that by Baptism all sins are forgiven, original sin and every personal sin (Catechism, no. 1263).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "1263 By Baptism all sins are forgiven, original sin and all personal sins",
  "scope": "universal Church"
 },
 {
  "claim": [
   "It also says that Baptism leaves a permanent mark and cannot be repeated (no. 1272).",
   "The Church teaches that Baptism cannot be repeated."
  ],
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "No sin can erase this mark, even if sin prevents Baptism from bearing the fruits of salvation",
  "scope": "universal Church"
 },
 {
  "claim": [
   "It also says that Baptism leaves a permanent mark and cannot be repeated (no. 1272).",
   "The Church teaches that Baptism cannot be repeated."
  ],
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "Given once for all, Baptism cannot be repeated.",
  "scope": "universal Church"
 },
 {
  "claim": "The water itself is a sacramental, a sacred sign instituted by the Church.",
  "source": "https://www.vatican.va/archive/ENG0015/__P58.HTM",
  "evidence": "instituted sacramentals. These are sacred signs which bear a resemblance to the sacraments",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism gives the sprinkling of holy water as an example and says that it recalls Baptism (no. 1668).",
  "source": "https://www.vatican.va/archive/ENG0015/__P58.HTM",
  "evidence": "the sign of the cross, or the sprinkling of holy water (which recalls Baptism)",
  "scope": "universal Church"
 },
 {
  "claim": "Through the Church's prayer they prepare us to receive grace and to cooperate with it (no. 1670).",
  "source": "https://www.vatican.va/archive/ENG0015/__P58.HTM",
  "evidence": "by the Church's prayer, they prepare us to receive grace and dispose us to cooperate with it",
  "scope": "universal Church"
 },
 {
  "claim": "It allows it on Sundays, especially in Easter Time, \"in all churches and chapels,\" even at Masses anticipated on Saturday evening.",
  "source": "https://www.ewtn.com/catholicism/library/sprinkling-by-a-deacon-or-lay-minister-4812",
  "evidence": "from time to time in all churches and chapels, even in Masses anticipated on Saturday evenings",
  "scope": "universal Church"
 },
 {
  "claim": [
   "When it is celebrated during Mass, it \"takes the place of the usual Penitential Act\" (the rubric, quoted by EWTN).",
   "The Missal allows it even at Masses anticipated on Saturday evening."
  ],
  "source": "https://www.ewtn.com/catholicism/library/sprinkling-by-a-deacon-or-lay-minister-4812",
  "evidence": "even in Masses anticipated on Saturday evenings. If this rite is celebrated during Mass, it takes the place of the usual Penitential Act",
  "scope": "universal Church"
 },
 {
  "claim": "The Missal says it \"may\" take place, so nothing is wrong if your parish rarely does it.",
  "source": "https://www.ewtn.com/catholicism/library/sprinkling-by-a-deacon-or-lay-minister-4812",
  "evidence": "the blessing and sprinkling of water as a memorial of Baptism may take place from time to time",
  "scope": "universal Church"
 },
 {
  "claim": "Father Edward McNamara, a professor of liturgy, has suggested that a parish could use it about once a month, so that everyone gets to experience it (his answer on the rite).",
  "source": "https://www.ewtn.com/catholicism/library/rite-of-sprinkling-with-holy-water-4358",
  "evidence": "it could be done once a month or so, either at the principal Mass or all Masses",
  "scope": "not about a rule"
 },
 {
  "claim": "The people renew their baptismal promises, and the priest sprinkles them with the blessed water while a baptismal chant is sung (Easter Vigil, Roman Missal).",
  "source": "https://www.liturgies.net/Liturgies/Catholic/roman_missal/eastervigil.htm",
  "evidence": "The Priest sprinkles the people with the blessed water, while all sing",
  "scope": "universal Church"
 },
 {
  "claim": "The name comes from the first words of the chant, a line of the penitential psalm that we now number 51: \"Thou shalt sprinkle me with hyssop, and I shall be cleansed\" (Psalm 50:9 in the Douay-Rheims numbering).",
  "source": "https://catholicbibleonline.com/bible/psalms/50/",
  "evidence": "Thou shalt sprinkle me with hyssop, and I shall be cleansed",
  "scope": "not about a rule"
 },
 {
  "claim": "The chant called Vidi aquam, \"I saw water,\" describes water flowing from the right side of the Temple and saving all whom it reaches (the chant at the Easter Vigil).",
  "source": "https://www.liturgies.net/Liturgies/Catholic/roman_missal/eastervigil.htm",
  "evidence": "I saw water flowing from the Temple, from its right-hand side, alleluia; and all to whom this water came were saved",
  "scope": "universal Church"
 },
 {
  "claim": "God promises through Ezekiel: \"I will pour upon you clean water, and you shall be cleansed,\" and then a new heart and a new spirit (Ezekiel 36:25-26).",
  "source": "https://catholicbibleonline.com/bible/ezekiel/36/",
  "evidence": "I will pour upon you clean water, and you shall be cleansed",
  "scope": "not about a rule"
 },
 {
  "claim": "The Catechism reads the story of water across the whole Bible: the Spirit over the waters at creation, Noah's ark, the crossing of the Red Sea and of the Jordan all prefigure Baptism (nos. 1217 to 1222).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3I.HTM",
  "evidence": "1217 In the liturgy of the Easter Vigil, during the blessing of the baptismal water",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism reads the story of water across the whole Bible: the Spirit over the waters at creation, Noah's ark, the crossing of the Red Sea and of the Jordan all prefigure Baptism (nos. 1217 to 1222).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3I.HTM",
  "evidence": "1222 Finally, Baptism is prefigured in the crossing of the Jordan River",
  "scope": "universal Church"
 },
 {
  "claim": "Blood and water flowed from the pierced side of Jesus (John 19:34), and the Catechism calls them types, or figures, of Baptism and the Eucharist (no. 1225).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3I.HTM",
  "evidence": "1225 In his Passover Christ opened to all men the fountain of Baptism",
  "scope": "universal Church"
 },
 {
  "claim": "Blood and water flowed from the pierced side of Jesus (John 19:34), and the Catechism calls them types, or figures, of Baptism and the Eucharist (no. 1225).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3I.HTM",
  "evidence": "water that flowed from the pierced side of the crucified Jesus are types of Baptism and the Eucharist",
  "scope": "universal Church"
 },
 {
  "claim": "Water also signifies the action of the Holy Spirit in Baptism (no. 694).",
  "source": "https://www.vatican.va/archive/ENG0015/__P21.HTM",
  "evidence": "694 Water. the symbolism of water signifies the Holy Spirit's action in Baptism",
  "scope": "universal Church"
 },
 {
  "claim": "The prophet Eliseus, whom many Bibles call Elisha, threw salt into a spring and the Lord healed the water (4 Kings 2:19-22, numbered 2 Kings in most Bibles).",
  "source": "https://catholicbibleonline.com/bible/2-kings/2/",
  "evidence": "cast the salt into it, and said: Thus saith the Lord: I have healed these waters",
  "scope": "not about a rule"
 },
 {
  "claim": "Even the ordinary Penitential Act, whose place the sprinkling takes, ends with an absolution that \"lacks the efficacy of the Sacrament of Penance\" (General Instruction, no. 51).",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "51. Then the priest invites those present to take part in the Act of Penitence",
  "scope": "universal Church"
 },
 {
  "claim": "Even the ordinary Penitential Act, whose place the sprinkling takes, ends with an absolution that \"lacks the efficacy of the Sacrament of Penance\" (General Instruction, no. 51).",
  "source": "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html",
  "evidence": "The rite concludes with the priest's absolution, which, however, lacks the efficacy of the Sacrament of Penance",
  "scope": "universal Church"
 },
 {
  "claim": "For everyday faults, the Eucharist you are about to celebrate matters greatly: the charity it strengthens \"wipes away venial sins\" (Catechism, no. 1394).",
  "source": "https://www.vatican.va/archive/ENG0015/__P42.HTM",
  "evidence": "1394 As bodily nourishment restores lost strength",
  "scope": "universal Church"
 },
 {
  "claim": "For everyday faults, the Eucharist you are about to celebrate matters greatly: the charity it strengthens \"wipes away venial sins\" (Catechism, no. 1394).",
  "source": "https://www.vatican.va/archive/ENG0015/__P42.HTM",
  "evidence": "and this living charity wipes away venial sins",
  "scope": "universal Church"
 },
 {
  "claim": "Someone who is aware of one must not receive Communion without first receiving sacramental absolution, unless there is a grave reason and no possibility of confessing (no. 1457).",
  "source": "https://www.vatican.va/archive/ENG0015/__P4D.HTM",
  "evidence": "1457 According to the Church's command",
  "scope": "universal Church"
 },
 {
  "claim": "Someone who is aware of one must not receive Communion without first receiving sacramental absolution, unless there is a grave reason and no possibility of confessing (no. 1457).",
  "source": "https://www.vatican.va/archive/ENG0015/__P4D.HTM",
  "evidence": "without having first received sacramental absolution, unless he has a grave reason for receiving Communion and there is no possibility of going to confession",
  "scope": "universal Church"
 },
 {
  "claim": "The Catholic Encyclopedia of 1907 reports that in the ninth century Pope Leo IV ordered each priest to bless water every Sunday in his church and sprinkle the people with it (Holy Water).",
  "source": "https://www.newadvent.org/cathen/07432a.htm",
  "evidence": "At that time Pope Leo IV ordered that each priest bless water every Sunday in his own church and sprinkle the people with it",
  "scope": "not about a rule"
 },
 {
  "claim": "The Catholic Encyclopedia of 1907 reports that in the ninth century Pope Leo IV ordered each priest to bless water every Sunday in his church and sprinkle the people with it (Holy Water).",
  "source": "https://www.newadvent.org/cathen/01793a.htm",
  "evidence": "Wynne, J. (1907). Asperges. In The Catholic Encyclopedia",
  "scope": "not about a rule"
 },
 {
  "claim": "Another article in the same work says the ceremony was in use at least from the tenth century and grew out of an earlier custom of blessing water for the faithful on Sundays (Asperges).",
  "source": "https://www.newadvent.org/cathen/01793a.htm",
  "evidence": "The ceremony has been in use at least from the tenth century, growing out of the custom of early antiquity of blessing water for the faithful on Sundays",
  "scope": "not about a rule"
 },
 {
  "claim": "The Missal calls it the Rite for the Blessing and Sprinkling of Water.",
  "source": "https://www.ewtn.com/catholicism/library/sprinkling-by-a-deacon-or-lay-minister-4812",
  "evidence": "Rite for the Blessing and Sprinkling of Water",
  "scope": "universal Church"
 },
 {
  "claim": "Many Catholics call it the Asperges, after the Latin chant that begins \"Sprinkle me\".",
  "source": "https://www.newadvent.org/cathen/01793a.htm",
  "evidence": "so called from the words intoned at the beginning of the ceremony",
  "scope": "former calendar"
 },
 {
  "claim": "Before the present reform of the Missal, the Asperges was done before the principal Mass each Sunday and was not considered part of the Mass.",
  "source": "https://www.ewtn.com/catholicism/library/rite-of-sprinkling-with-holy-water-4358",
  "evidence": "was done before the principal Mass every Sunday. It was not considered as being part of the Mass in any way",
  "scope": "former calendar"
 },
 {
  "claim": "The rite used today is joined to the Mass, includes the blessing of the water and was designed to recall Baptism (Father Edward McNamara, EWTN).",
  "source": "https://www.ewtn.com/catholicism/library/rite-of-sprinkling-with-holy-water-4358",
  "evidence": "The present rite is more closely tied to the Mass itself as well as designedly recalling baptism",
  "scope": "universal Church"
 },
 {
  "claim": "Hyssop was a plant, and its branch served to sprinkle, much as the priest's sprinkler does now (National Eucharistic Revival).",
  "source": "https://www.eucharisticrevival.org/post/do-this-in-remembrance-of-me-part-8-penitential-act",
  "evidence": "a branch serving the function of the aspergillum",
  "scope": "not about a rule"
 },
 {
  "claim": "This is one of the texts that can be sung while the priest sprinkles (Order of Mass, earlier English translation).",
  "source": "https://liturgies.net/Liturgies/Catholic/NovusOrdo.htm",
  "evidence": "I will pour clean water over you and wash away all your defilement",
  "scope": "universal Church"
 },
 {
  "claim": "The blessing of salt in the rite recalls him (Order of Mass, earlier translation).",
  "source": "https://liturgies.net/Liturgies/Catholic/NovusOrdo.htm",
  "evidence": "as once you blessed the salt scattered over the water by the prophet Elisha",
  "scope": "universal Church"
 },
 {
  "claim": "Where it is wanted, he may bless salt and pour it into the water.",
  "source": "https://adoremus.org/2020/10/the-asperges-rite/",
  "evidence": "the addition of salt to the water is optional",
  "scope": "universal Church"
 },
 {
  "claim": "Mass goes on with the Gloria when the day calls for it, or with the opening prayer in Advent and Lent.",
  "source": "https://adoremus.org/2020/10/the-asperges-rite/",
  "evidence": "to the Gloria, if required by the rubrics, or to the collect for Mass in the Advent and Lenten seasons",
  "scope": "universal Church"
 },
 {
  "claim": "The priest makes the sign of the cross when he sprinkles himself, and you can make it too as the water comes your way.",
  "source": "https://adoremus.org/2020/10/the-asperges-rite/",
  "evidence": "sprinkles himself by touching his forehead with the sprinkler, making the sign of the cross",
  "scope": "universal Church"
 },
 {
  "claim": "It also says that Baptism leaves a permanent mark and cannot be repeated (no. 1272).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "1272 Incorporated into Christ by Baptism, the person baptized is configured to Christ",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism gives the sprinkling of holy water as an example and says that it recalls Baptism (no. 1668).",
  "source": "https://www.vatican.va/archive/ENG0015/__P58.HTM",
  "evidence": "1668 Sacramentals are instituted for the sanctification of certain ministries of the Church",
  "scope": "universal Church"
 },
 {
  "claim": "Through the Church's prayer they prepare us to receive grace and to cooperate with it (no. 1670).",
  "source": "https://www.vatican.va/archive/ENG0015/__P58.HTM",
  "evidence": "1670 Sacramentals do not confer the grace of the Holy Spirit",
  "scope": "universal Church"
 }
]
*/
