import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";

const guide: LiturgicalFeastGuide = {
  slug: "how-did-the-apostles-die",
  title: "How Did the 12 Apostles Die? What History Tells Us",
  h1: "How Did the 12 Apostles Die? Scripture, History and Tradition",
  description: "How each of the 12 apostles died, from Peter and James to Thomas and Matthias, and how sure we can be: what the Bible says, early witnesses, and later legend.",
  keywords: "how did the apostles die, how did the 12 apostles die, deaths of the apostles, which apostle was not martyred, how did peter die, how did andrew die, how did thomas die, apostles martyrdom, were all the apostles martyred",
  readTime: "13 min",
  datePublished: "2026-11-30",
  crumb: "How the Apostles Died",
  category: "Saints & Feast Days",
  lede: "The men who ran away on Good Friday spent the rest of their lives proclaiming that Jesus had risen, and most of them, by the Church's memory, died for it. But the evidence is not the same for every apostle. For some we have Scripture or a witness from their own century; for others, only stories written down hundreds of years later.",
  answer: "According to Scripture and tradition, eleven of the twelve apostles died as martyrs. The Bible records only one death: James son of Zebedee, killed by the sword around AD 44 (Acts 12:2). Early writers confirm that Peter was crucified in Rome and that James, leader of the Jerusalem Church, was stoned around 62. The deaths of Andrew, Thomas, Bartholomew and the others come from later traditions. John is the only apostle believed to have died of old age.",
  facts: [
    { label: "Recorded in the Bible", value: "Only James son of Zebedee (Acts 12:1-2), and Judas Iscariot's suicide" },
    { label: "Best attested outside the Bible", value: "Peter in Rome, and James of Jerusalem (Josephus, Hegesippus)" },
    { label: "Not martyred, by tradition", value: "John, who died at Ephesus around AD 100" },
    { label: "First apostle martyred", value: "James the Greater, about AD 44" },
    { label: "Most common manner", value: "Crucifixion and the sword, in the traditional accounts" },
  ],
  timelineHeading: "The deaths of the apostles in order",
  timeline: [
    { when: "About AD 30", what: "Judas Iscariot takes his own life after betraying Jesus (Matthew 27:5; Acts 1:18)." },
    { when: "About AD 44", what: "James son of Zebedee is beheaded in Jerusalem by Herod Agrippa I (Acts 12:2), the first of the Twelve to die for Christ." },
    { when: "About AD 62", what: "James of Jerusalem, whom Catholic tradition identifies with James the Less, is stoned on the orders of the high priest Ananus." },
    { when: "About AD 64 to 67", what: "Peter is crucified in Rome under Nero; Paul, the Apostle to the Gentiles, is beheaded there in the same period." },
    { when: "Later first century", what: "Andrew, Thomas, Bartholomew, Matthew, Philip, Jude, Simon and Matthias die in the mission lands, according to traditions recorded from the second century onward." },
    { when: "About AD 100", what: "John, the last of the Twelve, dies at Ephesus in the reign of Trajan, according to Saint Irenaeus." },
  ],
  sections: [
    {
      id: "how-sure-are-we",
      heading: "How sure can we be? Three kinds of evidence",
      paragraphs: [
        "Before going apostle by apostle, it helps to know where the information comes from. The New Testament is mostly interested in the spread of the Gospel, not in the fate of the men who carried it, so it records only one apostle's martyrdom. Everything else comes from the memory of the early Church, and that memory reaches us in three layers of very different strength.",
        "Historians and theologians alike weigh these sources carefully. The Church honors every apostle as a saint and, except for John, as a martyr in her liturgy, but she has never asked Catholics to believe each detail of the later legends. Knowing which layer a story comes from lets you speak about the apostles with both devotion and honesty.",
      ],
      list: [
        "Scripture: the death of James son of Zebedee in Acts 12, Jesus' prophecy of Peter's death in John 21, and the end of Judas.",
        "Early witnesses (first and second centuries): writers such as Clement of Rome, Ignatius, Irenaeus, Josephus, Hegesippus and Polycrates, who lived close to the events or knew those who did.",
        "Later traditions (third century onward): the apocryphal Acts of Andrew, Thomas and Philip, local Church memories, and medieval collections such as the Golden Legend. They often keep a true core, such as where an apostle preached, wrapped in pious storytelling.",
      ],
    },
    {
      id: "peter-and-james",
      heading: "Peter, James and James: the best-attested deaths",
      paragraphs: [
        `James son of Zebedee is the only apostle whose death the Bible narrates: \"About that time King Herod laid hands upon some members of the church to harm them. He had James, the brother of John, killed by the sword\" ({{${CBO}acts/12/|Acts 12:1-2}}). That was around AD 44, barely fourteen years after the Resurrection. Jesus had told James and John they would drink his cup ({{${CBO}mark/10/|Mark 10:39}}), and James was the first to do so. Read more about [[/blog/saint-james-the-greater/|Saint James the Greater]].`,
        `Peter's death is foretold in the Gospel itself. The risen Jesus tells him that when he is old, \"you will stretch out your hands, and someone else will dress you and lead you where you do not want to go,\" and John adds that this signified \"by what kind of death he would glorify God\" ({{${CBO}john/21/|John 21:18-19}}). Around AD 96, Clement of Rome wrote of Peter's martyrdom, and about 200 Tertullian said Peter suffered a death like the Lord's in Rome under Nero. The detail that he asked to be crucified upside down is reported by Origen, as quoted by Eusebius. Excavations under Saint Peter's Basilica found a first-century grave venerated from the earliest times. See [[/blog/saint-peter-apostle/|Saint Peter the Apostle]].`,
        "The third strong case is James, leader of the Church in Jerusalem and \"brother of the Lord.\" The Jewish historian Josephus, writing around 93, records that in AD 62 the high priest Ananus had \"James, the brother of Jesus who was called Christ\" stoned. The second-century writer Hegesippus adds that he was thrown from the Temple, stoned, and finished off with a fuller's club. Catholic tradition identifies this James with [[/blog/saint-james-the-less/|James the Less]], son of Alphaeus, though many scholars think they were two different men.",
      ],
    },
    {
      id: "apostle-by-apostle",
      heading: "How each apostle died, one by one",
      paragraphs: [
        "The table gives the most widely received account for every member of the Twelve, the earliest source we have for it, and how firm that evidence is. Each name links to a full page on that apostle.",
      ],
      table: {
        caption: "Deaths of the twelve apostles: tradition, earliest source and strength of evidence",
        headers: ["Apostle", "How and where he died", "Earliest source", "Evidence"],
        rows: [
          ["[[/blog/saint-peter-apostle/|Peter]]", "Crucified, by tradition upside down, in Rome, about 64 to 67", "John 21; Clement of Rome (about 96)", "Strong"],
          ["[[/blog/saint-andrew-apostle/|Andrew]]", "Crucified at Patras, Greece; the X-shaped cross is a medieval detail", "Acts of Andrew (2nd to 3rd century)", "Tradition"],
          ["[[/blog/saint-james-the-greater/|James the Greater]]", "Killed by the sword in Jerusalem, about 44", "Acts 12:2", "Scripture"],
          ["[[/blog/saint-john-the-apostle/|John]]", "Died of old age at Ephesus, about 100", "Irenaeus (about 180)", "Strong"],
          ["[[/blog/saint-philip-apostle/|Philip]]", "Died at Hierapolis; later accounts say crucified", "Polycrates (about 190); Acts of Philip", "Tomb early, martyrdom later"],
          ["[[/blog/saint-bartholomew-apostle/|Bartholomew]]", "Flayed and beheaded in Armenia", "Later Armenian and Latin traditions", "Tradition"],
          ["[[/blog/saint-thomas-apostle/|Thomas]]", "Killed with spears near Chennai, India, about 72", "Acts of Thomas (3rd century)", "Tradition"],
          ["[[/blog/saint-matthew-apostle/|Matthew]]", "Martyred in Ethiopia or Persia; accounts differ", "Later traditions (4th century onward)", "Uncertain"],
          ["[[/blog/saint-james-the-less/|James the Less]]", "Thrown from the Temple, stoned and clubbed, about 62", "Josephus (about 93); Hegesippus", "Strong, if the same James"],
          ["[[/blog/saint-jude-thaddeus/|Jude]]", "Martyred in Persia, often shown with an ax or club", "Later Latin and Armenian traditions", "Tradition"],
          ["[[/blog/saint-simon-the-zealot/|Simon]]", "Martyred in Persia with Jude, by tradition sawn in two", "Later Latin traditions", "Tradition"],
          ["[[/blog/saint-matthias-apostle/|Matthias]]", "Stoned and beheaded in Jerusalem, or died in Colchis (Georgia)", "Later traditions, East and West disagree", "Uncertain"],
        ],
      },
      callout: {
        label: "Reading the table",
        text: "\"Strong\" means a source from the first or second century. \"Tradition\" means a story recorded later that the Church has long honored but cannot be checked against early documents.",
      },
    },
    {
      id: "andrew-thomas-bartholomew",
      heading: "Andrew, Thomas and Bartholomew: the missionaries to the edges",
      paragraphs: [
        "The third-century theologian Origen, quoted by Eusebius, records the early division of the mission field: Thomas to Parthia, Andrew to Scythia around the Black Sea, John to Asia Minor, Peter to Rome. That framework is old and widely accepted. The stories of how these apostles died, on the other hand, come mainly from apocryphal Acts written later, which mix memory with legend.",
        "[[/blog/saint-andrew-apostle/|Saint Andrew]] is remembered as crucified at Patras in Greece, tied rather than nailed to the cross so that he would suffer longer, and preaching from it for two days. The X-shaped cross that became his emblem and the flag of Scotland appears in art only in the Middle Ages. [[/blog/saint-thomas-apostle/|Saint Thomas]], according to the Acts of Thomas, was led out of a city and run through with spears on a king's orders; the Christians of Kerala have kept the memory of his preaching and of his tomb at Mylapore, near Chennai, for many centuries.",
        "[[/blog/saint-bartholomew-apostle/|Saint Bartholomew]] is linked with India by Eusebius, who says a missionary around 180 found a Hebrew copy of Matthew's Gospel there left by Bartholomew. His death by flaying in Armenia comes from later tradition, and it is why Michelangelo painted him in the Last Judgment holding his own skin.",
      ],
    },
    {
      id: "matthew-philip-simon-jude-matthias",
      heading: "Matthew, Philip, Simon, Jude and Matthias: where accounts differ",
      paragraphs: [
        "For five apostles the traditions are either late or contradict each other, and an honest account should say so. Matthew is placed in Ethiopia by some writers and in Persia by others, and the manner of his death varies from the sword to burning. Matthias is said in the West to have been stoned and beheaded in Jerusalem, while Greek tradition places his death in Colchis, in today's Georgia.",
        "Philip's case is interesting. Around 190, Bishop Polycrates of Ephesus wrote that \"Philip, one of the twelve apostles,\" was buried at Hierapolis in Asia Minor, without mentioning martyrdom; later Acts of Philip have him crucified there. Polycrates may have mixed up the apostle with Philip the deacon, who also had daughters known as prophets (Acts 21:8-9). Archaeologists announced in 2011 that they had identified a tomb at Hierapolis associated with Philip.",
        "Simon the Zealot and Jude Thaddeus share a feast on October 28 because Western tradition says they preached together in Persia and were martyred there, Simon by being sawn in two and Jude with an ax or club. Other traditions send Simon to Egypt or even to Britain, or have him die in peace. A second-century writer, Heracleon, even listed Matthew, Philip and Thomas among those who did not die by public martyrdom. The Church's liturgy honors them all as martyrs, but these accounts are not history in the modern sense.",
      ],
    },
    {
      id: "john-and-judas",
      heading: "The two exceptions: John and Judas",
      paragraphs: [
        `[[/blog/saint-john-the-apostle/|Saint John]] is the one apostle the Church does not count among the martyrs. Jesus' words to Peter about John, \"What if I want him to remain until I come?\" ({{${CBO}john/21/|John 21:22-23}}), were even taken by some to mean he would never die. Irenaeus of Lyon, who as a young man knew Polycarp, a disciple of John, says John lived at Ephesus until the reign of Trajan, which began in 98. He suffered for the faith, including exile on the island of Patmos ({{${CBO}revelation/1/|Revelation 1:9}}), and Tertullian tells of an attempt to kill him in a cauldron of boiling oil in Rome, from which he emerged unharmed.`,
        `Judas Iscariot died before the Church was born. Matthew says that, filled with remorse, he threw the thirty pieces of silver into the Temple and went off and hanged himself ({{${CBO}matthew/27/|Matthew 27:3-5}}); Acts adds that he fell headlong and his body burst open in the field bought with the money ({{${CBO}acts/1/|Acts 1:18}}). Ancient and modern readers have reconciled the two accounts in different ways. His place among the Twelve was given to [[/blog/saint-matthias-apostle/|Matthias]].`,
        "Saint Paul, who was not one of the Twelve but is honored as an apostle, was beheaded in Rome around 67, as a Roman citizen could not be crucified. Tertullian and Eusebius both record it, and his tomb lies under the Basilica of Saint Paul Outside the Walls.",
      ],
    },
    {
      id: "why-it-matters",
      heading: "Why the deaths of the apostles matter",
      paragraphs: [
        "The word martyr means \"witness.\" The apostles were not dying for an idea they had worked out, but for something they said they had seen: Jesus, crucified and buried, alive again and eating with them. People die for causes that turn out to be false; it is much harder to explain why men would accept torture and death for a claim they knew to be invented. That is why Christians since the second century have pointed to the apostles' constancy as part of the case for the Resurrection.",
        "The argument should be made carefully. It rests most firmly on the apostles whose deaths are well attested, Peter and the two Jameses, and on the broader fact, which no one disputes, that the first witnesses suffered persecution for their preaching. For the others, the Church's memory is a witness of faith rather than a set of documents.",
        `For a Catholic, the deaths of the apostles are also a pattern. Jesus warned them, \"they will hand you over to the courts\" ({{${CBO}matthew/10/|Matthew 10:17-22}}), and promised that the Spirit would give them words. The faith they died for comes to us through the bishops who succeed them and is summed up in the [[/blog/apostles-creed-prayer/|Apostles' Creed]]. To learn who each of them was in life, start with our guide to [[/blog/twelve-apostles/|the twelve apostles]].`,
      ],
    },
  ],
  prayerHeading: "A prayer to the apostles and martyrs",
  prayer: "Lord Jesus Christ,\nyour apostles fled on the night you were betrayed,\nyet after you rose and sent your Spirit\nthey went to the ends of the earth\nand gave their lives as witnesses to your Resurrection.\nBy the prayers of Peter and James,\nof Andrew, Thomas and all the Twelve,\ngive me the courage to speak of you\nwhen it is easier to stay silent,\nto bear what my faith may cost me,\nand to trust that no suffering offered to you is lost.\nMay I share their witness on earth\nand their joy with you in heaven.\nAmen.",
  related: [
    { href: "/blog/twelve-apostles/", label: "The Twelve Apostles: names, lives and feast days" },
    { href: "/blog/saint-peter-apostle/", label: "Saint Peter the Apostle: the first Pope" },
    { href: "/blog/saint-james-the-greater/", label: "Saint James the Greater, the first apostle martyred" },
    { href: "/blog/saint-john-the-apostle/", label: "Saint John, the apostle who was not martyred" },
    { href: "/blog/saint-thomas-apostle/", label: "Saint Thomas, apostle of India" },
    { href: "/blog/saint-paul-apostle/", label: "Saint Paul the Apostle" },
    { href: "/blog/apostles-creed-prayer/", label: "The Apostles' Creed" },
  ],
  faqs: [
    {
      question: "Were all 12 apostles martyred?",
      answer: "By the Church's tradition, all except John died as martyrs, and Judas Iscariot took his own life. Only the death of James son of Zebedee is recorded in the Bible, and the deaths of Peter and James of Jerusalem are confirmed by early writers. The accounts for the other apostles come from later traditions, which vary in reliability.",
    },
    {
      question: "Which apostle died first?",
      answer: "Judas Iscariot died first, by suicide, shortly after the betrayal. The first apostle to die as a martyr was James son of Zebedee, called James the Greater, whom King Herod Agrippa I had killed with the sword around AD 44 (Acts 12:2).",
    },
    {
      question: "Which apostle was not martyred?",
      answer: "Saint John. Early writers such as Irenaeus say he lived to an old age at Ephesus and died there around AD 100, in the reign of Trajan. He suffered persecution, including exile on Patmos, and Tertullian reports that he survived being plunged into boiling oil, but he did not die a martyr's death.",
    },
    {
      question: "How did Peter die?",
      answer: "Peter was crucified in Rome during Nero's persecution, around AD 64 to 67. Jesus foretold his death in John 21:18-19, and Clement of Rome and Tertullian confirm his martyrdom. Origen, as quoted by Eusebius, says Peter asked to be crucified head downward because he did not consider himself worthy to die as Jesus did.",
    },
    {
      question: "Which apostle was crucified upside down?",
      answer: "Saint Peter, according to a tradition recorded by Origen in the third century and passed on by Eusebius. Later apocryphal Acts say the same of Philip at Hierapolis. Saint Andrew was crucified upright on an ordinary cross according to the oldest accounts; the X-shaped cross is a later tradition.",
    },
    {
      question: "Which apostle was skinned alive?",
      answer: "Saint Bartholomew. A tradition recorded after the first centuries says he was flayed alive and then beheaded in Armenia. That is why artists, including Michelangelo in the Sistine Chapel's Last Judgment, show him holding a knife or his own skin.",
    },
    {
      question: "How did Judas die?",
      answer: "Matthew's Gospel says Judas, seized with remorse, returned the thirty pieces of silver and hanged himself (Matthew 27:3-5). Acts 1:18 says he fell headlong in a field and his body burst open. Many interpreters read the two as describing the same event from different angles. Matthias was later chosen to take his place among the Twelve.",
    },
  ],
};

export default guide;
