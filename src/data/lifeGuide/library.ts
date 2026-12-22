/**
 * The teaching half of the Catholic Life Guide: the same chapters for every reader, printed in the PDF.
 * Scripture is the public-domain Douay-Rheims, whose Psalm numbers and names can differ from newer
 * Bibles. Prayers are the traditional English texts. "CCC" is the Catechism of the Catholic Church.
 */
import type { Verse } from "./personal";

export type Block =
  | { t: "p" | "h" | "note"; text: string }
  /** Items may open with a bold lead. */
  | { t: "list" | "steps"; items: { lead?: string; text: string }[] }
  | { t: "cards"; items: { title: string; tag?: string; text: string }[] }
  | { t: "timeline"; items: { when: string; title: string; text: string }[] }
  | { t: "quote"; text: string; by: string }
  | { t: "prayer"; title: string; text: string }
  | { t: "apostles" };

export interface Chapter {
  part: string;
  title: string;
  /** Shown under the title. */
  lede: string;
  verse?: Verse;
  /** Questions printed at the end, with room to write. */
  reflect: string[];
  /** One page to read next. */
  more: { title: string; url: string };
  blocks: Block[];
}

const PROFESS = "The Faith We Profess";
const CELEBRATE = "The Faith We Celebrate";
const LIVE = "The Faith We Live";
const PRAY = "The Faith We Pray";

