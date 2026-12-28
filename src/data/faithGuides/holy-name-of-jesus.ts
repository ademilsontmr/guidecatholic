import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_LITANY = "https://catholicbibleonline.com/blog/litany-of-the-holy-name-of-jesus/";
const CCC_JESUS = "https://www.vatican.va/content/catechism/en/part_one/section_two/chapter_two/article_2/i_jesus.html";
const CCC_PRAYER = "https://www.vatican.va/content/catechism/en/part_four/section_one/chapter_two/article_2.html";
const CCC_NAME = "https://www.vatican.va/content/catechism/en/part_three/section_two/chapter_one/article_2/i_the_name_of_the_lord_is_holy.html";
const GIRM = "https://www.vatican.va/roman_curia/congregations/ccdds/documents/rc_con_ccdds_doc_20030317_ordinamento-messale_en.html";
const LYONS = "https://www.papalencyclicals.net/councils/ecum14.htm";
const ENCHIRIDION = "https://www.vatican.va/roman_curia/tribunals/apost_penit/documents/rc_trib_appen_doc_20020826_enchiridion-indulgentiarum_lt.html";
const VATICAN_NEWS = "https://www.vaticannews.va/de/tagesheiliger/01/03/name-jesu.html";
const CULTURE = "https://www.catholicculture.org/culture/liturgicalyear/calendar/day.cfm?date=2026-01-03";
const DEVOTION = "https://www.newadvent.org/cathen/07421a.htm";
const IHS = "https://www.newadvent.org/cathen/07649a.htm";
const BENEDICT = "https://www.vatican.va/content/benedict-xvi/en/audiences/2011/documents/hf_ben-xvi_aud_20110126.html";
const JOHN_PAUL_II = "https://www.vatican.va/content/john-paul-ii/en/speeches/1997/march/documents/hf_jp-ii_spe_19970315_pellegrini-toscana.html";
const LITANY = "https://www.usccb.org/prayers/litany-holy-name-jesus";
const EPIPHANY_2027 = "https://bible.usccb.org/bible/readings/010327.cfm";

