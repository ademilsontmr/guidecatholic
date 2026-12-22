/**
 * The personal half of the Catholic Life Guide: everything chosen from the reader's own answers.
 * Shared by the result page and the PDF. Scripture is the public-domain Douay-Rheims; "CCC" is the
 * Catechism of the Catholic Church.
 */

export type AreaKey = "eucharist" | "prayer" | "formation" | "devotion" | "witness";

export interface Verse {
  text: string;
  ref: string;
}

export interface Area {
  key: AreaKey;
  label: string;
  /** Questions covered, as [first, last] indexes. */
  range: [number, number];
  meaning: string;
  strong: string;
  growing: string;
  tender: string;
  verse: Verse;
  catechism: string;
}

export const AREAS: Area[] = [
  {
    key: "eucharist",
    label: "Eucharistic Life",
    range: [0, 6],
    meaning:
      "The Church calls the Eucharist the source and summit of the Christian life. Everything else in this guide flows from the altar and leads back to it.",
    strong:
      "The Mass already has a real place in your life. The invitation now is depth: to arrive recollected, to offer your own week with the bread and wine, and to let your thanksgiving last beyond the final hymn.",
    growing:
      "You know where the treasure is, and you come to it. Consistency is the next grace to ask for: the same Mass, protected on the calendar, prepared for the night before.",
    tender:
      "This is the best place to begin, because here you do the least and Christ does the most. You do not need to feel ready. Come, sit near the back if you like, and let yourself be welcomed home.",
    verse: {
      text: "He that eateth my flesh, and drinketh my blood, hath everlasting life: and I will raise him up in the last day.",
      ref: "John 6:55 (6:54 in newer Bibles)",
    },
    catechism: "CCC 1322-1419",
  },
  {
    key: "prayer",
    label: "Prayer Life",
    range: [7, 13],
    meaning:
      "Prayer is a living relationship with the Father, through Jesus, in the Holy Spirit. It is less about finding the right words than about being faithful to Someone who is waiting.",
    strong:
      "Prayer is a habit for you, and habits of prayer are won over years. Guard against routine by adding silence: a few minutes in which you ask for nothing and simply remain with God.",
    growing:
      "You pray, and you would like to pray more steadily. Almost always the missing piece is a fixed time and place. Ten minutes at the same hour will carry you further than an hour now and then.",
    tender:
      "Start smaller than you think you should. One honest Our Father on waking is real prayer. When the disciples did not know how to pray they simply asked, and you can ask too.",
    verse: { text: "Lord, teach us to pray, as John also taught his disciples.", ref: "Luke 11:1" },
    catechism: "CCC 2558-2758",
  },
  {
    key: "formation",
    label: "Formation & Conversion",
    range: [14, 19],
    meaning:
      "We cannot love someone we do not know. Formation joins two things: learning what God has revealed, and letting that truth change us, above all through the sacrament of Penance.",
    strong:
      "You know your faith and you let it question you. Now pass it on: explaining a truth to a child, a friend or a parish group is one of the surest ways to understand it yourself.",
    growing:
      "You have good foundations. Regular Confession and a little steady reading will turn what you know about the faith into something you live by.",
    tender:
      "Many Catholics were never taught their faith in depth, and that is not a reason for shame. Begin with one sacrament at a time. If it has been years since your last Confession, the priest will gladly help you through it.",
    verse: { text: "And you shall know the truth, and the truth shall make you free.", ref: "John 8:32" },
    catechism: "CCC 1420-1498",
  },
  {
    key: "devotion",
    label: "Devotion & the Saints",
    range: [20, 25],
    meaning:
      "Devotions carry the liturgy into the kitchen, the car and the sickroom. Our Lady and the saints are family: they pray for us, and their lives show us that holiness is possible.",
    strong:
      "Your faith has color, seasons and friends in heaven. Keep every devotion pointed toward Christ and the Mass, and share one of them with someone younger than you.",
    growing:
      "You have some devotions you love. Choose one and go deep with it for a season instead of collecting many. A single decade prayed well is worth more than a full Rosary rushed.",
    tender:
      "You may simply never have been introduced. Pick one saint whose story moves you, put a crucifix where you will see it each day, and let the rest come in its own time.",
    verse: {
      text: "My soul doth magnify the Lord. And my spirit hath rejoiced in God my Saviour.",
      ref: "Luke 1:46-47",
    },
    catechism: "CCC 946-975, 1667-1679",
  },
  {
    key: "witness",
    label: "Christian Witness",
    range: [26, 29],
    meaning:
      "Every baptized person is sent. Most of us are sent not to distant countries but to a family, a workplace and a street, where our patience and honesty may be the first Gospel someone reads.",
    strong:
      "People can see what you believe. Protect the root of it: charity that is not fed by prayer slowly becomes mere activity, and tired activity becomes resentment.",
    growing:
      "You try to live what you believe, and it costs you something. Choose one concrete work of mercy and make it regular, so that generosity stops depending on your mood.",
    tender:
      "Witness begins at home, and it begins quietly. One apology, one hour given to someone lonely, one honest answer about why you still pray: God does a great deal with little.",
    verse: {
      text: "So let your light shine before men, that they may see your good works, and glorify your Father who is in heaven.",
      ref: "Matthew 5:16",
    },
    catechism: "CCC 897-913, 2447",
  },
];

