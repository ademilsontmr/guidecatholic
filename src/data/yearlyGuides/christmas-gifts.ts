import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NATIVITY = "https://catholicbibleonline.com/blog/christmas-nativity-catholic-feast-guide/";
const CBO_NATIVITY_2026 = "https://catholicbibleonline.com/blog/christmas-nativity-catholic-feast-guide/";

const guide: LiturgicalFeastGuide = {
  slug: "christmas-gifts",
  title: "Christmas Gifts: Catholic Meaning of Giving at the Nativity",
  h1: "Christmas Gifts: Magi, Saint Nicholas, and the Gift Who Is Christ",
  description: "Catholic meaning of Christmas gifts: the Magi's gold, frankincense and myrrh, Saint Nicholas, alms for the poor, and giving without making the feast a store.",
  keywords: "christmas gifts, christmas gifts catholic, meaning of christmas gifts, magi gifts, gold frankincense myrrh, st nicholas gifts, catholic gift giving christmas",
  readTime: "12 min",
  datePublished: "2026-11-03",
  crumb: "Christmas Gifts",
  category: "Catholic Living",
  lede: "Catholics give gifts at Christmas because God gave first. The Child is the Gift. The Magi brought gold, frankincense, and myrrh. Nicholas of Myra gave in secret. The poor still have no room at the inn. A pile of boxes that never reaches any of those three has missed the feast.",
  answer: "Christmas gifts, for Catholics, are a response to the Incarnation, not a bargain with Santa. The Magi offer gifts in " + `{{${CBO}matthew/2/|Matthew 2}}` + ". Christ himself is the Gift the Father sends (" + `{{${CBO}john/1/|John 1}}` + "). Saint Nicholas, a bishop, is the historical seed of later gift customs. Almsgiving is not optional decoration: " + `{{${CBO}matthew/25/|Matthew 25}}` + " still judges the feast. " + `{{${CBO_NATIVITY}|Catholic Bible Online's Nativity guide}}` + " keeps the Child ahead of the wrapping.",
  facts: [
    { label: "The first Gift", value: "The Son, born of Mary — not a product" },
    { label: "Biblical gifts", value: "Gold, frankincense, myrrh (Matthew 2:11)" },
    { label: "A real bishop", value: "Saint Nicholas of Myra, feast December 6" },
    { label: "The test", value: "Did the poor eat? Did anyone hear Luke 2?" },
  ],
  timeline: [
    { when: "Bethlehem", what: "The Magi open their treasures (" + `{{${CBO}matthew/2/|Matthew 2:11}}` + "). Three gifts, not yet three named kings. See [[/blog/three-wise-men/|the Magi]]." },
    { when: "Fourth century", what: "Nicholas, bishop of Myra, remembered for secret charity. Feast: December 6. See [[/blog/saint-nicholas/|Saint Nicholas]]." },
    { when: "Later Europe", what: "Gifts attach to Nicholas, then to Christmas Day, then in some countries to Epiphany (January 6)." },
    { when: "United States", what: "December 25 morning becomes the main gift hour. The Church never made that a rubric." },
    { when: "Christmas 2026", what: "Friday, December 25. Mass first. Gifts after the Child has been named. See [[/blog/christmas-day/|Christmas Day]]." },
  ],
  sections: [
    {
      id: "god-gave-first",
      heading: "God gave first",
      paragraphs: [
        "\"The Word became flesh and dwelt among us\" (" + `{{${CBO}john/1/|John 1:14}}` + "). Christmas gifts make sense only after that sentence. The Father does not send a voucher. He sends the Son, who \"emptied himself, taking the form of a servant\" (" + `{{${CBO}philippians/2/|Philippians 2}}` + "). Every wrapped box in the house is either a small echo of that emptying or a contradiction of it.",
        "Paul's line about a cheerful giver (" + `{{${CBO}2-corinthians/9/|2 Corinthians 9:7}}` + ") is about alms, not about outspending last year. The Catechism treats love of the poor as a demand of the Gospel, not a December mood (CCC 2443–2449). A Catholic Christmas gift list that has no poor person on it is unfinished.",
      ],
      callout: {
        label: "This is not the prosperity gospel",
        text: "Giving does not purchase a better year. God is not a supplier. See [[/blog/catholic-tithing-guide/|what Catholics actually teach about giving]] and [[/blog/catholic-new-year/|a Catholic new year]].",
      },
    },
    {
      id: "three-gifts",
      heading: "Gold, frankincense, and myrrh",
      paragraphs: [
        "Matthew lists three gifts, not three moods. Later preaching read them as kingship, worship, and burial: gold for a king, incense for God, myrrh for one who will die. That is good homily. It is not a fourth Gospel. The Magi paid tribute. God can mean more by a gift than the giver knows. A Catholic who only buys gold-colored paper has not understood myrrh: this Child is born to be handed over.",
        "If your family opens gifts on December 25, read " + `{{${CBO}matthew/2/|Matthew 2}}` + " or " + `{{${CBO}luke/2/|Luke 2}}` + " first. If your family keeps gifts for Epiphany, you are in company with much of the Catholic world. Neither date is a dogma. The Magi belong to the feast of the manifestation, not to a shipping deadline.",
      ],
      table: {
        caption: "Gift, meaning, and a Catholic use",
        headers: ["Gift", "In the story", "In the house this year"],
        rows: [
          ["Gold", "Tribute to a king", "One gift that costs you something, not only surplus"],
          ["Frankincense", "Worship", "A gift that helps someone pray: a Bible, a crib, time at Mass"],
          ["Myrrh", "Burial and healing", "A gift that faces suffering: a visit, a meal, a bill paid for someone ill"],
          ["The Child", "God with us", "Place him in the crib before the paper hits the floor"],
        ],
      },
    },
    {
      id: "nicholas-and-santa",
      heading: "Nicholas, Santa, and the poor",
      paragraphs: [
        "Saint Nicholas is a bishop. Santa Claus is what happens when a bishop travels through Dutch and American folklore. You may tell children about a man in red. You may not let him replace the altar. Nicholas's oldest memory is secret help for people who would have been ashamed to ask. That is still the pattern: " + `{{${CBO}matthew/25/|Matthew 25}}` + " — I was hungry, I was a stranger, I was in prison.",
      ],
      list: [
        "Put one gift under the tree that will leave the house: a parish giving tree, a shelter, a named family.",
        "If children write lists, have them write a second list: who needs something they will never see unwrapped.",
        "On December 6, tell the bishop's story before the candy. [[/blog/saint-nicholas/|Saint Nicholas]] is not a warm-up act for Amazon.",
        "A homemade gift, a letter, a cancelled debt, an hour with someone lonely — these count. They count more than a gadget you cannot name in a year.",
      ],
    },
    {
      id: "how-to-give",
      heading: "How to give on Christmas 2026 without losing the day",
      paragraphs: [
        "Mass first. Then the crib. Then breakfast. Then gifts. The order teaches. If gifts come before the Gospel, the Gospel will sound like an interruption. " + `{{${CBO_NATIVITY_2026}|Catholic Bible Online's Christmas 2026 guide}}` + " puts Mass, Luke 2, the manger, and the poor in that sequence for a reason.",
      ],
    },
  ],
  prayer: "Father, you gave us your Son, poor in a manger and rich in mercy.\nTeach us to give as people who have already received: without display, without keeping score, and without forgetting those who will open nothing.\nSaint Nicholas, pray for us. Holy Magi, pray for us. Child of Bethlehem, be the Gift we cannot wrap. Amen.",
  prayerHeading: "A prayer before the gifts are opened",
  related: [
    { href: "/blog/three-wise-men/", label: "The Magi and the Star of Bethlehem" },
    { href: "/blog/saint-nicholas/", label: "Saint Nicholas" },
    { href: "/blog/christmas-day/", label: "Christmas Day" },
    { href: "/blog/christmas-ideas/", label: "Catholic Christmas ideas" },
    { href: "/blog/catholic-tithing-guide/", label: "Catholic giving" },
  ],
  faqs: [
    { question: "Why do Catholics give Christmas gifts?", answer: "Because God gave his Son. The Magi brought gifts. Christians have imitated that offering, and the charity of Saint Nicholas. The custom is not a commandment; the love of the poor is." },
    { question: "What do gold, frankincense, and myrrh mean?", answer: "They are the gifts in Matthew 2:11. Preaching often reads king, God, and burial. Read the verse first." },
    { question: "Should gifts be opened on December 25 or Epiphany?", answer: "Either. Much of the Catholic world gives on January 6. American custom is often Christmas morning. The date is not the dogma." },
    { question: "Is Santa Claus Catholic?", answer: "Santa is folklore descended from Saint Nicholas, a real bishop. Keep the bishop in the story. Do not let the folklore outrank the Mass." },
    { question: "Do I have to spend a lot?", answer: "No. A cheerful giver is not a lavish one. Paul is talking about alms. Children will remember who was at the table." },
    { question: "What if someone in the family cannot afford gifts?", answer: "Say so without shame. Presence, a letter, a shared meal, and Mass are already the feast. Shame is not a Catholic wrapping paper." },
    { question: "Should children get everything they ask for?", answer: "No. Unanswered lists are part of growing up. So is watching parents give to people who asked for nothing." },
    { question: "How do gifts relate to the Magi?", answer: "The Magi worship first, then offer. A Catholic house can copy the order: kneel, then give. See the Magi guide on this site." },
  ],
};

export default guide;
