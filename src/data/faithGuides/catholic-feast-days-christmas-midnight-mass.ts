import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NOVENA_DAY_9 = "https://catholicbibleonline.com/novenas/christmas-advent/day-9/";
const MISSAL_GIRM =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html";
const POPULAR_PIETY =
  "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20020513_vers-direttorio_en.html";
const CBO_CHRISTMAS_NOVENA = "https://catholicbibleonline.com/novenas/christmas-advent/";

const guide: LiturgicalFeastGuide = {
  slug: "catholic-feast-days/christmas-midnight-mass",
  title: "Midnight Mass 2026: What Time It Starts and How Long It Lasts",
  h1: "Christmas Midnight Mass: The Mass during the Night",
  description:
    "Midnight Mass is Thursday, December 24, 2026. Many parishes start at midnight, others at 10 or 11 p.m.; the pope's is 10 p.m. in Rome (4 p.m. ET).",
  keywords:
    "christmas midnight mass, midnight mass 2026, what time is midnight mass, mass during the night, midnight mass readings, why is midnight mass at midnight, three masses of christmas, misa de gallo, missa do galo, mass of the rooster, does midnight mass count for christmas, christmas proclamation kalenda, midnight mass meaning, order of midnight mass, how long is midnight mass, what to wear to midnight mass, can non catholics go to midnight mass",
  readTime: "18 min",
  datePublished: "2026-05-30",
  dateModified: "2026-12-22",
  crumb: "Midnight Mass",
  category: "Liturgy & Worship",
  lede:
    "In 2026 Christmas Eve is a Thursday, and the most famous Mass of the year begins that night: Midnight Mass, which crosses over into Friday, December 25. In the Roman Missal its name is simpler, the Mass during the Night. It is the Mass of the angels and the shepherds, of a great light shining on people who walked in darkness. Here is what it is, where the custom comes from, what you will hear, and how to get the most out of it.",
  answer: `Christmas Midnight Mass is the Mass during the Night, the second of the four Masses the Roman Missal gives for Christmas. In 2026 it is celebrated on the night of Thursday, December 24, into Friday, December 25. Its readings are {{${CBO}isaiah/9/|Isaiah 9:1–6}} ("The people who walked in darkness have seen a great light"), {{${CBO}psalms/96/|Psalm 96}}, {{${CBO}titus/2/|Titus 2:11–14}} and the birth of Jesus in {{${CBO}luke/2/|Luke 2:1–14}}. It is a Christmas Mass, so it fulfills the holy day obligation. Many parishes still begin at midnight; others hold it at 10 p.m. or earlier, so check your parish's schedule. In Spanish and Portuguese it is called the "Mass of the Rooster": Misa de Gallo, Missa do Galo.`,
  facts: [
    { label: "Official name", value: "Mass during the Night (Missa in nocte)" },
    { label: "2026", value: "Night of Thursday, December 24, into Friday, December 25" },
    { label: "Gospel", value: "Luke 2:1–14: the birth in Bethlehem and the angels' song" },
    { label: "Color", value: "White (or gold)" },
    { label: "Obligation", value: "Yes: it is a Christmas Mass and counts for the holy day" },
    { label: "Other names", value: "Misa de Gallo, Missa do Galo, Pasterka (Polish), Christmette (German)" },
  ],
  timelineHeading: "How the night Mass came to be",
  timeline: [
    { when: "Late 300s", what: "Pilgrims to the Holy Land, among them Egeria, describe the Church of Jerusalem keeping the Nativity (then on January 6) with a night vigil in Bethlehem and a procession back to Jerusalem before dawn." },
    { when: "400s", what: "In Rome, after the Council of Ephesus (431) proclaims Mary the Mother of God, Pope Sixtus III rebuilds the Basilica of St. Mary Major. A chapel of the Crib (ad Praesepe) there becomes Rome's \"Bethlehem,\" and the pope celebrates Christmas night at it." },
    { when: "c. 590", what: "Pope St. Gregory the Great tells his people in a Christmas homily that \"by the Lord's bounty\" they will celebrate Mass three times that day: night, dawn and day." },
    { when: "1223", what: "St. Francis of Assisi celebrates Christmas night at Greccio with a manger, an ox and a donkey. Mass is offered over the manger, and Francis, a deacon, sings the Gospel." },
    { when: "1818", what: "\"Silent Night\" is sung for the first time on Christmas Eve at St. Nicholas Church in Oberndorf, Austria, at the time of the night Mass." },
    { when: "Today", what: "The Roman Missal keeps four Christmas Masses: the Vigil, the Mass during the Night, the Mass at Dawn and the Mass during the Day. Popes now celebrate the night Mass in St. Peter's Basilica." },
  ],
  sections: [
    {
      id: "time-2026",
      heading: "What time is Midnight Mass in 2026?",
      paragraphs: [
        "The name says midnight, and many parishes still begin at 12:00 a.m., usually with carols for half an hour beforehand. But the Missal does not fix an hour. It calls this Mass the Mass during the Night, and a parish may celebrate it at 10 p.m., 11 p.m. or another time in the night of December 24. Pope Leo XIV begins his at 10 p.m. in Rome, which is 4 p.m. Eastern (see [[/blog/pope-christmas-mass/|the Pope's Christmas Mass]]).",
        "In 2026 the night falls between Thursday, December 24, and Friday, December 25. A Mass that starts at midnight is, by the clock, already on Christmas Day. Because schedules change every year, the only reliable time is the one your parish publishes; our [[/blog/christmas-mass-near-me/|Christmas Mass near me]] guide shows where to find it.",
      ],
      callout: {
        label: "In short",
        text: "\"Midnight Mass\" is a name, not a promise. If the bulletin lists a \"Mass during the Night\" at 10 p.m., that is the Midnight Mass, with the same readings and prayers.",
      },
    },
    {
      id: "why-night",
      heading: "Why Christmas is celebrated at night",
      paragraphs: [
        `The Gospels never give the hour of Christ's birth, but Luke sets the scene at night: "There were shepherds in that region living in the fields and keeping the night watch over their flock" ({{${CBO}luke/2/|Luke 2:8}}). The angel's message, the glory of the Lord shining around them and the song of the heavenly host all happen in the dark.`,
        `Christians also heard Christmas in a verse of the Book of Wisdom: "When peaceful stillness compassed everything and the night in its swift course was half spent, your all-powerful word from heaven's royal throne bounded" ({{${CBO}wisdom/18/|Wisdom 18:14–15}}). The verse first describes the night of the Exodus, but the Church sings it in the Christmas season about the eternal Word coming down into our world.`,
        `Above all, the night is a sign. The first reading begins: "The people who walked in darkness have seen a great light" ({{${CBO}isaiah/9/|Isaiah 9:1}}). Christ is born at the darkest time of the night, in the darkest season of the year in the northern hemisphere, as the light no darkness can overcome ({{${CBO}john/1/|John 1:5}}). The opening prayer of the Mass takes up the same image, asking God, who has made this most sacred night radiant with the splendor of the true light, to let us share his joy in heaven.`,
      ],
    },
    {
      id: "name",
      heading: "Misa de Gallo, Missa do Galo: the \"Mass of the Rooster\"",
      paragraphs: [
        "In Spain, Portugal, Latin America and Brazil, Midnight Mass is called the Mass of the Rooster: Misa de Gallo in Spanish, Missa do Galo in Portuguese. The name is usually explained by a popular legend that a rooster was the first creature to announce the birth of Christ, crowing at midnight over Bethlehem. Some medieval liturgical books also speak of the night Mass as said \"at cockcrow\" (ad galli cantum), the last watch of the night.",
        "The name travels with different customs. In Mexico, the Misa de Gallo closes the nine nights of [[/blog/las-posadas-2026/|Las Posadas]]. In the Philippines, \"Misa de Gallo\" usually means the nine dawn Masses before Christmas, also called [[/blog/simbang-gabi-2026/|Simbang Gabi]], while the Christmas night Mass itself is the Noche Buena Mass. In Poland it is the Pasterka, the Shepherds' Mass; in Germany and Austria, the Christmette.",
      ],
    },
    {
      id: "three-masses",
      heading: "The three Masses of Christmas, and the Vigil",
      paragraphs: [
        `On Christmas every priest may celebrate three Masses, provided each one is said at its proper time. The only other day with a similar permission is All Souls' Day ({{${MISSAL_GIRM}|General Instruction of the Roman Missal, 204}}). The Christmas custom comes from Rome, where by the time of Gregory the Great the pope celebrated three stational Masses: at night in the chapel of the Crib at St. Mary Major, at dawn at the church of St. Anastasia, and during the day at St. Peter's. Later a fourth set of prayers, the Vigil Mass, was given to the evening of December 24.`,
        "Medieval writers read the three Masses as the three births of Christ. St. Thomas Aquinas explains it this way: the night Mass honors his eternal birth from the Father, which is hidden from us; the dawn Mass, his spiritual birth, when he rises like the morning star in our hearts; the day Mass, his birth in the flesh from the Virgin Mary, when he became visible to us ({{https://www.newadvent.org/summa/4083.htm|Summa Theologiae III, q. 83, a. 2}}). That is why the night Mass opens with the words of the Father to the Son: \"You are my Son.\"",
      ],
      table: {
        caption: "The four Christmas Masses",
        headers: ["Mass", "When", "Gospel", "Theme"],
        rows: [
          ["Vigil Mass", "Evening of December 24", `{{${CBO}matthew/1/|Matthew 1:1–25}}`, "Jesus' ancestry and Joseph's dream"],
          ["Mass during the Night", "The night of December 24–25", `{{${CBO}luke/2/|Luke 2:1–14}}`, "The birth in Bethlehem and the angels' song"],
          ["Mass at Dawn", "Early morning, December 25", `{{${CBO}luke/2/|Luke 2:15–20}}`, "The shepherds come to the manger"],
          ["Mass during the Day", "Morning and midday, December 25", `{{${CBO}john/1/|John 1:1–18}}`, "\"The Word became flesh\""],
        ],
      },
    },
    {
      id: "readings",
      heading: "The readings of Midnight Mass",
      paragraphs: [
        "The readings of the night move from promise to event: a prophet who sees the light coming, a psalm that tells the whole earth to sing, an apostle who says that the grace of God has appeared, and the Gospel of the birth itself.",
      ],
      table: {
        caption: "Mass during the Night: readings and their key lines",
        headers: ["Reading", "Passage", "Key line"],
        rows: [
          ["First reading", `{{${CBO}isaiah/9/|Isaiah 9:1–6}}`, "\"For a child is born to us, a son is given us\"; he is named Wonder-Counselor, God-Hero, Father-Forever, Prince of Peace."],
          ["Responsorial Psalm", `{{${CBO}psalms/96/|Psalm 96:1–3, 11–13}}`, "Response: \"Today is born our Savior, Christ the Lord.\""],
          ["Second reading", `{{${CBO}titus/2/|Titus 2:11–14}}`, "\"The grace of God has appeared, saving all.\""],
          ["Gospel acclamation", `{{${CBO}luke/2/|Luke 2:10–11}}`, "\"I proclaim to you good news of great joy: today a Savior is born for us, Christ the Lord.\""],
          ["Gospel", `{{${CBO}luke/2/|Luke 2:1–14}}`, "The census, the manger, the shepherds, and \"Glory to God in the highest.\""],
        ],
      },
      callout: {
        label: "Read them the day before",
        text: "The full texts for the night, dawn and day Masses are on our page of [[/daily-mass-readings/december-25-2026/|Mass readings for December 25, 2026]]. Reading Luke 2 at the dinner table on Christmas Eve is a simple way to prepare children for what they will hear.",
      },
    },
    {
      id: "gospel-explained",
      heading: "The Gospel of the night, explained",
      paragraphs: [
        `Most people know this Gospel by heart, and so it is easy to stop hearing it. Before you go, read {{${CBO}luke/2/|Luke 2:1–14}} slowly and notice five things:`,
      ],
      list: [
        "The emperor and the child. Luke begins with Caesar Augustus, who can order the whole world to be counted. The true King arrives unnoticed, in a small town, because of that order.",
        "Bethlehem. It is the city of David, where the prophets expected the Messiah. Its name is usually explained as \"house of bread.\"",
        "The manger. It is the place where animals are fed. The Church has long seen a sign here: the Child laid in a feeding trough is the same Lord who gives himself as food at the altar tonight.",
        "No room. Mary and Joseph find no place in the inn. The Gospel quietly asks each of us whether there is room in our home and our heart.",
        "The shepherds. The first to hear the news are not the powerful but working people awake on the night shift. Anyone who works on Christmas Eve can hear this Gospel as good news meant for them.",
      ],
    },
    {
      id: "what-happens",
      heading: "What happens at Midnight Mass",
      paragraphs: [
        "The Mass has the same structure as any Sunday Mass, but several moments belong only to this night.",
      ],
      list: [
        "Carols before Mass. Many parishes begin 20 to 30 minutes early with the choir and congregation singing carols, often with the church lights low.",
        "The Christmas Proclamation. Before Mass begins, a deacon, cantor or priest may chant the Kalenda from the Roman Martyrology. It counts the ages of history, from creation through Abraham, Moses, David, the Olympiads and the founding of Rome, and then announces that Jesus Christ, eternal God and Son of the eternal Father, is born of the Virgin Mary in Bethlehem. The congregation usually kneels at the final words.",
        "The Child placed in the crib. In many parishes the priest carries a figure of the Christ Child in procession at the beginning of Mass and places it in the manger, which has stood empty through Advent. The crib may be blessed and incensed.",
        "The Gloria returns. The Gloria was silent on the Sundays of Advent. Tonight it comes back, often with bells rung through the whole hymn, and its first line is the angels' song from this night's Gospel (Luke 2:14).",
        "Kneeling at the Creed. At the words \"and by the Holy Spirit was incarnate of the Virgin Mary, and became man,\" everyone kneels instead of bowing. This happens only at Christmas and on the Annunciation (General Instruction of the Roman Missal, 137).",
        "Incense, white or gold vestments, the proper Christmas preface, and often the choir's best music of the year.",
      ],
    },
    {
      id: "step-by-step",
      heading: "The Mass during the Night, step by step",
      paragraphs: [
        "If it is your first Midnight Mass, or your first in many years, this is the order you can expect. The prayers in the table are the ones proper to this night.",
      ],
      table: {
        caption: "Order of the Mass during the Night",
        headers: ["Moment", "What is special tonight", "What people do"],
        rows: [
          ["Before Mass", "Carols, a vigil of readings or the Office of Readings; then the Christmas Proclamation", "Sit, sing and listen"],
          ["Entrance", "Antiphon: \"The Lord said to me: You are my Son\" (Psalm 2:7), or an entrance carol; the Child may be carried to the crib", "Stand"],
          ["Gloria", "The angels' song returns after Advent, often with bells", "Stand and sing"],
          ["Collect", "The prayer of the \"most sacred night radiant with the splendor of the true light\"", "Stand; answer \"Amen\""],
          ["Readings", "Isaiah 9, Psalm 96, Titus 2", "Sit"],
          ["Gospel", "Luke 2:1–14", "Stand"],
          ["Homily", "The meaning of the birth of Christ", "Sit"],
          ["Creed", "Everyone kneels at \"and by the Holy Spirit was incarnate\"", "Stand, then kneel for that line"],
          ["Offertory", "Bread and wine are brought up; gifts for the poor may be brought too", "Sit"],
          ["Eucharistic Prayer", "One of the three Prefaces of the Nativity", "In the United States, kneel after the \"Holy, Holy, Holy\""],
          ["Communion", "Antiphon: \"The Word became flesh, and we have seen his glory\" (John 1:14)", "Catholics who are prepared come forward"],
          ["Blessing", "A solemn threefold blessing for Christmas may be given", "Stand; answer \"Amen\""],
          ["After Mass", "In some parishes people come to venerate or kiss the image of the Child Jesus", "Visit the crib and pray"],
        ],
      },
      callout: {
        label: "What the Church recommends for this night",
        text: `The Holy See's {{${POPULAR_PIETY}|Directory on Popular Piety, nos. 109–111}}, suggests preparing for Midnight Mass with the Office of Readings or a vigil of hymns and readings, singing the proclamation of the Savior's birth, remembering the poor when the gifts are presented, and inviting the faithful to venerate the image of the Child Jesus at the end.`,
      },
    },
    {
      id: "first-time",
      heading: "First time at Midnight Mass: how long, what to wear, who can come",
      list: [
        "How long it lasts. Usually a little over an hour, and longer where there is much singing. Add up to half an hour if carols come first. The homily, the music and the number of people at Communion make the difference.",
        "What to wear. There is no dress code. Many people dress up for Christmas; clean and modest is enough. Bring a warm coat, because churches can be cold at night.",
        "Who can come. Everyone. You do not need to be Catholic, to be registered in the parish or to have a ticket, except in a few cathedrals and famous churches that ask for a reservation.",
        "If you are not Catholic. You are welcome to sit, stand, sing and pray with everyone. Holy Communion is ordinarily for Catholics who are prepared to receive it. Others can stay in the pew and pray, and nobody will think it strange.",
        "What to say. Follow the worship aid or missal in the pew. If you do not know a response, just listen.",
        "Getting home. It will be very late. Rest in the afternoon, plan your ride, and do not drive if you are too sleepy.",
      ],
    },
    {
      id: "obligation",
      heading: "Does Midnight Mass fulfill the Christmas obligation?",
      paragraphs: [
        "Yes. Christmas is a holy day of obligation every year in the United States, and the obligation is satisfied by taking part in Mass on the day itself or on the evening before (Code of Canon Law, canon 1248 §1). In 2026 any Christmas Mass from the evening of Thursday, December 24, through Friday, December 25, counts: the Vigil, the Mass during the Night, the Mass at Dawn or the Mass during the Day.",
        "Two points cause confusion. A Mass on the morning of December 24 is still an Advent weekday Mass and does not count for Christmas. And Christmas does not count for the Sunday after it: Sunday, December 27, 2026, is the [[/blog/holy-family-sunday-prayer-feast-guide/|Feast of the Holy Family]], with its own Sunday obligation. See [[/blog/holy-days-of-obligation-2026-usa/|holy days of obligation in 2026]].",
      ],
    },
    {
      id: "practical",
      heading: "Practical tips for a midnight Mass",
      list: [
        "Arrive early. Midnight Mass is usually less crowded than the early evening family Masses, but the best seats near the crib still go fast, and carols often start well before the hour.",
        "Mind the Eucharistic fast. The fast is one hour before Communion, not before Mass (canon 919). For a midnight Mass, finish eating by about 11:00 p.m.; water and medicine do not break it. See [[/blog/catholic-eucharistic-fast/|the Eucharistic fast]].",
        "Christmas 2026 is a Friday. Once midnight passes it is the Solemnity of Christmas, and Friday abstinence does not apply on a solemnity (canon 1251). A late Christmas meal with meat after Mass is fine; see [[/blog/can-catholics-eat-meat-on-christmas-2026/|can Catholics eat meat on Christmas 2026]].",
        "Go to confession first. Most parishes add confession times in the last week of Advent, and many people want to receive Communion at Christmas with a clear conscience.",
        "Bringing children. A midnight Mass is late for small children; an evening Vigil Mass is often the better choice. Older children often remember the candles, the dark church and the bells for the rest of their lives.",
        "Coming back after years away? You are welcome. Follow the people around you, use the worship aid, and see [[/blog/who-can-receive-holy-communion/|who can receive Holy Communion]].",
      ],
    },
    {
      id: "pray-before",
      heading: "How to prepare on Christmas Eve",
      paragraphs: [
        "December 24 is the last day of Advent and the ninth day of the Christmas Novena. The O Antiphons ended the evening before with [[/blog/o-emmanuel-antiphon/|O Emmanuel]], \"God with us,\" and the morning Mass of December 24 sings: \"Today you will know that the Lord will come, and in the morning you will see his glory.\"",
      ],
      list: [
        "Pray the last day of the novena as a family; the crib can stay empty until you come home from Mass.",
        "Read Luke 2:1–14 aloud before leaving for church.",
        "Sing or listen to \"Silent Night,\" first sung on Christmas Eve 1818 at the night Mass in Oberndorf.",
        "When you come home, place the figure of the Child Jesus in your own crib and pray an Our Father together.",
        "Set something aside for the poor. The Church suggests that among the gifts under the tree there should be one for someone in need.",
        "If your family eats fish on this night, see the story of the [[/blog/feast-of-the-seven-fishes/|Feast of the Seven Fishes]].",
      ],
      callout: {
        label: "Pray Day 9 of the Christmas Novena",
        text: `The {{${CBO_NOVENA_DAY_9}|Christmas Novena, Day 9, on Catholic Bible Online}} is the prayer for Christmas Eve, with the reading, a reflection and an activity for the family. For all nine days, see the {{${CBO_CHRISTMAS_NOVENA}|full Christmas Novena}}, or our guide on [[/blog/how-to-pray-the-christmas-novena/|how to pray the Christmas Novena]].`,
      },
    },
    {
      id: "watch",
      heading: "If you cannot go: watching Midnight Mass",
      paragraphs: [
        "Illness, caring for a sick person or a newborn, dangerous weather and impossible travel excuse from the obligation. If you are home, you can join the Pope's night Mass from St. Peter's on Vatican Media or EWTN, or a broadcast of your bishop's Mass from the cathedral of your diocese (see how the [[/blog/catholic-church-hierarchy/|Catholic Church hierarchy]] is organized), read the readings of the night, and make a [[/blog/act-of-spiritual-communion-catholic/|spiritual communion]]. Watching is a way to pray with the Church, but it does not replace going to Mass when you are able. See [[/blog/pope-christmas-mass/|the Pope's Christmas Mass]] for times and how to watch.",
      ],
    },
  ],
  prayerHeading: "A prayer before Midnight Mass",
  prayer:
    "Lord Jesus Christ, true light born in the night, the people who walked in darkness have seen you, and on those who dwelt in the shadow of death your light has shone. As we go to your altar tonight, quiet our hearts like the stillness of that first Christmas. Let us hear the angels' song with the shepherds, kneel with Mary and Joseph at the manger, and receive you with faith. Be born again in our homes, our families and our world, and give us your peace. Amen.",
  related: [
    { href: "/blog/christmas-mass-near-me/", label: "Christmas Mass near me: times and what to expect" },
    { href: "/blog/feast-of-the-seven-fishes/", label: "Feast of the Seven Fishes: the Christmas Eve dinner" },
    { href: "/blog/pope-christmas-mass/", label: "The Pope's Christmas Mass: time and how to watch" },
    { href: "/blog/christmas-day/", label: "Christmas Day: what Catholics celebrate on December 25" },
    { href: "/blog/christmas-eve-prayer-vigil-creche-guide/", label: "Christmas Eve prayer and the crib" },
    { href: "/blog/prayer-before-christmas-dinner-catholic-grace/", label: "Prayer before Christmas dinner" },
    { href: "/blog/confession-times-near-me/", label: "Confession times near me before Christmas" },
    { href: "/blog/o-emmanuel-antiphon/", label: "O Emmanuel: the last O Antiphon (December 23)" },
    { href: "/blog/how-to-pray-the-christmas-novena/", label: "How to pray the Christmas Novena" },
    { href: "/blog/can-catholics-eat-meat-on-christmas-2026/", label: "Can Catholics eat meat on Christmas 2026?" },
    { href: "/blog/simbang-gabi-2026/", label: "Simbang Gabi: the nine dawn Masses" },
  ],
  faqs: [
    {
      question: "What time is Midnight Mass on Christmas Eve 2026?",
      answer:
        "It depends on the parish. Many begin at midnight, between Thursday, December 24, and Friday, December 25, 2026, often with carols half an hour before. Others celebrate the same Mass at 10 or 11 p.m. Check your parish's website or bulletin.",
    },
    {
      question: "Does Midnight Mass have to be at midnight?",
      answer:
        "No. Its official name is the Mass during the Night, and the Roman Missal does not fix the hour. It is celebrated in the night of December 24, which is why some parishes hold it before midnight.",
    },
    {
      question: "Does Midnight Mass count for Christmas Day?",
      answer:
        "Yes. Any Christmas Mass from the evening of December 24 through December 25 fulfills the Christmas obligation, including Midnight Mass. You do not need to go again on Christmas morning.",
    },
    {
      question: "What are the readings for Midnight Mass?",
      answer:
        "Isaiah 9:1–6 (\"The people who walked in darkness have seen a great light\"), Psalm 96 with the response \"Today is born our Savior, Christ the Lord,\" Titus 2:11–14, and Luke 2:1–14, the birth of Jesus and the song of the angels.",
    },
    {
      question: "Why is Christmas Mass celebrated at midnight?",
      answer:
        "Luke places the birth of Jesus and the angels' message to the shepherds at night, and the Church sees in the night a sign of Christ as light shining in darkness (Isaiah 9:1). The custom of a night Mass goes back to Jerusalem's Christmas vigil in Bethlehem and to the popes' night Mass at the Crib in St. Mary Major in Rome.",
    },
    {
      question: "What does Misa de Gallo or Missa do Galo mean?",
      answer:
        "\"Mass of the Rooster,\" the Spanish and Portuguese name for Christmas Midnight Mass. It is usually explained by the legend that a rooster was the first to announce Christ's birth. In the Philippines, Misa de Gallo usually refers to the nine dawn Masses before Christmas (Simbang Gabi).",
    },
    {
      question: "Why are there three Masses on Christmas?",
      answer:
        "The custom comes from the popes' three stational Masses in Rome, at night, at dawn and during the day, already known to Gregory the Great around 590. Every priest may celebrate three Masses on Christmas. Tradition reads them as Christ's three births: from the Father in eternity, from Mary in time, and in our souls by grace.",
    },
    {
      question: "How long is Midnight Mass?",
      answer:
        "Usually a little over an hour, and longer with a large choir. If your parish sings carols first, plan for up to half an hour more.",
    },
    {
      question: "Can non-Catholics go to Midnight Mass?",
      answer:
        "Yes, everyone is welcome. Visitors can take part in the singing and the prayers. Holy Communion is ordinarily for Catholics who are prepared to receive it, so others remain in the pew at that moment.",
    },
    {
      question: "What is the difference between the Christmas Vigil Mass and Midnight Mass?",
      answer:
        "They are two different Christmas Masses with different readings. The Vigil Mass is on the evening of December 24, with the Gospel of Matthew 1. The Mass during the Night comes later, with Luke 2:1–14. Both fulfill the Christmas obligation.",
    },
    {
      question: "Is Midnight Mass only Catholic?",
      answer:
        "The custom comes from the ancient Church and is strongest among Catholics, but Anglican, Lutheran and some other Christian churches also hold services on Christmas night. For Catholics, only a Catholic Mass fulfills the Christmas obligation.",
    },
    {
      question: "Can I eat before Midnight Mass?",
      answer:
        "Yes, as long as you stop eating one hour before you receive Communion. For a Mass at midnight, that means finishing dinner by about 11 p.m. Water and medicine do not break the fast.",
    },
  ],
};

export default guide;
