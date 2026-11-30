import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";

const guide: LiturgicalFeastGuide = {
  slug: "twelve-apostles",
  title: "The 12 Apostles of Jesus: Names, Lives & Feast Days",
  h1: "The Twelve Apostles of Jesus: Who They Were and How They Died",
  description: "The names of the 12 apostles of Jesus, who each one was, their feast days, symbols, how they died according to tradition, and why Matthias replaced Judas.",
  keywords: "12 apostles, twelve apostles, names of the 12 apostles, 12 disciples of jesus, who were the 12 apostles, how did the apostles die, apostles feast days, apostles symbols, list of apostles, difference between apostle and disciple",
  readTime: "12 min",
  datePublished: "2026-11-30",
  crumb: "The Twelve Apostles",
  category: "Saints & Feast Days",
  lede: "Out of the crowds that followed him, Jesus chose twelve men to be with him and to be sent out in his name. Fishermen, a tax collector, a zealot and a few names we barely know: on them he built his Church, and every bishop today stands in their line.",
  answer: "The twelve apostles chosen by Jesus were Simon Peter, Andrew, James son of Zebedee, John, Philip, Bartholomew (Nathanael), Thomas, Matthew, James son of Alphaeus, Jude Thaddeus, Simon the Zealot and Judas Iscariot. After Judas betrayed Jesus and died, the apostles chose Matthias to take his place (Acts 1:26). According to tradition every apostle except John died a martyr, and each has his own feast day in the Church's calendar.",
  facts: [
    { label: "Lists in Scripture", value: "Matthew 10:2-4, Mark 3:16-19, Luke 6:14-16, Acts 1:13" },
    { label: "Why twelve", value: "One for each of the twelve tribes of Israel (Matthew 19:28)" },
    { label: "Replacement for Judas", value: "Matthias, chosen by lot after the Ascension (Acts 1:15-26)" },
    { label: "Their successors", value: "The bishops, in communion with the Pope, successor of Peter (CCC 862)" },
    { label: "Only apostle not martyred", value: "John, by tradition, who died old at Ephesus" },
    { label: "Feast of all the apostles", value: "No single day; each has his own, often in pairs" },
  ],
  timelineHeading: "The Twelve and their feast days",
  timeline: [
    { when: "January 25 and June 29", what: "Conversion of Saint Paul, and the solemnity of Saints Peter and Paul. Paul is called an apostle but was not one of the Twelve." },
    { when: "February 22", what: "The Chair of Saint Peter, honoring his teaching office." },
    { when: "May 3", what: "Saints Philip and James the Less, kept together since their relics were placed in the same Roman church." },
    { when: "May 14", what: "Saint Matthias, the apostle chosen to replace Judas." },
    { when: "July 3", what: "Saint Thomas, the apostle who said \"My Lord and my God.\"" },
    { when: "July 25", what: "Saint James the Greater, the first of the Twelve to die for Christ." },
    { when: "August 24", what: "Saint Bartholomew, usually identified with Nathanael." },
    { when: "September 21", what: "Saint Matthew, apostle and evangelist." },
    { when: "October 28", what: "Saints Simon and Jude, who by tradition preached and died together." },
    { when: "November 30", what: "Saint Andrew, the first called, brother of Peter." },
    { when: "December 27", what: "Saint John, apostle and evangelist, the beloved disciple." },
  ],
  sections: [
    {
      id: "names-of-the-twelve",
      heading: "The names of the 12 apostles, one by one",
      paragraphs: [
        "Each card below opens a full page on that apostle: what the Gospels say about him, what the early Church remembered, how he died, where his relics are honored, and how to ask his prayers. Saint Peter and Saint Jude already have their own longer biographies on Guide Catholic.",
      ],
      cards: [
        { href: "/blog/saint-peter-apostle/", title: "Saint Peter", subtitle: "Feast: June 29", text: "The fisherman Jesus named the Rock and the first Pope. Crucified upside down in Rome, buried on Vatican Hill.", image: "/images/apostles/saint-peter-apostle-thumb.webp" },
        { href: "/blog/saint-andrew-apostle/", title: "Saint Andrew", subtitle: "Feast: November 30", text: "Peter's brother and the first to follow Jesus. Martyred on an X-shaped cross at Patras; patron of Scotland.", image: "/images/apostles/saint-andrew-apostle-thumb.webp" },
        { href: "/blog/saint-james-the-greater/", title: "Saint James the Greater", subtitle: "Feast: July 25", text: "Son of Zebedee and brother of John. The first apostle martyred; honored at Santiago de Compostela.", image: "/images/apostles/saint-james-the-greater-thumb.webp" },
        { href: "/blog/saint-john-the-apostle/", title: "Saint John", subtitle: "Feast: December 27", text: "The beloved disciple who stood at the Cross and took Mary into his home. Evangelist, and by tradition never martyred.", image: "/images/apostles/saint-john-the-apostle-thumb.webp" },
        { href: "/blog/saint-philip-apostle/", title: "Saint Philip", subtitle: "Feast: May 3", text: "From Bethsaida, he brought Nathanael to Jesus and asked, \"Show us the Father.\" Died at Hierapolis by tradition.", image: "/images/apostles/saint-philip-apostle-thumb.webp" },
        { href: "/blog/saint-bartholomew-apostle/", title: "Saint Bartholomew", subtitle: "Feast: August 24", text: "Usually identified with Nathanael, \"an Israelite without guile.\" Remembered as flayed alive in Armenia.", image: "/images/apostles/saint-bartholomew-apostle-thumb.webp" },
        { href: "/blog/saint-thomas-apostle/", title: "Saint Thomas", subtitle: "Feast: July 3", text: "The doubter who made the Gospel's highest confession of faith. Apostle of India, martyred near Chennai.", image: "/images/apostles/saint-thomas-apostle-thumb.webp" },
        { href: "/blog/saint-matthew-apostle/", title: "Saint Matthew", subtitle: "Feast: September 21", text: "The tax collector Jesus called from his booth. Author of the first Gospel; patron of accountants and bankers.", image: "/images/apostles/saint-matthew-apostle-thumb.webp" },
        { href: "/blog/saint-james-the-less/", title: "Saint James the Less", subtitle: "Feast: May 3", text: "Son of Alphaeus, linked by Catholic tradition with James, leader of the Church in Jerusalem.", image: "/images/apostles/saint-james-the-less-thumb.webp" },
        { href: "/blog/saint-jude-thaddeus/", title: "Saint Jude Thaddeus", subtitle: "Feast: October 28", text: "Also called Thaddeus or Judas son of James. The beloved patron of desperate and impossible causes.", image: "/images/apostles/saint-jude-thaddeus-thumb.webp" },
        { href: "/blog/saint-simon-the-zealot/", title: "Saint Simon the Zealot", subtitle: "Feast: October 28", text: "The least known of the Twelve. By Western tradition he preached with Jude in Persia and died there.", image: "/images/apostles/saint-simon-the-zealot-thumb.webp" },
        { href: "/blog/saint-matthias-apostle/", title: "Saint Matthias", subtitle: "Feast: May 14", text: "Chosen by lot to replace Judas Iscariot, a witness of Jesus from his baptism to the Ascension.", image: "/images/apostles/saint-matthias-apostle-thumb.webp" },
      ],
    },
    {
      id: "why-twelve",
      heading: "Why Jesus chose twelve apostles",
      paragraphs: [
        `Mark describes the moment simply: Jesus went up the mountain, \"summoned those whom he wanted,\" and \"appointed twelve, whom he also named apostles, that they might be with him and he might send them forth to preach\" ({{${CBO}mark/3/|Mark 3:13-19}}). Luke adds that he spent the whole night before in prayer ({{${CBO}luke/6/|Luke 6:12-16}}). The choice was deliberate, and the number was a sign.`,
        `Israel was made up of twelve tribes descended from the twelve sons of Jacob. By choosing twelve, Jesus was announcing that God was gathering and renewing his people around himself. He promised the Twelve that they would \"sit on twelve thrones, judging the twelve tribes of Israel\" ({{${CBO}matthew/19/|Matthew 19:28}}), and the Book of Revelation shows the heavenly Jerusalem with twelve foundation stones bearing \"the twelve names of the twelve apostles of the Lamb\" ({{${CBO}revelation/21/|Revelation 21:14}}).`,
        "The word apostle comes from the Greek apostolos, \"one who is sent.\" A disciple is anyone who follows and learns from Jesus, and the Gospels speak of many disciples, including the seventy-two sent ahead of him and the women who supported his ministry. The apostles were a smaller group within the disciples, chosen to share his life closely and to carry his authority after the Resurrection.",
      ],
      callout: {
        label: "Apostle or disciple?",
        text: "Every apostle was a disciple, but not every disciple was an apostle. \"The Twelve\" is the Gospels' name for the inner circle Jesus personally chose and sent.",
      },
    },
    {
      id: "lists-in-scripture",
      heading: "The four lists of the apostles in the Bible",
      paragraphs: [
        "The New Testament names the Twelve four times. The lists agree on the core but differ in a few names and in their order, which tells us they were drawn from independent memories rather than copied from one another. Peter always comes first and Judas Iscariot, where he appears, always last.",
        "The apparent differences are easily reconciled. Thaddeus in Matthew and Mark is the same man Luke and Acts call Judas son of James, our Saint Jude. Bartholomew in the first three Gospels is very likely the Nathanael of John's Gospel. Matthew is also called Levi, and Simon is \"the Cananaean\" in Matthew and Mark but \"the Zealot\" in Luke, two words for the same thing.",
      ],
      table: {
        caption: "The Twelve as named in each New Testament list",
        headers: ["Matthew 10:2-4", "Mark 3:16-19", "Luke 6:14-16", "Acts 1:13"],
        rows: [
          ["Simon Peter", "Simon Peter", "Simon Peter", "Peter"],
          ["Andrew", "James son of Zebedee", "Andrew", "John"],
          ["James son of Zebedee", "John", "James", "James"],
          ["John", "Andrew", "John", "Andrew"],
          ["Philip", "Philip", "Philip", "Philip"],
          ["Bartholomew", "Bartholomew", "Bartholomew", "Thomas"],
          ["Thomas", "Matthew", "Matthew", "Bartholomew"],
          ["Matthew the tax collector", "Thomas", "Thomas", "Matthew"],
          ["James son of Alphaeus", "James son of Alphaeus", "James son of Alphaeus", "James son of Alphaeus"],
          ["Thaddeus", "Thaddeus", "Simon the Zealot", "Simon the Zealot"],
          ["Simon the Cananaean", "Simon the Cananaean", "Judas son of James", "Judas son of James"],
          ["Judas Iscariot", "Judas Iscariot", "Judas Iscariot", "(Judas has died; Matthias is chosen in 1:26)"],
        ],
      },
    },
    {
      id: "groups-among-the-twelve",
      heading: "Brothers, fishermen and an inner circle",
      paragraphs: [
        `At least two pairs of brothers were among the Twelve: Peter and Andrew, and James and John, the sons of Zebedee, whom Jesus nicknamed \"Boanerges,\" sons of thunder. All four were fishermen on the Sea of Galilee, called from their nets with the words \"Come after me, and I will make you fishers of men\" ({{${CBO}matthew/4/|Matthew 4:18-22}}).`,
        "Peter, James and John formed an inner circle. Only they saw Jesus raise the daughter of Jairus, only they witnessed the Transfiguration, and only they were taken further into the garden of Gethsemane on the night of his arrest. Peter, in every list, is the leader and spokesman of the group.",
        "The rest came from very different worlds. Matthew collected taxes for the Roman-backed authorities, a job most Jews despised, while Simon is called a Zealot, a word linked with fierce zeal for the Law and, for some, with resistance to Rome. That Jesus put both in one company says something about the Church he was founding.",
      ],
    },
    {
      id: "how-the-apostles-died",
      heading: "How did the apostles die?",
      paragraphs: [
        `The New Testament records the death of only one apostle: James son of Zebedee, killed \"by the sword\" on the orders of King Herod Agrippa around the year 44 ({{${CBO}acts/12/|Acts 12:1-2}}). Jesus foretold Peter's death in {{${CBO}john/21/|John 21:18-19}}, and early Christian writers such as Clement of Rome and Tertullian testify to his martyrdom in Rome. For the others we rely on the memory of the early Church, which is strong for some apostles and sparse or conflicting for others.`,
        "What tradition holds firmly is the pattern: the men who had fled on Good Friday went to the ends of the known world after Pentecost and, with the exception of John, gave their lives for the testimony of the Resurrection. The table summarizes the most widely received accounts; each apostle's page explains how sure we can be, and our article on [[/blog/how-did-the-apostles-die/|how the 12 apostles died]] weighs the evidence for every one.",
      ],
      table: {
        caption: "Where each apostle died, according to Scripture and tradition",
        headers: ["Apostle", "Where he preached", "How he died"],
        rows: [
          ["[[/blog/saint-peter-apostle/|Peter]]", "Jerusalem, Antioch, Rome", "Crucified upside down in Rome, about 64 to 67"],
          ["[[/blog/saint-andrew-apostle/|Andrew]]", "Greece and the Black Sea region", "Crucified on an X-shaped cross at Patras"],
          ["[[/blog/saint-james-the-greater/|James the Greater]]", "Judea; Spain by later tradition", "Beheaded in Jerusalem around 44 (Acts 12:2)"],
          ["[[/blog/saint-john-the-apostle/|John]]", "Jerusalem, Ephesus, exile on Patmos", "Died of old age at Ephesus"],
          ["[[/blog/saint-philip-apostle/|Philip]]", "Asia Minor (Phrygia)", "Martyred at Hierapolis"],
          ["[[/blog/saint-bartholomew-apostle/|Bartholomew]]", "India and Armenia", "Flayed alive, then beheaded, in Armenia"],
          ["[[/blog/saint-thomas-apostle/|Thomas]]", "Parthia and India", "Killed with a spear near Chennai, India"],
          ["[[/blog/saint-matthew-apostle/|Matthew]]", "Judea, then Ethiopia or Persia", "Martyred; accounts differ on place and manner"],
          ["[[/blog/saint-james-the-less/|James the Less]]", "Jerusalem", "Thrown from the Temple and clubbed, about 62"],
          ["[[/blog/saint-jude-thaddeus/|Jude]]", "Mesopotamia and Persia", "Martyred in Persia, often shown with an ax"],
          ["[[/blog/saint-simon-the-zealot/|Simon]]", "Egypt and Persia", "Martyred in Persia, traditionally by a saw"],
          ["[[/blog/saint-matthias-apostle/|Matthias]]", "Judea, Cappadocia or Ethiopia", "Martyred; place uncertain"],
        ],
      },
    },
    {
      id: "judas-and-matthias",
      heading: "Judas Iscariot and the choice of Matthias",
      paragraphs: [
        `Judas Iscariot was one of the Twelve, chosen and sent like the others, and the Gospels never hide it. He kept the common purse, agreed to hand Jesus over for thirty pieces of silver, and led the guards to Gethsemane. When he saw Jesus condemned he returned the money and took his own life ({{${CBO}matthew/27/|Matthew 27:3-5}}). The Church does not declare that any particular person is in hell, but his despair stands in sharp contrast to Peter, who also denied the Lord and wept, repented and was forgiven.`,
        `After the Ascension, Peter told the 120 gathered believers that the Twelve must be made whole again, and that the new apostle had to be a man who had been with them \"the whole time the Lord Jesus came and went among us,\" from John's baptism to the Ascension. Two candidates were put forward, they prayed, and the lot fell on Matthias ({{${CBO}acts/1/|Acts 1:15-26}}). Read the full story in our guide to [[/blog/saint-matthias-apostle/|Saint Matthias]].`,
        "Saint Paul and Saint Barnabas are also called apostles in the New Testament, and the Church honors Paul as the Apostle to the Gentiles. Neither was one of the Twelve, whose number was tied to the twelve tribes and to having walked with Jesus during his public ministry.",
      ],
    },
    {
      id: "apostolic-succession",
      heading: "The apostles today: apostolic succession",
      paragraphs: [
        "The Creed calls the Church \"apostolic,\" and the Catechism explains three senses: she is built on the foundation of the apostles, she keeps and hands on their teaching, and she continues to be taught, sanctified and guided by the apostles through their successors, the bishops, in union with the successor of Peter (CCC 857). The apostles laid hands on men to carry on their ministry, and those men did the same, in an unbroken line.",
        "That is why every bishop in the [[/blog/catholic-church-hierarchy/|Catholic Church hierarchy]] is called a successor of the apostles, and why the Pope, as Bishop of Rome, is the successor of Peter. The faith the apostles preached is summed up in the [[/blog/apostles-creed-prayer/|Apostles' Creed]], which tradition links to their preaching even though it took its present form later.",
      ],
      list: [
        "Ask an apostle's prayers on his feast day, or the one whose name you or a family member bears.",
        "Read one Gospel scene a week featuring a different apostle, and ask what Jesus was teaching him.",
        "Pray for the bishops, who carry the apostles' ministry today, especially your own diocesan bishop.",
        "On pilgrimage, visit an apostle's tomb: Peter in Rome, James at Compostela, Andrew at Patras or Amalfi, Thomas at Ortona or Chennai.",
      ],
    },
  ],
  prayerHeading: "A prayer to the holy apostles",
  prayer: "Lord Jesus Christ,\nyou called twelve ordinary men to be with you\nand sent them to proclaim your Gospel to every nation.\nYou bore with their fears and their failures,\nand filled them with the Holy Spirit at Pentecost.\nBy the prayers of your holy apostles,\nPeter and Andrew, James and John,\nPhilip and Bartholomew, Thomas and Matthew,\nJames and Jude, Simon and Matthias,\nkeep me faithful to the faith they handed on.\nGive courage to our bishops, their successors,\nand make me, in my own place and time,\none who is sent to bring others to you.\nAmen.",
  related: [
    { href: "/blog/saint-peter-apostle/", label: "Saint Peter the Apostle: the first Pope" },
    { href: "/blog/how-did-the-apostles-die/", label: "How did the 12 apostles die? Scripture, history and tradition" },
    { href: "/blog/saint-paul-apostle/", label: "Saint Paul, the Apostle to the Gentiles" },
    { href: "/blog/saint-jude-thaddeus/", label: "Saint Jude Thaddeus, patron of impossible causes" },
    { href: "/blog/apostles-creed-prayer/", label: "The Apostles' Creed, line by line" },
    { href: "/blog/catholic-church-hierarchy/", label: "Catholic Church hierarchy explained" },
    { href: "/blog/catholic-saints-list/", label: "List of Catholic saints" },
    { href: "/blog/catholic-feast-days/", label: "Catholic feast days calendar" },
  ],
  faqs: [
    {
      question: "What are the names of the 12 apostles?",
      answer: "Simon Peter, Andrew, James son of Zebedee, John, Philip, Bartholomew, Thomas, Matthew, James son of Alphaeus, Thaddeus (Jude), Simon the Zealot and Judas Iscariot. After Judas died, Matthias was chosen to complete the Twelve (Acts 1:26). Some lists use other names for the same men: Levi for Matthew, Nathanael for Bartholomew, and Judas son of James for Thaddeus.",
    },
    {
      question: "Are the 12 disciples and the 12 apostles the same?",
      answer: "In everyday speech people use the two phrases for the same group. Strictly, a disciple is anyone who follows Jesus and learns from him, and the Gospels mention many, including the seventy-two. The apostles are the twelve Jesus chose from among his disciples and sent out with his authority. Every apostle was a disciple, but not every disciple was an apostle.",
    },
    {
      question: "Which apostle was not martyred?",
      answer: "According to tradition, Saint John was the only one of the Twelve who did not die a martyr. He suffered for the faith, including exile on the island of Patmos, but early writers such as Saint Irenaeus place his death of old age at Ephesus around the end of the first century. Judas Iscariot, who took his own life, is also not counted among the martyrs.",
    },
    {
      question: "Who was the first apostle to die?",
      answer: "James son of Zebedee, called James the Greater, is the first apostle whose martyrdom is recorded. Acts 12:1-2 says King Herod Agrippa I had him killed with the sword, around the year 44. Judas Iscariot died earlier, after the betrayal, but by suicide rather than martyrdom.",
    },
    {
      question: "Is Saint Paul one of the 12 apostles?",
      answer: "No. Paul was called by the risen Christ on the road to Damascus after the Ascension and is rightly honored as an apostle, the Apostle to the Gentiles, but he was not one of the Twelve. The Church celebrates him with Saint Peter on June 29 and keeps the feast of his conversion on January 25.",
    },
    {
      question: "Who replaced Judas as an apostle?",
      answer: "Matthias. After the Ascension, Peter proposed choosing a man who had followed Jesus from his baptism by John until the Ascension. Two names were put forward, Joseph called Barsabbas and Matthias. The community prayed and cast lots, and the lot fell on Matthias, who was counted with the eleven apostles (Acts 1:15-26). His feast is May 14.",
    },
    {
      question: "Why did Jesus choose 12 apostles?",
      answer: "The number recalls the twelve tribes of Israel. By choosing twelve, Jesus signaled that he was gathering and renewing God's people, and he promised the apostles they would sit on twelve thrones judging the tribes of Israel (Matthew 19:28). Revelation 21:14 shows their names written on the twelve foundations of the heavenly city.",
    },
  ],
};

export default guide;