export const CHAPTERS: Chapter[] = [
  {
    part: PROFESS,
    title: "What Catholics Believe",
    reflect: ["Which line of the Creed is easiest for you to pray? Which one is hardest?", "When did you last sense that God was real and near?"],
    more: {"title": "The Nicene Creed, line by line", "url": "https://guidecatholic.com/blog/what-is-the-nicene-creed/"},
    lede: "The Apostles' Creed in six movements. Everything else in the faith unfolds from here.",
    blocks: [
      { t: "steps", items: [
        { lead: "God is Father, and he creates out of love.", text: "The world is not an accident and neither are you. God made all things good, and he made us in his image, able to know and love him. (CCC 279-301, 355-361)" },
        { lead: "Sin wounded us, and God did not walk away.", text: "Our first parents turned from him, and we inherit a wounded nature. From the first pages of Scripture God promises a Savior. (CCC 385-421)" },
        { lead: "Jesus Christ is true God and true man.", text: "The eternal Son took flesh of the Virgin Mary. In him we do not merely hear about God. We meet him. (CCC 456-483)" },
        { lead: "He died for our sins and truly rose.", text: "On the Cross he offered himself for every person. On the third day the tomb was empty and his friends met him alive. Without the Resurrection, says St. Paul, our faith would be in vain. (CCC 599-655)" },
        { lead: "The Holy Spirit gives life to the Church.", text: "The Spirit poured out at Pentecost makes Christ present, forgives sins, gathers one people from every nation, and makes saints of ordinary men and women. (CCC 683-747)" },
        { lead: "Love is stronger than death.", text: "We await the resurrection of the body and life everlasting. The story ends not in darkness but at a wedding feast. (CCC 988-1060)" },
      ] },
      { t: "h", text: "One God in three Persons" },
      { t: "p", text: "The Trinity is the central mystery of Christian faith (CCC 234). Father, Son and Holy Spirit are not three gods, and not three masks worn by one Person. They are one God, an eternal communion of love. Each time you make the Sign of the Cross, you confess this mystery and place yourself inside it." },
      { t: "quote", text: "Our heart is restless until it rests in you.", by: "St. Augustine, Confessions I, 1 (CCC 30)" },
    ],
  },
  {
    part: PROFESS,
    title: "The Story of Salvation",
    reflect: ["Where do you see your own life in this story?", "Which promise of God do you most need to hear today?"],
    more: {"title": "Read the Gospel of Luke from the beginning", "url": "https://catholicbibleonline.com/bible/luke/1/"},
    lede: "The Bible is a library of seventy-three books that tells one story: God coming to find his people.",
    verse: { text: "For God so loved the world, as to give his only begotten Son.", ref: "John 3:16" },
    blocks: [
      { t: "timeline", items: [
        { when: "Genesis 1-3", title: "Creation and the fall", text: "God creates in goodness. Humanity loses its first friendship with him, and receives the first promise of redemption." },
        { when: "Genesis 12-22", title: "Abraham", text: "God calls one man and promises that through his descendants all nations will be blessed." },
        { when: "Exodus", title: "Moses and the Passover", text: "God frees Israel from slavery, feeds them with manna, and gives them the Commandments at Sinai." },
        { when: "2 Samuel 7", title: "David", text: "God promises King David a throne that will last forever." },
        { when: "The Prophets", title: "Exile and hope", text: "When Israel is broken, the prophets announce a new covenant, written on the heart." },
        { when: "The Gospels", title: "Jesus Christ", text: "The Word becomes flesh. He teaches, heals, forgives, dies and rises. Every promise finds its answer in him." },
        { when: "Acts", title: "The Church", text: "The Spirit descends at Pentecost and the Apostles carry the Gospel to the world. Your Baptism joined you to this chapter." },
        { when: "Revelation", title: "The new creation", text: "Christ will come again, and God will wipe away every tear." },
      ] },
      { t: "h", text: "How to begin reading the Bible" },
      { t: "list", items: [
        { lead: "Start with Luke,", text: "then read Acts, its sequel. After that, read John." },
        { lead: "Keep a psalm nearby.", text: "The Psalms give you words when you have none." },
        { lead: "Read with the Church.", text: "The Mass readings of the day join you to Catholics everywhere." },
      ] },
      { t: "quote", text: "Ignorance of the Scriptures is ignorance of Christ.", by: "St. Jerome (CCC 133)" },
    ],
  },
  {
    part: PROFESS,
    title: "The Church Christ Founded",
    reflect: ["Who first showed you the face of the Church?", "Is there a hurt connected with the Church that you want to bring to Jesus?"],
    more: {"title": "How the Church is organized", "url": "https://guidecatholic.com/blog/catholic-church-hierarchy/"},
    lede: "She is both a mystery of grace and a visible family, holy in her Lord and always in need of conversion in her members.",
    verse: { text: "Thou art Peter; and upon this rock I will build my church, and the gates of hell shall not prevail against it.", ref: "Matthew 16:18" },
    blocks: [
      { t: "h", text: "Four marks we confess in the Creed" },
      { t: "cards", items: [
        { title: "One", tag: "CCC 813-822", text: "One Lord, one faith, one Baptism, across every language and culture." },
        { title: "Holy", tag: "CCC 823-829", text: "Christ gave himself to make her holy. Sinners belong in her, and there they are made saints." },
        { title: "Catholic", tag: "CCC 830-856", text: "The word means universal. She has the fullness of the means of salvation and is sent to all." },
        { title: "Apostolic", tag: "CCC 857-865", text: "She is built on the Apostles, and is taught and guided by their successors, the bishops." },
      ] },
      { t: "h", text: "Who does what" },
      { t: "list", items: [
        { lead: "The Pope", text: "is the Bishop of Rome and successor of St. Peter, the visible sign of the Church's unity." },
        { lead: "Bishops", text: "are successors of the Apostles. Each usually shepherds a diocese." },
        { lead: "Priests", text: "share in the bishop's ministry. They celebrate Mass, forgive sins and care for a parish." },
        { lead: "Deacons", text: "are ordained for service: the Word, the liturgy and charity." },
        { lead: "Consecrated men and women", text: "live poverty, chastity and obedience as a sign of the Kingdom." },
        { lead: "Lay faithful", text: "make up most of the Church. Their mission is to bring Christ into family, work and public life." },
      ] },
      { t: "h", text: "Three streams of one faith" },
      { t: "p", text: "Catholics receive God's revelation through Sacred Scripture and Sacred Tradition, which flow from the same divine source. The Magisterium, the teaching office of the Pope and the bishops in communion with him, serves that Word and interprets it faithfully (CCC 80-87)." },
    ],
  },
  {
    part: PROFESS,
    title: "Twenty Centuries at a Glance",
    reflect: ["Which moment in this history would you like to know better?", "What will the next generation receive from your faith?"],
    more: {"title": "The Twelve Apostles: names, lives and feast days", "url": "https://guidecatholic.com/blog/twelve-apostles/"},
    lede: "Empires have come and gone. The Church, with all her saints and all her sins, is still here, breaking the same bread.",
    blocks: [
      { t: "timeline", items: [
        { when: "c. 30-33", title: "Pentecost", text: "The Holy Spirit descends on the Apostles in Jerusalem, and the mission begins." },
        { when: "1st-4th c.", title: "The age of martyrs", text: "Christians are persecuted in waves across the Roman Empire. Their courage draws others to Christ." },
        { when: "313", title: "Freedom to worship", text: "Constantine and Licinius grant toleration to Christians, often called the Edict of Milan." },
        { when: "325", title: "Council of Nicaea", text: "The bishops confess that the Son is of one being with the Father. We still pray the Creed that grew from this council." },
        { when: "431", title: "Council of Ephesus", text: "Mary is confirmed as Theotokos, Mother of God, because her Son is truly God." },
        { when: "c. 530", title: "The Rule of St. Benedict", text: "Monasteries become homes of prayer, learning and hospitality." },
        { when: "1054", title: "East and West divide", text: "A painful separation between Catholics and Orthodox that the Church still prays to see healed." },
        { when: "1200s", title: "Francis, Dominic and Thomas", text: "New orders of friars preach in the cities, and the universities flourish." },
        { when: "1517-1563", title: "Reformation and renewal", text: "Western Christianity divides. The Council of Trent clarifies doctrine and reforms the clergy, and great saints renew the Church." },
        { when: "1531", title: "Guadalupe", text: "Our Lady appears to St. Juan Diego in Mexico. She is honored today as Patroness of the Americas." },
        { when: "1789", title: "The first U.S. diocese", text: "Pope Pius VI establishes the Diocese of Baltimore, with John Carroll as its first bishop." },
        { when: "1869-1870", title: "First Vatican Council", text: "The council teaches on faith and reason, and defines papal infallibility." },
        { when: "1962-1965", title: "Second Vatican Council", text: "The council calls every baptized person to holiness and mission, and renews the liturgy." },
        { when: "1978-2005", title: "St. John Paul II", text: "He travels the world, founds World Youth Day, and gives the Church a new Catechism in 1992." },
        { when: "2025", title: "Pope Leo XIV", text: "Elected on May 8, he is the first Pope born in the United States." },
      ] },
      { t: "quote", text: "The blood of martyrs is the seed of Christians.", by: "Tertullian (CCC 852)" },
      { t: "note", text: "Church history includes grave sins committed by her members, among them the abuse of the vulnerable. Honesty about them belongs to repentance. The Church's holiness comes from Christ, and it is measured best in her saints." },
    ],
  },
  {
    part: CELEBRATE,
    title: "The Seven Sacraments",
    reflect: ["What do you know about the day of your Baptism?", "Which sacrament are you being invited to receive, or to live again?"],
    more: {"title": "The seven sacraments explained", "url": "https://guidecatholic.com/blog/seven-sacraments/"},
    lede: "Sacraments are not symbols of an absent God. They are actions of Christ that give the grace they signify (CCC 1127, 1131).",
    blocks: [
      { t: "h", text: "Sacraments of initiation" },
      { t: "cards", items: [
        { title: "Baptism", tag: "Matthew 28:19 / CCC 1213-1284", text: "Water and the name of the Trinity. It takes away original sin and all personal sin, makes us children of God, and joins us to the Church. It is received only once." },
        { title: "Confirmation", tag: "Acts 8:14-17 / CCC 1285-1321", text: "Anointing with chrism and the laying on of hands. The Holy Spirit deepens baptismal grace and strengthens us to be witnesses." },
        { title: "Eucharist", tag: "Luke 22:19-20 / CCC 1322-1419", text: "Bread and wine become the Body and Blood of Christ. We are united to him, to his sacrifice and to one another." },
      ] },
      { t: "h", text: "Sacraments of healing" },
      { t: "cards", items: [
        { title: "Penance", tag: "John 20:22-23 / CCC 1422-1498", text: "Contrition, confession and absolution. Sins committed after Baptism are forgiven, and we are reconciled with God and the Church." },
        { title: "Anointing of the Sick", tag: "James 5:14-15 / CCC 1499-1532", text: "Prayer and holy oil for those who are seriously ill or weakened by age. It gives strength, peace and courage. It is not only for the last hour." },
      ] },
      { t: "h", text: "Sacraments at the service of communion" },
      { t: "cards", items: [
        { title: "Holy Orders", tag: "2 Timothy 1:6 / CCC 1536-1600", text: "Bishops, priests and deacons are ordained to serve God's people through teaching, worship and pastoral care." },
        { title: "Matrimony", tag: "Matthew 19:4-6 / CCC 1601-1666", text: "A man and a woman give themselves to each other for life, faithfully and open to children. Their love becomes a sign of Christ's love for the Church." },
      ] },
      { t: "note", text: "Have you missed a sacrament? Adults are welcomed all year. Ask your parish about the OCIA, the Order of Christian Initiation of Adults (formerly called RCIA)." },
    ],
  },
  {
    part: CELEBRATE,
    title: "A Walk Through the Mass",
    reflect: ["At which moment of the Mass do you feel closest to God?", "What will you place on the altar this Sunday?"],
    more: {"title": "Today's Mass readings with a reflection", "url": "https://guidecatholic.com/daily-mass-readings/"},
    lede: "The Mass makes present the one sacrifice of Calvary. Nothing is added to it, and we are there (CCC 1362-1367).",
    blocks: [
      { t: "h", text: "1. We gather" },
      { t: "p", text: "The Sign of the Cross, the greeting, the Penitential Act, the Gloria on Sundays and feasts, and the opening prayer called the Collect. We come as we are, and we ask for mercy first." },
      { t: "h", text: "2. We listen" },
      { t: "p", text: "A reading, usually from the Old Testament, a psalm, a second reading on Sundays, and the Gospel, for which we stand. The homily opens the Word. We profess the Creed and pray for the Church and the world." },
      { t: "h", text: "3. We offer and receive" },
      { t: "list", items: [
        { lead: "Preparation of the gifts.", text: "Bread and wine are brought to the altar. Place there your work, your worries and the people you love." },
        { lead: "The Eucharistic Prayer.", text: "Heaven and earth join in the Holy, Holy, Holy. The priest calls down the Holy Spirit and speaks the words of Christ. This is the heart of the Mass." },
        { lead: "The Our Father and the sign of peace.", text: "We are reconciled with one another before we approach the altar." },
        { lead: "The Lamb of God and Communion.", text: "The Host is broken and we receive the Lord himself. Your Amen means: yes, I believe." },
      ] },
      { t: "h", text: "4. We are sent" },
      { t: "p", text: "The word Mass comes from the Latin of the dismissal, Ite, missa est. We are blessed and sent out. What we received at the altar, we carry into Monday." },
      { t: "h", text: "Five ways to enter more deeply" },
      { t: "steps", items: [
        { text: "Read the Gospel before you arrive." },
        { text: "Bring one intention and offer the Mass for it." },
        { text: "Sing and respond, even if softly. Your voice belongs there." },
        { text: "When your mind wanders, return without scolding yourself." },
        { text: "Stay a few minutes afterward and say thank you." },
      ] },
    ],
  },
  {
    part: CELEBRATE,
    title: "The Real Presence",
    reflect: ["What would change if you were certain of who is there?", "What do you want to say to Jesus after Communion?"],
    more: {"title": "The Bread of Life: John, chapter 6", "url": "https://catholicbibleonline.com/bible/john/6/"},
    lede: "In the Eucharist, Christ is present truly, really and substantially: Body and Blood, soul and divinity (CCC 1374).",
    verse: { text: "Take ye, and eat. This is my body.", ref: "Matthew 26:26" },
    blocks: [
      { t: "p", text: "In the synagogue at Capernaum Jesus said that his flesh is food indeed. Many disciples found this hard and left. He did not call them back to explain that he had been misunderstood. He turned to the Twelve and asked whether they would go too, and Peter answered for all of us: Lord, to whom shall we go? (John 6)" },
      { t: "p", text: "The Church calls the change transubstantiation. What we see, touch and taste stays the same; what is there does not. It is no longer bread and wine but the living Christ, who remains present as long as the appearances last (CCC 1376-1377). That is why we genuflect, why a lamp burns near the tabernacle, and why people come to adore him in silence." },
      { t: "quote", text: "The medicine of immortality, the antidote for death.", by: "St. Ignatius of Antioch, early 2nd century (CCC 1405)" },
      { t: "h", text: "Preparing to receive Communion" },
      { t: "list", items: [
        { lead: "Be a Catholic in the state of grace.", text: "If you are conscious of a grave sin, go to Confession first (CCC 1385)." },
        { lead: "Fast for one hour", text: "from food and drink, except water and medicine. The sick, the elderly and those who care for them are excused." },
        { lead: "Come with faith.", text: "Bow, answer Amen, and receive on the tongue or in the hand." },
      ] },
      { t: "h", text: "If you cannot receive today" },
      { t: "p", text: "You still belong at Mass. Pray an act of spiritual communion, and speak with a priest about your situation. Many difficulties, including those concerning marriage, can be looked at with patience and care." },
      { t: "prayer", title: "Act of Spiritual Communion", text: "My Jesus, I believe that you are present in the Most Holy Sacrament. I love you above all things, and I desire to receive you into my soul. Since I cannot at this moment receive you sacramentally, come at least spiritually into my heart. I embrace you as if you were already there, and unite myself wholly to you. Never permit me to be separated from you. Amen." },
      { t: "note", text: "This prayer is traditionally attributed to St. Alphonsus Liguori." },
    ],
  },
  {
    part: CELEBRATE,
    title: "Confession Without Fear",
    reflect: ["What has kept you away, or what keeps bringing you back?", "Write the date and time when you plan to go."],
    more: {"title": "How to go to Confession", "url": "https://guidecatholic.com/blog/how-to-go-to-confession/"},
    lede: "The priest has heard it before, he may never repeat it, and he is glad you came.",
    verse: { text: "Whose sins you shall forgive, they are forgiven them.", ref: "John 20:23" },
    blocks: [
      { t: "h", text: "Before" },
      { t: "p", text: "Ask the Holy Spirit for light. Use the examination on the next pages. Be sorry, not because you failed at being perfect, but because you love God and want to come home." },
      { t: "h", text: "During" },
      { t: "steps", items: [
        { lead: "Begin.", text: "Make the Sign of the Cross and say: Bless me, Father, for I have sinned. It has been (how long) since my last confession." },
        { lead: "Confess.", text: "Name your sins simply. Mention every grave sin you remember, with its kind and about how many times. You do not need to tell the whole story." },
        { lead: "Listen.", text: "The priest may offer a word of counsel. He will give you a penance." },
        { lead: "Pray the Act of Contrition.", text: "You may read it. Nobody minds." },
        { lead: "Receive absolution.", text: "In these words it is Christ who forgives you." },
      ] },
      { t: "h", text: "After" },
      { t: "p", text: "Do your penance soon. Thank God. If you honestly forgot something, it is forgiven; mention it next time if it was serious. Then let the past be past." },
      { t: "h", text: "If it has been many years" },
      { t: "p", text: "Say exactly that: Father, it has been a long time and I do not remember how. He will lead you. The seal of confession binds him absolutely (CCC 1467)." },
      { t: "prayer", title: "Act of Contrition", text: "O my God, I am heartily sorry for having offended thee, and I detest all my sins because of thy just punishments, but most of all because they offend thee, my God, who art all good and deserving of all my love. I firmly resolve, with the help of thy grace, to sin no more and to avoid the near occasions of sin. Amen." },
      { t: "note", text: "A sin is mortal when the matter is grave and it is committed with full knowledge and deliberate consent (CCC 1857). If you often fear that everything is mortal, tell the priest. He can help you find peace." },
    ],
  },
  {
    part: CELEBRATE,
    title: "An Examination of Conscience",
    reflect: ["Which commandment asks the most of you now?", "Where have you seen God's grace at work since your last examination?"],
    more: {"title": "A longer examination of conscience", "url": "https://guidecatholic.com/blog/examination-of-conscience-guide/"},
    lede: "Read slowly. This is not an interrogation. It is an honest look in the presence of Someone who loves you.",
    blocks: [
      { t: "cards", items: [
        { title: "1. No other gods", tag: "Exodus 20 / CCC 2084-2141", text: "What do I think about most? Have I trusted in money, success or superstition more than in God? Have I made time for prayer?" },
        { title: "2. God's holy name", tag: "CCC 2142-2167", text: "Have I used God's name carelessly or in anger? Have I broken promises made before him?" },
        { title: "3. The Lord's Day", tag: "CCC 2168-2195", text: "Have I missed Sunday Mass through my own fault? Do I let Sunday be a day of rest, worship and family?" },
        { title: "4. Father and mother", tag: "CCC 2197-2257", text: "Have I honored my parents, cared for them as they age, and been patient with my children? Have I passed on the faith?" },
        { title: "5. Life", tag: "CCC 2258-2330", text: "Have I harmed anyone in body or spirit? Have I nursed hatred, abused alcohol or drugs, or taken part in or encouraged an abortion?" },
        { title: "6. Faithful love", tag: "CCC 2331-2400", text: "Have I been faithful to my vows and chaste in my state of life? Have I used pornography, or treated another person as an object?" },
        { title: "7. What belongs to others", tag: "CCC 2401-2463", text: "Have I stolen, cheated or wasted time I was paid for? Do I pay people fairly? Do I share with the poor?" },
        { title: "8. Truth", tag: "CCC 2464-2513", text: "Have I lied, gossiped, or damaged someone's reputation in person or online?" },
        { title: "9. A pure heart", tag: "CCC 2514-2533", text: "Do I guard my eyes and imagination? Do I respect other people's marriages?" },
        { title: "10. A grateful heart", tag: "CCC 2534-2557", text: "Am I envious? Do I measure my life against others, or thank God for what I have?" },
      ] },
      { t: "h", text: "And the good left undone" },
      { t: "p", text: "Whom have I failed to forgive? Who needed me this week, and I looked away? What gift has God given me that I keep to myself?" },
      { t: "note", text: "If you carry the grief of an abortion, Project Rachel offers confidential and compassionate help through Catholic dioceses in the United States. God's mercy is greater than this wound." },
    ],
  },
  {
    part: CELEBRATE,
    title: "The Year of the Lord",
    reflect: ["Which season of the year speaks most to you, and why?", "What custom could you begin at home?"],
    more: {"title": "The Catholic liturgical calendar", "url": "https://guidecatholic.com/blog/catholic-liturgical-calendar/"},
    lede: "The Church keeps time differently. Every year she walks through the whole life of Christ.",
    blocks: [
      { t: "cards", items: [
        { title: "Advent", tag: "Violet, with rose on the 3rd Sunday", text: "Four Sundays of waiting for the Lord who came at Bethlehem and will come again." },
        { title: "Christmas", tag: "White or gold", text: "From the evening of December 24 to the Baptism of the Lord. God is with us." },
        { title: "Lent", tag: "Violet, with rose on the 4th Sunday", text: "From Ash Wednesday, a season of prayer, fasting and almsgiving that prepares us for Easter." },
        { title: "The Sacred Triduum", tag: "White, red, white", text: "Holy Thursday evening, Good Friday, and the Easter Vigil: the summit of the whole year." },
        { title: "Easter", tag: "White or gold", text: "Fifty days of joy, from the Resurrection to Pentecost, when the color is red." },
        { title: "Ordinary Time", tag: "Green", text: "The weeks in which we learn to follow Jesus in daily life. Here most of our growth takes place." },
      ] },
      { t: "h", text: "Holy days of obligation in the United States" },
      { t: "list", items: [
        { lead: "January 1:", text: "Mary, the Holy Mother of God" },
        { lead: "Forty days after Easter:", text: "the Ascension of the Lord, moved to Sunday in most U.S. dioceses" },
        { lead: "August 15:", text: "the Assumption of the Blessed Virgin Mary" },
        { lead: "November 1:", text: "All Saints" },
        { lead: "December 8:", text: "the Immaculate Conception, patronal feast of the United States" },
        { lead: "December 25:", text: "the Nativity of the Lord" },
      ] },
      { t: "note", text: "When January 1, August 15 or November 1 falls on a Saturday or a Monday, the obligation to attend Mass is usually lifted. Check with your diocese, since some keep their own rules." },
      { t: "h", text: "The five precepts of the Church" },
      { t: "p", text: "These are the minimum for a growing Catholic life (CCC 2041-2043)." },
      { t: "steps", items: [
        { text: "Attend Mass on Sundays and holy days of obligation, and rest from servile work." },
        { text: "Confess your sins at least once a year." },
        { text: "Receive the Eucharist at least during the Easter season." },
        { text: "Observe the days of fasting and abstinence established by the Church." },
        { text: "Help to provide for the needs of the Church, according to your ability." },
      ] },
    ],
  },
  {
    part: LIVE,
    title: "The Beatitudes and Works of Mercy",
    reflect: ["Which beatitude describes the person you want to become?", "Whose name comes to mind when you read the works of mercy?"],
    more: {"title": "The Sermon on the Mount: Matthew, chapter 5", "url": "https://catholicbibleonline.com/bible/matthew/5/"},
    lede: "The Beatitudes are a portrait of Jesus. The works of mercy are what that portrait looks like on a Tuesday.",
    blocks: [
      { t: "h", text: "The way of happiness (Matthew 5:3-10)" },
      { t: "list", items: [
        { lead: "Blessed are the poor in spirit:", text: "those who know they need God." },
        { lead: "Blessed are the meek:", text: "those who are strong enough to be gentle." },
        { lead: "Blessed are they that mourn:", text: "those who let themselves be comforted by God." },
        { lead: "Blessed are they that hunger and thirst after justice:", text: "those who are not at peace while others are wronged." },
        { lead: "Blessed are the merciful:", text: "those who forgive as they have been forgiven." },
        { lead: "Blessed are the clean of heart:", text: "those whose love is undivided." },
        { lead: "Blessed are the peacemakers:", text: "those who repair what others tear apart." },
        { lead: "Blessed are they that suffer persecution for justice' sake:", text: "those who stay faithful when it costs them." },
      ] },
      { t: "h", text: "Corporal works of mercy" },
      { t: "p", text: "Feed the hungry. Give drink to the thirsty. Clothe the naked. Shelter the homeless. Visit the sick. Visit the imprisoned. Bury the dead." },
      { t: "h", text: "Spiritual works of mercy" },
      { t: "p", text: "Counsel the doubtful. Instruct the ignorant. Admonish the sinner. Comfort the sorrowful. Forgive injuries. Bear wrongs patiently. Pray for the living and the dead." },
      { t: "h", text: "Choose one this month" },
      { t: "p", text: "Not all fourteen. Choose one that fits your real life and one real person who needs it. Jesus tells us that whatever we do for the least of his brothers and sisters, we do for him (Matthew 25:40)." },
    ],
  },
  {
    part: LIVE,
    title: "Virtues, Gifts and Fruits",
    reflect: ["Which virtue would the people around you most like to see grow in you?", "Which fruit of the Spirit do you already notice?"],
    more: {"title": "The fruits of the Holy Spirit", "url": "https://guidecatholic.com/blog/fruits-of-the-holy-spirit/"},
    lede: "Holiness is not willpower. Grace plants something in us, and we help it to grow.",
    blocks: [
      { t: "h", text: "The theological virtues: God's own life in us" },
      { t: "cards", items: [
        { title: "Faith", tag: "CCC 1814-1816", text: "We believe God and all that he has revealed. Ask for it daily: I believe, Lord; help my unbelief." },
        { title: "Hope", tag: "CCC 1817-1821", text: "We trust his promises, and rely on his grace rather than on our own strength." },
        { title: "Charity", tag: "CCC 1822-1829", text: "We love God above all things for his own sake, and our neighbor for love of him." },
      ] },
      { t: "h", text: "The cardinal virtues: habits of a good life" },
      { t: "cards", items: [
        { title: "Prudence", tag: "CCC 1806", text: "Seeing the true good in this situation and choosing the right way to it." },
        { title: "Justice", tag: "CCC 1807", text: "Giving God and neighbor what is their due." },
        { title: "Fortitude", tag: "CCC 1808", text: "Staying firm in the good when it is difficult or frightening." },
        { title: "Temperance", tag: "CCC 1809", text: "Enjoying created things without being ruled by them." },
      ] },
      { t: "h", text: "Seven gifts of the Holy Spirit" },
      { t: "p", text: "Wisdom, understanding, counsel, fortitude, knowledge, piety and fear of the Lord (Isaiah 11:2-3; CCC 1831). Confirmation strengthens these gifts in you. Ask for the one you need most this week." },
      { t: "h", text: "Twelve fruits of the Holy Spirit" },
      { t: "p", text: "Charity, joy, peace, patience, kindness, goodness, generosity, gentleness, faithfulness, modesty, self-control and chastity (CCC 1832; see Galatians 5:22-23). These are signs that the Spirit is at work. We do not manufacture fruit; we stay close to the vine." },
      { t: "h", text: "Seven capital sins, and what heals them" },
      { t: "p", text: "Pride is healed by humility, greed by generosity, lust by chastity, anger by patience, gluttony by temperance, envy by gratitude and kindness, and sloth by diligence in love." },
    ],
  },
  {
    part: LIVE,
    title: "Death, Judgment and Hope",
    reflect: ["Whom do you want to remember before God today?", "If you lived with heaven in mind, what would you do differently this week?"],
    more: {"title": "I am the resurrection and the life: John, chapter 11", "url": "https://catholicbibleonline.com/bible/john/11/"},
    lede: "Christians speak about the last things so that we can live well now, and without fear.",
    verse: { text: "I am the resurrection and the life: he that believeth in me, although he be dead, shall live.", ref: "John 11:25" },
    blocks: [
      { t: "list", items: [
        { lead: "Death", text: "is the end of our earthly pilgrimage. For those who die in Christ's grace, it is the door to life. (CCC 1006-1019)" },
        { lead: "The particular judgment", text: "comes at the moment of death, when each of us stands before Christ. St. John of the Cross says that we shall be judged on our love. (CCC 1021-1022)" },
        { lead: "Heaven", text: "is perfect communion with the Trinity, with Mary, the angels and all the blessed. It is the fulfillment of our deepest longings. (CCC 1023-1029)" },
        { lead: "Purgatory", text: "is the final purification of those who die in God's friendship but are not yet fully purified. They are assured of heaven, and our prayers help them. (CCC 1030-1032)" },
        { lead: "Hell", text: "is definitive separation from God, freely chosen. God predestines no one to it, and the Church prays that no one will be lost. (CCC 1033-1037)" },
        { lead: "The resurrection of the body", text: "comes at the end of time, when Christ returns and makes all things new. (CCC 988-1004, 1038-1050)" },
      ] },
      { t: "h", text: "The communion of saints" },
      { t: "p", text: "The Church is one family on earth, in purgatory and in heaven. We pray for the dead, and the saints pray for us. Death does not end our bond with those we love in Christ (CCC 954-959)." },
      { t: "h", text: "What you can do for those who have died" },
      { t: "list", items: [
        { text: "Ask your parish to offer a Mass for them." },
        { text: "Pray the Eternal Rest when you think of them." },
        { text: "Visit their graves, especially in the first week of November." },
        { text: "Offer an act of charity in their name." },
      ] },
      { t: "prayer", title: "Eternal Rest", text: "Eternal rest grant unto them, O Lord, and let perpetual light shine upon them. May the souls of all the faithful departed, through the mercy of God, rest in peace. Amen." },
      { t: "note", text: "Grief is not a lack of faith. Jesus wept at the tomb of his friend, even though he was about to raise him." },
    ],
  },
  {
    part: PRAY,
    title: "Four Ways to Pray",
    reflect: ["Which of these four ways will you try first, and when?", "What usually pulls you away from prayer?"],
    more: {"title": "Lectio Divina, with examples", "url": "https://guidecatholic.com/blog/lectio-divina-how-to-practice/"},
    lede: "There is no single right way. These four have formed Christians for centuries. Try each one before you decide.",
    blocks: [
      { t: "h", text: "Lectio Divina: praying with Scripture" },
      { t: "steps", items: [
        { lead: "Read.", text: "Take a short passage and read it slowly, twice. Which word stands out?" },
        { lead: "Meditate.", text: "Stay with that word. What is it saying to your life today?" },
        { lead: "Pray.", text: "Answer God honestly: thanks, sorrow, a question, a need." },
        { lead: "Contemplate.", text: "Stop talking. Rest in his presence. Then choose one thing to do." },
      ] },
      { t: "h", text: "The Examen: praying through your day" },
      { t: "steps", items: [
        { text: "Become aware that God is with you, and ask for light." },
        { text: "Look back over the day with gratitude." },
        { text: "Notice your feelings. Where were you at peace? Where were you not?" },
        { text: "Choose one moment and pray about it. Ask forgiveness where you need it." },
        { text: "Look toward tomorrow and ask for the grace it will require." },
      ] },
      { t: "note", text: "The Examen comes to us from St. Ignatius of Loyola. Ten minutes in the evening is enough." },
      { t: "h", text: "Adoration: praying in silence" },
      { t: "p", text: "Go to where the Blessed Sacrament is exposed or reserved. Genuflect, sit or kneel, and simply be there. If you need words, repeat the name of Jesus. A peasant of Ars, asked what he did before the tabernacle, answered: I look at him and he looks at me (CCC 2715)." },
      { t: "h", text: "Prayers of the heart: praying anywhere" },
      { t: "p", text: "Short prayers can fill a commute or a sleepless night. Jesus, I trust in you. Lord, have mercy. Come, Holy Spirit. Thank you, Father. My Lord and my God." },
      { t: "h", text: "When prayer is hard" },
      { t: "p", text: "Dryness and distraction visit everyone, and they are not proof that God has left. The Catechism calls prayer a battle, against ourselves and against the tempter (CCC 2725). Shorten your prayer if you must, but do not abandon it." },
    ],
  },
  {
    part: PRAY,
    title: "The Rosary, Mystery by Mystery",
    reflect: ["Which mystery looks most like your life right now?", "For whom will you offer your next Rosary?"],
    more: {"title": "Pray the Rosary, with every prayer", "url": "https://guidecatholic.com/rosary/"},
    lede: "The Rosary is a walk through the Gospel, holding Mary's hand. It takes about twenty minutes.",
    blocks: [
      { t: "steps", items: [
        { text: "Make the Sign of the Cross and pray the Apostles' Creed." },
        { text: "Pray one Our Father, three Hail Marys (for faith, hope and charity) and one Glory Be." },
        { text: "Name the first mystery. Pray one Our Father, ten Hail Marys and one Glory Be while you picture the scene." },
        { text: "If you wish, add the Fatima Prayer after each decade. Do the same for all five mysteries." },
        { text: "End with the Hail, Holy Queen and the Sign of the Cross." },
      ] },
      { t: "h", text: "Joyful Mysteries (Monday and Saturday)" },
      { t: "list", items: [
        { lead: "The Annunciation.", text: "Luke 1:26-38. For humility." },
        { lead: "The Visitation.", text: "Luke 1:39-56. For love of neighbor." },
        { lead: "The Nativity.", text: "Luke 2:1-20. For poverty of spirit." },
        { lead: "The Presentation.", text: "Luke 2:22-38. For obedience." },
        { lead: "The Finding in the Temple.", text: "Luke 2:41-52. For joy in finding Jesus." },
      ] },
      { t: "h", text: "Luminous Mysteries (Thursday)" },
      { t: "list", items: [
        { lead: "The Baptism in the Jordan.", text: "Matthew 3:13-17. For openness to the Holy Spirit." },
        { lead: "The Wedding at Cana.", text: "John 2:1-12. To Jesus through Mary." },
        { lead: "The Proclamation of the Kingdom.", text: "Mark 1:14-15. For conversion." },
        { lead: "The Transfiguration.", text: "Luke 9:28-36. For desire for holiness." },
        { lead: "The Institution of the Eucharist.", text: "Luke 22:14-20. For love of the Eucharist." },
      ] },
      { t: "h", text: "Sorrowful Mysteries (Tuesday and Friday)" },
      { t: "list", items: [
        { lead: "The Agony in the Garden.", text: "Mark 14:32-42. For surrender to God's will." },
        { lead: "The Scourging at the Pillar.", text: "John 19:1. For purity." },
        { lead: "The Crowning with Thorns.", text: "Matthew 27:27-31. For moral courage." },
        { lead: "The Carrying of the Cross.", text: "Luke 23:26-32. For patience." },
        { lead: "The Crucifixion.", text: "Luke 23:33-46. For perseverance." },
      ] },
      { t: "h", text: "Glorious Mysteries (Sunday and Wednesday)" },
      { t: "list", items: [
        { lead: "The Resurrection.", text: "John 20:1-18. For faith." },
        { lead: "The Ascension.", text: "Acts 1:6-11. For hope." },
        { lead: "The Descent of the Holy Spirit.", text: "Acts 2:1-13. For love of God." },
        { lead: "The Assumption.", text: "Luke 1:46-49. For the grace of a happy death." },
        { lead: "The Coronation of Mary.", text: "Revelation 12:1. For trust in Mary's intercession." },
      ] },
      { t: "note", text: "The intention given after each mystery is its traditional spiritual fruit. The wording varies from one prayer book to another." },
    ],
  },
  {
    part: PRAY,
    title: "Mary, Mother of God and Our Mother",
    reflect: ["What has your relationship with Mary been like until now?", "What would you place in her hands today?"],
    more: {"title": "The Magnificat: Luke, chapter 1", "url": "https://catholicbibleonline.com/bible/luke/1/"},
    lede: "Catholics adore God alone. We honor Mary because God honored her first.",
    verse: { text: "Behold thy mother. And from that hour, the disciple took her to his own.", ref: "John 19:27" },
    blocks: [
      { t: "p", text: "All that we believe about Mary is based on what we believe about Christ (CCC 487). She is not a rival to her Son. Her last recorded words in the Gospels point to him: Whatsoever he shall say to you, do ye (John 2:5)." },
      { t: "h", text: "Four truths the Church holds about her" },
      { t: "cards", items: [
        { title: "Mother of God", tag: "Ephesus, 431 / CCC 495", text: "She gave birth to Jesus, who is one Person, truly God and truly man. So she is truly the Mother of God." },
        { title: "Ever-Virgin", tag: "CCC 496-507", text: "Jesus was conceived by the power of the Holy Spirit, and the Church confesses Mary's perpetual virginity." },
        { title: "Immaculate Conception", tag: "Pius IX, 1854 / CCC 490-493", text: "By the merits of her Son, Mary was preserved from original sin from the first moment of her own conception." },
        { title: "Assumption", tag: "Pius XII, 1950 / CCC 966", text: "When her earthly life was finished, she was taken up body and soul into heaven, a sign of our own hope." },
      ] },
      { t: "h", text: "Three places where many have met her" },
      { t: "list", items: [
        { lead: "Guadalupe, Mexico (1531).", text: "She spoke to St. Juan Diego as a mother, and left her image on his cloak." },
        { lead: "Lourdes, France (1858).", text: "She appeared to St. Bernadette and asked for prayer and penance. The sick still travel there." },
        { lead: "Fatima, Portugal (1917).", text: "She asked three shepherd children to pray the Rosary for peace." },
      ] },
      { t: "note", text: "Apparitions are private revelations. Even when the Church approves them, they add nothing to the faith. They help us to live it (CCC 67)." },
      { t: "prayer", title: "The Memorare", text: "Remember, O most gracious Virgin Mary, that never was it known that anyone who fled to thy protection, implored thy help, or sought thy intercession was left unaided. Inspired by this confidence, I fly unto thee, O Virgin of virgins, my Mother. To thee do I come, before thee I stand, sinful and sorrowful. O Mother of the Word Incarnate, despise not my petitions, but in thy mercy hear and answer me. Amen." },
    ],
  },
  {
    part: PRAY,
    title: "The Twelve Apostles",
    reflect: ["Which Apostle is most like you?", "What are you being asked to leave behind in order to follow?"],
    more: {"title": "The Twelve Apostles in depth", "url": "https://guidecatholic.com/blog/twelve-apostles/"},
    lede: "They were fishermen, a tax collector and a doubter. Jesus built his Church with people who said yes before they were ready.",
    blocks: [
      { t: "apostles" },
      { t: "note", text: "After Judas Iscariot betrayed the Lord and died, Matthias was chosen to take his place (Acts 1:15-26). Accounts of the Apostles' later missions and deaths come mostly from ancient tradition rather than from Scripture." },
    ],
  },
  {
    part: PRAY,
    title: "Saints for Every Season of Life",
    reflect: ["Which of these saints do you want to know better?", "Who in your own life has shown you what holiness looks like?"],
    more: {"title": "A saint for every day of the year", "url": "https://guidecatholic.com/blog/saint-of-the-day/"},
    lede: "We do not worship the saints. We ask them to pray with us, as we would ask a friend (CCC 956, 2683).",
    blocks: [
      { t: "cards", items: [
        { title: "When you are a parent", tag: "Sts. Louis and Zélie Martin, July 12", text: "The parents of St. Thérèse, canonized together in 2015. They buried four children, ran two businesses and kept God at the center." },
        { title: "When you feel anxious", tag: "St. Dymphna, May 15", text: "Honored for centuries at Geel in Belgium, where families welcome people with mental illness into their homes." },
        { title: "When you are ill", tag: "St. Peregrine, May 1", text: "A Servite friar whose diseased leg was healed the night before it was to be amputated. Patron of people with cancer." },
        { title: "When a cause seems lost", tag: "St. Jude, October 28", text: "An Apostle long neglected, tradition says, because his name resembled that of Judas. He is invoked in desperate cases." },
        { title: "When you are grieving", tag: "St. Elizabeth Ann Seton, January 4", text: "A wife, mother, widow and convert who founded Catholic schools. The first saint born in what is now the United States." },
        { title: "When your marriage is hard", tag: "St. Rita of Cascia, May 22", text: "She prayed for a violent husband and lived to see him change. Later, as a widow, she entered religious life." },
        { title: "When you need to begin again", tag: "St. Mary Magdalene, July 22", text: "Freed by Jesus from seven demons, she stood by the Cross and was first to announce the Resurrection to the Apostles." },
        { title: "When you serve the poor", tag: "St. Vincent de Paul, September 27", text: "He organized charity across 17th-century France. Parish societies still carry on work in his name." },
        { title: "When you cannot forgive", tag: "St. Maria Goretti, July 6", text: "At eleven she forgave the man who had attacked her as she lay dying. He later repented and asked her mother for forgiveness." },
        { title: "When you have lost something", tag: "St. Anthony of Padua, June 13", text: "A Franciscan preacher and Doctor of the Church, known for his love of Scripture and of the poor." },
      ] },
      { t: "quote", text: "If you are what you should be, you will set the whole world ablaze.", by: "St. Catherine of Siena, Letter 368, as quoted by St. John Paul II" },
    ],
  },
  {
    part: PRAY,
    title: "A Treasury of Prayers",
    reflect: ["Which prayer will you learn by heart this month?", "Write a prayer in your own words."],
    more: {"title": "Novenas for many intentions", "url": "https://catholicbibleonline.com/novenas/"},
    lede: "Learn one by heart each month. One day you may need the words when you have none of your own.",
    blocks: [
      { t: "prayer", title: "The Sign of the Cross", text: "In the name of the Father, and of the Son, and of the Holy Spirit. Amen." },
      { t: "prayer", title: "Our Father", text: "Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done on earth as it is in heaven. Give us this day our daily bread; and forgive us our trespasses as we forgive those who trespass against us; and lead us not into temptation, but deliver us from evil. Amen." },
      { t: "prayer", title: "Hail Mary", text: "Hail Mary, full of grace, the Lord is with thee. Blessed art thou among women, and blessed is the fruit of thy womb, Jesus. Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen." },
      { t: "prayer", title: "Glory Be", text: "Glory be to the Father, and to the Son, and to the Holy Spirit. As it was in the beginning, is now, and ever shall be, world without end. Amen." },
      { t: "prayer", title: "The Apostles' Creed", text: "I believe in God, the Father almighty, Creator of heaven and earth; and in Jesus Christ, his only Son, our Lord; who was conceived by the Holy Spirit, born of the Virgin Mary, suffered under Pontius Pilate, was crucified, died, and was buried. He descended into hell; the third day he rose again from the dead; he ascended into heaven, and is seated at the right hand of God, the Father almighty; from thence he shall come to judge the living and the dead. I believe in the Holy Spirit, the holy Catholic Church, the communion of saints, the forgiveness of sins, the resurrection of the body, and life everlasting. Amen." },
      { t: "prayer", title: "Hail, Holy Queen", text: "Hail, holy Queen, Mother of mercy, our life, our sweetness, and our hope. To thee do we cry, poor banished children of Eve. To thee do we send up our sighs, mourning and weeping in this valley of tears. Turn then, most gracious advocate, thine eyes of mercy toward us, and after this our exile show unto us the blessed fruit of thy womb, Jesus. O clement, O loving, O sweet Virgin Mary. Pray for us, O holy Mother of God, that we may be made worthy of the promises of Christ. Amen." },
      { t: "prayer", title: "Fatima Prayer", text: "O my Jesus, forgive us our sins, save us from the fires of hell, and lead all souls to heaven, especially those in most need of thy mercy. Amen." },
      { t: "prayer", title: "Morning Offering", text: "O Jesus, through the Immaculate Heart of Mary, I offer you my prayers, works, joys and sufferings of this day, for all the intentions of your Sacred Heart, in union with the Holy Sacrifice of the Mass throughout the world, in reparation for my sins, and for the intentions of the Holy Father. Amen." },
      { t: "prayer", title: "The Angelus", text: "The Angel of the Lord declared unto Mary. And she conceived of the Holy Spirit. Hail Mary...\nBehold the handmaid of the Lord. Be it done unto me according to thy word. Hail Mary...\nAnd the Word was made flesh. And dwelt among us. Hail Mary...\nPray for us, O holy Mother of God, that we may be made worthy of the promises of Christ.\nPour forth, we beseech thee, O Lord, thy grace into our hearts, that we, to whom the Incarnation of Christ, thy Son, was made known by the message of an angel, may by his Passion and Cross be brought to the glory of his Resurrection. Through the same Christ our Lord. Amen." },
      { t: "prayer", title: "Come, Holy Spirit", text: "Come, Holy Spirit, fill the hearts of thy faithful and kindle in them the fire of thy love. Send forth thy Spirit and they shall be created, and thou shalt renew the face of the earth. Amen." },
      { t: "prayer", title: "Anima Christi", text: "Soul of Christ, sanctify me. Body of Christ, save me. Blood of Christ, inebriate me. Water from the side of Christ, wash me. Passion of Christ, strengthen me. O good Jesus, hear me. Within thy wounds hide me. Suffer me not to be separated from thee. From the malignant enemy defend me. In the hour of my death call me, and bid me come unto thee, that with thy saints I may praise thee, forever and ever. Amen." },
      { t: "prayer", title: "Prayer to St. Michael", text: "St. Michael the Archangel, defend us in battle; be our protection against the wickedness and snares of the devil. May God rebuke him, we humbly pray; and do thou, O Prince of the heavenly host, by the power of God, cast into hell Satan and all the evil spirits who prowl about the world seeking the ruin of souls. Amen." },
      { t: "prayer", title: "Prayer to the Guardian Angel", text: "Angel of God, my guardian dear, to whom God's love commits me here, ever this day be at my side, to light and guard, to rule and guide. Amen." },
      { t: "prayer", title: "Grace Before Meals", text: "Bless us, O Lord, and these thy gifts, which we are about to receive from thy bounty, through Christ our Lord. Amen." },
      { t: "prayer", title: "An Evening Prayer", text: "Into your hands, O Lord, I commend my spirit. Thank you for the gifts of this day, those I noticed and those I missed. Forgive what I did wrong and complete what I left unfinished. Watch over those I love, comfort those who are awake in pain tonight, and grant me rest in your peace. Amen." },
    ],
  },
];