export interface LevelLetter {
  /** Lowest score, in percent, that receives this letter. */
  min: number;
  letter: string[];
  verse: Verse;
  quote: { text: string; by: string };
}

/** Highest first. The boundaries match resultLevels in quizQuestions.ts. */
export const LEVEL_LETTERS: LevelLetter[] = [
  {
    min: 90,
    letter: [
      "Your answers describe a faith that is practiced, not only professed. Someone taught you to pray, or you fought to learn, and God has been faithful to that beginning.",
      "The saints warn that this is a delicate place to stand. The more we receive, the more we depend on grace, and the more others depend on us. So read these pages with two questions in mind: where is God asking for more love rather than more activity, and who in your life is waiting for you to share what you have been given?",
    ],
    verse: {
      text: "I am the vine; you the branches: he that abideth in me, and I in him, the same beareth much fruit: for without me you can do nothing.",
      ref: "John 15:5",
    },
    quote: { text: "The glory of God is man fully alive.", by: "St. Irenaeus of Lyons (CCC 294)" },
  },
  {
    min: 75,
    letter: [
      "You have built something solid. The sacraments, prayer and the life of the Church are not strangers to you, and your answers show the marks of real commitment.",
      "What usually separates a good Catholic life from a deeply joyful one is not a long list of new practices. It is giving more of the heart to the ones already there. This guide points to the one or two areas where a small change would bear the most fruit.",
    ],
    verse: {
      text: "I press towards the mark, to the prize of the supernal vocation of God in Christ Jesus.",
      ref: "Philippians 3:14",
    },
    quote: {
      text: "For me, prayer is a surge of the heart; it is a simple look turned toward heaven.",
      by: "St. Thérèse of Lisieux (CCC 2558)",
    },
  },
  {
    min: 60,
    letter: [
      "You are on the road, and you have been walking it for some time. There is real faith in your answers, along with a few places where life has crowded it out. Most Catholics would recognize themselves here.",
      "Do not try to repair everything at once. Choose the first step in this guide, keep it for a month, and only then add the second. Grace builds patiently, and so may you.",
    ],
    verse: {
      text: "Being confident of this very thing, that he, who hath begun a good work in you, will perfect it unto the day of Christ Jesus.",
      ref: "Philippians 1:6",
    },
    quote: {
      text: "Contemplative prayer in my opinion is nothing else than a close sharing between friends.",
      by: "St. Teresa of Ávila (CCC 2709)",
    },
  },
  {
    min: 40,
    letter: [
      "Something in you is still looking, or you would not have answered thirty honest questions about your soul. That desire is not something you produced by yourself. The Church has always taught that when we seek God, it is because he sought us first.",
      "You already have more than you may think: a memory of prayer, a parish nearby, a few habits that survived. This guide will help you gather them and begin again, one step at a time.",
    ],
    verse: {
      text: "You shall seek me, and shall find me: when you shall seek me with all your heart.",
      ref: "Jeremiah 29:13",
    },
    quote: {
      text: "Our heart is restless until it rests in you.",
      by: "St. Augustine, Confessions I, 1 (CCC 30)",
    },
  },
  {
    min: 20,
    letter: [
      "Perhaps life pulled you away gradually, or perhaps someone in the Church hurt or disappointed you. Whatever the road was, you took the time to look back toward home, and that matters more than any score.",
      "In the parable of the prodigal son, the father does not wait at the door with a list of questions. He sees his child from far away, and he runs. Read this guide slowly. You are not behind; you are expected.",
    ],
    verse: {
      text: "And when he was yet a great way off, his father saw him, and was moved with compassion.",
      ref: "Luke 15:20",
    },
    quote: {
      text: "Late have I loved you, O Beauty ever ancient, ever new, late have I loved you!",
      by: "St. Augustine, Confessions X, 27",
    },
  },
  {
    min: 0,
    letter: [
      "Welcome. You may be new to all of this, or returning after so long that it feels new. Either way you are in good company: fishermen, tax collectors and skeptics were among the first to follow Jesus, and none of them started out knowing the way.",
      "Nothing in this guide is a test you have to pass. Begin with the short prayers, sit in on a Sunday Mass without pressure, and speak with a priest when you are ready. God is not in a hurry, and he is very glad you are here.",
    ],
    verse: { text: "Come to me all you that labor and are burdened, and I will refresh you.", ref: "Matthew 11:28" },
    quote: {
      text: "Our heart is restless until it rests in you.",
      by: "St. Augustine, Confessions I, 1 (CCC 30)",
    },
  },
];

