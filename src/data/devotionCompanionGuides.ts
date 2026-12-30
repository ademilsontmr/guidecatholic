import type { LiturgicalFeastGuide } from "./liturgicalFeastGuides";
import threeWiseMen from "./yearlyGuides/three-wise-men";

const CBO = "https://catholicbibleonline.com/bible/";
const KNOTS = "https://catholicbibleonline.com/blog/novena-our-lady-undoer-knots/";
const TREZENA = "https://catholicbibleonline.com/blog/st-anthony-trezena-prayer-guide-catholic/";
const MAGI = "https://catholicbibleonline.com/blog/three-wise-men-magi-star-of-bethlehem-guide/";

export const DEVOTION_COMPANION_GUIDES: LiturgicalFeastGuide[] = [
  {
    slug: "st-anthony-trezena",
    title: "St. Anthony Trezena: The 13-Day Prayer before June 13",
    h1: "St. Anthony's Trezena: Thirteen Days of Prayer, Not a Lost-and-Found Charm",
    description: "The St. Anthony trezena: thirteen days of Catholic prayer before June 13, who Anthony was, why thirteen days, the poor, and how it differs from a novena.",
    keywords: "st anthony trezena, trezena santo antonio, 13 days st anthony, st anthony of padua novena 13 days, trezena prayer, saint anthony june 13",
    readTime: "11 min",
    datePublished: "2026-11-03",
    crumb: "St. Anthony Trezena",
    category: "Prayers & Devotions",
    lede: "In Portuguese-speaking Catholicism, Anthony of Padua is not only the saint of lost keys. He is Santo Antônio of the poor, of marriages, of the Gospel preached in a hurry — and of the trezena: thirteen days of prayer ending on June 13. English-speaking parishes are learning the custom. It is older and larger than a Facebook plea for missing earbuds.",
    answer: "A trezena is thirteen consecutive days of prayer to Saint Anthony of Padua, usually ending on his feast, June 13. It is a Lusophone Catholic custom, not a second sacrament. You pray, you give to the poor, you look for what you lost — including faith. The daily English guide is on " + `{{${TREZENA}|Catholic Bible Online's St. Anthony Trezena}}` + ". A nine-day novena for lost things, if that is all you need, is the [[/blog/st-anthony-novena-lost-things/|St. Anthony novena for lost things]].",
    facts: [
      { label: "Feast", value: "June 13 (in 2027, a Sunday)" },
      { label: "Trezena window 2027", value: "June 1–13, if you end on the feast" },
      { label: "Who", value: "St. Anthony of Padua (1195–1231), Franciscan priest, Doctor of the Church" },
      { label: "Length", value: "Thirteen days, not nine" },
    ],
    timeline: [
      { when: "1195", what: "Born in Lisbon, Fernando Martins. He takes the name Anthony as a Franciscan." },
      { when: "June 13, 1231", what: "Dies near Padua. Canonized the next year — one of the fastest canonizations in the calendar." },
      { when: "1946", what: "Pius XII names him a Doctor of the Church (Doctor Evangelicus)." },
      { when: "Each June 1–13", what: "Portuguese and Brazilian churches keep the trezena: thirteen days of sermons, prayer, and bread for the poor." },
    ],
    sections: [
      {
        id: "why-thirteen",
        heading: "Why thirteen days, not nine?",
        paragraphs: [
          "A novena is nine days, from the Latin novem, echoing the nine days of prayer before Pentecost (" + `{{${CBO}acts/1/|Acts 1}}` + "). A trezena is simply thirteen — treze in Portuguese — because the feast is June 13. The custom grew in Portugal and Brazil as a parish mission before the feast: a day of preaching for each date on the approach to the 13th. It is popular piety the Church has long blessed. It is not a number with secret power. Thirteen is the date, not a code. For the biblical sense of numbers, see [[/blog/biblical-numbers-meanings/|biblical numbers and their meanings]].",
          "If you cannot pray thirteen days, pray a novena. If you cannot pray nine, pray one Memorare and give bread to someone hungry. Anthony would recognize the third option at once.",
        ],
        callout: {
          label: "Lost things are the least of it",
          text: "Anthony is invoked for lost objects because popular memory attached miracles of recovery to him. The Church honors him first as a preacher of the Gospel and a friend of the poor. A trezena that never mentions the poor is off-center. See [[/blog/saint-anthony-of-padua/|Saint Anthony of Padua]].",
        },
      },
      {
        id: "how-to-pray-a-trezena",
        heading: "How to pray a trezena",
        paragraphs: [
          "Fix thirteen consecutive days. The usual English pattern in 2027 is June 1 through June 13. " + `{{${TREZENA}|Catholic Bible Online's trezena guide}}` + " gives daily themes so you are not repeating one hurried sentence thirteen times. At home, keep it this small:",
        ],
        list: [
          "Light nothing you cannot blow out. A candle is a reminder, not a requirement.",
          "Name the intention: a person, a vice, a lost faith, a lost relative, a lost object.",
          "Pray that day's text. Add an Our Father, Hail Mary, and Glory Be.",
          "On at least one of the thirteen days, give alms. Anthony's bread is a real custom: bread blessed and given to the poor on or around the feast.",
          "If the intention is a missing item, look for it. Grace is not opposed to opening the closet.",
        ],
        table: {
          caption: "Trezena, novena, and a single prayer",
          headers: ["Form", "Length", "Use it when"],
          rows: [
            ["Trezena", "13 days, often June 1–13", "You want the Lusophone custom, or a longer watch before the feast"],
            ["Novena", "9 days, any time", "Lost things, or a shorter stretch. [[/blog/st-anthony-novena-lost-things/|Lost-things novena]]"],
            ["One prayer", "A minute", "You found the keys or you are on a bus. [[/blog/st-anthony-prayer/|St. Anthony prayer]]"],
          ],
        },
      },
      {
        id: "scripture-anthony-preached",
        heading: "The Gospel Anthony actually preached",
        paragraphs: [
          "Keep a chapter open that sounds like him: the sending of the Twelve (" + `{{${CBO}matthew/10/|Matthew 10}}` + "), the lilies and the sparrows (" + `{{${CBO}luke/12/|Luke 12}}` + "), work and daily bread (" + `{{${CBO}matthew/6/|Matthew 6}}` + "). Anthony became a Doctor of the Church for Scripture, not for finding glasses. If you only ask him for objects, you have not yet met him.",
        ],
      },
    ],
    prayer: "Saint Anthony, preacher of the Gospel and friend of the poor, I begin these thirteen days with empty hands. Teach me to look for what is lost in me, not only in the house. Lead me to your poor, and to the Child you hold. Pray for the intention I name, and for the grace to accept the answer. Amen.",
    prayerHeading: "A prayer to begin the trezena",
    related: [
      { href: "/blog/saint-anthony-of-padua/", label: "Saint Anthony of Padua" },
      { href: "/blog/st-anthony-novena-lost-things/", label: "Novena to St. Anthony for lost things" },
      { href: "/blog/st-anthony-prayer/", label: "The St. Anthony prayer" },
      { href: "/blog/how-to-pray-a-novena-guide/", label: "How to pray a novena" },
      { href: "/blog/biblical-numbers-meanings/", label: "Biblical numbers and their meanings" },
    ],
    faqs: [
      { question: "What is a trezena to St. Anthony?", answer: "Thirteen consecutive days of prayer, usually ending on his feast, June 13. It is a Catholic custom from Portugal and Brazil, now prayed in English as well." },
      { question: "Why thirteen days?", answer: "Because the feast is the 13th of June. The number is the date, not a mystical code." },
      { question: "Is a trezena more powerful than a novena?", answer: "No. Length is not voltage. The Mass is still the highest prayer. Thirteen days is a way of staying." },
      { question: "When do I start in 2027?", answer: "If you want to end on the feast, start Tuesday, June 1, 2027, and finish Sunday, June 13." },
      { question: "Can I pray a trezena for lost objects?", answer: "Yes, and then look. Anthony is also invoked for lost people, lost faith, and the poor. Do not shrink him to a keychain." },
      { question: "Do I have to be Portuguese or Brazilian?", answer: "No. The custom is theirs to share. Pray it as a Catholic, not as a tourist of folklore." },
      { question: "Where is the thirteen-day text in English?", answer: "Catholic Bible Online's St. Anthony Trezena guide." },
      { question: "Is June 13 a Holy Day of Obligation?", answer: "No. It is a memorial, unless it falls on a Sunday, as it does in 2027, when Sunday takes liturgical precedence and the feast is still remembered in popular devotion." },
    ],
  },
  threeWiseMen,
];

export function devotionCompanionGuideBySlug(slug: string): LiturgicalFeastGuide | undefined {
  return DEVOTION_COMPANION_GUIDES.find((guide) => guide.slug === slug);
}