export interface Apostle {
  name: string;
  note: string;
  feast: string;
  image: string;
}

const portrait = (slug: string) => `/images/apostles/${slug}-thumb.webp`;

export const APOSTLES: Apostle[] = [
  { name: "St. Peter", feast: "June 29", note: "A fisherman from Bethsaida. He denied Jesus three times, was forgiven, and became the first Pope. Martyred in Rome.", image: portrait("saint-peter-apostle") },
  { name: "St. Andrew", feast: "November 30", note: "Peter's brother and a disciple of John the Baptist. He brought Peter to Jesus.", image: portrait("saint-andrew-apostle") },
  { name: "St. James the Greater", feast: "July 25", note: "Son of Zebedee, present at the Transfiguration. Put to death by Herod Agrippa (Acts 12:2).", image: portrait("saint-james-the-greater") },
  { name: "St. John", feast: "December 27", note: "James's brother, traditionally the beloved disciple who stood at the foot of the Cross.", image: portrait("saint-john-the-apostle") },
  { name: "St. Philip", feast: "May 3", note: "From Bethsaida. He told Nathanael, Come and see, and asked Jesus to show them the Father.", image: portrait("saint-philip-apostle") },
  { name: "St. Bartholomew", feast: "August 24", note: "Often identified with Nathanael, the man in whom Jesus found no guile.", image: portrait("saint-bartholomew-apostle") },
  { name: "St. Thomas", feast: "July 3", note: "He doubted, then made one of the greatest confessions of faith: My Lord and my God.", image: portrait("saint-thomas-apostle") },
  { name: "St. Matthew", feast: "September 21", note: "A tax collector who got up from his table and followed. Tradition credits him with the first Gospel.", image: portrait("saint-matthew-apostle") },
  { name: "St. James the Less", feast: "May 3", note: "The son of Alphaeus. Tradition often links him with the James who led the Church in Jerusalem.", image: portrait("saint-james-the-less") },
  { name: "St. Simon the Zealot", feast: "October 28", note: "Little is recorded beyond his name. Hidden fidelity is still fidelity.", image: portrait("saint-simon-the-zealot") },
  { name: "St. Jude Thaddeus", feast: "October 28", note: "At the Last Supper he asked Jesus why he showed himself to them and not to the world.", image: portrait("saint-jude-thaddeus") },
  { name: "St. Matthias", feast: "May 14", note: "Chosen by prayer and lot after the Ascension. He had been with Jesus from the beginning.", image: portrait("saint-matthias-apostle") },
];

