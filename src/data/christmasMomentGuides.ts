import type { LiturgicalFeastGuide } from "./liturgicalFeastGuides";
import christmasDay from "./yearlyGuides/christmas-day";
import christmasIdeas from "./yearlyGuides/christmas-ideas";
import christmasLights from "./yearlyGuides/christmas-lights";
import christmasGifts from "./yearlyGuides/christmas-gifts";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NATIVITY = "https://catholicbibleonline.com/blog/christmas-nativity-catholic-feast-guide/";
const CBO_DEC25 = "https://catholicbibleonline.com/calendar/december/25/";
const CBO_NATIVITY_2026 = "https://catholicbibleonline.com/blog/christmas-nativity-catholic-feast-guide/";
const USCCB_TREE = "https://www.usccb.org/prayers/blessing-christmas-tree";

export const CHRISTMAS_MOMENT_GUIDES: LiturgicalFeastGuide[] = [
  {
    slug: "christmas-tree",
    title: "Christmas Tree: Catholic Meaning, History & How to Bless It",
    h1: "The Christmas Tree: What the Evergreen Means for Catholics",
    description: "The Catholic meaning of the Christmas tree: paradise plays, the tree of the Cross, when to put it up, the Book of Blessings rite, and what is legend.",
    keywords: "christmas tree, christmas tree catholic, blessing of a christmas tree, christmas tree meaning, when to put up christmas tree catholic, christmas tree pagan, evergreen christmas",
    readTime: "12 min",
    datePublished: "2026-11-03",
    crumb: "Christmas Tree",
    category: "Catholic Living",
    lede: "A fir in the living room is not in the Missal. It is in the Book of Blessings. The Church received a German Christian custom, read it as the tree of paradise and the tree of the Cross, and taught families to light it after a prayer — not before the First Sunday of Advent as if Christmas had already come.",
    answer: "The Christmas tree is a relatively modern Christian custom. The Book of Blessings traces it to medieval mystery plays of the tree of paradise and to the Christmas candle that stood for Christ, the Light of the world. According to that rite, the tree is set up just before Christmas and may remain until Epiphany; its lights are turned on after the blessing. A parent may bless it at home. The order is on the " + `{{${USCCB_TREE}|USCCB page for blessing a Christmas tree}}` + ". For the feast the tree is pointing to, see " + `{{${CBO_NATIVITY}|Catholic Bible Online's Nativity guide}}` + ".",
    facts: [
      { label: "What it is", value: "A devotion, not a sacrament and not a required decoration" },
      { label: "Church's own reading", value: "Paradise tree and Christmas light — Book of Blessings 979" },
      { label: "When to set it up", value: "Custom: just before Christmas, not in October" },
      { label: "When to take it down", value: "Epiphany, or keep the crib until Candlemas (Feb 2)" },
      { label: "Who may bless it", value: "A priest, deacon, or a parent at home" },
    ],
    timeline: [
      { when: "Medieval West", what: "Paradise plays showed Adam, Eve, and a tree hung with fruit. In some places December 24 remembered Adam and Eve." },
      { when: "16th century", what: "Decorated evergreens appear in German homes and guild halls. Strasbourg descriptions date to around 1600." },
      { when: "19th century", what: "The custom travels with German Christians into Britain and the United States." },
      { when: "1982", what: "A Christmas tree is raised in St. Peter's Square — a late, visible sign that the custom had a home in Rome." },
      { when: "Book of Blessings", what: "The Church gives an official order for blessing the tree. Lights after the prayer, not before." },
      { when: "Christmas 2026", what: "Friday, December 25. Bless the tree on the Vigil or on the day. See [[/blog/christmas-day/|Christmas Day]]." },
    ],
    sections: [
      {
        id: "what-the-tree-means",
        heading: "What the tree means — paradise, Cross, and light",
        paragraphs: [
          "Genesis plants two trees in the garden: the tree of life and the tree of the knowledge of good and evil (" + `{{${CBO}genesis/2/|Genesis 2}}` + ", " + `{{${CBO}genesis/3/|Genesis 3}}` + "). Humanity reaches for the second and loses the first. The Church has long preached the Cross as the tree of life restored: the wood on which the new Adam hangs. The Book of Blessings says it in one line of intercession — that this tree of lights may remind us of the tree of glory on which Christ accomplished our salvation.",
          "That is why a Catholic Christmas tree is not a victory over winter, and not a pagan leftover you have to apologize for. It is an evergreen — life when the world looks dead — hung with light because the Light of the world has come (" + `{{${CBO}john/1/|John 1}}` + "). Apples or round ornaments can still hint at the paradise fruit. A star or an angel at the top can hint at Bethlehem. None of that is required. The blessing is enough.",
        ],
        callout: {
          label: "Boniface and Luther are later stories",
          text: "That Saint Boniface chopped down Thor's oak and left a fir, or that Martin Luther invented candles on a tree after a walk in the woods, are pious later tales. Tell them as stories. The documented ground is German Christian homes, medieval paradise plays, and the rite in the Book of Blessings. See also [[/blog/catholic-christmas-traditions/|Catholic Christmas traditions]].",
        },
      },
      {
        id: "when-to-put-it-up",
        heading: "When Catholics put the tree up — and when they take it down",
        paragraphs: [
          "The Book of Blessings is modest: the tree is set up just before Christmas and may remain until the Solemnity of Epiphany. In 2027 that Sunday in the United States is January 3. An older household custom keeps the crib until Candlemas, February 2. Either is Catholic, and our guide to [[/blog/when-do-catholics-take-down-christmas-tree/|when to take down the tree]] compares the dates. Putting the tree up in early November, while the Church is still in Ordinary Time and then in Advent, teaches the house that Christmas is a product launch.",
        ],
        table: {
          caption: "A Catholic timetable for the tree, 2026–27",
          headers: ["When", "What the house looks like", "Why"],
          rows: [
            ["Advent (from November 29)", "Wreath first. The tree can wait, or stand dark.", "Advent is waiting. See [[/blog/advent/|Advent 2026]]."],
            ["Vigil of Christmas, December 24", "Bless the tree. Then light it. Place the Child in the crib.", "The Book of Blessings prefers the Vigil meal or Christmas Day."],
            ["Christmas Day through the octave", "Lights on. The feast has begun.", "[[/blog/christmas-day/|Christmas Day]] is a solemnity, not a morning."],
            ["Epiphany, January 3, 2027 (U.S.)", "A natural day to take the tree down.", "The rite names Epiphany as the usual end."],
            ["Candlemas, February 2, 2027", "Crib may remain until this day.", "Forty days after Christmas; Simeon calls Christ a light."],
          ],
        },
      },
      {
        id: "how-to-bless-the-tree",
        heading: "How to bless a Christmas tree at home",
        paragraphs: [
          "You do not need a priest in the living room. The rite may be led by a parent or another member of the family. Gather at the tree. Make the Sign of the Cross. Read a short Gospel — " + `{{${CBO}luke/2/|Luke 2:1–14}}` + " or " + `{{${CBO}john/1/|John 1:1–14}}` + ". Ask God to bless those who will sit under this tree. Then turn the lights on. The order of the lights after the prayer is part of the rite: the tree does not bless itself by glowing.",
          "The full text used in the United States is on the " + `{{${USCCB_TREE}|USCCB Blessing of a Christmas Tree}}` + " page. Do not treat a printed card as magic. Holy water is a sacramental, a help, not a spell — see [[/blog/holy-water-sacramental/|holy water]] and the [[/blog/catholic-sacramentals-guide/|guide to sacramentals]].",
        ],
        list: [
          "Place the tree where it will not block a fire exit and will not dry against a heater.",
          "If you use a real tree, water it. Devotion is not an excuse for a house fire.",
          "Keep the crib near the tree if you can: wood of the manger, wood of the Cross, wood of the fir.",
          "A plastic tree can be blessed. The Church blesses people and signs, not forestry.",
        ],
      },
      {
        id: "in-church",
        heading: "A tree in church",
        paragraphs: [
          "The Book of Blessings allows a tree in church if it does not interfere with the altar, the ambo, or the liturgical space, and if the decoration is fitting. A tree that outshines the crib, or that turns the sanctuary into a shop window, has already lost. The primary place for the Christmas tree is the home.",
        ],
      },
    ],
    prayer: "Lord our God, we praise you for the light of creation, for the light of Israel, and for Jesus Christ your Son, Emmanuel.\nBless this tree in our house. Let its green in winter speak of life you do not take back, and its lights speak of the Light no darkness can overcome.\nMake this wood a reminder of the tree of the Cross, and of the Child who had no bed but a manger. Amen.",
    prayerHeading: "A prayer at the Christmas tree",
    related: [
      { href: "/blog/christmas-lights/", label: "Christmas lights: Catholic meaning" },
      { href: "/blog/christmas-day/", label: "Christmas Day" },
      { href: "/blog/advent/", label: "Advent" },
      { href: "/blog/catholic-christmas-traditions/", label: "Catholic Christmas traditions" },
      { href: "/blog/holy-water-sacramental/", label: "Holy water" },
    ],
    faqs: [
      { question: "Is the Christmas tree Catholic or pagan?", answer: "The tree Catholics bless is a Christian custom from German lands, read by the Church as the paradise tree and the light of Christ. Claims that it is simply a recycled pagan rite skip the actual history and the Book of Blessings." },
      { question: "When should Catholics put up the Christmas tree?", answer: "The rite says just before Christmas. Many families wait for the Vigil. Putting it up in Advent is a custom some keep with the lights still off. Putting it up in October is the shop's calendar, not the Church's." },
      { question: "When should the tree come down?", answer: "The Book of Blessings names Epiphany. In the U.S. in 2027 that is Sunday, January 3. Keeping the crib until Candlemas, February 2, is an older custom." },
      { question: "Can a layperson bless the Christmas tree?", answer: "Yes. In the home a parent or another family member may lead the blessing, especially at the Vigil meal or on Christmas Day." },
      { question: "Do the lights go on before or after the blessing?", answer: "After. The rite is explicit: the lights of the tree are illuminated after the prayer of blessing." },
      { question: "Did Saint Boniface invent the Christmas tree?", answer: "That story is later legend. Boniface is a real missionary. The fir-for-oak tale is not how the custom is documented." },
      { question: "Can I have a tree and a crib?", answer: "Yes. The crib is the older and more directly biblical sign. The tree is a later companion. Keep the Child where the eye can find him." },
      { question: "Is an artificial tree less Catholic?", answer: "No. The blessing is of the sign and of the household, not of the species of pine." },
    ],
  },
  christmasLights,
  christmasGifts,
  christmasIdeas,
  christmasDay,
];

export function christmasMomentGuideBySlug(slug: string): LiturgicalFeastGuide | undefined {
  return CHRISTMAS_MOMENT_GUIDES.find((guide) => guide.slug === slug);
}
