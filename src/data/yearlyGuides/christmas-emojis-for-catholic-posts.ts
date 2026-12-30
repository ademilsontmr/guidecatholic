import type { EmojiGuide } from "../catholicEmojiGuides";

const A = "https://allemojipedia.com";

const guide: EmojiGuide = {
  slug: "christmas-emojis-for-catholic-posts",
  h1: "Christmas Emojis for Catholic Posts: Advent, Nativity, and Epiphany",
  title: "Christmas Emojis for Catholic Posts (Advent to Epiphany) | Guide Catholic",
  description: "Which emojis fit Advent, Christmas, and Epiphany: candle, star, church, and cross — plus the Nativity chapters on Catholic Bible Online.",
  excerpt: "Catholic Christmas emoji choices for Advent, the Nativity, and Epiphany, with the star and the church ahead of the shopping icons.",
  category: "Catholic Living",
  dateLabel: "October 4, 2026",
  readTime: "12 min",
  answer: "In Advent, use a candle and a purple heart, not a pile of gifts. On Christmas, lead with the star, the church, and the cross. The tree can come second. Read the Nativity in Luke 2 and the magi in Matthew 2 on Catholic Bible Online.",
  sections: [
    {
      h2: "Advent is not Christmas morning",
      paragraphs: [
        [
          { t: "text", v: "Advent is waiting. A parish Advent post should look like a wreath, not a sale. Use " },
          { t: "ext", href: `${A}/emoji/candle/`, label: "the candle" },
          { t: "text", v: " and, if you need a color, " },
          { t: "ext", href: `${A}/emoji/purple-heart/`, label: "the purple heart" },
          { t: "text", v: " with the word Advent in the caption. Rose Sunday can use a rose. Wrapped gifts, a party popper, and a countdown of shopping days bury the season the Church is actually keeping." },
        ],
        [
          { t: "text", v: "The prophecy the Church reads toward Christmas is in " },
          { t: "ext", href: "https://catholicbibleonline.com/bible/isaiah/9", label: "Isaiah 9 on Catholic Bible Online" },
          { t: "text", v: ". Link it when your post quotes “a child is born.” Do not drop the line with no chapter." },
        ],
      ],
    },
    {
      h2: "Christmas Day and the twelve days",
      paragraphs: [
        [
          { t: "text", v: "On Christmas, the first emoji should be the " },
          { t: "ext", href: `${A}/emoji/glowing-star/`, label: "glowing star" },
          { t: "text", v: ", the " },
          { t: "ext", href: `${A}/emoji/church/`, label: "church" },
          { t: "text", v: ", or the Latin cross — not the tree. The " },
          { t: "ext", href: `${A}/emoji/baby/`, label: "baby" },
          { t: "text", v: " can sit beside a Nativity line if the caption says Christ, not a generic birth announcement. The " },
          { t: "ext", href: `${A}/emoji/christmas-tree/`, label: "Christmas tree" },
          { t: "text", v: " is fine for a family greeting after the religious mark is there. Allemojipedia’s " },
          { t: "ext", href: `${A}/blog/christmas-emojis-meaning/`, label: "Christmas emoji meanings" },
          { t: "text", v: " and " },
          { t: "ext", href: `${A}/emoji-combos/christmas-combo/`, label: "Christmas combo" },
          { t: "text", v: " show how the seasonal set is usually read online. A Catholic account should still put the Nativity in the sentence." },
        ],
        [
          { t: "text", v: "The birth is " },
          { t: "ext", href: "https://catholicbibleonline.com/bible/luke/2", label: "Luke 2" },
          { t: "text", v: ". The magi are " },
          { t: "ext", href: "https://catholicbibleonline.com/bible/matthew/2", label: "Matthew 2" },
          { t: "text", v: ". Epiphany posts can keep the star and drop the tree. Gifts in Matthew are gold, frankincense, and myrrh. A " },
          { t: "ext", href: `${A}/emoji/wrapped-gift/`, label: "wrapped gift" },
          { t: "text", v: " only fits if you are actually talking about those gifts or about charity, not as a substitute for the Gospel." },
        ],
      ],
    },
    {
      h2: "Snow and sparkle, used lightly",
      paragraphs: [
        [
          { t: "text", v: "A " },
          { t: "ext", href: `${A}/emoji/snowflake/`, label: "snowflake" },
          { t: "text", v: " and " },
          { t: "ext", href: `${A}/emoji/sparkles/`, label: "sparkles" },
          { t: "text", v: " decorate a greeting. They do not say Incarnation. One of them at the end of a line that already names Jesus is enough. The index for any other winter glyph is " },
          { t: "ext", href: `${A}/`, label: "Allemojipedia" },
          { t: "text", v: "." },
        ],
      ],
    },
  ],
  rows: [
    { emoji: "🕯️", name: "Candle", use: "Advent, one week at a time", href: `${A}/emoji/candle/` },
    { emoji: "💜", name: "Purple heart", use: "Advent, with the word Advent", href: `${A}/emoji/purple-heart/` },
    { emoji: "⭐", name: "Glowing star", use: "Christmas and Epiphany", href: `${A}/emoji/glowing-star/` },
    { emoji: "⛪", name: "Church", use: "Christmas Mass", href: `${A}/emoji/church/` },
    { emoji: "🎄", name: "Christmas tree", use: "A family greeting, after the star or cross", href: `${A}/emoji/christmas-tree/` },
    { emoji: "👶", name: "Baby", use: "The Nativity, if the caption names Christ", href: `${A}/emoji/baby/` },
  ],
  faqs: [
    {
      question: "What emoji should an Advent post use?",
      answer: "Use a candle. A purple heart is acceptable if the caption says Advent. Wait on gifts, trees, and party marks until Christmas.",
    },
    {
      question: "What emoji fits Christmas Mass?",
      answer: "Use the star or the church, and the Latin cross. The Christmas tree can follow in a family line. The Mass is not a tree.",
    },
    {
      question: "Where do I read the Nativity?",
      answer: "Luke 2 is the birth at Bethlehem. Matthew 2 is the magi. Both chapters are on Catholic Bible Online. Link the one your post is actually about.",
    },
    {
      question: "Are Christmas tree emojis wrong for Catholics?",
      answer: "No. They are cultural. They become a problem when they replace the star, the church, and the name of Christ in a parish post.",
    },
  ],
};

export default guide;