export type SaintId =
  | "tarcisius" | "eymard" | "pius-x" | "benedict" | "teresa-avila" | "therese" | "montfort" | "monica" | "ignatius"
  | "thomas" | "vianney" | "augustine" | "joseph" | "juan-diego" | "carlo" | "teresa-calcutta" | "thomas-more" | "xavier";

export interface QuestionStep {
  /** The practice in a few words. */
  topic: string;
  /** For answers with room to grow. */
  start: string;
  /** For answers that are already strong. */
  deepen: string;
  saint: SaintId;
}

/** One entry per quiz question, in order. */
export const STEPS: QuestionStep[] = [
  { topic: "Sunday Mass", start: "Choose one Sunday Mass time, put it on your calendar, and keep it for the next four weeks.", deepen: "Read the Sunday Gospel on Saturday night and carry one line of it into Mass.", saint: "tarcisius" },
  { topic: "Preparing for Mass", start: "Arrive ten minutes early this Sunday. Name one thing you are bringing to God.", deepen: "Before Mass begins, choose one person to offer it for.", saint: "eymard" },
  { topic: "Taking part in the liturgy", start: "Put the phone away and answer every response aloud, even softly.", deepen: "Follow the Eucharistic Prayer word by word and unite your own week to it.", saint: "benedict" },
  { topic: "Holy Communion", start: "Speak with a priest or go to Confession so that you can receive Communion in peace.", deepen: "Stay five minutes after Mass in thanksgiving, without a book and without hurry.", saint: "pius-x" },
  { topic: "Holy days of obligation", start: "Look up the next holy day in your diocese and plan now how you will get to Mass.", deepen: "Mark each holy day at home with a special meal, a candle or the prayer of the feast.", saint: "benedict" },
  { topic: "Serving in the parish", start: "Ask your parish office where help is needed. Offer one hour a month.", deepen: "Invite someone who has never served to join you.", saint: "tarcisius" },
  { topic: "Eucharistic Adoration", start: "Visit a church this week and spend fifteen quiet minutes before the tabernacle.", deepen: "Commit to a regular hour, or bring a friend to yours.", saint: "eymard" },
  { topic: "Daily prayer", start: "Pray one Our Father before you touch your phone each morning.", deepen: "Add ten minutes of silent prayer to the prayers you already say.", saint: "teresa-avila" },
  { topic: "A fixed time for God", start: "Pick a chair and a time. Give God ten minutes there every day this week.", deepen: "Keep your time even on dry days, and write one line about it afterward.", saint: "teresa-avila" },
  { topic: "The Rosary", start: "Pray a single decade a day, slowly, for one intention.", deepen: "Pray the Rosary with the Gospel passage of each mystery open before you.", saint: "montfort" },
  { topic: "The Angelus and traditional prayers", start: "Set a noon alarm and pray the Angelus. The full text is in your guide.", deepen: "Learn one new traditional prayer by heart this month.", saint: "therese" },
  { topic: "Gratitude and grace at meals", start: "Say grace at one meal every day, including when you eat alone.", deepen: "At dinner, let each person name one gift from the day.", saint: "therese" },
  { topic: "Praying for others", start: "Write down three names and pray for them every night.", deepen: "Tell someone you are praying for them, and ask how it is going.", saint: "monica" },
  { topic: "Bringing decisions to God", start: "Before your next decision, stop, ask the Holy Spirit for light, and wait a day.", deepen: "End each day with the Examen and notice where God was leading.", saint: "ignatius" },
  { topic: "Knowing the sacraments", start: "Read the sacraments chapter in your guide, one sacrament a day for a week.", deepen: "Learn the date of your Baptism and celebrate it every year.", saint: "thomas" },
  { topic: "Confession", start: "Find your parish Confession times and choose a date this month. Your guide walks you through it.", deepen: "Go monthly, and ask the priest for counsel about one recurring fault.", saint: "vianney" },
  { topic: "Reading the Catechism", start: "Read one page of the Catechism on a question you have always had.", deepen: "Read a few paragraphs a day, beginning with Part Four, on prayer.", saint: "thomas" },
  { topic: "Learning with others", start: "Ask your parish about a Bible study or adult formation group, and attend once.", deepen: "Offer to help lead a session, or begin a small group at home.", saint: "augustine" },
  { topic: "The Eucharist and Penance together", start: "Read John 6 and Luke 15 this week, one before Mass and one before Confession.", deepen: "Explain to someone, in your own words, why these two sacraments belong together.", saint: "vianney" },
  { topic: "Living in God's grace", start: "Name one situation that usually leads you to sin, and change one thing about it.", deepen: "Practice a small sacrifice every Friday for growth in a single virtue.", saint: "augustine" },
  { topic: "Novenas", start: "Pray a nine-day novena for one intention that matters to you.", deepen: "Pray your next novena entirely for someone else.", saint: "joseph" },
  { topic: "Our Lady", start: "Say one Hail Mary each night and entrust the next day to Mary.", deepen: "Read about consecration to Jesus through Mary and consider preparing for it.", saint: "juan-diego" },
  { topic: "The liturgical year", start: "Find out which season the Church is in today and what its color means.", deepen: "Let the season shape your home: what is on the table, what you give up, what you sing.", saint: "benedict" },
  { topic: "Friendship with the saints", start: "Read about the patron chosen for you in this guide and ask for their prayers daily.", deepen: "Read one full biography or, better, something the saint wrote.", saint: "joseph" },
  { topic: "Sacramentals at home", start: "Hang a crucifix where your family gathers and make the Sign of the Cross when you pass it.", deepen: "Ask a priest to bless your home, and keep holy water by the door.", saint: "benedict" },
  { topic: "What you read and watch", start: "Replace fifteen minutes of scrolling each day with the Gospel of the day.", deepen: "Choose one solid Catholic book this month in place of many short videos.", saint: "carlo" },
  { topic: "Giving time and treasure", start: "Choose an amount, however small, and give it regularly to your parish or the poor.", deepen: "Give something you will actually miss, and tell no one.", saint: "teresa-calcutta" },
  { topic: "Faith at work and at home", start: "Choose one relationship and practice one virtue there for a week: patience, honesty or kindness.", deepen: "Ask someone who knows you well where your faith does not yet show.", saint: "thomas-more" },
  { topic: "Sharing the faith", start: "Invite one person to something simple: Mass, a parish dinner or a conversation.", deepen: "Stay close to one person who is searching, and pray for them by name.", saint: "xavier" },
  { topic: "Steady spiritual growth", start: "Fill in the Rule of Life at the end of your guide and review it in thirty days.", deepen: "Look for a spiritual director, or plan a day of retreat this year.", saint: "ignatius" },
];

