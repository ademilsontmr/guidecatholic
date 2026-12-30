import type { EmojiGuide } from "../catholicEmojiGuides";

const A = "https://allemojipedia.com";

const guide: EmojiGuide = {
  slug: "easter-emojis-for-catholics",
  h1: "Easter Emojis for Catholics: Resurrection First, Eggs Second",
  title: "Easter Emojis for Catholic Posts | Guide Catholic",
  description: "Which emojis belong on a Catholic Easter post: cross, dove, white heart, and sunrise — and when eggs and rabbits are only the cultural layer.",
  excerpt: "Easter emoji choices that keep the Resurrection first: cross, dove, light, and the Gospel chapters, with eggs only as a second note.",
  category: "Catholic Living",
  dateLabel: "October 4, 2026",
  readTime: "11 min",
  answer: "Lead an Easter post with the Latin cross, the dove, or a white heart, and say that Christ is risen. Eggs and rabbits can follow on a family line. They should not be the only religious mark. Read John 20 and Luke 24 on Catholic Bible Online.",
  sections: [
    {
      h2: "The post has to say risen",
      paragraphs: [
        [
          { t: "text", v: "Easter is the Resurrection, not a pastel theme. Start with " },
          { t: "ext", href: `${A}/emoji/latin-cross/`, label: "the Latin cross" },
          { t: "text", v: ", " },
          { t: "ext", href: `${A}/emoji/dove/`, label: "the dove" },
          { t: "text", v: ", or " },
          { t: "ext", href: `${A}/emoji/white-heart/`, label: "a white heart" },
          { t: "text", v: ", and write “Christ is risen” or “Easter Mass” in the same line. " },
          { t: "ext", href: `${A}/emoji/sunrise/`, label: "Sunrise" },
          { t: "text", v: " fits the morning liturgy. " },
          { t: "ext", href: `${A}/emoji/sparkles/`, label: "Sparkles" },
          { t: "text", v: " are decoration. On Allemojipedia they mean emphasis or celebration, not the empty tomb. Use one, after the sentence is already clear." },
        ],
        [
          { t: "text", v: "The morning at the tomb is " },
          { t: "ext", href: "https://catholicbibleonline.com/bible/john/20", label: "John 20 on Catholic Bible Online" },
          { t: "text", v: ". The road and the table at Emmaus are " },
          { t: "ext", href: "https://catholicbibleonline.com/bible/luke/24", label: "Luke 24" },
          { t: "text", v: ". Paul’s account of the Resurrection is " },
          { t: "ext", href: "https://catholicbibleonline.com/bible/1-corinthians/15", label: "1 Corinthians 15" },
          { t: "text", v: ". Link the chapter you are quoting. A white heart is not a citation." },
        ],
      ],
    },
    {
      h2: "Eggs and rabbits, in their place",
      paragraphs: [
        [
          { t: "text", v: "The " },
          { t: "ext", href: `${A}/emoji/egg/`, label: "egg" },
          { t: "text", v: " and the " },
          { t: "ext", href: `${A}/emoji/rabbit/`, label: "rabbit" },
          { t: "text", v: " are spring culture. A family account can use them after the cross. A parish Mass time should not be only a rabbit. People need the hour and the church emoji more than they need a basket. Copy seasonal characters from " },
          { t: "ext", href: `${A}/`, label: "Allemojipedia" },
          { t: "text", v: " if you want the name beside the glyph before you publish." },
        ],
      ],
    },
    {
      h2: "The Vigil and Easter Week",
      paragraphs: [
        [
          { t: "text", v: "The Easter Vigil is fire and candle in the liturgy. On a phone, the candle emoji is safer than the fire emoji, because fire is read as slang. Use " },
          { t: "ext", href: `${A}/emoji/candle/`, label: "the candle" },
          { t: "text", v: " and the word Vigil. Through the octave, keep the cross in the caption. The feast is eight days, not one breakfast." },
        ],
      ],
    },
  ],
  rows: [
    { emoji: "✝️", name: "Latin cross", use: "The Resurrection post", href: `${A}/emoji/latin-cross/` },
    { emoji: "🕊️", name: "Dove", use: "Peace and the Easter greeting", href: `${A}/emoji/dove/` },
    { emoji: "🤍", name: "White heart", use: "Easter joy, with words", href: `${A}/emoji/white-heart/` },
    { emoji: "🌅", name: "Sunrise", use: "Morning Mass", href: `${A}/emoji/sunrise/` },
    { emoji: "🕯️", name: "Candle", use: "The Vigil", href: `${A}/emoji/candle/` },
    { emoji: "🥚", name: "Egg", use: "A family note, after the cross", href: `${A}/emoji/egg/` },
  ],
  faqs: [
    {
      question: "What emoji should a Catholic Easter post use first?",
      answer: "The Latin cross, the dove, or a white heart, together with the words “Christ is risen” or the Mass time. Do not lead with a rabbit.",
    },
    {
      question: "Are Easter egg emojis acceptable?",
      answer: "Yes, on a family greeting, after the religious line. A parish announcement of Easter Mass should prefer the church, the cross, and the hour.",
    },
    {
      question: "Which Bible chapter is Easter morning?",
      answer: "John 20 tells the empty tomb and Mary Magdalene. Luke 24 includes Emmaus. Both are on Catholic Bible Online. First Corinthians 15 is Paul’s longer witness to the Resurrection.",
    },
    {
      question: "Why avoid the fire emoji at the Vigil?",
      answer: "In ordinary posts, fire means something is impressive or popular. The candle says light without that slang. Write “Easter Vigil” in the caption.",
    },
  ],
};

export default guide;
