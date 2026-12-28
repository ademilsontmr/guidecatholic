import type { LiturgicalFeastGuide } from "./liturgicalFeastGuides";
import baptismOfTheLordPrayerFeastGuide from "./yearlyGuides/baptism-of-the-lord-prayer-feast-guide";
import catholicPrayersJanuaryNewYearEpiphanyGuide from "./yearlyGuides/catholic-prayers-january-new-year-epiphany-guide";
import epiphanyPrayerThreeKingsHouseBlessing from "./yearlyGuides/epiphany-prayer-three-kings-house-blessing";
import maryMotherOfGodPrayerFeastGuide from "./yearlyGuides/mary-mother-of-god-prayer-feast-guide";
import stAnthonyAbbotPrayerCatholicGuide from "./yearlyGuides/st-anthony-abbot-prayer-catholic-guide";
import stJohnBoscoPrayerCatholicGuide from "./yearlyGuides/st-john-bosco-prayer-catholic-guide";

const CBO = "https://catholicbibleonline.com/bible/";
const GC_NEUMANN = "https://catholicbibleonline.com/blog/st-john-neumann-prayer-catholic-guide/";
const GC_AGNES = "https://catholicbibleonline.com/blog/st-agnes-prayer-catholic-guide/";
const GC_PAUL = "https://catholicbibleonline.com/blog/conversion-of-st-paul-prayer-catholic-guide/";