export interface Saint {
  name: string;
  title: string;
  dates: string;
  feast: string;
  story: string;
  lesson: string;
  prayer: string;
}

export const SAINTS: Record<SaintId, Saint> = {
  tarcisius: {
    name: "St. Tarcisius", title: "Martyr of the Eucharist", dates: "3rd century", feast: "August 15",
    story: "Tarcisius lived in Rome while Christians were being persecuted. Tradition remembers him carrying the Eucharist when a crowd tried to make him show what he held. He refused, and died of the blows. Pope St. Damasus honored his courage in verses written for his tomb. He is the patron of altar servers.",
    lesson: "He protected the Eucharist with his life. You are asked only for your Sunday, your attention and your reverence.",
    prayer: "St. Tarcisius, you held the Body of Christ closer than your own life. Teach me to come to the altar with reverence and never to treat as ordinary what you died to protect. Amen.",
  },
  eymard: {
    name: "St. Peter Julian Eymard", title: "Apostle of the Eucharist", dates: "1811-1868", feast: "August 2",
    story: "Born in La Mure, France, Peter Julian became a priest in spite of poor health and his father's early resistance. In 1856 he founded the Congregation of the Blessed Sacrament in Paris, devoted to adoration and to preparing adults for their First Communion. He was canonized in 1962.",
    lesson: "He believed that time spent before the Blessed Sacrament is where a Christian learns how to love.",
    prayer: "St. Peter Julian, you found your whole joy before the Blessed Sacrament. Draw me into that silence, where I am seen, known and loved. Amen.",
  },
  "pius-x": {
    name: "St. Pius X", title: "Pope of the Eucharist", dates: "1835-1914", feast: "August 21",
    story: "Giuseppe Sarto was the son of a village postman and seamstress in northern Italy. As Pope he encouraged Catholics to receive Communion often, even daily, and in 1910 he opened First Communion to children from about the age of reason. He lived simply all his life and was canonized in 1954.",
    lesson: "Communion is not a prize for the perfect. It is food for those who are on the way.",
    prayer: "St. Pius X, you brought the little ones to the table of the Lord. Help me to prepare my heart well, and to come to him often. Amen.",
  },
  benedict: {
    name: "St. Benedict of Nursia", title: "Father of Western Monasticism", dates: "c. 480-547", feast: "July 11",
    story: "Benedict left his studies in Rome to seek God in a cave at Subiaco. Others followed him, and at Monte Cassino he wrote a Rule that balanced prayer, work and rest. It formed monasteries across Europe for centuries. St. Paul VI named him a patron of Europe in 1964.",
    lesson: "Holiness needs a rhythm. An ordinary day, ordered toward God, becomes a kind of liturgy.",
    prayer: "St. Benedict, you taught your sons to prefer nothing to the love of Christ. Bring order to my hours and peace to my home. Amen.",
  },
  "teresa-avila": {
    name: "St. Teresa of Ávila", title: "Doctor of Prayer", dates: "1515-1582", feast: "October 15",
    story: "Teresa entered a Carmelite convent in Ávila at about twenty, and for many years she struggled to pray. A deeper conversion near the age of forty changed her. She went on to found reformed convents across Spain and to write some of the greatest books on prayer. In 1970 she became one of the first two women named Doctors of the Church.",
    lesson: "She knew distraction and dryness from the inside. Her advice was simple: do not give up prayer.",
    prayer: "St. Teresa, you persevered when prayer felt empty. Give me the courage to stay, and the simplicity to speak with Jesus as a friend. Amen.",
  },
  therese: {
    name: "St. Thérèse of Lisieux", title: "Doctor of the Little Way", dates: "1873-1897", feast: "October 1",
    story: "Thérèse entered the Carmel of Lisieux at fifteen and died there of tuberculosis at twenty-four, almost unknown. Her autobiography, Story of a Soul, then travelled the world. She is a patron of the missions, though she never left her convent, and St. John Paul II named her a Doctor of the Church in 1997.",
    lesson: "Small things done with great love are never small to God. A smile and a short prayer can be holy.",
    prayer: "St. Thérèse, teach me your little way: to trust like a child, to love in hidden things, and to begin again without discouragement. Amen.",
  },
  montfort: {
    name: "St. Louis de Montfort", title: "Apostle of Jesus through Mary", dates: "1673-1716", feast: "April 28",
    story: "Louis walked the roads of western France preaching parish missions to the poor. He taught people to pray the Rosary and to give themselves to Jesus through Mary. His manuscript on True Devotion lay forgotten until 1842. It later shaped St. John Paul II, whose motto, Totus Tuus, echoes it.",
    lesson: "Mary never keeps us for herself. She always leads us to her Son.",
    prayer: "St. Louis, you found in Mary a sure path to Jesus. Teach me to pray the Rosary with love, and to belong wholly to Christ. Amen.",
  },
  monica: {
    name: "St. Monica", title: "Mother of Perseverance", dates: "c. 331-387", feast: "August 27",
    story: "Monica lived in North Africa with a difficult husband and a brilliant, wandering son. She prayed and wept for that son for many years, following him as far as Milan. There she saw Augustine baptized at Easter in 387. She died later that year, at peace.",
    lesson: "No prayer for someone you love is wasted, even when you see nothing change.",
    prayer: "St. Monica, you did not stop praying for the ones you loved. Take my own list of names to the Lord, and keep me from losing heart. Amen.",
  },
  ignatius: {
    name: "St. Ignatius of Loyola", title: "Master of Discernment", dates: "1491-1556", feast: "July 31",
    story: "A cannonball ended Ignatius's life as a soldier in 1521. Recovering in bed, he read about Christ and the saints and began to notice which thoughts left him at peace and which left him empty. From that came the Spiritual Exercises. In 1540 the Pope approved his new order, the Society of Jesus.",
    lesson: "God speaks in the movements of the heart. We learn his voice by stopping each day to listen.",
    prayer: "St. Ignatius, teach me to seek God in all things, to choose what leads to him, and to do everything for his greater glory. Amen.",
  },
  thomas: {
    name: "St. Thomas Aquinas", title: "Angelic Doctor", dates: "1225-1274", feast: "January 28",
    story: "Thomas's noble family held him for about a year to stop him from joining the Dominicans. He joined anyway. A quiet student whom classmates nicknamed the Dumb Ox, he became the great teacher of faith and reason. He wrote the Summa Theologiae and hymns to the Eucharist that are still sung today.",
    lesson: "Honest questions are not the enemy of faith. Brought to God, they become a way of loving him with the mind.",
    prayer: "St. Thomas, you knelt before you studied. Ask for me a mind that loves the truth and a heart humble enough to receive it. Amen.",
  },
  vianney: {
    name: "St. John Vianney", title: "Curé of Ars", dates: "1786-1859", feast: "August 4",
    story: "John struggled so badly with Latin that he was nearly refused ordination. Sent to the small village of Ars, he prayed, fasted and heard confessions, often for more than twelve hours a day. Pilgrims came from all over France to be reconciled. He is the patron of parish priests.",
    lesson: "He spent his life in a confessional because he knew how much God longs to forgive.",
    prayer: "St. John Vianney, you spent your days welcoming sinners. Take away my fear of Confession, and lead me to the mercy that is waiting there. Amen.",
  },
  augustine: {
    name: "St. Augustine of Hippo", title: "Doctor of Grace", dates: "354-430", feast: "August 28",
    story: "Gifted and restless, Augustine looked for happiness in ambition, pleasure and one philosophy after another. In a garden in Milan he opened St. Paul's letters and his resistance broke. Baptized by St. Ambrose in 387, he became bishop of Hippo and wrote the Confessions, a long prayer of gratitude to the God who had never stopped pursuing him.",
    lesson: "Your past is not an obstacle to God. He can turn even that into praise.",
    prayer: "St. Augustine, you know what it is to search in the wrong places. Pray that my restless heart may finally come to rest in God. Amen.",
  },
  joseph: {
    name: "St. Joseph", title: "Patron of the Universal Church", dates: "1st century", feast: "March 19 and May 1",
    story: "The Gospels do not record a single word from Joseph. They tell us that he was a just man and that when God spoke, he got up and did it. He protected Mary, taught Jesus a trade, and trusted when he could not see. Blessed Pius IX declared him patron of the whole Church in 1870.",
    lesson: "Quiet fidelity is a form of greatness. Much of holiness is simply doing the next right thing.",
    prayer: "St. Joseph, guardian of the Redeemer, watch over my home and my work. Teach me to listen in silence and to obey with courage. Amen.",
  },
  "juan-diego": {
    name: "St. Juan Diego", title: "Messenger of Our Lady of Guadalupe", dates: "1474-1548", feast: "December 9",
    story: "In December 1531, on the hill of Tepeyac near Mexico City, Our Lady spoke tenderly to this indigenous convert in his own language. When the bishop asked for a sign, Juan Diego opened his cloak full of roses, and her image was found on the cloth. St. John Paul II canonized him in 2002.",
    lesson: "Mary chose someone who thought himself too small for the task. She has not changed.",
    prayer: "St. Juan Diego, you trusted the Mother who called you her little son. Teach me to run to her in every need, and to carry her roses to others. Amen.",
  },
  carlo: {
    name: "St. Carlo Acutis", title: "Witness for the Digital Age", dates: "1991-2006", feast: "October 12",
    story: "Carlo was a teenager in Milan who loved video games, animals, friends and daily Mass. He used his gift for computers to build an online exhibition of Eucharistic miracles. He died of leukemia at fifteen, offering his suffering for the Pope and the Church. Pope Leo XIV canonized him on September 7, 2025.",
    lesson: "The screen in your hand can scatter your soul or serve the Gospel. You choose which.",
    prayer: "St. Carlo, you kept Jesus at the center of an ordinary young life. Help me to use technology with freedom and to stay close to the Eucharist. Amen.",
  },
  "teresa-calcutta": {
    name: "St. Teresa of Calcutta", title: "Servant of the Poorest", dates: "1910-1997", feast: "September 5",
    story: "Born in Skopje, Teresa taught in Calcutta until 1946, when she sensed a call to serve the poorest in the streets. In 1950 her Missionaries of Charity were approved. For decades she cared for the dying while enduring a deep interior darkness, and she remained faithful. She was canonized in 2016.",
    lesson: "She served Jesus in the person in front of her. That person is within your reach today.",
    prayer: "St. Teresa, you recognized Jesus in the forgotten. Open my eyes to the one who needs me, and let me serve with joy. Amen.",
  },
  "thomas-more": {
    name: "St. Thomas More", title: "Patron of Statesmen", dates: "1478-1535", feast: "June 22",
    story: "A lawyer, scholar and devoted father, More rose to become Lord Chancellor of England. When Henry VIII claimed authority over the Church, More would not swear against his conscience. He lost his office, his freedom and finally his life, and he kept his good humor to the end.",
    lesson: "Integrity at work and tenderness at home belong to the same holiness.",
    prayer: "St. Thomas More, you served your family and your country well, and God first. Give me honesty in my work and courage when it costs me. Amen.",
  },
  xavier: {
    name: "St. Francis Xavier", title: "Patron of the Missions", dates: "1506-1552", feast: "December 3",
    story: "Francis was an ambitious student in Paris until his roommate, Ignatius of Loyola, helped him to see what his life was for. He became one of the first Jesuits and carried the Gospel to India, Southeast Asia and Japan. He died on an island within sight of China, still hoping to go further.",
    lesson: "His mission began with a friend who cared enough to speak. You could be that friend.",
    prayer: "St. Francis Xavier, you crossed oceans to speak of Christ. Give me the courage to cross the room. Amen.",
  },
};

