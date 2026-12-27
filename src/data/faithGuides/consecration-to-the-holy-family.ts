import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/";
const LEO_1890 = "https://www.vatican.va/content/leo-xiii/la/letters/documents/hf_l-xiii_let_18901120_novum-argumentum.html";
const ENCHIRIDION =
  "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html";
const INDULGENCE_CONDITIONS =
  "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_pro_20000129_indulgence_en.html";
const DIRECTORY =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html";
const FAMILIARIS =
  "https://www.vatican.va/content/john-paul-ii/en/apost_exhortations/documents/hf_jp-ii_exh_19811122_familiaris-consortio.html";
const CATECHISM_533 = "https://www.vatican.va/archive/ENG0015/__P1L.HTM";
const FEAST_HISTORY = "https://www.newliturgicalmovement.org/2022/01/the-feast-of-holy-family.html";

const guide: LiturgicalFeastGuide = {
  slug: "consecration-to-the-holy-family",
  title: "Consecration to the Holy Family: Prayer and How to Do It",
  h1: "Consecration to the Holy Family: The Prayer, the Indulgence and How to Do It at Home",
  description:
    "Pray Leo XIII's act of consecration together before an image of the Holy Family. The full prayer, a simple home rite, and the plenary indulgence for the first time.",
  keywords:
    "consecration to the holy family, act of consecration to the holy family, holy family consecration prayer, family consecration prayer catholic, how to consecrate your family to the holy family, leo xiii holy family prayer, holy family plenary indulgence, feast of the holy family at home",
  readTime: "9 min",
  datePublished: "2026-12-27",
  crumb: "Consecration to the Holy Family",
  category: "Family & Parenting",
  lede:
    "Jesus spent most of his life on earth in a house, with a mother, a man who worked with his hands, meals, chores and prayers. A family that consecrates itself to the Holy Family asks him to live in its own house in the same way.",
  answer:
    "To consecrate your family to the Holy Family, gather before an image of Jesus, Mary and Joseph and pray an approved act of consecration together, such as the one Pope Leo XIII published in 1890. Invite a priest or deacon if you can. If not, a parent may lead it. The Church grants a plenary indulgence, under the usual conditions, on the day a family does this for the first time, and a partial one on each anniversary.",
  facts: [
    { label: "What you need", value: "An image of the Holy Family and an approved prayer" },
    { label: "Who leads it", value: "A priest or deacon if possible, otherwise someone in the family" },
    { label: "Best day", value: "The feast of the Holy Family: December 27 in 2026. Any day is valid" },
    { label: "Indulgence", value: "Plenary the first time, partial on the anniversary" },
  ],
  timelineHeading: "How the devotion grew",
  timeline: [
    { when: "1890", what: "Leo XIII publishes a formula for families who consecrate themselves to the Holy Family, and a second prayer to say every day." },
    { when: "1892", what: "With the letter Neminem fugit he brings the many Holy Family associations together." },
    { when: "1893", what: "He institutes a feast of the Holy Family for the dioceses that ask for it." },
    { when: "1921", what: "Benedict XV places the feast on the calendar of the whole Church, on the Sunday after Epiphany." },
    { when: "1969", what: "The feast moves to the Sunday after Christmas, where it is today." },
  ],
  sections: [
    {
      id: "what-it-means",
      heading: "What a family does when it consecrates itself",
      paragraphs: [
        "To consecrate is to set apart for God. We already belong to him by Baptism, and nothing can be added to that sacrament. An act of consecration says yes to it again, aloud and together, and places the whole household under the care of Jesus, Mary and Joseph.",
        `The model is a real home. The Gospel sums up some thirty years in a line: Jesus "went down with them, and came to Nazareth, and was subject to them" ({{${CBO}bible/luke/2/|Luke 2:51}}). The Catechism, quoting St. Paul VI, calls that house "the school where we begin to understand the life of Jesus" ({{${CATECHISM_533}|CCC 533}}). Its lessons are silence, family life and work, which every home can practice.`,
        `It was not an easy life. St. John Paul II recalled that the Holy Family "underwent trials of poverty, persecution and exile," and he called it the "prototype and example for all Christian families" ({{${FAMILIARIS}|Familiaris Consortio, 86}}). A family with debts, an illness or an empty chair at the table is not too broken for this prayer.`,
        "This consecration is about the people. If you want to bless the building room by room, or are thinking of the Sacred Heart, read our guide on [[/blog/how-to-consecrate-your-home-to-god/|how to consecrate your home to God]].",
      ],
    },
    {
      id: "two-prayers",
      heading: "The two prayers of Leo XIII, and which one is the consecration",
      paragraphs: [
        `Some websites print one of these prayers under the name of the other. The Vatican's text of the Pope's letter of November 20, 1890 clears it up, because it gives both, each with its own title ({{${LEO_1890}|Leo XIII, in Latin}}).`,
      ],
      table: {
        caption: "Two prayers from the same letter",
        headers: ["Prayer", "How it begins", "When to say it"],
        rows: [
          ["The formula of consecration", "\"O Jesus, our most loving Redeemer\"", "On the day the family consecrates itself, and to renew it"],
          ["The daily prayer", "\"O most loving Jesus\"", "Every day, before the image of the Holy Family"],
        ],
      },
      callout: {
        label: "In short",
        text: "Say the first prayer once, with some solemnity. Keep the second one near the image and say it at night. The consecration is at the end of this page, and the daily prayer is further down.",
      },
    },
    {
      id: "how-to-do-it",
      heading: "How to do it at home, step by step",
      paragraphs: [
        "There is no obligatory ceremony for this. What the Church asks for the indulgence is the approved prayer, said devoutly before the image. The other steps here are our suggestion, and they take about fifteen minutes.",
      ],
      list: [
        "Choose the day and tell everyone in advance. The feast of the Holy Family is ideal, and so is a wedding anniversary or the day a child was baptized.",
        "Ask your parish priest or deacon if he can come. Even if he cannot, he may be able to bless the image after Mass.",
        "Put the image where the family really passes every day, not in a room for visitors. The Nativity scene you already have shows the Holy Family, and it is a lovely place to pray at Christmas.",
        "Go to Mass together that day, and to confession in the days around it.",
        `Light a candle, make the Sign of the Cross, and let someone read {{${CBO}bible/luke/2/|Luke 2:41-52}}, the finding of Jesus in the Temple.`,
        "Leave a minute of silence. Each person may name one thing to ask for the family.",
        "Kneel, if you can, and pray the act of consecration. One person reads it slowly, or everyone reads together.",
        "Finish with an Our Father, a Hail Mary and a Glory Be, and pray for the intentions of the Pope.",
        "Write the date on the back of the image. You will want it next year.",
      ],
    },
    {
      id: "indulgence",
      heading: "The plenary indulgence",
      paragraphs: [
        `This is the first grant in the Church's official list. The members of a family receive a plenary indulgence on the day they are first consecrated to the Sacred Heart of Jesus or to the Holy Family, by a priest or deacon if that is possible, when they devoutly recite a duly approved prayer before the image. On the anniversary the indulgence is partial ({{${ENCHIRIDION}|Enchiridion of Indulgences, grant 1, in Latin}}).`,
        `The usual conditions apply to each person ({{${INDULGENCE_CONDITIONS}|Apostolic Penitentiary}}):`,
      ],
      list: [
        "Be in the state of grace and free from attachment to any sin, even venial sin.",
        "Go to confession, within about twenty days before or after.",
        "Receive Holy Communion, best of all on the day itself.",
        "Pray for the intentions of the Pope. An Our Father and a Hail Mary are suggested.",
      ],
      callout: {
        label: "A detail about the text",
        text: "The indulgence asks for an approved prayer. The English on this page is our own translation of Leo XIII's Latin. If you want to be certain about the indulgence, ask your parish for the version in an approved prayer book. The consecration itself is a good and holy act in either case.",
      },
    },
    {
      id: "daily-prayer",
      heading: "The daily prayer before the image",
      paragraphs: [
        "A consecration lasts when it becomes a habit. Leo XIII gave families this short prayer for every day, translated here from the Latin:",
        "\"O most loving Jesus, who by your wonderful virtues and by the example of your home life consecrated the family you chose on earth, look with mercy on this our home, which kneels at your feet and asks for your favor. Remember that this home is yours, for it has given and dedicated itself to you with special devotion. Kindly protect it, rescue it from dangers, come to its help in need, and give it the strength to persevere always in the imitation of your Holy Family, so that, faithful in your service and love throughout this mortal life, it may at last praise you for ever in heaven.",
        "\"O Mary, sweetest Mother, we implore your help, certain that your divine Son will hear your prayers. And you, most glorious patriarch St. Joseph, come to our aid with your powerful patronage, and place our prayers in the hands of Mary, to be offered to Jesus Christ. Amen.\"",
        `If that is long for small children, begin with "Jesus, Mary and Joseph, keep us in your love" and let it grow. Our guide on [[/blog/how-to-pray-as-a-family/|praying as a family]] has ideas for each age, and you can pray the {{${CBO}novenas/holy-family/|novena to the Holy Family}} on Catholic Bible Online in the nine days before you renew the consecration.`,
      ],
    },
    {
      id: "on-the-feast",
      heading: "What the Church suggests for the feast itself",
      paragraphs: [
        `The Vatican's guide to popular devotion says that this day is an opportunity "for the renewal of our entrustment to the patronage of the Holy Family of Nazareth." It also suggests the blessing of children, the renewal of marriage vows, and promises between engaged couples, and it encourages the whole family to go to Mass together, as Jesus, Mary and Joseph went up to Jerusalem ({{${DIRECTORY}|Directory on Popular Piety, no. 112}}).`,
        "The feast is kept on the Sunday between Christmas and January 1. When Christmas is itself a Sunday, it is kept on Friday, December 30.",
      ],
      table: {
        caption: "The feast of the Holy Family in the coming years",
        headers: ["Year", "Date"],
        rows: [
          ["2026", "Sunday, December 27"],
          ["2027", "Sunday, December 26"],
          ["2028", "Sunday, December 31"],
          ["2029", "Sunday, December 30"],
        ],
      },
    },
    {
      id: "when-not-everyone-joins",
      heading: "When not everyone wants to take part",
      paragraphs: [
        "In many homes a husband, a wife or a grown child does not practice the faith. Invite them simply and without pressure, and accept a no with peace. Those who wish to pray can pray, and they can entrust the others to Jesus, Mary and Joseph by name. Nobody can be consecrated by force, and everybody can be prayed for.",
        "A mother or father raising children alone, a grandmother with her grandchildren, or a couple without children are a family and may do this too. If someone lives far away, agree on the hour and pray by telephone.",
        `Afterward, look for small changes rather than great feelings: grace before meals, an apology before bed, Sunday Mass that is not negotiable. That is what Joshua promised: "as for me and my house we will serve the Lord" ({{${CBO}bible/joshua/24/|Joshua 24:15}}). The Church has a name for such a home, the [[/blog/what-is-the-domestic-church/|domestic church]].`,
      ],
    },
    {
      id: "history",
      heading: "Why Leo XIII wanted this for families",
      paragraphs: [
        `Leo XIII believed that the life of society depends on the life of the home. He united the associations of the Holy Family, gave the Church a feast, and even wrote hymns for its Office. Benedict XV extended the feast to the whole Church in 1921, after the ruin of the First World War ({{${FEAST_HISTORY}|New Liturgical Movement}}).`,
        "For Mass, readings and prayers of the day, see our [[/blog/holy-family-sunday-prayer-feast-guide/|Holy Family Sunday guide]].",
      ],
    },
  ],
  prayerHeading: "Act of consecration of a family to the Holy Family (Leo XIII, 1890)",
  prayer:
    "O Jesus, our most loving Redeemer, sent from heaven to enlighten the world by your teaching and example, you chose to spend the greater part of your mortal life in the humble home of Nazareth, subject to Mary and Joseph, and you consecrated that Family which was to be the example of all Christian families. Graciously receive this our home, which now dedicates itself wholly to you. Protect it and guard it. Strengthen in it your holy fear, with the peace and harmony of Christian charity, so that it may become like the divine model of your own Family, and that all who belong to it, without exception, may share in everlasting happiness. O Mary, most loving Mother of Jesus Christ and our Mother, by your kindness and mercy obtain that Jesus may accept this our consecration, and pour out on us his gifts and blessings. O Joseph, most holy guardian of Jesus and Mary, help us by your prayers in every need of soul and body, so that together with you and the Blessed Virgin Mary we may give eternal praise and thanks to Jesus Christ, our divine Redeemer. Amen.",
  related: [
    { href: "/blog/holy-family-novena/", label: "Holy Family novena, day by day" },
    { href: "/blog/novena-for-family-peace-catholic/", label: "Novena for family peace" },
    { href: "/blog/saint-joseph-complete-guide/", label: "Saint Joseph, patron of families" },
    { href: "/blog/plenary-indulgence-guide/", label: "Plenary indulgences: how they work" },
    { href: "/blog/catholic-feast-days/holy-family-sunday/", label: "The feast of the Holy Family: meaning and traditions" },
    { href: `${CBO}prayers/family-prayer/`, label: "Prayers for the whole family, on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "Do we need a priest to consecrate our family to the Holy Family?",
      answer:
        "No. The Church prefers a priest or deacon when that is possible, so ask yours. If he cannot come, someone in the family can lead the prayer.",
    },
    {
      question: "What is the prayer of consecration to the Holy Family?",
      answer:
        "The formula published by Leo XIII in 1890 begins \"O Jesus, our most loving Redeemer.\" The full text is on this page. The similar prayer that begins \"O most loving Jesus\" is his daily prayer before the image.",
    },
    {
      question: "Does it have to be done on the feast of the Holy Family?",
      answer:
        "No. Any day will do, and the indulgence is for the first consecration, whatever the date. The feast, on the Sunday after Christmas, is a very fitting day.",
    },
    {
      question: "Can we renew the consecration every year?",
      answer:
        "Yes, and it is a good custom. On the anniversary the Church grants a partial indulgence to the family members who pray it devoutly before the image.",
    },
    {
      question: "Can a family be consecrated to both the Sacred Heart and the Holy Family?",
      answer:
        "Yes. Both lead to the same Lord, and the Church names them together in the same grant. Many families begin with one and add the other later.",
    },
    {
      question: "What kind of image do we need?",
      answer:
        "Any respectful image of Jesus, Mary and Joseph: a print, an icon, a statue or your Nativity scene. It does not have to be expensive. Ask a priest or deacon to bless it.",
    },
  ],
};

export default guide;