/** Where to go next. Each link opens one relevant page. */
export const FURTHER_READING: { title: string; note: string; url: string }[] = [
  { title: "Daily Mass Readings", note: "The readings of the day with a short reflection", url: "https://guidecatholic.com/daily-mass-readings/" },
  { title: "How to Go to Confession", note: "A step-by-step guide for a first or long-delayed Confession", url: "https://guidecatholic.com/blog/how-to-go-to-confession/" },
  { title: "Lectio Divina", note: "How to pray with Scripture, with examples", url: "https://guidecatholic.com/blog/lectio-divina-how-to-practice/" },
  { title: "Eucharistic Adoration", note: "What to do during a holy hour", url: "https://guidecatholic.com/blog/eucharistic-adoration/" },
  { title: "The Holy Rosary", note: "All the prayers and mysteries on one page", url: "https://guidecatholic.com/rosary/" },
  { title: "Saint of the Day", note: "A saint for every date of the year", url: "https://guidecatholic.com/blog/saint-of-the-day/" },
  { title: "The Gospel of Luke", note: "Begin reading at chapter 1", url: "https://catholicbibleonline.com/bible/luke/1/" },
  { title: "Novenas", note: "Nine-day prayers for many intentions", url: "https://catholicbibleonline.com/novenas/" },
];