export interface PlanDay {
  title: string;
  action: string;
  minutes: string;
}

/** Seven days per area, Sunday first. The guide uses the reader's four areas with most room to grow. */
export const PLANS: Record<AreaKey, { theme: string; days: PlanDay[] }> = {
  eucharist: {
    theme: "Return to the altar",
    days: [
      { title: "Come early", action: "Arrive ten minutes before Mass and offer it for one person.", minutes: "1 hr" },
      { title: "Read John 6", action: "Read John 6:48-59 slowly. Underline the phrase that stops you.", minutes: "10 min" },
      { title: "Learn the Mass", action: "Read the walk through the Mass in your guide.", minutes: "15 min" },
      { title: "Spiritual communion", action: "Pray the Act of Spiritual Communion at midday.", minutes: "3 min" },
      { title: "Visit him", action: "Stop at a church and sit near the tabernacle in silence.", minutes: "15 min" },
      { title: "Give something up", action: "Offer a small sacrifice in union with Christ's Passion.", minutes: "All day" },
      { title: "Prepare", action: "Read tomorrow's Gospel and lay out what you need for Mass.", minutes: "10 min" },
    ],
  },
  prayer: {
    theme: "Learn to be with God",
    days: [
      { title: "Choose your place", action: "Pick a chair, a time and a crucifix or icon. Pray there for five minutes.", minutes: "5 min" },
      { title: "Morning offering", action: "Pray the Morning Offering before you look at a screen.", minutes: "2 min" },
      { title: "Pray a psalm", action: "Read Psalm 23 aloud (22 in older Bibles). Repeat one line all day.", minutes: "5 min" },
      { title: "Lectio Divina", action: "Pray with Luke 11:1-13 using the four steps in your guide.", minutes: "15 min" },
      { title: "One decade", action: "Pray one decade of the Rosary for someone you find difficult.", minutes: "5 min" },
      { title: "The Examen", action: "End the day with the five steps of the Examen.", minutes: "10 min" },
      { title: "Silence", action: "Sit with God without words. When you wander, return gently.", minutes: "10 min" },
    ],
  },
  formation: {
    theme: "Know the One you love",
    days: [
      { title: "Listen for one thing", action: "Take home one sentence from the homily and write it down.", minutes: "5 min" },
      { title: "Pray the Creed", action: "Pray the Apostles' Creed line by line, pausing after each.", minutes: "10 min" },
      { title: "Your Baptism", action: "Find the date of your Baptism, then renew its promises in prayer.", minutes: "10 min" },
      { title: "Luke 15", action: "Read the prodigal son. Where are you in the story today?", minutes: "10 min" },
      { title: "Examine your heart", action: "Use the examination of conscience in your guide.", minutes: "15 min" },
      { title: "Ask a question", action: "Look up one question you have about the faith in the Catechism.", minutes: "15 min" },
      { title: "Be reconciled", action: "Go to Confession, or choose the date and write it down.", minutes: "30 min" },
    ],
  },
  devotion: {
    theme: "Make friends in heaven",
    days: [
      { title: "Meet your patron", action: "Reread the story of your patron saint and pray the prayer.", minutes: "5 min" },
      { title: "Bless your home", action: "Place a crucifix or holy image where everyone will see it.", minutes: "10 min" },
      { title: "The Angelus", action: "Pray the Angelus at noon, wherever you are.", minutes: "3 min" },
      { title: "Ask St. Joseph", action: "Entrust your work and your family to St. Joseph.", minutes: "5 min" },
      { title: "Light mysteries", action: "Pray the Luminous Mysteries, or one decade of them.", minutes: "20 min" },
      { title: "Way of the Cross", action: "Pray the Stations, at church or from a booklet.", minutes: "25 min" },
      { title: "Saturday with Mary", action: "Pray the Memorare and place one worry in Mary's hands.", minutes: "5 min" },
    ],
  },
  witness: {
    theme: "Carry the light",
    days: [
      { title: "Invite", action: "Ask someone to come with you to Mass or to share Sunday lunch.", minutes: "5 min" },
      { title: "Speak well", action: "Go the whole day without complaint or gossip.", minutes: "All day" },
      { title: "Call someone", action: "Call or visit a person who is alone.", minutes: "20 min" },
      { title: "Forgive", action: "Pray for someone who hurt you. Ask for the grace to let it go.", minutes: "10 min" },
      { title: "Give", action: "Give money, food or time to someone in need, quietly.", minutes: "Your choice" },
      { title: "Fast for another", action: "Skip a snack or a treat and offer it for someone far from God.", minutes: "All day" },
      { title: "Say thank you", action: "Write to someone who helped your faith and tell them.", minutes: "10 min" },
    ],
  },
};

export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
