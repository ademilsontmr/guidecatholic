import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/";
const CCC = "https://www.vatican.va/archive/ENG0015/";
const ENCHIRIDION =
  "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html";
const CANONS_BAPTISM = "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann834-878_en.html";
const CANONS_PARISH = "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann460-572_en.html";
const AUDIENCE_2018 =
  "https://www.vatican.va/content/francesco/en/audiences/2018/documents/papa-francesco_20180411_udienza-generale.html";
const ANGELUS_2024 = "https://www.vatican.va/content/francesco/en/angelus/2024/documents/20240107-angelus.html";
const WADOWICE =
  "https://www.vatican.va/content/benedict-xvi/en/speeches/2006/may/documents/hf_ben-xvi_spe_20060527_wadowice.html";
const LOS_ANGELES = "https://lacatholics.org/finding-sacramental-records/";
const NEW_YORK = "https://www.archny.org/archives-genealogy";

const guide: LiturgicalFeastGuide = {
  slug: "how-to-celebrate-your-baptism-anniversary",
  title: "How to Celebrate Your Baptism Anniversary: A Catholic Guide",
  h1: "How to Celebrate Your Baptism Anniversary, and How to Find the Date",
  description:
    "Find the date of your Baptism, renew your promises and receive the indulgence the Church grants on that day. Simple ways for adults and families to keep it.",
  keywords:
    "baptism anniversary, how to celebrate baptism anniversary, how to find my baptism date, catholic baptism anniversary ideas, renewal of baptismal promises at home, baptism anniversary indulgence",
  readTime: "8 min",
  datePublished: "2027-01-01",
  crumb: "Your Baptism Anniversary",
  category: "Catholic Living",
  lede:
    "Most of us can give our date of birth without thinking. Ask for the date of our Baptism and many of us have to stop, or admit that we never knew it. The Feast of the Baptism of the Lord, on January 10, 2027, is a good day to find out.",
  answer:
    "To celebrate your baptism anniversary, find the date in the register of the parish where you were baptized, then keep it as a feast: go to Mass, thank God, and renew your baptismal promises. The Church grants a plenary indulgence, under the usual conditions, to Catholics who renew those promises on this anniversary with an approved formula.",
  facts: [
    { label: "Where the date is written", value: "In the baptismal register of the parish where you were baptized" },
    { label: "What the Church offers", value: "A plenary indulgence for renewing the promises on the anniversary, with the usual conditions" },
    { label: "How often", value: "Once a year on your anniversary, and again at the Easter Vigil" },
    { label: "Next good day to start", value: "The Baptism of the Lord, Sunday, January 10, 2027" },
  ],
  timelineHeading: "Baptism through your year",
  timeline: [
    { when: "January 10, 2027", what: "The [[/blog/baptism-of-the-lord-prayer-feast-guide/|Feast of the Baptism of the Lord]] recalls the day Jesus was baptized in the Jordan. Look up your own date that week." },
    { when: "The Easter Vigil", what: "At the [[/blog/easter-vigil/|Easter Vigil]] the Church renews the baptismal promises." },
    { when: "Your anniversary", what: "Renew the promises again, and give thanks for the people who brought you to the font." },
    { when: "Every morning", what: "The [[/blog/sign-of-the-cross-catholic/|Sign of the Cross]] repeats the words spoken over you when you were baptized." },
  ],
  sections: [
    {
      id: "why-celebrate",
      heading: "Why a baptism anniversary is worth celebrating",
      paragraphs: [
        `A birthday marks the day your life began. Baptism gave you a second life. The Catechism teaches that by Baptism {{${CCC}__P3N.HTM|all sins are forgiven}} (no. 1263), original sin and personal sins, and that the baptized person becomes a new creature, an adopted child of God and a temple of the Holy Spirit (no. 1265). St. Paul calls it {{${CBO}bible/titus/3/|"the laver of regeneration and renovation of the Holy Ghost"}} (Titus 3:5): a bath that gives new birth.`,
        `It also leaves something that stays. Baptism seals the Christian with an indelible spiritual mark, and the Catechism says that {{${CCC}__P3N.HTM|"No sin can erase this mark"}} (no. 1272). For that reason Baptism is never repeated. Someone who has been away from the Church for thirty years was still baptized once and for all, and can come home through [[/blog/how-to-go-to-confession/|confession]].`,
        `Pope Francis gave this advice more than once. In 2018 he asked: if we celebrate birthdays, {{${AUDIENCE_2018}|why not celebrate, or at least remember, the day of rebirth}}? At the Angelus on the Feast of the Baptism of the Lord in 2024 he {{${ANGELUS_2024}|called it a new birthday}} and asked people to thank God for their parents and godparents.`,
        `At Wadowice in 1979 St. John Paul II {{${WADOWICE}|kissed the font where he had been baptized}}. He said that he had also kissed it on the fiftieth anniversary of his Baptism, when he was a cardinal.`,
      ],
    },
    {
      id: "find-the-date",
      heading: "How to find your baptism date",
      paragraphs: [
        `Start with your family, as Francis suggested: ask your mother, your aunts or your uncles. Your godparents may remember too. Look for a baptismal certificate among old papers, and in family Bibles and photo albums.`,
        `If nobody remembers, the parish has it in writing. Canon law requires the pastor of the place of Baptism to {{${CANONS_BAPTISM}|record it without delay}}, with the names of the baptized, the parents and sponsors, and the place and date (canon 877). Every parish keeps a register of baptisms (canon 535).`,
        `Call or write to that church and ask for a certificate. The Archdiocese of Los Angeles {{${LOS_ANGELES}|asks for}} your name at birth, your date of birth, the date of Baptism if you know it, and your parents' names, including your mother's maiden name. The same details will help elsewhere. Do not be surprised if you are asked to write: the Archdiocese of Baltimore, for example, {{https://www.archbalt.org/chancery/sacramental-records/|takes requests in writing}} from the person who received the sacrament, or from the parents of a minor.`,
      ],
      table: {
        caption: "Where to look when the answer is not obvious",
        headers: ["Your situation", "What to do"],
        rows: [
          ["You know the parish", "Ask that parish office for a baptismal certificate"],
          ["The parish has closed", `Ask the diocese where its books went. In Los Angeles, {{${LOS_ANGELES}|they usually pass to the parish}} that took over the territory`],
          ["You do not know the parish", `Ask the diocese where you lived as a baby. The Archdiocese of New York, for one, {{${NEW_YORK}|has a form}} for this`],
          ["You were confirmed or married in the Church", "Ask those parishes. Their papers may point to the church of Baptism"],
          ["You were baptized in another Christian community", "Ask that community for its record"],
        ],
      },
    },
    {
      id: "no-record",
      heading: "What if there is no record, or you were not baptized as a Catholic?",
      paragraphs: [
        `A lost book does not undo a sacrament. To prove a Baptism, when this harms no one, canon law accepts {{${CANONS_BAPTISM}|the declaration of one witness}} beyond all exception, or the oath of the person who was baptized as an adult (canon 876). Tell your pastor what you know and let him guide you.`,
        `If you were baptized in another Christian community and later became Catholic, the anniversary of that Baptism is yours to keep. The Catechism says that Baptism is {{${CCC}__P3N.HTM|the foundation of communion among all Christians}} (no. 1271). A question about whether a particular Baptism was valid belongs to your parish priest.`,
        `And if the day cannot be recovered at all, keep the Feast of the Baptism of the Lord or the Easter Vigil as your day of thanks. This is simply a sensible custom. The grace does not depend on knowing the date.`,
      ],
    },
    {
      id: "indulgence",
      heading: "The indulgence for your baptism anniversary",
      paragraphs: [
        `An indulgence is, in the words of the Catechism, {{${CCC}__P4G.HTM|"a remission before God of the temporal punishment due to sins"}} already forgiven (no. 1471). The Church's official list of indulgences, the {{${ENCHIRIDION}|Enchiridion Indulgentiarum}} (grant 28), gives a plenary one to the faithful who renew their baptismal vows, with any legitimately approved formula, at the Easter Vigil or on the anniversary of their Baptism.`,
        `The words "approved formula" matter. Use the questions and answers of the Church's own rite, in which you reject Satan and profess faith in the Father, the Son and the Holy Spirit. Your priest or parish office can give you the text. Renewing the vows at any other time, in any formula, carries a partial indulgence.`,
        `The same book sets the {{${ENCHIRIDION}|usual conditions}} for a plenary indulgence (norm 20):`,
      ],
      list: [
        "Have no attachment to any sin, even venial sin.",
        "Go to sacramental confession. This may be several days before or after.",
        "Receive Holy Communion, preferably on the anniversary itself.",
        "Pray for the intentions of the pope, preferably the same day. One Our Father and one Hail Mary are enough.",
      ],
      callout: {
        label: "If something is missing",
        text: `If the disposition is not complete or a condition is not met, the indulgence is partial. Your effort is not wasted.`,
      },
    },
    {
      id: "ideas",
      heading: "Baptism anniversary ideas for adults and families",
      paragraphs: [
        `Write the date on the calendar, next to the birthdays. Then choose two or three of these. None of them costs much, and all are customs you are free to change.`,
      ],
      list: [
        "Go to Mass that day if you can, and stop at the font on the way in.",
        "Bless yourself slowly with [[/blog/holy-water-sacramental/|holy water]].",
        "Light the baptismal candle if the family still has it. The Catechism says that the candle, lit from the Easter candle, {{https://www.vatican.va/archive/ENG0015/__P3J.HTM|signifies that Christ has enlightened}} the baptized (no. 1243).",
        `Read {{${CBO}bible/romans/6/|Romans 6}}, where St. Paul says that we are buried with Christ by Baptism so that we may walk in newness of life.`,
        "Call your godparents, or pray for them if they have died. Our page on [[/blog/catholic-godparent-requirements-usa/|what the Church asks of godparents]] shows what they took on.",
        "Tell the story of the day: who held you, which church it was, why your parents chose your name.",
        "Serve the favorite meal or a cake, as you would for a birthday.",
      ],
    },
    {
      id: "children",
      heading: "How to teach children what their Baptism gave them",
      paragraphs: [
        `Children understand a party. Let the party lead to one plain truth each year: you belong to Christ. A small child can hear that God calls each person by name. The Catechism says that in Baptism {{${CCC}__P7K.HTM|the Christian receives his name in the Church}}, and that a saint's name gives the child a model and an intercessor (no. 2156). On the anniversary, tell them about that saint, and if the name has none, [[/blog/patron-saints/|choose a patron together]].`,
        `An older child can learn the [[/blog/apostles-creed-prayer/|Apostles' Creed]] and hear why parents answered for them at the font. The Catechism says that {{${CCC}__P3K.HTM|faith must grow after Baptism}}, for adults as for children, and that this is why the Church renews the promises each year at the Easter Vigil (no. 1254).`,
        `Jesus himself accepted the baptism of John, which was meant for sinners. The Gospel for the feast this year is {{${CBO}bible/mark/1/|Mark 1:7-11}}, where the Father calls him his beloved Son. Read it aloud, then explain [[/blog/why-was-jesus-baptized/|why Jesus was baptized]]. The Catechism teaches that through Baptism the Christian is {{${CCC}__P1L.HTM|sacramentally assimilated to Jesus}}, to rise with him and become the Father's beloved child (no. 537).`,
        `To prepare for January 10, families can pray the {{${CBO}blog/baptism-novena-guide/|Baptism Novena}} together, and use it again in the nine days before their own anniversaries.`,
      ],
    },
  ],
  prayerHeading: "A prayer for the anniversary of your Baptism",
  prayer:
    "Heavenly Father, on this day you made me your child through water and the Holy Spirit. Thank you for those who carried me or walked with me to the font. Forgive me for the times I have lived as if I did not belong to you. Lord Jesus, keep me close to you in your Church. Holy Spirit, wake up in me the faith, hope and love you planted there, and lead me to the life that has no end. Amen.",
  related: [
    { href: "/blog/why-was-jesus-baptized/", label: "Why was Jesus baptized if he had no sin?" },
    { href: "/blog/baptism-of-the-lord-prayer-feast-guide/", label: "The Baptism of the Lord: prayers and feast guide" },
    { href: "/blog/holy-water-sacramental/", label: "Holy water and what it recalls" },
    { href: "/blog/apostles-creed-prayer/", label: "The Apostles' Creed: text and meaning" },
    { href: `${CBO}blog/baptism-novena-guide/`, label: "The Baptism Novena on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "How do I find out my Catholic baptism date?",
      answer:
        "Ask your family and look for a certificate. If that fails, contact the parish where you were baptized, which records the date in its baptismal register. If you do not know the parish, ask the diocese where your family lived at the time.",
    },
    {
      question: "Is there an indulgence on your baptism anniversary?",
      answer:
        "Yes. Renewing your baptismal vows with an approved formula on that day carries a plenary indulgence, with confession, Communion, prayer for the pope's intentions and no attachment to sin. Without these it is partial.",
    },
    {
      question: "Can I renew my baptismal promises at home?",
      answer:
        "Yes. The grant in the Enchiridion names the anniversary and an approved formula, and does not name a place. Use the questions and answers of the Church's rite, and receive the sacraments at your parish.",
    },
    {
      question: "Should I be baptized again if I cannot prove my Baptism?",
      answer:
        "Do not arrange anything on your own. Baptism cannot be repeated. Take what you know to your pastor, who can look for records and witnesses and decide what the Church's law requires.",
    },
    {
      question: "Can I offer the indulgence for someone who has died?",
      answer:
        "Yes. The Enchiridion says that any of the faithful may gain an indulgence, partial or plenary, for themselves or apply it to the dead by way of intercession. A godparent or parent who has died would be a fitting choice.",
    },
  ],
};

