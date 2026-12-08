import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";

const verses: [string, string][] = [
  ["1. Quicumque vult salvus esse, ante omnia opus est, ut teneat catholicam fidem:", "Whoever wishes to be saved must, above all, hold the Catholic faith."],
  ["2. Quam nisi quisque integram inviolatamque servaverit, absque dubio in aeternum peribit.", "Unless a person keeps it whole and undefiled, without doubt he will perish for ever."],
  ["3. Fides autem catholica haec est: ut unum Deum in Trinitate, et Trinitatem in unitate veneremur.", "Now this is the Catholic faith: that we worship one God in Trinity, and Trinity in unity,"],
  ["4. Neque confundentes personas, neque substantiam separantes.", "neither confusing the Persons nor dividing the substance."],
  ["5. Alia est enim persona Patris, alia Filii, alia Spiritus Sancti:", "For the Person of the Father is one, the Son's another, the Holy Spirit's another;"],
  ["6. Sed Patris, et Filii, et Spiritus Sancti una est divinitas, aequalis gloria, coaeterna maiestas.", "but the Godhead of the Father, the Son and the Holy Spirit is one, their glory equal, their majesty coeternal."],
  ["7. Qualis Pater, talis Filius, talis Spiritus Sanctus.", "As the Father is, so is the Son, so is the Holy Spirit."],
  ["8. Increatus Pater, increatus Filius, increatus Spiritus Sanctus.", "The Father uncreated, the Son uncreated, the Holy Spirit uncreated."],
  ["9. Immensus Pater, immensus Filius, immensus Spiritus Sanctus.", "The Father infinite, the Son infinite, the Holy Spirit infinite."],
  ["10. Aeternus Pater, aeternus Filius, aeternus Spiritus Sanctus.", "The Father eternal, the Son eternal, the Holy Spirit eternal."],
  ["11. Et tamen non tres aeterni, sed unus aeternus.", "And yet there are not three eternals, but one eternal,"],
  ["12. Sicut non tres increati, nec tres immensi, sed unus increatus, et unus immensus.", "just as there are not three uncreated or three infinites, but one uncreated and one infinite."],
  ["13. Similiter omnipotens Pater, omnipotens Filius, omnipotens Spiritus Sanctus.", "So too the Father is almighty, the Son almighty, the Holy Spirit almighty;"],
  ["14. Et tamen non tres omnipotentes, sed unus omnipotens.", "and yet there are not three almighties, but one almighty."],
  ["15. Ita Deus Pater, Deus Filius, Deus Spiritus Sanctus.", "So the Father is God, the Son is God, the Holy Spirit is God;"],
  ["16. Et tamen non tres dii, sed unus est Deus.", "and yet there are not three gods, but one God."],
  ["17. Ita Dominus Pater, Dominus Filius, Dominus Spiritus Sanctus.", "So the Father is Lord, the Son is Lord, the Holy Spirit is Lord;"],
  ["18. Et tamen non tres Domini, sed unus est Dominus.", "and yet there are not three lords, but one Lord."],
  ["19. Quia, sicut singillatim unamquamque personam Deum ac Dominum confiteri christiana veritate compellimur: ita tres Deos aut Dominos dicere catholica religione prohibemur.", "For just as Christian truth compels us to confess each Person by himself to be God and Lord, so the Catholic religion forbids us to speak of three gods or three lords."],
  ["20. Pater a nullo est factus: nec creatus, nec genitus.", "The Father is made by none, neither created nor begotten."],
  ["21. Filius a Patre solo est: non factus, nec creatus, sed genitus.", "The Son is from the Father alone, not made, not created, but begotten."],
  ["22. Spiritus Sanctus a Patre et Filio: non factus, nec creatus, nec genitus, sed procedens.", "The Holy Spirit is from the Father and the Son, not made, not created, not begotten, but proceeding."],
  ["23. Unus ergo Pater, non tres Patres: unus Filius, non tres Filii: unus Spiritus Sanctus, non tres Spiritus Sancti.", "So there is one Father, not three Fathers; one Son, not three Sons; one Holy Spirit, not three Holy Spirits."],
  ["24. Et in hac Trinitate nihil prius aut posterius, nihil maius aut minus: sed totae tres personae coaeternae sibi sunt et coaequales.", "And in this Trinity none is before or after, none greater or less; but all three Persons are coeternal with one another and coequal,"],
  ["25. Ita ut per omnia, sicut iam supra dictum est, et unitas in Trinitate, et Trinitas in unitate veneranda sit.", "so that in all things, as has been said, unity in Trinity and Trinity in unity is to be worshipped."],
  ["26. Qui vult ergo salvus esse, ita de Trinitate sentiat.", "Whoever wishes to be saved, then, should think thus of the Trinity."],
  ["27. Sed necessarium est ad aeternam salutem, ut incarnationem quoque Domini nostri Iesu Christi fideliter credat.", "But it is also necessary for eternal salvation to believe faithfully in the Incarnation of our Lord Jesus Christ."],
  ["28. Est ergo fides recta ut credamus et confiteamur, quia Dominus noster Iesus Christus, Dei Filius, Deus et homo est.", "The right faith is that we believe and confess that our Lord Jesus Christ, the Son of God, is God and man."],
  ["29. Deus est ex substantia Patris ante saecula genitus: et homo est ex substantia matris in saeculo natus.", "He is God, begotten of the substance of the Father before the ages, and man, born of the substance of his mother in time;"],
  ["30. Perfectus Deus, perfectus homo: ex anima rationali et humana carne subsistens.", "perfect God and perfect man, subsisting of a rational soul and human flesh;"],
  ["31. Aequalis Patri secundum divinitatem: minor Patre secundum humanitatem.", "equal to the Father in his divinity, less than the Father in his humanity."],
  ["32. Qui licet Deus sit et homo, non duo tamen, sed unus est Christus.", "Although he is God and man, he is not two, but one Christ;"],
  ["33. Unus autem non conversione divinitatis in carnem, sed assumptione humanitatis in Deum.", "one, not by changing the Godhead into flesh, but by taking up the manhood into God;"],
  ["34. Unus omnino, non confusione substantiae, sed unitate personae.", "one altogether, not by mixing of substance, but by unity of Person."],
  ["35. Nam sicut anima rationalis et caro unus est homo: ita Deus et homo unus est Christus.", "For as the rational soul and the flesh are one man, so God and man are one Christ,"],
  ["36. Qui passus est pro salute nostra: descendit ad inferos: tertia die resurrexit a mortuis.", "who suffered for our salvation, descended to the dead, rose again on the third day,"],
  ["37. Ascendit ad caelos, sedet ad dexteram Dei Patris omnipotentis: inde venturus est iudicare vivos et mortuos.", "ascended into heaven, sits at the right hand of God the Father almighty, and from there will come to judge the living and the dead."],
  ["38. Ad cuius adventum omnes homines resurgere habent cum corporibus suis: et reddituri sunt de factis propriis rationem.", "At his coming all people will rise again with their bodies and give an account of their own deeds;"],
  ["39. Et qui bona egerunt, ibunt in vitam aeternam: qui vero mala, in ignem aeternum.", "and those who have done good will go into eternal life, and those who have done evil into eternal fire."],
  ["40. Haec est fides catholica, quam nisi quisque fideliter firmiterque crediderit, salvus esse non poterit.", "This is the Catholic faith; unless a person believes it faithfully and firmly, he cannot be saved."],
];

