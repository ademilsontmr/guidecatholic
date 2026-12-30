import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const MAGI = "https://catholicbibleonline.com/blog/three-wise-men-magi-star-of-bethlehem-guide/";

const guide: LiturgicalFeastGuide = {
  slug: "three-wise-men",
  title: "Three Wise Men and the Star of Bethlehem: A Catholic Guide",
  h1: "The Magi, the Star, and the Gifts: What Catholics Can Say for Sure",
  description: "Who the Magi were, what Matthew 2 actually says, gold, frankincense and myrrh, the names Caspar, Melchior and Balthasar, and the Star of Bethlehem.",
  keywords: "three wise men, magi, star of bethlehem, caspar melchior balthasar, gold frankincense myrrh, epiphany magi, three kings catholic",
  readTime: "12 min",
  datePublished: "2026-11-03",
  crumb: "The Magi",
  category: "Scripture & Tradition",
  lede: "Matthew never calls them kings, never says there were three, and never names them. He says magi came from the East, following a star, and offered gold, frankincense, and myrrh. Everything else — crowns, camels, Caspar, Melchior, Balthasar — is later Christian memory. A Catholic can love the memory and still tell the difference.",
  answer: "The Magi are Gentile seekers in " + `{{${CBO}matthew/2/|Matthew 2}}` + " who find the Child, worship him, and go home another way. The Church reads them as the nations coming to Christ, which is why they belong to Epiphany. Three gifts suggested three visitors; Psalm 72 and Isaiah 60 suggested kings. The traditional names are legend. " + `{{${MAGI}|Catholic Bible Online's guide to the wise men and the Star of Bethlehem}}` + " is the companion chapter-level walkthrough.",
  facts: [
    { label: "Biblical source", value: "Matthew 2 only (not Luke)" },
    { label: "What the text says", value: "Magi, a star, Herod, Bethlehem, three gifts" },
    { label: "What the text does not say", value: "Three men, kings, names, camels, a date" },
    { label: "Liturgical home", value: "Epiphany (in the U.S., Sunday, January 3, 2027)" },
  ],
  timeline: [
    { when: "Matthew 2", what: "The only canonical narrative of the Magi." },
    { when: "Psalm 72 and Isaiah 60", what: "Read by the Church as the nations and kings bringing gifts — the soil of the \"three kings\" title." },
    { when: "Early centuries", what: "Christian art and preaching settle on three visitors because there are three gifts." },
    { when: "Later Western tradition", what: "The names Caspar, Melchior, and Balthasar. Legend, not Scripture." },
    { when: "Sunday, January 3, 2027", what: "Epiphany in most U.S. dioceses. See [[/blog/catholic-christmas-traditions/|Catholic Christmas traditions]]." },
  ],
  sections: [
    {
      id: "what-matthew-says",
      heading: "What Matthew actually says",
      paragraphs: [
        "Read the chapter, not a nativity play. " + `{{${CBO}matthew/2/|Matthew 2 on Catholic Bible Online}}` + " is short. Magi from the East see a star at its rising, come to Jerusalem, trouble Herod, learn from Micah that the Messiah is born in Bethlehem, find the Child with Mary, fall down and worship, offer gifts, and depart another way after a warning in a dream. Joseph then flees to Egypt. That is the Gospel. " + `{{${MAGI}|The Magi and Star guide on Catholic Bible Online}}` + " stays inside that chapter before it talks about later custom.",
        "Luke has shepherds, not magi (" + `{{${CBO}luke/2/|Luke 2}}` + "). A Catholic crib puts both on the table because both Gospels are Scripture, not because they describe the same night in the same room. Shepherds are Israel close by. Magi are the nations from far away.",
      ],
      table: {
        caption: "Scripture, tradition, and legend",
        headers: ["Detail", "Status", "Source"],
        rows: [
          ["Magi from the East, a star, Herod, gifts", "Scripture", `{{${CBO}matthew/2/|Matthew 2}}`],
          ["Three gifts: gold, frankincense, myrrh", "Scripture", "Matthew 2:11"],
          ["They are kings", "Tradition of reading", `{{${CBO}psalms/72/|Psalm 72}}; {{${CBO}isaiah/60/|Isaiah 60}}`],
          ["There were three visitors", "Inference from three gifts", "Early Christian art and preaching"],
          ["Caspar, Melchior, Balthasar", "Legend", "Later Western naming"],
          ["Camels", "Tradition of reading", `{{${CBO}isaiah/60/|Isaiah 60:6}}`],
        ],
      },
    },
    {
      id: "the-gifts",
      heading: "Gold, frankincense, and myrrh",
      paragraphs: [
        "The Church has long preached the three gifts as a confession of who the Child is: gold for a king, frankincense for God, myrrh for one who will be buried. That is homily, and it is good homily. It is not a fourth Gospel. The Magi themselves may have brought the gifts as courtly tribute. God can mean more by a gift than the giver knows.",
        "Frankincense belongs to worship. Myrrh belongs to burial and to healing. Already in Matthew the shadow of Good Friday falls on Epiphany. If your crib has three pretty boxes and no cross anywhere in the house, the gifts have been domesticated.",
      ],
    },
    {
      id: "the-star",
      heading: "The Star of Bethlehem",
      paragraphs: [
        "Matthew says there was a star, that it led them, and that it came to rest over the place where the Child was. He does not give an astronomy lesson. Christians have proposed a conjunction of planets, a comet, a miracle with no leftover in the sky. The Church has never defined the mechanism. A Catholic may find the scholarship interesting. A Catholic may also say: Matthew is telling you that creation points to Christ, and that Gentiles can read the signs well enough to walk.",
        "Balaam's oracle — \"a star shall come forth out of Jacob\" (" + `{{${CBO}numbers/24/|Numbers 24:17}}` + ") — was later read as pointing this way. That is a Christian reading of Israel's Scripture, not a footnote Matthew inserts. Do not turn the star into a horoscope. The Magi leave astrology behind when they kneel.",
      ],
      callout: {
        label: "Epiphany is the point",
        text: "The feast is not \"Star Day.\" It is the manifestation of Christ to the nations. In the United States in 2027 that Sunday is January 3. Chalk the door. Read Matthew 2. See [[/blog/catholic-christmas/|Catholic Christmas]] and [[/blog/nativity-emojis/|Nativity emojis]] if you are writing a greeting and want the Child ahead of the shopping icons.",
      },
    },
    {
      id: "how-to-keep-them",
      heading: "How to keep the Magi without inflating them",
      paragraphs: [
        "Put the figures far from the crib and move them closer through the Twelve Days. Add them on Epiphany. Read " + `{{${CBO}matthew/2/|Matthew 2}}` + " aloud. If you chalk 20 + C + M + B + 27 on the door, tell the family that C, M, and B are both the traditional names and Christus mansionem benedicat — \"May Christ bless this house.\" The blessing is the doctrine; the names are the custom.",
      ],
    },
  ],
  prayer: "Lord Jesus, the Magi saw your star and came. Give us enough light to walk, enough humility to ask directions, and enough joy to kneel. Receive the gifts we actually have — not gold we pretend to own — and send us home another way. Amen.",
  prayerHeading: "A prayer with the Magi",
  related: [
    { href: "/blog/catholic-christmas-traditions/", label: "Catholic Christmas traditions" },
    { href: "/blog/catholic-christmas/", label: "Catholic Christmas: Mass and the octave" },
    { href: "/blog/nativity-emojis/", label: "Nativity emojis" },
    { href: "/blog/biblical-numbers-meanings/", label: "Biblical numbers and their meanings" },
    { href: "/blog/mary-mother-of-god-catholic-dogma/", label: "Mary, Mother of God" },
  ],
  faqs: [
    { question: "Were the three wise men kings?", answer: "Matthew calls them magi, not kings. The Church later read Psalm 72 and Isaiah 60 as kings bringing gifts. The crown is tradition, not the verse." },
    { question: "Were there three of them?", answer: "Matthew lists three gifts. Christian art took that as three visitors. It is a reasonable custom, not a head count from the text." },
    { question: "What were their names?", answer: "Caspar, Melchior, and Balthasar are later Western names. They are not in the Bible. You may use them as legend." },
    { question: "What was the Star of Bethlehem?", answer: "Matthew does not say. The Church has not defined whether it was a miracle, a conjunction, or another sign. The point is that it led Gentiles to Christ." },
    { question: "Do Catholics have to believe the Magi story as history?", answer: "Matthew presents it as an event in Jesus' infancy. Catholics receive the Gospel as true. How the star worked is not defined." },
    { question: "When do we celebrate the Magi?", answer: "At Epiphany. In most of the United States in 2027, that is Sunday, January 3." },
    { question: "Why gold, frankincense, and myrrh?", answer: "Tribute from the East in the story; in preaching, kingship, divinity, and burial. Read Matthew 2:11 first." },
    { question: "Where should I read more?", answer: "Matthew 2 on Catholic Bible Online, and that site's guide to the wise men and the Star of Bethlehem." },
  ],
};

export default guide;