export default guide;

/* FACTS
[
 {
  "claim": "The Church grants a plenary indulgence, under the usual conditions, to Catholics who renew those promises on this anniversary with an approved formula.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Plenaria indulgentia conceditur christifideli qui, in celebratione Vigiliae Paschalis vel die anniversario sui baptismatis, vota baptismalia qualibet formula legitime adprobata renovaverit.",
  "scope": "universal Church"
 },
 {
  "claim": "The Church grants a plenary indulgence, under the usual conditions, to Catholics who renew those promises on this anniversary with an approved formula.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "requiruntur exsecutio operis indulgentia ditati et adimpletio trium condicionum, quae sunt: sacramentalis confessio, communio eucharistica et oratio ad mentem Summi Pontificis.",
  "scope": "universal Church"
 },
 {
  "claim": "The Feast of the Baptism of the Lord recalls the day Jesus was baptized in the Jordan.",
  "source": "https://catholicbibleonline.com/bible/mark/1/",
  "evidence": "Jesus came from Nazareth of Galilee and was baptized by John in Jordan",
  "scope": "not about a rule"
 },
 {
  "claim": "At the Easter Vigil the Church renews the baptismal promises.",
  "source": "https://www.vatican.va/archive/ENG0015/__P3K.HTM",
  "evidence": "For this reason the Church celebrates each year at the Easter Vigil the renewal of baptismal promises.",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism teaches that by Baptism all sins are forgiven (no. 1263), original sin and personal sins, and that the baptized person becomes a new creature, an adopted child of God and a temple of the Holy Spirit (no. 1265).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "1263 By Baptism all sins are forgiven, original sin and all personal sins",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism teaches that by Baptism all sins are forgiven (no. 1263), original sin and personal sins, and that the baptized person becomes a new creature, an adopted child of God and a temple of the Holy Spirit (no. 1265).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "1265 Baptism not only purifies from all sins, but also makes the neophyte \"a new creature,\" an adopted son of God",
  "scope": "universal Church"
 },
 {
  "claim": "St. Paul calls it \"the laver of regeneration and renovation of the Holy Ghost\" (Titus 3:5): a bath that gives new birth.",
  "source": "https://catholicbibleonline.com/bible/titus/3/",
  "evidence": "he saved us, by the laver of regeneration and renovation of the Holy Ghost",
  "scope": "not about a rule"
 },
 {
  "claim": "Baptism seals the Christian with an indelible spiritual mark, and the Catechism says that \"No sin can erase this mark\" (no. 1272).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "1272 Incorporated into Christ by Baptism, the person baptized is configured to Christ. Baptism seals the Christian with the indelible spiritual mark (character) of his belonging to Christ. No sin can erase this mark",
  "scope": "universal Church"
 },
 {
  "claim": "For that reason Baptism is never repeated.",
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "Given once for all, Baptism cannot be repeated.",
  "scope": "universal Church"
 },
 {
  "claim": "In 2018 he asked: if we celebrate birthdays, why not celebrate, or at least remember, the day of rebirth?",
  "source": "https://www.vatican.va/content/francesco/en/audiences/2018/documents/papa-francesco_20180411_udienza-generale.html",
  "evidence": "But if we celebrate birthdays, why not celebrate — or at least remember — the day of rebirth?",
  "scope": "not about a rule"
 },
 {
  "claim": "At the Angelus on the Feast of the Baptism of the Lord in 2024 he called it a new birthday and asked people to thank God for their parents and godparents.",
  "source": "https://www.vatican.va/content/francesco/en/angelus/2024/documents/20240107-angelus.html",
  "evidence": "Angelus, 7 January 2024, Feast of the Baptism of the Lord",
  "scope": "not about a rule"
 },
 {
  "claim": "At the Angelus on the Feast of the Baptism of the Lord in 2024 he called it a new birthday and asked people to thank God for their parents and godparents.",
  "source": "https://www.vatican.va/content/francesco/en/angelus/2024/documents/20240107-angelus.html",
  "evidence": "To celebrate your own Baptism: it is a new birthday.",
  "scope": "not about a rule"
 },
 {
  "claim": "At the Angelus on the Feast of the Baptism of the Lord in 2024 he called it a new birthday and asked people to thank God for their parents and godparents.",
  "source": "https://www.vatican.va/content/francesco/en/angelus/2024/documents/20240107-angelus.html",
  "evidence": "Let us also thank him for the parents who brought us to the font, for those who administered the Sacrament, for the godfather, for the godmother",
  "scope": "not about a rule"
 },
 {
  "claim": "At Wadowice in 1979 St. John Paul II kissed the font where he had been baptized.",
  "source": "https://www.vatican.va/content/benedict-xvi/en/speeches/2006/may/documents/hf_ben-xvi_spe_20060527_wadowice.html",
  "evidence": "John Paul II, returning to his beginnings, often referred to a sign: that of the baptismal font",
  "scope": "not about a rule"
 },
 {
  "claim": "At Wadowice in 1979 St. John Paul II kissed the font where he had been baptized.",
  "source": "https://www.vatican.va/content/benedict-xvi/en/speeches/2006/may/documents/hf_ben-xvi_spe_20060527_wadowice.html",
  "evidence": "In 1979, during his first pilgrimage in Poland he stated: “In this baptismal font, on 20 June 1920, I was given the grace to become a son of God",
  "scope": "not about a rule"
 },
 {
  "claim": "At Wadowice in 1979 St. John Paul II kissed the font where he had been baptized.",
  "source": "https://www.vatican.va/content/benedict-xvi/en/speeches/2006/may/documents/hf_ben-xvi_spe_20060527_wadowice.html",
  "evidence": "today I kiss this baptismal font for the third time",
  "scope": "not about a rule"
 },
 {
  "claim": "He said that he had also kissed it on the fiftieth anniversary of his Baptism, when he was a cardinal.",
  "source": "https://www.vatican.va/content/benedict-xvi/en/speeches/2006/may/documents/hf_ben-xvi_spe_20060527_wadowice.html",
  "evidence": "I kissed it again on the fiftieth anniversary of my baptism, when I was a Cardinal",
  "scope": "not about a rule"
 },
 {
  "claim": "Canon law requires the pastor of the place of Baptism to record it without delay, with the names of the baptized, the parents and sponsors, and the place and date (canon 877).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann834-878_en.html",
  "evidence": "Can. 877 §1. The pastor of the place where the baptism is celebrated must carefully and without any delay record in the baptismal register the names of the baptized, with mention made of the minister, parents, sponsors, witnesses, if any, the place and date",
  "scope": "universal Church"
 },
 {
  "claim": "Every parish keeps a register of baptisms (canon 535).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib2-cann460-572_en.html",
  "evidence": "Can. 535 §1. Each parish is to have parochial registers, that is, those of baptisms, marriages, deaths",
  "scope": "universal Church"
 },
 {
  "claim": "The Archdiocese of Los Angeles asks for your name at birth, your date of birth, the date of Baptism if you know it, and your parents' names, including your mother's maiden name.",
  "source": "https://lacatholics.org/finding-sacramental-records/",
  "evidence": "please be prepared to provide the following information: Your name at birth Date of birth Date of baptism (if known) Mother’s name (including maiden name) Father’s name",
  "scope": "one place"
 },
 {
  "claim": "Do not be surprised if you are asked to write: the Archdiocese of Baltimore, for example, takes requests in writing from the person who received the sacrament, or from the parents of a minor.",
  "source": "https://www.archbalt.org/chancery/sacramental-records/",
  "evidence": "Sacramental certificates can only be requested by the person who received the sacrament by submitting a request, in writing, to the church where the sacrament took place.",
  "scope": "one place"
 },
 {
  "claim": "Do not be surprised if you are asked to write: the Archdiocese of Baltimore, for example, takes requests in writing from the person who received the sacrament, or from the parents of a minor.",
  "source": "https://www.archbalt.org/chancery/sacramental-records/",
  "evidence": "Parents of minor children may also request certificates.",
  "scope": "one place"
 },
 {
  "claim": "In Los Angeles, they usually pass to the parish that took over the territory",
  "source": "https://lacatholics.org/finding-sacramental-records/",
  "evidence": "the parish that took over that geographical territory usually gets the closed parish’s records",
  "scope": "one place"
 },
 {
  "claim": "The Archdiocese of New York, for one, has a form for this",
  "source": "https://www.archny.org/archives-genealogy",
  "evidence": "If you need your own baptismal certificate and do not know the parish, please complete this form",
  "scope": "one place"
 },
 {
  "claim": "To prove a Baptism, when this harms no one, canon law accepts the declaration of one witness beyond all exception, or the oath of the person who was baptized as an adult (canon 876).",
  "source": "https://www.vatican.va/archive/cod-iuris-canonici/eng/documents/cic_lib4-cann834-878_en.html",
  "evidence": "Can. 876 To prove the conferral of baptism, if prejudicial to no one, the declaration of one witness beyond all exception is sufficient or the oath of the one baptized if the person received baptism as an adult.",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that Baptism is the foundation of communion among all Christians (no. 1271).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3N.HTM",
  "evidence": "1271 Baptism constitutes the foundation of communion among all Christians",
  "scope": "universal Church"
 },
 {
  "claim": "An indulgence is, in the words of the Catechism, \"a remission before God of the temporal punishment due to sins\" already forgiven (no. 1471).",
  "source": "https://www.vatican.va/archive/ENG0015/__P4G.HTM",
  "evidence": "1471 The doctrine and practice of indulgences",
  "scope": "universal Church"
 },
 {
  "claim": "An indulgence is, in the words of the Catechism, \"a remission before God of the temporal punishment due to sins\" already forgiven (no. 1471).",
  "source": "https://www.vatican.va/archive/ENG0015/__P4G.HTM",
  "evidence": "\"An indulgence is a remission before God of the temporal punishment due to sins whose guilt has already been forgiven",
  "scope": "universal Church"
 },
 {
  "claim": "The Church's official list of indulgences, the Enchiridion Indulgentiarum (grant 28), gives a plenary one to the faithful who renew their baptismal vows, with any legitimately approved formula, at the Easter Vigil or on the anniversary of their Baptism.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Plenaria indulgentia conceditur christifideli qui, in celebratione Vigiliae Paschalis vel die anniversario sui baptismatis, vota baptismalia qualibet formula legitime adprobata renovaverit.",
  "scope": "universal Church"
 },
 {
  "claim": "Use the questions and answers of the Church's own rite, in which you reject Satan and profess faith in the Father, the Son and the Holy Spirit.",
  "source": "https://www.vatican.va/archive/ENG0015/__P3J.HTM",
  "evidence": "and he explicitly renounces Satan. Thus prepared, he is able to confess the faith of the Church",
  "scope": "universal Church"
 },
 {
  "claim": "Use the questions and answers of the Church's own rite, in which you reject Satan and profess faith in the Father, the Son and the Holy Spirit.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Plenaria indulgentia conceditur christifideli qui, in celebratione Vigiliae Paschalis vel die anniversario sui baptismatis, vota baptismalia qualibet formula legitime adprobata renovaverit.",
  "scope": "universal Church"
 },
 {
  "claim": "Renewing the vows at any other time, in any formula, carries a partial indulgence.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Partialis indulgentia conceditur christifideli qui, 1 ° vota baptismalia qualibet formula renovaverit",
  "scope": "universal Church"
 },
 {
  "claim": "The same book sets the usual conditions for a plenary indulgence (norm 20):",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "N. 20 – § 1. 35 Ad indulgentiam plenariam assequendam, praeter omnimodam exclusionem affectus erga quodcumque peccatum etiam veniale",
  "scope": "universal Church"
 },
 {
  "claim": "Have no attachment to any sin, even venial sin.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "praeter omnimodam exclusionem affectus erga quodcumque peccatum etiam veniale",
  "scope": "universal Church"
 },
 {
  "claim": [
   "Go to sacramental confession.",
   "This may be several days before or after."
  ],
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Tres condiciones perfici possunt pluribus diebus ante vel post praescripti operis exsecutionem",
  "scope": "universal Church"
 },
 {
  "claim": "Receive Holy Communion, preferably on the anniversary itself.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "convenit tamen ut communio et oratio ad mentem Summi Pontificis peragantur ipso die quo instituitur opus",
  "scope": "universal Church"
 },
 {
  "claim": [
   "Pray for the intentions of the pope, preferably the same day.",
   "One Our Father and one Hail Mary are enough."
  ],
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Condicio precandi ad mentem Summi Pontificis impletur, si recitantur ad eiusdem mentem semel Pater et Ave",
  "scope": "universal Church"
 },
 {
  "claim": "If the disposition is not complete or a condition is not met, the indulgence is partial.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Si plena dispositio desit vel si opus requisitum et tres praedictae condiciones",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that the candle, lit from the Easter candle, signifies that Christ has enlightened the baptized (no. 1243).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3J.HTM",
  "evidence": "1243 The white garment symbolizes that the person baptized has \"put on Christ,\" 42 has risen with Christ. the candle, lit from the Easter candle, signifies that Christ has enlightened the neophyte.",
  "scope": "universal Church"
 },
 {
  "claim": "Read Romans 6, where St. Paul says that we are buried with Christ by Baptism so that we may walk in newness of life.",
  "source": "https://catholicbibleonline.com/bible/romans/6/",
  "evidence": "we are buried together with him by baptism into death",
  "scope": "not about a rule"
 },
 {
  "claim": "The Catechism says that in Baptism the Christian receives his name in the Church, and that a saint's name gives the child a model and an intercessor (no. 2156).",
  "source": "https://www.vatican.va/archive/ENG0015/__P7K.HTM",
  "evidence": "2156 The sacrament of Baptism is conferred",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that in Baptism the Christian receives his name in the Church, and that a saint's name gives the child a model and an intercessor (no. 2156).",
  "source": "https://www.vatican.va/archive/ENG0015/__P7K.HTM",
  "evidence": "the Christian receives his name in the Church. This can be the name of a saint",
  "scope": "universal Church"
 },
 {
  "claim": "The Catechism says that faith must grow after Baptism, for adults as for children, and that this is why the Church renews the promises each year at the Easter Vigil (no. 1254).",
  "source": "https://www.vatican.va/archive/ENG0015/__P3K.HTM",
  "evidence": "1254 For all the baptized, children or adults, faith must grow after Baptism. For this reason the Church celebrates each year at the Easter Vigil the renewal of baptismal promises.",
  "scope": "universal Church"
 },
 {
  "claim": "Jesus himself accepted the baptism of John, which was meant for sinners.",
  "source": "https://www.vatican.va/archive/ENG0015/__P3I.HTM",
  "evidence": "1224 Our Lord voluntarily submitted himself to the baptism of St. John, intended for sinners",
  "scope": "universal Church"
 },
 {
  "claim": "The Gospel for the feast this year is Mark 1:7-11, where the Father calls him his beloved Son.",
  "source": "https://catholicbibleonline.com/bible/mark/1/",
  "evidence": "And there came a voice from heaven: Thou art my beloved Son",
  "scope": "not about a rule"
 },
 {
  "claim": "The Catechism teaches that through Baptism the Christian is sacramentally assimilated to Jesus, to rise with him and become the Father's beloved child (no. 537).",
  "source": "https://www.vatican.va/archive/ENG0015/__P1L.HTM",
  "evidence": "537 Through Baptism the Christian is sacramentally assimilated to Jesus",
  "scope": "universal Church"
 },
 {
  "claim": "Renewing your baptismal vows with an approved formula on that day carries a plenary indulgence, with confession, Communion, prayer for the pope's intentions and no attachment to sin.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Plenaria indulgentia conceditur christifideli qui, in celebratione Vigiliae Paschalis vel die anniversario sui baptismatis, vota baptismalia qualibet formula legitime adprobata renovaverit.",
  "scope": "universal Church"
 },
 {
  "claim": "Renewing your baptismal vows with an approved formula on that day carries a plenary indulgence, with confession, Communion, prayer for the pope's intentions and no attachment to sin.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "requiruntur exsecutio operis indulgentia ditati et adimpletio trium condicionum, quae sunt: sacramentalis confessio, communio eucharistica et oratio ad mentem Summi Pontificis.",
  "scope": "universal Church"
 },
 {
  "claim": "The grant in the Enchiridion names the anniversary and an approved formula, and does not name a place.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Plenaria indulgentia conceditur christifideli qui, in celebratione Vigiliae Paschalis vel die anniversario sui baptismatis, vota baptismalia qualibet formula legitime adprobata renovaverit.",
  "scope": "universal Church"
 },
 {
  "claim": "The Enchiridion says that any of the faithful may gain an indulgence, partial or plenary, for themselves or apply it to the dead by way of intercession.",
  "source": "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html",
  "evidence": "Quivis fidelis potest indulgentias sive partiales sive plenarias, aut sibi ipsi lucrari, aut defunctis applicare",
  "scope": "universal Church"
 }
]
*/