const guide: LiturgicalFeastGuide = {
  slug: "holy-name-of-jesus",
  title: "Holy Name of Jesus: Feast Day, Meaning and Prayers",
  h1: "The Holy Name of Jesus: Its Feast Day, Its Meaning and How to Honor It",
  description:
    "The Holy Name of Jesus is honored on January 3, but not at Mass in 2027. What the name means, why Catholics bow their heads, what IHS stands for and how to pray.",
  keywords:
    "holy name of jesus, feast of the holy name of jesus, what does ihs mean, why do catholics bow at the name of jesus, litany of the holy name of jesus, january month of the holy name, what does the name jesus mean, using jesus name in vain",
  readTime: "9 min",
  datePublished: "2026-12-28",
  crumb: "The Holy Name of Jesus",
  category: "Prayers & Devotions",
  lede:
    "Listen at Mass and you may see the person in front of you dip their head for a second in the middle of a prayer. No bell rang. They heard a name. The habit is small, old and written into the Church's books, and it is a good one to take into a new year.",
  answer:
    "The Holy Name of Jesus is the name the angel gave before the Child was conceived, and it means \"God saves.\" The Church honors it with an optional memorial on January 3. In the United States that day is Epiphany Sunday in 2027, so the memorial is not celebrated at Mass this year. Catholics can still honor the name by bowing their heads, praying it and using it with reverence.",
  facts: [
    { label: "Feast day", value: "January 3, an optional memorial" },
    { label: "In 2027", value: "Not celebrated at Mass in the United States: January 3 is Epiphany Sunday" },
    { label: "Meaning of the name", value: "God saves" },
    { label: "IHS", value: "A short form of the name of Jesus in Greek" },
  ],
  timelineHeading: "How the devotion grew",
  timeline: [
    { when: "1274", what: "The Second Council of Lyon asks the faithful to bow at the name, especially at Mass." },
    { when: "15th century", what: "St. Bernardine of Siena carries the monogram IHS through the towns of Italy." },
    { when: "1530", what: "Pope Clement VII allows the Franciscans an Office of the Holy Name." },
    { when: "1721", what: "Pope Innocent XIII extends the feast to the whole Church." },
    { when: "2002", what: "The revised Roman Missal restores the January 3 memorial." },
  ],
  sections: [
    {
      id: "meaning",
      heading: "What does the name of Jesus mean?",
      paragraphs: [
        `Nobody in the family picked it. The angel Gabriel told Mary, "thou shalt call his name Jesus" ({{${CBO}luke/1/|Luke 1:31}}). Joseph heard the same command with its reason attached: "For he shall save his people from their sins" ({{${CBO}matthew/1/|Matthew 1:21}}).`,
        `The Catechism explains that Jesus means "God saves" in Hebrew, so the name states at once who he is and what he came to do ({{${CCC_JESUS}|Catechism, no. 430}}). Israel knew that only God can forgive sins. A child whose name announces salvation from sin is therefore no ordinary rescuer. In him, the Son of God made man, God's own name is present (nos. 431 and 432).`,
        `He received the name in public eight days after his birth, at his circumcision ({{${CBO}luke/2/|Luke 2:21}}). That verse closes the Gospel read on January 1, so you hear it on the [[/blog/mary-mother-of-god-prayer-feast-guide/|Solemnity of Mary, the Holy Mother of God]].`,
        `After the Resurrection the apostles preached it openly. Peter told the leaders in Jerusalem that "there is no other name under heaven given to men, whereby we must be saved" ({{${CBO}acts/4/|Acts 4:12}}). St. Paul wrote that God gave him a name above all names, "That in the name of Jesus every knee should bow" ({{${CBO}philippians/2/|Philippians 2:9-10}}).`,
        `This is doctrine about a person, not about a sound. The letters have no power of their own. We honor the name because it calls to mind the one who bears it and all we have received through him ({{${DEVOTION}|Catholic Encyclopedia}}).`,
      ],
    },
    {
      id: "feast-day",
      heading: "When is the feast of the Holy Name of Jesus?",
      paragraphs: [
        `The date is January 3. The rank is an optional memorial, which means a priest may celebrate it on that weekday but does not have to. It is not a holy day of obligation.`,
        `In 2027, January 3 falls on a Sunday, and in the United States that Sunday is the [[/blog/epiphany/|Epiphany of the Lord]], a solemnity ({{${EPIPHANY_2027}|readings for January 3, 2027}}). The Epiphany takes the day, so the Holy Name is left out of the Mass this year. In 2028, January 3 is a Monday and the memorial can be celebrated again.`,
        `The feast has moved and changed. Franciscans received permission for an Office of the Holy Name in 1530, and in 1721 Innocent XIII gave the celebration to the whole Church ({{${VATICAN_NEWS}|Vatican News, in German}}). Catholic Culture's calendar prints 1727 for that extension. Before the reform of the calendar it was kept on January 2. The reform removed it, and the Roman Missal of 2002 brought it back as an optional memorial on January 3 ({{${CULTURE}|Catholic Culture}}).`,
      ],
      callout: {
        label: "January and the Holy Name",
        text: "By custom, the whole month of January is dedicated to the Holy Name of Jesus. This is a pious tradition, not a law. A family can take it up with one short prayer a day.",
      },
    },
    {
      id: "bowing",
      heading: "Why do Catholics bow their heads at the name of Jesus?",
      paragraphs: [
        `Because the Church asks it at Mass. The General Instruction of the Roman Missal says a bow of the head is made when the three Divine Persons are named together "and at the names of Jesus, of the Blessed Virgin Mary, and of the Saint in whose honor Mass is being celebrated" ({{${GIRM}|GIRM, no. 275}}).`,
        `The request is much older than the present Missal. In 1274 the Second Council of Lyon asked that whenever the name is recalled, above all during Mass, each person "should bow the knees of his heart, which he can do even by a bow of his head" ({{${LYONS}|Second Council of Lyon, constitution 25}}). The council took Paul's words about every knee bowing and gave ordinary people a way to obey them without stopping the liturgy.`,
        "The gesture costs nothing, and the Missal asks the same bow at the name of Mary, and you can learn the habit on both names while saying the [[/blog/hail-mary-prayer/|Hail Mary]]. It works in a pew, at a kitchen table during grace, or on a bus while you read the day's Gospel. Children pick it up quickly if they see an adult do it, and then they ask why, which gives you the chance to tell them what the name means.",
      ],
    },
    {
      id: "ihs",
      heading: "What does IHS mean?",
      paragraphs: [
        `You have seen the three letters on altars, vestments and tombstones. IHS is a contraction of the name of Jesus written in Greek, the language of the New Testament ({{${IHS}|Catholic Encyclopedia, IHS}}). Scribes were already shortening the name this way in early manuscripts, as Vatican News notes.`,
        `Later readers forgot the Greek and took the letters for the initials of a Latin phrase, "Jesus Hominum Salvator," Jesus Saviour of Men. The phrase says something true, but it is not where the letters came from.`,
        `St. Bernardine of Siena, a Franciscan preacher who died in 1444, made the monogram famous. He showed it on a painted tablet at the end of his sermons. Some accused him, and he had to answer before Pope Martin V. St. John of Capistrano defended him, and the pope permitted the devotion ({{${DEVOTION}|Catholic Encyclopedia}}). The Jesuits later adopted the letters with a cross and nails.`,
        `St. John Paul II, speaking to pilgrims from Tuscany in 1997, recalled that Bernardine brought the monogram as a sign of peace and that it still stands on Siena's town hall. He read it as a confession of faith in Jesus, true God and true man, the Saviour ({{${JOHN_PAUL_II}|address of March 15, 1997}}).`,
      ],
      table: {
        caption: "Reading the signs and words",
        headers: ["What you see or hear", "What it is", "What you can do"],
        rows: [
          ["IHS on an altar", "The name of Jesus, shortened from Greek", "Say the name quietly as you pass"],
          ["The name during Mass", "A moment the Missal marks", "Bow your head"],
          ["A prayer ending \"through Christ our Lord\"", "The Church praying in his name", "Answer Amen and mean it"],
        ],
      },
    },
    {
      id: "praying-the-name",
      heading: "How can you pray with the Holy Name?",
      paragraphs: [
        `Jesus promised, "if you ask the Father any thing in my name, he will give it you" ({{${CBO}john/16/|John 16:23}}). The Church takes him at his word: her liturgical prayers are offered through our Lord Jesus Christ, and the Catechism places the name at the heart of Christian prayer ({{${CCC_JESUS}|no. 435}}).`,
        `The same number recalls that many Christians have died with the one word "Jesus" on their lips, among them St. Joan of Arc. Benedict XVI said her upbringing was shaped by the spirituality of the Name that St. Bernardine taught and the Franciscans spread ({{${BENEDICT}|general audience, January 26, 2011}}).`,
        `The Catechism also teaches that calling on the name is the simplest way of praying always, and that a humbly attentive heart can repeat it without falling into empty chatter ({{${CCC_PRAYER}|nos. 2666 to 2668}}). Here are ways to begin:`,
      ],
      list: [
        "Say \"Jesus\" once, slowly, when you wake and before you sleep.",
        "Repeat the [[/blog/jesus-prayer-catholic/|Jesus Prayer]] while you walk or wait in a line.",
        `Pray the {{${CBO_LITANY}|Litany of the Holy Name of Jesus on Catholic Bible Online}}, or the {{${LITANY}|text published by the U.S. bishops}}.`,
        "Make the [[/blog/sign-of-the-cross-catholic/|Sign of the Cross]] with attention before a meal or a hard phone call.",
        "Choose one time of day in January when the household says the name together, as part of learning to [[/blog/how-to-pray-as-a-family/|pray as a family]].",
      ],
    },
    {
      id: "litany-indulgence",
      heading: "Does the Litany of the Holy Name carry an indulgence?",
      paragraphs: [
        `Yes, a partial one (a [[/blog/plenary-indulgence-guide/|plenary indulgence]] is a different grant, with its own conditions). The Church's official collection of indulgences grants it to the faithful who devoutly pray an approved litany, and it names the Litany of the Most Holy Name of Jesus first among its examples ({{${ENCHIRIDION}|Enchiridion Indulgentiarum, grant 22}}, in Latin).`,
        `A litany is a prayer of short invocations with a repeated answer. This one calls on Jesus under one title after another and asks him for mercy. One person can lead while the others respond, which suits a family with young children. If you like this form of prayer, the [[/blog/litany-of-the-saints-catholic/|Litany of the Saints]] follows the same pattern.`,
      ],
    },
    {
      id: "in-vain",
      heading: "Is it a sin to use the name of Jesus carelessly?",
      paragraphs: [
        `The second commandment protects God's name, and the Catechism says it forbids the improper use of the names of God, of Jesus Christ, of the Virgin Mary and of the saints ({{${CCC_NAME}|Catechism, no. 2146}}). Using "Jesus" as an exclamation of annoyance is such a use.`,
        `The Catechism treats blasphemy as something graver: words of hatred, reproach or defiance spoken against God, which it calls a grave sin (no. 2148). A word that slips out when you hit your thumb is not the same thing as a deliberate insult. It is still worth correcting, and you can bring it to confession. Our guide to the [[/blog/ten-commandments-catholic/|Ten Commandments]] places this one among the others.`,
        "A practical remedy is to answer the slip with the name said properly. If it escapes you in anger, stop and add, under your breath, \"Jesus, have mercy.\" When you hear someone else use it badly, a silent bow of the head is usually kinder than a lecture.",
        `St. Paul gives the positive rule: "All whatsoever you do in word or in work, do all in the name of the Lord Jesus Christ" ({{${CBO}colossians/3/|Colossians 3:17}}). Washing dishes, writing an email and sitting with a sick parent can all be done that way.`,
      ],
    },
  ],
  prayerHeading: "A short prayer in honor of the Holy Name",
  prayer:
    "Lord Jesus, your name means that God saves. Save us from our sins. Teach our mouths to speak your name with love and never in carelessness or anger. Be the first word of our morning and the last word of our night, and at the hour of our death let us call on you with trust. Bless this new year, and all whom we love. Amen.",
  related: [
    { href: "/blog/jesus-prayer-catholic/", label: "The Jesus Prayer: text and meaning" },
    { href: "/blog/litany-of-the-sacred-heart/", label: "The Litany of the Sacred Heart of Jesus" },
    { href: "/blog/catholic-new-year/", label: "Beginning the new year as a Catholic" },
    { href: "/blog/how-to-pray-intercessory-prayer/", label: "How to pray for others" },
    { href: CBO_LITANY, label: "Litany of the Holy Name of Jesus on Catholic Bible Online" },
    { href: LITANY, label: "Litany of the Holy Name, U.S. Conference of Catholic Bishops" },
  ],
  faqs: [
    {
      question: "What is the feast of the Holy Name of Jesus?",
      answer:
        "It is an optional memorial on January 3 that honors the name given to the Son of God. It is not a holy day of obligation. In the United States it is not celebrated at Mass in 2027, because January 3 is Epiphany Sunday.",
    },
    {
      question: "Which month is dedicated to the Holy Name of Jesus?",
      answer:
        "January. The dedication is a pious custom. It fits the season, since the Gospel of January 1 recalls the day the Child received his name.",
    },
    {
      question: "Does IHS stand for \"Jesus, Saviour of Men\"?",
      answer:
        "Not originally. IHS is a contraction of the name of Jesus in Greek. The Latin reading \"Jesus Hominum Salvator\" arose later.",
    },
    {
      question: "Do I have to bow my head at the name of Jesus?",
      answer:
        "The General Instruction of the Roman Missal, no. 275, calls for a bow of the head at the name of Jesus during Mass. Outside Mass it is a devout habit worth keeping.",
    },
    {
      question: "Is there an indulgence for the Litany of the Holy Name?",
      answer:
        "Yes. The Enchiridion of Indulgences grants a partial indulgence for devoutly praying an approved litany and names the Litany of the Holy Name among them.",
    },
  ],
};

export default guide;