const guide: LiturgicalFeastGuide = {
  slug: "athanasian-creed",
  title: "The Athanasian Creed (Quicumque Vult): Full Text in Latin and English, Meaning and History",
  h1: "The Athanasian Creed: The Creed of the Trinity",
  description: "The full Athanasian Creed, the Quicumque vult, in Latin with a line-by-line English translation: who wrote it, what it teaches about the Trinity and the Incarnation, how to read its warnings, and why it was prayed on Trinity Sunday.",
  keywords: "athanasian creed, athanasian creed text, quicumque vult, athanasian creed latin, athanasian creed catholic, who wrote the athanasian creed, athanasian creed trinity sunday, three creeds of the church, athanasian creed meaning, whoever wishes to be saved",
  readTime: "10 min",
  datePublished: "2026-12-08",
  crumb: "The Athanasian Creed",
  category: "Bible & Faith",
  lede: "The Apostles' Creed is the Church's baptismal summary and the Nicene Creed is said at Sunday Mass. The third of the great creeds, the Athanasian, sets out the faith in the Trinity and the Incarnation with a precision the other two do not attempt. For centuries it was prayed on Trinity Sunday. Here is the whole text, where it came from and how to read it.",
  answer: "The Athanasian Creed, called the Quicumque vult from its first Latin words (\"Whoever wishes to be saved\"), is a Latin profession of faith in forty verses. It was not written by Saint Athanasius: it was composed in the West, probably in southern Gaul, in the late fifth or early sixth century, and named after him because it defends the faith he fought for against Arius. Its first part teaches that we worship one God in Trinity and Trinity in unity, the Persons not confused and the substance not divided; its second part teaches that Christ is one Person, perfect God and perfect man. The Catholic Church counts it among her professions of faith (Catechism 192), and the Catechism quotes it on the Trinity (266). Before the liturgical reform it was recited at Prime on Trinity Sunday, which in 2027 falls on May 23.",
  facts: [
    { label: "Also called", value: "Quicumque vult, \"Whoever wishes\"" },
    { label: "Date", value: "Late 5th or early 6th century, Latin West" },
    { label: "Length", value: "40 verses: the Trinity (1–26), the Incarnation (27–40)" },
    { label: "Trinity Sunday 2027", value: "Sunday, May 23" },
  ],
  timelineHeading: "The creed through history",
  timeline: [
    { when: "325 and 381", what: "The Councils of Nicaea and Constantinople define the divinity of the Son and the Holy Spirit; Athanasius of Alexandria (d. 373) defends Nicaea for fifty years." },
    { when: "About 500", what: "The Quicumque is composed in Latin, most likely in southern Gaul." },
    { when: "Before 542", what: "Saint Caesarius of Arles quotes its opening in a sermon, the earliest clear witness." },
    { when: "Middle Ages", what: "It is recited at Prime on Sundays in the Roman Office and counted, with the Apostles' and Nicene Creeds, as one of the three creeds." },
    { when: "1955–1960", what: "The rubrics reduce its use at Prime to Trinity Sunday." },
    { when: "1971", what: "The Liturgy of the Hours drops the hour of Prime; the creed leaves the regular Office but remains a profession of faith of the Church." },
  ],
  sections: [
    {
      id: "text",
      heading: "The full text in Latin and English",
      paragraphs: [
        "The Latin is the traditional text. The English is a close translation for study and prayer; the verse numbers are the customary ones.",
      ],
      table: {
        caption: "The Athanasian Creed (Quicumque vult)",
        headers: ["Latin", "English"],
        rows: verses,
      },
    },
    {
      id: "author",
      heading: "Who wrote the Athanasian Creed?",
      paragraphs: [
        "Not Athanasius. He wrote in Greek, and the creed was composed in Latin; it uses language about the Holy Spirit proceeding \"from the Father and the Son\" and about Christ that comes from Augustine and from controversies after Athanasius' death in 373. Scholars date it to the late fifth or early sixth century, most likely from southern Gaul, perhaps from the circle of the monastery of Lérins. Saint Caesarius of Arles, who died in 542, quotes it, and some have suggested he or Saint Vincent of Lérins wrote it, though no author can be proven.",
        "It carries Athanasius' name because it says what he spent his life defending: that the Son and the Spirit are not creatures but God, equal to the Father. Medieval Christians believed he had written it, and the name stuck.",
      ],
    },
    {
      id: "trinity",
      heading: "Part one: the Trinity (verses 1–26)",
      paragraphs: [
        "The first half turns the faith of [[/blog/what-is-the-holy-trinity/|the Trinity]] into a rhythm of affirmations and denials. Its key rule comes in verse 4: \"neither confusing the Persons nor dividing the substance.\" Confusing the Persons is the error of modalism, which makes Father, Son and Spirit three masks of one Person. Dividing the substance is the error of tritheism or Arianism, which makes them three gods or ranks the Son and Spirit below the Father.",
        "So the creed walks through the attributes of God, uncreated, infinite, eternal, almighty, God and Lord, and says each of the Father, of the Son and of the Holy Spirit, then insists each time that there are not three but one. Verses 20–22 name what does distinguish the Persons: their origin. The Father is from no one; the Son is begotten of the Father; the Spirit proceeds from the Father and the Son. This is the teaching the Catechism sums up when it says the divine Persons are \"really distinct from one another\" only \"in the relations which relate them to one another\" (Catechism 254–255).",
      ],
    },
    {
      id: "incarnation",
      heading: "Part two: the Incarnation (verses 27–40)",
      paragraphs: [
        "The second half applies the same precision to Christ, against the errors debated at the Councils of Ephesus (431) and Chalcedon (451). Christ is \"perfect God and perfect man,\" with a rational soul and human flesh, equal to the Father as God and less than the Father as man. He is one, \"not by changing the Godhead into flesh, but by taking up the manhood into God,\" and one \"not by mixing of substance, but by unity of Person.\" The comparison in verse 35, soul and body making one man, is an analogy for the union, not a claim that the divinity is Christ's soul.",
        "The creed ends with the articles every Christian knows from the [[/blog/apostles-creed-prayer/|Apostles' Creed]]: the Passion, the descent to the dead, the Resurrection, the Ascension and the Last Judgment, with the resurrection of all people \"with their bodies.\"",
      ],
    },
    {
      id: "warnings",
      heading: "How to read the warnings",
      paragraphs: [
        "The opening and closing verses say that whoever does not keep this faith \"will perish for ever\" and \"cannot be saved.\" These lines startle modern readers. They express the conviction that the truth about God is not a matter of indifference: faith in the Trinity and in Christ is the way of salvation, and to reject it knowingly is to reject God who reveals it.",
        "The Church reads them together with her whole teaching. The Catechism explains that those who, \"through no fault of their own,\" do not know Christ and his Church, but seek God with a sincere heart and try to do his will as they know it, \"may achieve eternal salvation\" (Catechism 847). The warnings are aimed at deliberate rejection of known truth, not at people who have never heard it or struggle to understand it.",
      ],
    },
    {
      id: "three-creeds",
      heading: "The three creeds compared",
      table: {
        caption: "The Apostles', Nicene and Athanasian Creeds",
        headers: ["Creed", "Origin", "Use today"],
        rows: [
          ["[[/blog/apostles-creed-prayer/|Apostles' Creed]]", "Baptismal creed of the Church of Rome", "Baptism, the Rosary; may replace the Nicene Creed at Mass"],
          ["[[/blog/what-is-the-nicene-creed/|Nicene Creed]]", "Councils of Nicaea (325) and Constantinople (381)", "Sunday and solemnity Masses, East and West"],
          ["Athanasian Creed", "Latin West, about 500", "Study and private prayer; Trinity Sunday in the older Office"],
        ],
      },
    },
    {
      id: "trinity-sunday",
      heading: "The Athanasian Creed and Trinity Sunday",
      paragraphs: [
        "For centuries the Quicumque was recited at Prime, the early morning hour of the Divine Office, on Sundays. The reform of the rubrics in 1955 and 1960 kept it only on Trinity Sunday, and so it became the creed of that feast. When the hour of Prime was suppressed in the Liturgy of the Hours (1971), the creed left the ordinary Office, though it is still prayed on Trinity Sunday by those who use the older breviary, and some Lutheran and Anglican churches still say it that day.",
        "It remains a fitting prayer for the [[/blog/catholic-feast-days/trinity-sunday/|Solemnity of the Most Holy Trinity]], the Sunday after Pentecost: Sunday, May 23, 2027, when the Gospel is Matthew 28:16–20, the command to baptize \"in the name of the Father, and of the Son, and of the Holy Spirit.\"",
      ],
    },
    {
      id: "pray",
      heading: "Praying the creed",
      list: [
        "Read it aloud on Trinity Sunday, slowly, perhaps in two parts: verses 1–26 in the morning and 27–40 in the evening.",
        "Let each repeated line become an act of adoration: \"the Father eternal, the Son eternal, the Holy Spirit eternal.\"",
        `Read it with the Scriptures it rests on: the baptismal command (Matthew 28:19), the Word who was God ({{${CBO}john/1/|John 1:1–14}}), and the Spirit sent from the Father ({{${CBO}john/15/|John 15:26}}).`,
        "End with the [[/blog/glory-be-prayer/|Glory Be]] and the [[/blog/sign-of-the-cross-catholic/|Sign of the Cross]], the shortest creeds of the Trinity.",
      ],
    },
  ],
  prayerHeading: "A prayer to the Holy Trinity",
  prayer: "Father, Son and Holy Spirit, one God, I adore you. You made me, you saved me, you live in me. Keep me in the true faith, so that I may never confuse what you have revealed or divide what you are. Let my life give glory to you, the Father eternal, the Son eternal, the Holy Spirit eternal, one God for ever and ever. Amen.",
  related: [
    { href: "/blog/what-is-the-holy-trinity/", label: "The Holy Trinity explained" },
    { href: "/blog/catholic-feast-days/trinity-sunday/", label: "Trinity Sunday 2027 (May 23)" },
    { href: "/blog/what-is-the-nicene-creed/", label: "The Nicene Creed" },
    { href: "/blog/apostles-creed-prayer/", label: "The Apostles' Creed" },
    { href: "/blog/glory-be-prayer/", label: "The Glory Be" },
    { href: "/blog/veni-creator-spiritus/", label: "Veni Creator Spiritus" },
  ],
  faqs: [
    { question: "What is the Athanasian Creed?", answer: "A Latin profession of faith in forty verses, also called the Quicumque vult. It sets out the Catholic faith in the Trinity (one God in three Persons) and in the Incarnation (Christ one Person, true God and true man)." },
    { question: "Did Saint Athanasius write the Athanasian Creed?", answer: "No. Athanasius wrote in Greek and died in 373; the creed was written in Latin about a century later, probably in southern Gaul. It bears his name because it defends the faith he championed against Arius." },
    { question: "Is the Athanasian Creed Catholic?", answer: "Yes. The Catholic Church counts it among her professions of faith (Catechism 192) and quotes it in the Catechism's teaching on the Trinity (266)." },
    { question: "Why is the Athanasian Creed said on Trinity Sunday?", answer: "It is the creed that treats the Trinity most fully. It was recited at Prime on Sundays, and from 1955 to 1971 only on Trinity Sunday. Many Christians still pray it that day." },
    { question: "Is the Athanasian Creed said at Mass?", answer: "No. At Mass the Church professes the Nicene Creed, or the Apostles' Creed where permitted. The Athanasian Creed belonged to the Divine Office and is now used mainly for study and private prayer." },
    { question: "What does \"Quicumque vult\" mean?", answer: "\"Whoever wishes,\" the first words of the creed in Latin: \"Quicumque vult salvus esse,\" \"Whoever wishes to be saved.\"" },
    { question: "Does the Athanasian Creed mean non-Catholics cannot be saved?", answer: "Its warnings concern the deliberate rejection of revealed truth. The Church teaches that those who, through no fault of their own, do not know Christ and his Church but seek God sincerely may be saved (Catechism 847)." },
    { question: "When is Trinity Sunday 2027?", answer: "Sunday, May 23, 2027, the Sunday after Pentecost (May 16)." },
  ],
};

export default guide;
