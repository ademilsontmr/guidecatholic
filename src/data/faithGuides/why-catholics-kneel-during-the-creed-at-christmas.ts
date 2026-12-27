import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/";
const GIRM =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html";
const MISSAL = "https://cbcew.org.uk/wp-content/uploads/sites/3/2018/11/item-3.A.ii-missal-book-of-chair-apdx1-spring-2015.pdf";
const VATICAN_BOOKLET = "https://www.vatican.va/content/dam/liturgy/pdf/20251224-libretto-natale-notte.pdf";
const IN_UNITATE_FIDEI = "https://www.vatican.va/content/leo-xiv/en/apost_letters/documents/20251123-in-unitate-fidei.html";
const CATECHISM_195 = "https://www.vatican.va/archive/ENG0015/__P14.HTM";
const CATECHISM_456 = "https://www.vatican.va/archive/ENG0015/__P1J.HTM";
const ERIE = "https://eriercd.org/bishop/christmasnotes.html";

const guide: LiturgicalFeastGuide = {
  slug: "why-catholics-kneel-during-the-creed-at-christmas",
  title: "Why Do Catholics Kneel During the Creed at Christmas?",
  h1: "Why Do Catholics Kneel During the Creed at Christmas?",
  description:
    "At Christmas and the Annunciation all kneel at \"and by the Holy Spirit was incarnate,\" to adore God made man. On other days we bow. What the Missal says and why.",
  keywords:
    "why do catholics kneel during the creed at christmas, kneel during creed christmas, genuflect during the creed, and by the holy spirit was incarnate kneel, when do you kneel during the nicene creed, bow during the creed, niceno-constantinopolitan creed, annunciation kneel creed",
  readTime: "8 min",
  datePublished: "2026-12-27",
  crumb: "Kneeling During the Creed at Christmas",
  category: "Liturgy & Worship",
  lede:
    "Halfway through the Creed at Christmas Mass, the whole church goes down on its knees. Some people know why. Others look around and follow a second late. The gesture lasts a few seconds, and it says what Christmas is.",
  answer:
    "Catholics kneel during the Creed at Christmas to adore God who became man. At every Mass of Christmas, all kneel at the words \"and by the Holy Spirit was incarnate of the Virgin Mary, and became man.\" The same is done on the Annunciation, when Jesus was conceived. At other Masses with the Creed, the gesture at these words is a profound bow. The rule is in the General Instruction of the Roman Missal, number 137.",
  facts: [
    { label: "The words", value: "\"and by the Holy Spirit was incarnate of the Virgin Mary, and became man\"" },
    { label: "Kneel on", value: "Christmas (all its Masses) and the Annunciation" },
    { label: "On other days", value: "A profound bow, from the waist" },
    { label: "Next time to kneel", value: "The Annunciation: Monday, April 5, 2027" },
  ],
  timelineHeading: "How this creed was formed",
  timeline: [
    { when: "325", what: "The Council of Nicaea professes that the Son is true God, consubstantial with the Father." },
    { when: "381", what: "The First Council of Constantinople completes the article on the Holy Spirit." },
    { when: "451", what: "The Council of Chalcedon declares this creed binding for the whole Church." },
    { when: "2025", what: "Christians celebrate 1,700 years since Nicaea, and Pope Leo XIV writes the letter In Unitate Fidei." },
  ],
  sections: [
    {
      id: "what-the-missal-says",
      heading: "What the Missal says",
      paragraphs: [
        `The rule for the whole year is a single sentence. At the words of the Incarnation "all make a profound bow; but on the solemnities of the Annunciation and of the Nativity of the Lord, all genuflect" ({{${GIRM}|General Instruction of the Roman Missal, no. 137}}).`,
        `The Missal repeats it in the texts of Christmas. In the English edition the note is the same for the Vigil Mass, the Mass during the Night, the Mass at Dawn and the Mass during the Day: "The Creed is said. All kneel at the words and by the Holy Spirit was incarnate" ({{${MISSAL}|Roman Missal texts, bishops of England and Wales}}). So it does not matter which Mass you attend.`,
        `The Pope's own Mass follows it. The booklet for Christmas Eve 2025 in St. Peter's Basilica tells the people, beside the Latin Et incarnatus est, that all kneel until the words factus est, "became man" ({{${VATICAN_BOOKLET}|Vatican booklet}}).`,
      ],
      table: {
        caption: "Bow or kneel at \"and by the Holy Spirit was incarnate\"",
        headers: ["Day", "Gesture"],
        rows: [
          ["Christmas, at any of its Masses", "Kneel"],
          ["The Annunciation of the Lord", "Kneel"],
          ["Sundays of the year, including the Sundays after Christmas", "Profound bow"],
          ["Other solemnities, such as January 1", "Profound bow"],
        ],
      },
    },
    {
      id: "why-kneel",
      heading: "Why we kneel at these words",
      paragraphs: [
        `In the liturgy a bow "signifies reverence and honor," while a genuflection "signifies adoration" ({{${GIRM}|nos. 274 and 275}}). That is why we genuflect before the Blessed Sacrament. On the two days when the Church celebrates the Incarnation itself, she passes from honor to adoration at the line that tells it.`,
        `Look at the direction of the words. "He came down from heaven," we say, and then we go down too. St. Paul describes the same descent: Christ "emptied himself, taking the form of a servant," and in his name "every knee should bow" ({{${CBO}bible/philippians/2/|Philippians 2:7-10}}). Pope Leo XIV pointed to that verb of the Creed, "he came down," and joined it to this passage of St. Paul ({{${IN_UNITATE_FIDEI}|In Unitate Fidei}}).`,
        `The shepherds and the wise men did it first. The wise men entered the house and "falling down they adored him" ({{${CBO}bible/matthew/2/|Matthew 2:11}}). At Christmas Mass the parish takes its place beside them.`,
        `The Catechism calls belief in the true Incarnation of the Son of God "the distinctive sign of Christian faith" ({{${CATECHISM_456}|CCC 463}}). Many people admire Jesus as a teacher. A Christian kneels, because the child in the manger is God.`,
      ],
    },
    {
      id: "why-these-two-days",
      heading: "Why Christmas and the Annunciation, and no other day",
      paragraphs: [
        `They are two moments of one mystery. When Mary said "be it done to me according to thy word" ({{${CBO}bible/luke/1/|Luke 1:38}}), the Son of God took flesh in her womb. That is the [[/blog/catholic-feast-days/annunciation/|Annunciation]], celebrated on March 25. Nine months later, on December 25, the world saw his face.`,
        `So the words of the Creed describe the Annunciation even more exactly than Christmas. The {{${CBO}prayers/angelus/|Angelus}} recalls the same moment every day, and by custom many Catholics bend the knee there too, at "And the Word was made flesh."`,
        "The Annunciation often falls in Lent, and when March 25 comes in Holy Week or Easter week it moves to the Monday after the Second Sunday of Easter. In 2027 March 25 is Holy Thursday, so the feast is celebrated on Monday, April 5.",
      ],
      table: {
        caption: "The next days to kneel during the Creed",
        headers: ["Year", "Annunciation", "Christmas"],
        rows: [
          ["2027", "Monday, April 5", "Saturday, December 25"],
          ["2028", "Saturday, March 25", "Monday, December 25"],
          ["2029", "Monday, April 9", "Tuesday, December 25"],
          ["2030", "Monday, March 25", "Wednesday, December 25"],
        ],
      },
    },
    {
      id: "how-to-do-it",
      heading: "How to do it, and when to stand up",
      paragraphs: [
        "The General Instruction says \"genuflect,\" and the Missal says \"kneel.\" In practice parishes do one or the other, and both are fine. Follow your own community.",
      ],
      list: [
        "Stand for the Creed, as always.",
        "After \"he came down from heaven,\" go down on one knee or both.",
        "Stay there while you say \"and by the Holy Spirit was incarnate of the Virgin Mary, and became man.\"",
        "Stand up again at \"For our sake he was crucified under Pontius Pilate.\"",
        "If your knees or your balance do not allow it, bow your head and body where you are. God sees the heart, and nobody should risk a fall.",
        "If you hold a small child, a bow is enough. You can whisper, \"Now we thank Jesus for coming down to us.\"",
      ],
      callout: {
        label: "For priests and readers",
        text: "At Christmas many visitors do not expect this. The Diocese of Erie suggests a short announcement before the Creed, a pause after \"he came down from heaven\" while everyone kneels, and a few seconds of silence before standing.",
      },
    },
    {
      id: "the-bow-the-rest-of-the-year",
      heading: "The bow we forget the rest of the year",
      paragraphs: [
        "The Christmas gesture surprises people partly because the ordinary one has been lost in many parishes. At every Sunday Mass the General Instruction asks for a profound bow, a bow of the body from the waist, at these same words. It is not only for the priest. The text says \"all.\"",
        "Begin again next Sunday. You do not need to wait for others or look at who does it. A small bow made with attention, fifty times a year, prepares the knees for Christmas. Our [[/blog/what-is-the-catholic-mass-guide/|guide to the Mass]] explains the other gestures.",
        "In the older form of the Roman Rite, the [[/blog/traditional-latin-mass-guide/|Traditional Latin Mass]], the faithful genuflect at these words whenever the Creed is said. The present Missal keeps that gesture for the two feasts of the Incarnation.",
      ],
    },
    {
      id: "niceno-constantinopolitan",
      heading: "Why it is called the Niceno-Constantinopolitan Creed",
      paragraphs: [
        `The long name comes from two cities. The Council of Nicaea, in 325, defended the divinity of the Son. The First Council of Constantinople, in 381, completed what the Creed says of the Holy Spirit, "the Lord, the giver of life." Chalcedon, in 451, declared the text binding for all ({{${IN_UNITATE_FIDEI}|In Unitate Fidei}}). Most people simply say Nicene Creed.`,
        `The Catechism says that it "remains common to all the great Churches of both East and West to this day" ({{${CATECHISM_195}|CCC 195}}). It is longer than the [[/blog/apostles-creed-prayer/|Apostles' Creed]], the ancient baptismal creed of the Church of Rome, and it says more about who Jesus is: "God from God, Light from Light, true God from true God."`,
        "That is why it suits Christmas so well. Its great lines were written to answer one question: is this child really God? For the full text, the history and the word \"consubstantial,\" see [[/blog/what-is-the-nicene-creed/|What Is the Nicene Creed?]]",
      ],
    },
    {
      id: "pray-it-at-home",
      heading: "How to bring the gesture home",
      paragraphs: [
        "The Christmas season continues until the Baptism of the Lord, January 10, 2027, so there is still time to do this as a family.",
      ],
      list: [
        `Stand before the Nativity scene and pray the {{${CBO}prayers/nicene-creed/|Nicene Creed}} slowly, with the text on Catholic Bible Online.`,
        "Kneel together at \"and by the Holy Spirit was incarnate\" and stay in silence for ten seconds.",
        `Read {{${CBO}bible/john/1/|John 1:14}}: "And the Word was made flesh, and dwelt among us."`,
        "Ask each child what it means that God wanted to be small.",
      ],
    },
  ],
  prayerHeading: "A prayer before the manger",
  prayer:
    "Lord Jesus Christ, God from God and Light from Light, for us and for our salvation you came down from heaven. You did not send another. You came yourself, and you were small enough to be held. We bend our knees before you with Mary, with Joseph and with the shepherds. Teach us to say the Creed with our lips, our bodies and our lives. When we grow used to these words, wake us again. And when we rise from our knees, let us carry you to those who do not know how near you are. You live and reign for ever and ever. Amen.",
  related: [
    { href: "/blog/how-to-pray-the-angelus/", label: "How to pray the Angelus" },
    { href: "/blog/catholic-feast-days/christmas-midnight-mass/", label: "Midnight Mass: time, meaning and what to expect" },
    { href: "/blog/pope-christmas-mass/", label: "The Pope's Christmas Mass" },
    { href: "/blog/athanasian-creed/", label: "The Athanasian Creed" },
    { href: "/blog/when-do-catholics-take-down-christmas-tree/", label: "When the Christmas season ends" },
    { href: ERIE, label: "Christmas liturgical notes, Diocese of Erie" },
  ],
  faqs: [
    {
      question: "Why do Catholics kneel during the Creed at Christmas?",
      answer:
        "To adore God made man. At the words \"and by the Holy Spirit was incarnate of the Virgin Mary, and became man,\" the Missal asks all to kneel at the Masses of Christmas, because that is the mystery being celebrated.",
    },
    {
      question: "On what days do you kneel during the Creed?",
      answer:
        "On two: Christmas, at all its Masses, and the Annunciation, normally March 25. In 2027 the Annunciation is celebrated on Monday, April 5.",
    },
    {
      question: "Do you kneel or bow during the Creed on Sundays?",
      answer:
        "You bow. The General Instruction of the Roman Missal, number 137, asks everyone for a profound bow at the words of the Incarnation. That includes the Sundays after Christmas, such as Holy Family Sunday.",
    },
    {
      question: "Is it a genuflection or do we kneel on both knees?",
      answer:
        "The General Instruction says genuflect, and the English Missal says kneel. Parishes do either. Follow the custom of yours.",
    },
    {
      question: "What if I cannot kneel?",
      answer:
        "Bow instead, standing or seated. Age, illness, pregnancy or a child in your arms are good reasons, and you have nothing to explain to anyone.",
    },
    {
      question: "Is the Niceno-Constantinopolitan Creed the same as the Nicene Creed?",
      answer:
        "Yes. It is the creed said at Sunday Mass. The full name recalls the councils of Nicaea (325) and Constantinople (381).",
    },
  ],
};

export default guide;