export const CBO_COMPANION_JANUARY: LiturgicalFeastGuide[] = [
  maryMotherOfGodPrayerFeastGuide,
  catholicPrayersJanuaryNewYearEpiphanyGuide,
  epiphanyPrayerThreeKingsHouseBlessing,
  baptismOfTheLordPrayerFeastGuide,
  {
    slug: "st-john-neumann-prayer-catholic-guide",
    title: "St. John Neumann Prayer: Bishop of Philadelphia (January 5)",
    h1: "Saint John Neumann: January 5 and the Care of an Immigrant Church",
    description:
      "Saint John Neumann on January 5: Bohemian immigrant, Redemptorist, fourth bishop of Philadelphia, Catholic schools, and a prayer for his intercession.",
    keywords:
      "st john neumann prayer, john neumann january 5, bishop of philadelphia, redemptorist saint, patron of catholic education, immigrant bishop",
    readTime: "16 min",
    datePublished: "2026-11-07",
    crumb: "St. John Neumann",
    category: "Saints & Feast Days",
    lede:
      "John Nepomucene Neumann left Bohemia because his own diocese had more priests than parishes, and he died a bishop on a Philadelphia street at forty-eight. Between those two facts he heard confessions in the languages of an immigrant Church, organized Catholic schools, and spread the Forty Hours devotion from parish to parish. January 5 is his memorial. In 2027 it falls on a Tuesday, still inside Christmas Time, and the dioceses of the United States keep it at Mass. His prayer is the prayer of a pastor who walked.",
    answer:
      "The memorial of Saint John Neumann is January 5. In 2027 that day is a Tuesday within Christmas Time, so parishes in the United States celebrate his memorial. Neumann (1811–1860) was ordained in New York in 1836, professed in 1842 as the first Redemptorist in the United States, and was consecrated fourth bishop of Philadelphia in 1852. He is remembered for a diocesan school system, for the Forty Hours devotion, and for hearing confessions in the languages of immigrant Catholics. Paul VI beatified him in 1963 and canonized him on June 19, 1977, the first bishop from the United States raised to the altars. Scripture's charge to remember leaders who spoke the word of God is in " +
      `{{${CBO}hebrews/13/|Hebrews 13:7}}` +
      ", and the same life is told on " +
      `{{${GC_NEUMANN}|Catholic Bible Online's Saint John Neumann prayer guide}}` +
      ".",
    facts: [
      { label: "Memorial", value: "January 5; a Tuesday in 2027; white vestments" },
      { label: "Born", value: "March 28, 1811, Prachatice, Bohemia" },
      { label: "Ordained", value: "June 25, 1836, in New York, by Bishop John Dubois" },
      { label: "Religious life", value: "First Redemptorist professed in the U.S., January 16, 1842" },
      { label: "Bishop", value: "Consecrated March 28, 1852; fourth bishop of Philadelphia" },
      { label: "Died", value: "January 5, 1860, on Vine Street in Philadelphia, age 48" },
      { label: "Canonized", value: "June 19, 1977, by Paul VI" },
    ],
    timeline: [
      { when: "1811–1836", what: "Born at Prachatice. Seminary at Budějovice and Prague. His home diocese could not ordain another priest, so he sailed for America and was ordained in New York." },
      { when: "1836–1840", what: "Missionary among German-speaking Catholics around Buffalo, walking long circuits to scattered farms and canal settlements." },
      { when: "1842", what: "Professes vows at Baltimore as the first Redemptorist in the United States. Later serves in Baltimore and Pittsburgh and as a superior." },
      { when: "1852", what: "Pius IX names him bishop of Philadelphia. He is consecrated on his forty-first birthday by Archbishop Francis Patrick Kenrick." },
      { when: "1852–1859", what: "Organizes parish schools into a diocesan system, invites teaching orders, builds churches, and sets the Forty Hours devotion on a diocesan schedule in 1853." },
      { when: "Jan 5, 1860", what: "Collapses on Vine Street while on an errand and dies the same day. He is buried in the Redemptorist church of Saint Peter, now his national shrine." },
      { when: "1963 and 1977", what: "Paul VI beatifies him during the Second Vatican Council and canonizes him in 1977. In 2027 the memorial falls on Tuesday, January 5." },
    ],
    sections: [
      {
        id: "from-bohemia",
        heading: "From Bohemia to a New York ordination",
        paragraphs: [
          "Neumann was a Bohemian German, born on March 28, 1811, in Prachatice, then in the Austrian Empire and now in the Czech Republic. He was named for John Nepomucene, the patron of Bohemia. He studied for the diocesan priesthood and finished his theology with distinction, and then the door closed. His diocese had more clergy than places to send them. He learned English, asked American bishops to receive him, and sailed with very little money and a letter of introduction. Bishop John Dubois ordained him at old Saint Patrick's Cathedral in New York on June 25, 1836, only weeks after he landed.",
          "The Church he entered was an immigrant mission stretched thin. He was sent to the Buffalo region and the Niagara frontier, where German Catholics lived far from a church. He walked. Contemporary accounts describe circuits of many miles, Mass in kitchens, sick calls in winter, and a priest who taught himself what he needed in order to hear a confession. That beginning explains his later episcopate. He never pastored from a distance he had not first walked. The [[/blog/how-to-find-catholic-church-near-me/|guide to finding a parish]] is a modern echo of the problem he spent his life solving: people who believe, and no altar near enough.",
        ],
      },
      {
        id: "redemptorist",
        heading: "The Redemptorist who became a bishop",
        paragraphs: [
          "In 1840 he entered the Congregation of the Most Holy Redeemer, the Redemptorists, founded by Alphonsus Liguori to preach the plenty of redemption to the poor. He professed vows in Baltimore on January 16, 1842, the first Redemptorist profession in the United States. The congregation gave him a rule, brothers, and the parish work in Baltimore and Pittsburgh that suited his temperament: confessions, catechism, and a hidden life. He served as a superior and was known for exactness in poverty and for a shyness that never became an excuse to avoid people.",
          "The call to Philadelphia in 1852 pulled a religious priest into the public office of a bishop. He was consecrated on his birthday, March 28, by Archbishop Kenrick. He remained a Redemptorist in spirit, walking when a carriage would have announced him. His letters show a man under obedience, anxious about his fitness, and steady in the work. Canonization declared his heroic virtue. Catholics who feel unequal to a duty have a bishop who did the duty anyway.",
        ],
        callout: {
          label: "Doctrine and history",
          text: "The Church's judgment is the canonization of 1977: Neumann is a saint and may be venerated at the altar. Details of his walks, his languages, and his schools come from biographies and from the shrine that keeps his body. They are history in the care of devout witnesses, and they are meant to be told as history.",
        },
      },
      {
        id: "schools-and-forty-hours",
        heading: "Schools, languages, and Forty Hours",
        paragraphs: [
          "Philadelphia in the 1850s was growing faster than its parishes. Neumann is credited, in the standard American accounts and at his national shrine, with organizing a diocesan Catholic school system and with overseeing the building of many churches, the figure long given is about eighty, in eight years. He invited religious congregations to staff classrooms. He also wrote German catechisms so children could learn the faith in the language of their kitchens. The [[/blog/catholic-homeschooling-guide/|homeschooling guide]] and the [[/blog/how-to-teach-children-to-pray/|guide to teaching children to pray]] serve households that are doing, on a smaller scale, the work he thought a diocese must do.",
          "He learned the languages his people brought. German and Czech were his from home. He used English, and he studied enough Italian, French, Spanish, and Irish to hear confessions. The point was the sacrament, available to a penitent in the words he actually spoke. In 1853 he put the Forty Hours devotion on a diocesan rotation, so that the Blessed Sacrament was exposed in one parish after another through the year. Eucharistic prayer of that kind is explained on the [[/blog/eucharistic-adoration/|adoration page]] and in the Church's faith in the [[/blog/eucharist-real-presence/|real presence]]. The rotation made adoration a work of the whole local church.",
        ],
      },
      {
        id: "death-and-canonization",
        heading: "A death on Vine Street, and a canonization",
        paragraphs: [
          "On the afternoon of January 5, 1860, Neumann left his residence on an ordinary errand and collapsed on Vine Street. He was carried into a nearby house and died the same day. He was forty-eight. He was buried in the Redemptorist church of Saint Peter at Fifth and Girard, where the National Shrine of Saint John Neumann now receives pilgrims and where his body is venerated. A sudden death in the street is a fact. Pious retellings sometimes place a book in his hand or a sentence on his lips. The certain thing is the day, the street, and a life that ended in the middle of an errand for the diocese.",
          "The canonization process took more than a century. Paul VI beatified him on October 13, 1963, while the Second Vatican Council was in session, and canonized him on June 19, 1977. Elizabeth Ann Seton, whose U.S. memorial is the day before his, had been canonized in 1975 as the first native-born American saint. Neumann is the first bishop of the United States to be canonized. Seton and Neumann answer the same question: how an immigrant Church teaches its children. His shrine is in Philadelphia. The [[/blog/why-do-catholics-pray-to-saints/|communion of saints]] makes any parish enough.",
        ],
      },
      {
        id: "how-to-keep-january-5",
        heading: "How to keep January 5, 2027",
        paragraphs: [
          "In 2027 January 5 is a Tuesday, two days after Epiphany Sunday and five days before the Baptism of the Lord. Christmas Time is still being kept. On the U.S. calendar Neumann's day is a memorial, so the priest uses his formularies unless a funeral or a local solemnity intervenes. The faithful are free to attend. They are required to attend on the holy day of January 1 and on the Sundays. A lunchtime or evening Mass, if the parish offers one, is the best observance. The color is white. The readings may be those of the memorial or, where the rubrics allow, of the Christmas weekday. The proper collect asks God for the pastoral charity Neumann showed; hear it rather than replacing it with a private text when you are at Mass.",
          "At home, the day can be small and concrete. Pray for the bishop of your diocese by name, for parish catechists, and for one immigrant family. Read Hebrews 13:7–17, on leaders and on the city that is to come (" + `{{${CBO}hebrews/13/|Hebrews 13}}` + "). If you can give to a parish school, a scholarship fund, or a religious-education program, do it on this date in his spirit. The [[/blog/catholic-prayers-january-new-year-epiphany-guide/|January calendar]] shows how his Tuesday sits between the kings and the Jordan. The prayer at the end of this page is a devotion written for households. It asks his intercession. It promises no outcome.",
        ],
        table: {
          caption: "January 5, 2027, in context",
          headers: ["Day", "Celebration", "Rank"],
          rows: [
            ["Sun, Jan 3", "Epiphany", "Solemnity, on Sunday"],
            ["Mon, Jan 4", "Elizabeth Ann Seton (U.S.)", "Memorial"],
            ["Tue, Jan 5", "John Neumann (U.S.)", "Memorial; his Mass may be celebrated"],
            ["Sun, Jan 10", "Baptism of the Lord", "Feast of the Lord"],
          ],
        },
      },
      {
        id: "what-to-ask",
        heading: "What Catholics rightly ask of him",
        paragraphs: [
          "Popular devotion looks to Neumann for Catholic education, for immigrants, and for bishops and priests who stay close to their people. Those intentions match his life, which is the soundest reason to choose a patron. The [[/blog/list-of-saints-and-what-they-protect/|patron saints guide]] explains patronage as a relationship of prayer and example. It is wise to name a real person: a teacher, a newcomer in the parish, a child who is struggling to learn the faith. It is wise to add one act that resembles his, a visit, a lesson, a gift of time. Intercession and imitation belong together (CCC 956–957).",
          "His life also corrects two temptations. One is to treat a saint of schools as a mascot for every argument about education policy. He built schools so children could hear the Gospel and learn a trade of the mind. The arguments of a later century still have to be made with evidence and justice. The other temptation is to expect his prayer to spare a diocese the hard work he himself did: learning names, learning languages, opening classrooms, and walking. Ask him to pray. Then do the next pastoral thing within reach. The [[/blog/st-john-bosco-prayer-catholic-guide/|John Bosco guide]] later this month offers a second educator-saint, of a different country and a different century, for households who want both.",
        ],
      },
    ],
    prayer:
      "Saint John Neumann, you left your own country\nso that scattered Catholics could have a priest.\nYou walked to the sick, heard confessions in many tongues,\nand spent your strength on churches and on schools.\nPray for our bishops and for every catechist.\nPray for immigrants who are looking for a parish,\nand for children who still need to be taught the faith.\nObtain for us the humility to do the next small duty,\nand the grace of a holy death.\nThrough Christ our Lord. Amen.",
    prayerHeading: "Prayer to Saint John Neumann",
    related: [
      { href: "/blog/catholic-prayers-january-new-year-epiphany-guide/", label: "January prayers" },
      { href: "/blog/st-john-bosco-prayer-catholic-guide/", label: "Saint John Bosco" },
      { href: "/blog/why-do-catholics-pray-to-saints/", label: "Why Catholics pray to the saints" },
      { href: "/blog/eucharistic-adoration/", label: "Eucharistic adoration" },
      { href: "/blog/catholic-homeschooling-guide/", label: "Teaching the faith at home" },
      { href: "/blog/how-to-teach-children-to-pray/", label: "Teaching children to pray" },
    ],
    faqs: [
      { question: "When is Saint John Neumann's feast?", answer: "January 5, the day of his death in 1860. In 2027 it is a Tuesday. On the calendar of the United States it is a memorial, and parishes may celebrate his Mass. It is not a holy day of obligation." },
      { question: "Was he American?", answer: "He was born in Bohemia in 1811, immigrated as a seminarian, and served his whole priesthood in the United States. He is the first bishop of the United States to be canonized. Elizabeth Ann Seton, canonized two years earlier, is the first native-born American saint." },
      { question: "Was he a Redemptorist?", answer: "Yes. He professed vows in Baltimore on January 16, 1842, the first Redemptorist profession in the country, and he remained in that spirit after he became bishop." },
      { question: "What is he known for in Philadelphia?", answer: "For organizing Catholic schools as a diocesan work, for building many churches, for the Forty Hours devotion on a citywide schedule, and for ministry to immigrants. His body is venerated at the National Shrine in the church of Saint Peter." },
      { question: "Did he speak many languages?", answer: "He used several, including German, Czech, and English, and he learned others, among them Irish, so that people could confess in their own tongue. Biographies differ on the exact count. The pastoral aim is certain." },
      { question: "Does a prayer to him guarantee a school will succeed?", answer: "Intercession is real, and the result remains God's. His example presses adults to teach, to fund, and to show up. The prayer does not replace those duties." },
      { question: "Why do some older pages call January 5 optional?", answer: "On the general Roman calendar his rank has been described as an optional memorial. In the dioceses of the United States the day is his memorial, and the priest celebrates it when no higher observance intervenes." },
      { question: "May children choose him as a patron?", answer: "Yes, especially children who are students, and children whose families have moved to a new country. Teach them one true story, the walk to the farms or the Forty Hours, and the prayer on this page." },
      { question: "Where is the matching guide on Catholic Bible Online?", answer: "The same path is used: catholicbibleonline.com/blog/st-john-neumann-prayer-catholic-guide/." },
    ],
  },
  stAnthonyAbbotPrayerCatholicGuide,
  {
    slug: "st-agnes-prayer-catholic-guide",
    title: "St. Agnes Prayer: Virgin Martyr of Rome (January 21)",
    h1: "Saint Agnes of Rome: January 21, Martyrdom, and the Lamb",
    description:
      "Saint Agnes on January 21: the Roman virgin martyr, Ambrose and the ancient cult, later legend, the blessed lambs, and a prayer for courage.",
    keywords:
      "st agnes prayer, saint agnes january 21, agnes virgin martyr rome, blessing of lambs agnes, pallium, agnes of rome catholic",
    readTime: "16 min",
    datePublished: "2026-11-07",
    crumb: "St. Agnes",
    category: "Saints & Feast Days",
    lede:
      "Rome has kept January 21 for Agnes since at least the fourth century, at a cemetery on the Via Nomentana. Ambrose remembered her as a martyr of about twelve who belonged to Christ and would not be bargained into another allegiance. Later poets added fire, a brothel, and a sword. The Church's feast rests on the ancient public memory: a girl who died for the faith and for her consecration. In 2027 the memorial falls on a Thursday, and the vestments are red.",
    answer:
      "The memorial of Saint Agnes, virgin and martyr, is January 21, a Thursday in 2027, kept with red vestments. The Roman Church listed her on that date in the Depositio Martyrum of 354, and Ambrose honored her as a martyr of about twelve in the persecution remembered under Diocletian. Later poetry, above all Prudentius, added scenes of fire and a place of shame; those pages are legend gathered around an ancient martyrdom. Each year in Rome, lambs are blessed on her feast and their wool is woven into the pallia given to metropolitan archbishops. Catholics ask her prayers for courage and for purity of heart, with worship given to God alone. Read her beside the Lamb in " +
      `{{${CBO}revelation/14/|Revelation 14}}` +
      ", and the same guide on " +
      `{{${GC_AGNES}|Catholic Bible Online's Saint Agnes prayer page}}` +
      ".",
    facts: [
      { label: "Memorial", value: "January 21; Thursday in 2027; red vestments" },
      { label: "Ancient witness", value: "Depositio Martyrum (354), cemetery on the Via Nomentana" },
      { label: "Age in tradition", value: "About twelve, as Ambrose remembered her" },
      { label: "Death", value: "A martyr of the early fourth-century persecution, remembered under Diocletian" },
      { label: "Church", value: "Sant'Agnese fuori le mura, rebuilt under Pope Honorius I" },
      { label: "Roman custom", value: "Lambs blessed on her feast; wool later woven into pallia" },
      { label: "Later poetry", value: "Prudentius, Peristephanon 14, adds legendary scenes" },
    ],
    timeline: [
      { when: "Early fourth century", what: "Tradition places her death in the persecution under Diocletian, about 304. No trial transcript survives. The cult is what Rome kept." },
      { when: "354", what: "The Depositio Martyrum enters her on January 21 at the cemetery on the Via Nomentana. The date and the place are already public." },
      { when: "Late fourth century", what: "Pope Damasus sets an inscription at her tomb. Ambrose, writing on virginity, holds her up as a martyr of about twelve." },
      { when: "About 400", what: "Prudentius, in the Crowns of Martyrdom, tells a full passion: fire, exposure, a sword. Treat this as poetry built on the cult, a century later." },
      { when: "Seventh century", what: "Pope Honorius I rebuilds the basilica over her grave, the church still visited as Sant'Agnese fuori le mura." },
      { when: "Medieval and modern Rome", what: "Lambs are blessed on her feast. Their wool is woven by nuns into the pallia the pope gives to metropolitan archbishops, often near June 29." },
      { when: "Thu, Jan 21, 2027", what: "Memorial at Mass. An older second feast on January 28, once kept for a legendary appearance, is no longer on the general calendar." },
    ],
    sections: [
      {
        id: "what-rome-remembered",
        heading: "What Rome remembered before the legends grew",
        paragraphs: [
          "The earliest firm evidence is liturgical, and it is early. The Depositio Martyrum, a Roman list from 354, names Agnes on January 21 and places her in the cemetery on the Via Nomentana. That is a generation after the persecution in which tradition says she died, and it is a public calendar, not a private vision. Pope Damasus, later in the fourth century, had verses cut for her tomb, praising a girl who stood firm. Ambrose, bishop of Milan, writing for consecrated virgins, says she was about twelve and treats her death as a victory already famous. Between those witnesses the Church has enough to preach: a Roman girl, a martyr, a consecrated will, a grave on a known road.",
          "The year of her death is traditional rather than documented by a court record. Christians have long placed it in the persecution under Diocletian, around 304. Honest catechesis says that the cult is ancient and the paperwork is not. What the Church proposes for belief about Agnes is what she proposes about the martyrs generally: they died in witness to Christ, their prayers accompany the Church, and their feast is a day of thanksgiving. The [[/blog/why-do-catholics-pray-to-saints/|communion of saints]] is the doctrine under the story. Her name became a sermon in itself. Agnes is heard with the Greek word for pure, and Latin Christians also heard agnus, lamb.",
        ],
        callout: {
          label: "History",
          text: "Date, place, martyrdom, and a very young consecrated girl are the early Roman memory. Elaborate scenes of escape from fire and from a brothel come later, chiefly in Prudentius. Preach the memory. Tell the poem as a poem.",
        },
      },
      {
        id: "legend-and-poem",
        heading: "What the later passion added",
        paragraphs: [
          "By about the year 400, Prudentius wrote a long poem on Agnes in his Peristephanon, the Crowns of Martyrdom. It is moving, and it is a century downstream of the calendar entry. In that poem she is offered marriage or worse, she is threatened with a place of prostitution, her hair is said to cover her, the fire will not take, and a sword completes the martyrdom. Medieval passionals repeated and embroidered these scenes. They taught generations of Christians that a girl's body is not for sale and that Christ is worth dying for. They are devotional literature. They are not the Depositio, and they are not Ambrose's brief witness.",
          "The right pastoral use is restraint and truth. Agnes was a child by any later reckoning, about twelve in Ambrose's account. Telling her story should honor her courage and Christ's victory, and it should refuse any savor of cruelty. Tell children the fourth-century memory, and label the later poem as a poem. The Church calls her a virgin martyr and wears red. The [[/blog/chastity-modern-world/|guide to chastity]] puts the virtue in a modern key: the body is for God, in marriage or in a consecrated life, and purity of heart is a beatitude (CCC 2337–2345, 2518).",
        ],
      },
      {
        id: "virginity-and-martyrdom",
        heading: "Virginity, martyrdom, and the Lamb",
        paragraphs: [
          "The Roman Missal's entrance antiphon for Agnes pictures her following the Lamb who was crucified, with virginity as her strength. That image joins two real things the early Church praised in her: she died as a witness, and she had given her heart to Christ so completely that a forced marriage was, for her, an apostasy. Consecrated virginity is a vocation in the Church, a sign of the kingdom, as the Catechism explains when it speaks of virginity for the sake of the Kingdom (CCC 1618–1620). Agnes is one of the ancient faces of that sign. She is also simply a martyr, and martyrs are celebrated in red because they shed their blood.",
          "Revelation's vision of those who follow the Lamb is the Scripture the Church loves beside her (" + `{{${CBO}revelation/14/|Revelation 14:1–5}}` + "; " + `{{${CBO}revelation/7/|Revelation 7:9–17}}` + "). The Lamb is Christ. The white robes are the baptismal life brought to completion. A household can read a short portion of Revelation 7 on her day and then the Gospel of the memorial, often the wise virgins or another Gospel of consecration, as the parish Lectionary appoints from the common of virgins or martyrs. The point of the reading is union with Christ. The [[/blog/meaning-of-crucifix/|crucifix]] is the Lamb's throne, and it belongs in the explanation if children ask why a girl so young is dressed, in art, with a palm and a sword.",
        ],
      },
      {
        id: "basilica-and-lambs",
        heading: "The basilica, the lambs, and the pallium",
        paragraphs: [
          "The basilica of Sant'Agnese fuori le mura stands on the Via Nomentana over the catacomb cemetery. The present church owes its main form to the seventh-century rebuilding under Pope Honorius I. Nearby, Constantine's daughter Constantina had raised an earlier basilica, whose memory survives in Santa Costanza. Pilgrims still go down to the tomb. Christians have known where to find her since the fourth century. The name of the road is enough to make the feast concrete.",
          "The lambs are a living Roman custom, and they are devotion organized around her name. On or near January 21, lambs are blessed, traditionally at her basilica, and presented in the pope's liturgy. Their wool is later spun and woven, in the care of religious women at Santa Cecilia in Trastevere, into the pallia. A pallium is a narrow band of white wool marked with black crosses. The pope imposes it on metropolitan archbishops as a sign that they share in his pastoral office and remain in communion with the see of Peter. The pallium is a vestment of communion with Peter. The lambs' blessing is Rome's way of letting Agnes accompany those shepherds.",
        ],
      },
      {
        id: "keeping-january-21",
        heading: "How to keep Thursday, January 21, 2027",
        paragraphs: [
          "In 2027 the memorial is free to be celebrated. January 21 is a Thursday in the second week of Ordinary Time, far enough from Sunday that no feast displaces her. The color is red, because she is a martyr. A parish may use the proper prayers of Agnes and readings from the common. The faithful are invited. They are required to be at Mass on the Sundays and on the holy day of January 1. If you can go on Thursday, go. If you cannot, read the Gospel the parish would have read, light a candle, and say the prayer at the end of this page. An older Roman observance on January 28 recalled a legendary appearance of Agnes to her parents. The general calendar no longer keeps that second day. January 21 is enough.",
          "At the table, tell the difference between the fourth-century memory and the later poem in one clear sentence, then ask Agnes's prayers for a particular young person by name. A gift to a work that protects children, or a conversation with a teenager about the dignity of the body, fits the day better than a vague wish for purity. The [[/blog/catholic-parenting-raising-children-in-faith/|Catholic parenting guide]] and the [[/blog/how-to-teach-children-to-pray/|guide to teaching children to pray]] give the longer habits. The [[/blog/catholic-prayers-january-new-year-epiphany-guide/|January calendar]] shows her Thursday between Anthony's Sunday and Paul's feast on the 25th.",
        ],
        list: [
          "Weekday Mass if you can. The color is red.",
          "Read " + `{{${CBO}revelation/7/|Revelation 7:9–17}}` + " or " + `{{${CBO}revelation/14/|Revelation 14:1–5}}` + ".",
          "Name one child or teenager and ask Agnes to pray for that person.",
          "Tell the early Roman facts, and label Prudentius as a later poem.",
          "Support one concrete work that guards the young.",
        ],
      },
      {
        id: "how-to-pray",
        heading: "What to ask, and what the prayer is",
        paragraphs: [
          "Catholics ask Agnes for courage, for purity of heart, for young people under pressure, and for women and men who have consecrated their virginity to Christ. Those intentions match the life the early Church actually praised. She is also invoked, in some modern prayers, for people who have suffered sexual violence. That intention is pastorally serious. It should be made with gravity, and it should send the suffering person toward real help, the sacraments, and safety. A saint's intercession accompanies justice and healing. The [[/blog/list-of-saints-and-what-they-protect/|patron saints guide]] is the right frame: a patron prays and gives an example.",
          "The prayer below was written for this guide. It is a devotion, as the page that prints it will say, and it is original to these articles. The Church's prayer is the collect of the memorial, heard at Mass. You may add a Hail Mary and the Our Father. You may keep her day without any extra text at all, simply by assisting at the Eucharist in red and thanking God for the martyrs. Either way, worship stays with the Trinity. Agnes is asked to pray. The Lamb she follows is the one who saves.",
        ],
      },
    ],
    prayer:
      "Saint Agnes, lamb of Christ,\nyou were young, and you were not for sale.\nPray for the children in our care,\nand for every person whose body is threatened or despised.\nObtain for us a clean heart and a brave one,\nso that we follow the Lamb who was slain\nin the ordinary choices of this year.\nRemember consecrated virgins, and all who witness to Christ at a cost.\nLead us to the wedding supper of the Lamb.\nAmen.",
    prayerHeading: "Prayer to Saint Agnes",
    related: [
      { href: "/blog/chastity-modern-world/", label: "Chastity in Catholic life" },
      { href: "/blog/why-do-catholics-pray-to-saints/", label: "Prayer to the saints" },
      { href: "/blog/catholic-prayers-january-new-year-epiphany-guide/", label: "January prayers" },
      { href: "/blog/conversion-of-st-paul-prayer-catholic-guide/", label: "Conversion of Saint Paul" },
      { href: "/blog/catholic-parenting-raising-children-in-faith/", label: "Raising children in the faith" },
      { href: "/blog/st-stephen-prayer-catholic-guide/", label: "Saint Stephen, the first martyr" },
    ],
    faqs: [
      { question: "When is Saint Agnes's feast?", answer: "January 21. In 2027 it is a Thursday, and the memorial can be celebrated at Mass. An old second observance on January 28 is no longer on the general calendar." },
      { question: "What color are the vestments?", answer: "Red. Agnes is a virgin martyr, and martyrs are celebrated in red. White is for non-martyr saints. The palm in her art is the martyr's sign; the lamb is her name." },
      { question: "How old was she?", answer: "Ambrose says about twelve. Later writers say twelve or thirteen. The early memory is of a very young martyr. Treat the number as ancient tradition, and treat her with the dignity due to a child." },
      { question: "Did all the famous scenes really happen?", answer: "The martyrdom, the Roman grave, and the consecrated refusal are the early public memory, on the books by 354. Fire, the brothel, and the miraculous hair are the passion poetry of Prudentius and the medieval retellings. Label them as legend." },
      { question: "Why does the pope bless lambs?", answer: "A Roman custom blesses lambs on her feast because her name echoes the Latin word for lamb. Their wool is woven into pallia for metropolitan archbishops, a sign of communion with the pope. The custom is devotion, and the pallium is a real vestment of office." },
      { question: "Where is her basilica?", answer: "Sant'Agnese fuori le mura, on the Via Nomentana in Rome, over the cemetery named in the fourth-century martyr list. The present church is largely the seventh-century rebuilding under Honorius I." },
      { question: "Is she a patron for victims of abuse?", answer: "Some Catholics rightly ask her prayers for people who have suffered sexual violence, because later accounts say she was threatened with violation and preserved in Christ. Pair that prayer with practical safety and with the sacraments. Do not turn her suffering into a spectacle." },
      { question: "What should a family actually do?", answer: "Go to Mass if you can, read Revelation 7 or 14, pray for one young person by name, and tell the difference between the ancient cult and the later poem. A gift that protects children fits the day." },
      { question: "Where is the matching guide on Catholic Bible Online?", answer: "The same path is used: catholicbibleonline.com/blog/st-agnes-prayer-catholic-guide/." },
    ],
  },
  {
    slug: "conversion-of-st-paul-prayer-catholic-guide",
    title: "Conversion of St. Paul: Prayer for January 25",
    h1: "The Conversion of Saint Paul: January 25 and the Road to Damascus",
    description:
      "The Conversion of Saint Paul on January 25: Acts 9, 22, and 26, the feast's Mass, Christian unity week, and a Catholic prayer for conversion.",
    keywords:
      "conversion of st paul, january 25 catholic feast, paul on the road to damascus, acts 9, week of prayer for christian unity, prayer for conversion",
    readTime: "17 min",
    datePublished: "2026-11-07",
    crumb: "Conversion of St. Paul",
    category: "Saints & Feast Days",
    lede:
      "Saul of Tarsus was traveling to Damascus with warrants against the Church when the Lord he was persecuting spoke to him by name. Three days of blindness, a disciple named Ananias, and a baptism followed. The Church keeps that mercy as a feast on January 25. In 2027 the date is a Monday, so the feast is celebrated in full, with its own readings and the Gloria. The Week of Prayer for Christian Unity ends on the same day. Conversion, in this story, is God's act, received in the Church.",
    answer:
      "The Conversion of Saint Paul is a feast on January 25. In 2027 it falls on a Monday, so the Church celebrates it with the Gloria, white vestments, and proper readings. The Lectionary gives Paul's own account before the crowd in Jerusalem in " +
      `{{${CBO}acts/22/|Acts 22:3–16}}` +
      " and the commission to preach in " +
      `{{${CBO}mark/16/|Mark 16:15–18}}` +
      ", while Luke's narrative in " +
      `{{${CBO}acts/9/|Acts 9}}` +
      " and the speech before Agrippa in " +
      `{{${CBO}acts/26/|Acts 26}}` +
      " tell the same grace from other angles. On the road the risen Jesus identifies himself with the Church Paul is persecuting, and Ananias baptizes him into that Church. The Week of Prayer for Christian Unity runs from January 18 to this feast, in the spirit of Christ's prayer in " +
      `{{${CBO}john/17/|John 17}}` +
      ". The same guide is on " +
      `{{${GC_PAUL}|Catholic Bible Online's Conversion of Saint Paul page}}` +
      ".",
    facts: [
      { label: "Feast", value: "January 25; Monday in 2027; white; Gloria; proper readings" },
      { label: "Rank", value: "Feast, above a memorial and below a Sunday of Ordinary Time" },
      { label: "Lectionary", value: "Acts 22:3–16; Psalm 117; Mark 16:15–18" },
      { label: "Other accounts", value: "Acts 9:1–19 and Acts 26:9–18" },
      { label: "What changed", value: "A persecutor is baptized and sent to the Gentiles" },
      { label: "Name", value: "Saul is his Hebrew name; Paul is his Roman name (Acts 13:9)" },
      { label: "Unity week", value: "January 18–25, closing on this feast" },
    ],
    timeline: [
      { when: "Acts 7–8", what: "Saul consents to the death of Stephen and then ravages the Church, breathing threats toward Damascus (" + `{{${CBO}acts/7/|Acts 7:58}}` + "; " + `{{${CBO}acts/8/|Acts 8:1–3}}` + "; " + `{{${CBO}acts/9/|Acts 9:1–2}}` + ")." },
      { when: "The road", what: "A light, a fall, and the voice: Saul, Saul, why are you persecuting me? The Lord identifies himself as Jesus, whom Saul is persecuting in his members." },
      { when: "Damascus", what: "Three days without sight. Ananias, sent by the Lord, lays on hands. Saul is baptized, eats, and begins to proclaim that Jesus is the Son of God." },
      { when: "Galatians 1", what: "Paul says God revealed his Son in him. He goes to Arabia, returns to Damascus, and only after three years goes up to Jerusalem to visit Cephas (" + `{{${CBO}galatians/1/|Galatians 1:15–18}}` + ")." },
      { when: "Acts 13:9", what: "Luke writes Saul, also known as Paul, as the mission turns toward Gentile cities. The Roman name comes forward. Jesus does not rename him as he renamed Peter." },
      { when: "By the early Middle Ages", what: "The Latin Church is keeping January 25 as the feast of the conversion, distinct from the martyrdom of Peter and Paul on June 29." },
      { when: "Mon, Jan 25, 2027", what: "The feast is celebrated. The Sunday before, January 24, is the Sunday of the Word of God. Unity week ends on the feast. See [[/blog/saint-paul-apostle/|the wider life of Paul]]." },
    ],
    sections: [
      {
        id: "three-accounts",
        heading: "Three accounts, one mercy",
        paragraphs: [
          "Luke tells the conversion three times, and the Church refuses to collapse them into a single paragraph. Acts 9 is the narrator's account: the road, the light, the companions, the voice, the blindness, Ananias, baptism, and the first preaching. Acts 22 is Paul himself, speaking Hebrew to a hostile crowd in Jerusalem after his arrest, stressing his formation under Gamaliel and the commission to the Gentiles. Acts 26 is Paul before King Agrippa, shorter, with the goad and the promise of rescue from his own people and from the Gentiles. The stable core is the same. A persecutor meets the risen Jesus, who claims the Church as himself, and the man is baptized and sent.",
          "The details shift as Gospel details shift. The Church reads three complementary testimonies of one event. The Lectionary proclaims Acts 22:3–16 and Mark 16:15–18. Read Acts 9 and Acts 26 at home. The [[/blog/saint-paul-apostle/|guide to the Apostle Paul]] carries the story on from Damascus into the journeys and the letters. The [[/blog/st-stephen-prayer-catholic-guide/|Stephen guide]] belongs beside it, because Paul never forgot the martyr whose death he had approved.",
        ],
        callout: {
          label: "Scripture",
          text: "Acts 9, Acts 22, and Acts 26 are all canonical, and all three are Luke's work. The Mass of January 25 proclaims Acts 22 and Mark 16. The other two chapters are the home reading that keeps the feast honest.",
        },
      },
      {
        id: "saul-and-paul",
        heading: "Saul and Paul, and the Church he entered",
        paragraphs: [
          "Jesus does not give Saul a new name on the road, the way Abram became Abraham or Simon became Peter. Saul is the Hebrew name he already bore, after the tribe of Benjamin's king. Paul is the Roman cognomen he also bore, and Luke brings it forward at Acts 13:9, when the mission to Gentile cities is underway: Saul, also known as Paul. Both names are his. The popular line that Christ renamed him at baptism is a confusion with other biblical renamings. What Christ did was starker. He stopped a persecutor, identified himself with the people being hurt, and handed the man to the Church.",
          "Ananias is the proof that the conversion is ecclesial. The Lord appears to a disciple in Damascus, tells him the street, and sends him to the man who has come to arrest people like him. Ananias calls him brother, and Saul is baptized. The sacrament is the doorway. Galatians 1 adds Arabia, a return to Damascus, and a visit to Peter three years later (" + `{{${CBO}galatians/1/|Galatians 1:15–18}}` + "). The feast celebrates the turning. The letters show the long obedience after it.",
        ],
      },
      {
        id: "grace",
        heading: "Grace, faith, and a conversion that is not a technique",
        paragraphs: [
          "Paul will spend the rest of his life saying that he did not invent this. God, who set him apart from his mother's womb, revealed his Son in him, so that he might preach among the Gentiles (" + `{{${CBO}galatians/1/|Galatians 1:15–16}}` + "). Justification is by grace, through faith, and the faith works through love (" + `{{${CBO}galatians/2/|Galatians 2:16}}` + "; " + `{{${CBO}galatians/5/|Galatians 5:6}}` + "). The Catechism reads him with the whole Church: justification is the merciful and free act of God, and the sinner cooperates in freedom under that grace (CCC 1987–1996). The road shows grace that is free, and a response that still enters the Church by baptism and stays there in obedience.",
          "Most conversions are quieter than his, and the Church has never required the lightning. Christ takes the initiative, and a person answers inside the sacraments. Plan confession during unity week and Communion on January 25. The [[/blog/how-to-go-to-confession/|confession guide]] and the [[/blog/catholic-baptism-explained/|explanation of baptism]] are the practical texts.",
        ],
      },
      {
        id: "the-feast-day",
        heading: "The feast on Monday, January 25, 2027",
        paragraphs: [
          "January 25 is a feast, not a memorial. When it falls on a weekday, as it does in 2027, the parish celebrates it outright. There is a Gloria. There is no Creed, because a feast of a saint, even an apostle's conversion, is not a Sunday or a solemnity. The readings are proper: they replace the weekday cycle. The color is white. The martyrdom of Peter and Paul, with red vestments, is June 29. Mixing the two days is easy and worth avoiding. January 25 is about the mercy that made the apostle. June 29 is about the witness that crowned him. The preface and the collect of the conversion thank God for the apostle to the Gentiles and ask that we may follow his teaching.",
          "The Sunday before the feast in 2027 is January 24, the Third Sunday in Ordinary Time, kept as the Sunday of the Word of God. Year B proclaims the call of the first disciples in Mark 1. A household can let that Sunday and Paul's Monday interpret each other. Peter and Andrew are called beside a lake. Saul is called on a road with warrants in his bag. Both calls are Christ's. The [[/blog/catholic-prayers-january-new-year-epiphany-guide/|January calendar]] places the feast at the end of unity week. If a parish can manage a weekday Mass, this is one of the Mondays worth rearranging. The obligation of the faithful remains the Sunday. The feast is a gift on top of it.",
        ],
        table: {
          caption: "Three January days around Paul's feast, 2027",
          headers: ["Date", "Celebration", "Note"],
          rows: [
            ["Sun, Jan 24", "Third Sunday; Sunday of the Word of God", "Mark 1:14–20; Year B"],
            ["Mon, Jan 25", "Conversion of Saint Paul", "Feast; Acts 22; Mark 16"],
            ["June 29", "Peter and Paul, apostles", "Their martyrdom; a different feast"],
          ],
        },
      },
      {
        id: "unity-week",
        heading: "The week of prayer for Christian unity",
        paragraphs: [
          "From January 18 through January 25, Catholics pray that Christians may be one. The dates have a history. In 1908 Paul Wattson, of the Society of the Atonement, proposed an octave from the feast then kept on January 18, the Chair of Peter at Rome, to the Conversion of Paul. Paul Couturier later widened it, and the Holy See encourages the week. The Chair of Peter is now February 22. The January dates have remained. The [[/blog/chair-of-st-peter-prayer-catholic-guide/|Chair of Peter guide]] explains the February feast.",
          "The content of the prayer is Christ's own. He asked the Father that his disciples may be one, so that the world may believe (" + `{{${CBO}john/17/|John 17:20–23}}` + "). The Catechism treats the work for unity as Christ's will for the Church, carried out in truth, with repentance for sins against unity, and with love for other Christians (CCC 820–822). Catholics pray for a unity that holds the faith of the apostles, the sacraments, and the ministry in communion with the successor of Peter. They can also thank God for the real faith, hope, and charity they see in other communions. A practical way through the week is one Our Father each day for unity, said slowly, and a refusal of contempt in the way other Christians are described at home.",
        ],
      },
      {
        id: "praying-the-feast",
        heading: "How to pray the conversion",
        paragraphs: [
          "Begin with Scripture, because the feast is a biblical event before it is a devotion. On January 25 read Acts 22, the passage the Church proclaims, and on the days before read Acts 9. Then name the conversion you are actually asking for: your own return to a sacrament, a son or daughter away from the Church, a hardness you can feel in yourself, or the unity of Christians. The [[/blog/what-is-the-nicene-creed/|Nicene Creed]] is a fitting profession on a day when Paul began to preach that Jesus is the Son of God. The [[/blog/gifts-holy-spirit/|gifts of the Holy Spirit]] name the helps Ananias said Saul would receive.",
          "The prayer at the end of this page is original to this guide. It asks Paul's intercession. It does not try to stage a private Damascus in the living room. God converts when and as he wills. The apostle's part, now, is to pray with the Church, which is what the communion of saints means. If the week produces one honest confession and one act of charity toward a Christian from another tradition, it has already started to look like the feast. The rest belongs to Christ, who still says that the people we harm or ignore are bound up with him.",
        ],
      },
    ],
    prayer:
      "Lord Jesus, you met Saul on the road\nand called him by the name of the Church he was hurting.\nHave mercy on the ways we persecute you in your members.\nGive us the grace of a true turning,\nand the humility to be led, as he was, to your sacrament.\nSaint Paul, apostle and convert,\npray for those who are far from the Church,\nand for the unity Christ asked of his Father.\nObtain for us a faith that works through love,\nand a courage to preach with our lives. Amen.",
    prayerHeading: "Prayer for the Conversion of Saint Paul",
    related: [
      { href: "/blog/saint-paul-apostle/", label: "Saint Paul the Apostle" },
      { href: "/blog/st-stephen-prayer-catholic-guide/", label: "Saint Stephen" },
      { href: "/blog/chair-of-st-peter-prayer-catholic-guide/", label: "The Chair of Saint Peter" },
      { href: "/blog/how-to-go-to-confession/", label: "How to go to confession" },
      { href: "/blog/catholic-prayers-january-new-year-epiphany-guide/", label: "January prayers" },
      { href: "/blog/what-is-the-nicene-creed/", label: "The Nicene Creed" },
    ],
    faqs: [
      { question: "When is the Conversion of Saint Paul?", answer: "January 25. In 2027 it is a Monday. It is a feast, with the Gloria and proper readings. It is distinct from June 29, the martyrdom of Peter and Paul." },
      { question: "Is it a holy day of obligation?", answer: "No. The faithful are bound to Sunday Mass. January 25 is a great feast, and weekday Mass is the best way to keep it, freely." },
      { question: "Which Scripture is read at Mass?", answer: "The current Lectionary uses Acts 22:3–16, Psalm 117, and Mark 16:15–18. Acts 9 and Acts 26 are the other two canonical accounts and make the best home reading around the feast." },
      { question: "Did Jesus rename Saul as Paul?", answer: "Saul already had the Roman name Paul. Luke begins to favor it at Acts 13:9, as the Gentile mission opens. The road to Damascus is a conversion and a commission, and it is a different event from the renaming of Simon as Peter." },
      { question: "Why does Jesus say Saul is persecuting him?", answer: "The risen Lord identifies himself with his Church. Harm done to his disciples is aimed at him. That sentence is the seed of the Church's teaching on the Body of Christ, and it is why conversion and love of the Church belong together." },
      { question: "What is the Week of Prayer for Christian Unity?", answer: "January 18–25, ending on this feast. It grew from an octave proposed in 1908 between the older feast of Peter's Chair and Paul's conversion. Catholics pray Christ's prayer that his disciples be one, in the truth of the apostolic faith (John 17; CCC 820–822)." },
      { question: "Are dramatic conversions the normal ones?", answer: "Paul's was extraordinary, and the Church has never made it the required pattern. The same grace works in quiet returns to confession, in catechumenates, and in slow reforms of life. The feast honors the grace, in whatever form it comes." },
      { question: "What if a family member has left the Church?", answer: "Pray for that person by name through the unity week and on the feast, fast from contempt, and keep your own practice steady. Ask Paul's intercession. The timing of any return remains God's." },
      { question: "Where is the matching guide on Catholic Bible Online?", answer: "The same path is used: catholicbibleonline.com/blog/conversion-of-st-paul-prayer-catholic-guide/." },
    ],
  },
  stJohnBoscoPrayerCatholicGuide,
];

export function cboCompanionJanuaryBySlug(slug: string): LiturgicalFeastGuide | undefined {
  return CBO_COMPANION_JANUARY.find((guide) => guide.slug === slug);
}
