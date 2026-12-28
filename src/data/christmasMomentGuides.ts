import type { LiturgicalFeastGuide } from "./liturgicalFeastGuides";
import christmasDay from "./yearlyGuides/christmas-day";
import christmasIdeas from "./yearlyGuides/christmas-ideas";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NATIVITY = "https://catholicbibleonline.com/blog/christmas-nativity-catholic-feast-guide/";
const CBO_DEC25 = "https://catholicbibleonline.com/calendar/december/25/";
const CBO_NATIVITY_2026 = "https://catholicbibleonline.com/blog/christmas-nativity-december-25-guide-2026/";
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
  {
    slug: "christmas-lights",
    title: "Christmas Lights: Catholic Meaning of Light in the Darkness",
    h1: "Christmas Lights: Why Catholics Put Light in the Dark at the Nativity",
    description: "The Catholic meaning of Christmas lights: Christ the Light of the world, Isaiah 9, the tree candle, the parol, and lighting the house without skipping Mass.",
    keywords: "christmas lights, christmas lights meaning, catholic christmas lights, light of the world christmas, christmas tree lights, candle in the window christmas, parol",
    readTime: "11 min",
    datePublished: "2026-11-03",
    crumb: "Christmas Lights",
    category: "Catholic Living",
    lede: "Christmas lights are easy to buy and easy to misunderstand. The Church does not bless a wattage. She blesses a claim: the people who walked in darkness have seen a great light, and that Light has a face.",
    answer: "Christmas lights, at home and on the tree, are a late custom with an old meaning. The Book of Blessings ties the Christmas candle to Christ, the Light of the world. Scripture says the same without electricity: " + `{{${CBO}isaiah/9/|Isaiah 9}}` + ", " + `{{${CBO}john/1/|John 1}}` + ", " + `{{${CBO}john/8/|John 8:12}}` + ". Light the house after you have named the Child. The four Masses of Christmas move from night to dawn to day for the same reason — see " + `{{${CBO_DEC25}|December 25 on Catholic Bible Online}}` + ".",
    facts: [
      { label: "The claim", value: "Christ is the Light of the world (John 8:12; John 1:9)" },
      { label: "On the tree", value: "Lights are lit after the blessing, not before" },
      { label: "Older form", value: "A candle — on the tree, in the window, in the wreath" },
      { label: "Christmas 2026", value: "The Night Mass still begins in the dark: Friday, December 25, after the Vigil of the 24th" },
    ],
    timeline: [
      { when: "Isaiah", what: "\"The people who walked in darkness have seen a great light\" (" + `{{${CBO}isaiah/9/|Isaiah 9}}` + ") — the Night Mass of Christmas." },
      { when: "John", what: "The Word is the true light; the light shines in the darkness (" + `{{${CBO}john/1/|John 1}}` + "). Gospel of the Mass during the Day." },
      { when: "Medieval / early modern Germany", what: "Candles on evergreens. Beautiful, and a fire hazard." },
      { when: "1882", what: "Edward H. Johnson, a colleague of Edison, hangs electric lights on a tree in New York. A technical history, not a feast." },
      { when: "Book of Blessings", what: "The Christmas light or candle symbolized Christ. Tree lights go on after the prayer." },
    ],
    sections: [
      {
        id: "light-of-the-world",
        heading: "The Light is a Person, not a display",
        paragraphs: [
          "Jesus says, \"I am the light of the world\" (" + `{{${CBO}john/8/|John 8:12}}` + "). John's Prologue says the light shines in the darkness, and the darkness has not overcome it (" + `{{${CBO}john/1/|John 1:5}}` + "). Christmas lights are allowed to be pretty. They are not allowed to be the point. If the house is bright and no one can name why, the custom has been secularized without anyone meaning to.",
          "The liturgy already stages this. The Vigil still sounds like waiting: tomorrow you will see his glory. The Mass during the Night prays that this most sacred night may be radiant with true light, and reads Isaiah 9. The Mass at Dawn begins, \"Today a light will shine upon us.\" The Mass during the Day is full day: the Word became flesh. Four Masses, one rising of the sun. Details are in the [[/blog/christmas-day/|Christmas Day guide]] and in " + `{{${CBO_NATIVITY}|the Nativity feast guide on Catholic Bible Online}}` + ".",
        ],
        callout: {
          label: "Advent wreath first",
          text: "The first Catholic lights of the season are the four candles of Advent, one more each Sunday, rose on Gaudete. Outdoor displays in November that skip the wreath have jumped the season. See [[/blog/advent/|Advent 2026]].",
        },
      },
      {
        id: "candles-windows-parol",
        heading: "Candles, windows, and the parol",
        paragraphs: [
          "Before strings of LEDs there was a flame. A candle in an Irish window is a custom of welcome: if Mary and Joseph were still looking for a room, this house would not be shut. It is hospitality, not folklore as magic. Water the idea with a real act — a spare seat, a plate sent next door, a name on a parish giving tree.",
          "In the Philippines the parol, a star lantern, hangs in windows through Simbang Gabi and Christmas. It is the star of " + `{{${CBO}matthew/2/|Matthew 2}}` + " made of bamboo and light. A Catholic in Cleveland does not have to buy one. A Catholic anywhere can learn what it is for: the star that leads to a Child, not to a mall. See [[/blog/three-wise-men/|the Magi and the Star of Bethlehem]].",
        ],
        table: {
          caption: "Lights Catholics actually mean",
          headers: ["Light", "What it is", "What it is not"],
          rows: [
            ["Advent wreath", "Four candles of waiting, rose on Gaudete", "A countdown gadget"],
            ["Tree lights", "Lit after the blessing of the [[/blog/christmas-tree/|Christmas tree]]", "A substitute for the crib"],
            ["Window candle", "A sign that there is room", "A charm against winter"],
            ["Parol / star", "The Magi's star, especially in Filipino homes", "A generic holiday shape"],
            ["Church candles at the Night Mass", "The night made radiant, as the Collect says", "Stage lighting for a concert"],
          ],
        },
      },
      {
        id: "how-to-light-the-house",
        heading: "How to light a Catholic house",
        paragraphs: [
          "Keep it small enough to mean something. One window that is actually for the Holy Family is better than a roof that looks like an airport. Bless the tree. Put the Child in the crib. Then switch the lights on. If you walk the neighborhood, you can enjoy other people's displays without needing them to be a creed. If you hang your own, let a passerby be able to find a crib or a star, not only icicles.",
        ],
        list: [
          "Do not leave candles unattended. The Light of the world does not require you to burn the house down.",
          "Outdoor lights on a timer are fine. They are not a substitute for being at Mass.",
          "If the display is for the street, add one sign the street can read: a crib, a star, a \"Glory to God.\"",
          "Take lights down with the tree, or at Epiphany, unless you are keeping the crib to Candlemas. A house still blazing in March is no longer talking about Christmas.",
        ],
      },
    ],
    prayer: "Christ our Light, the night of your birth was not empty. Angels sang, shepherds walked, and a star was enough for men who were paying attention.\nLight this house. Disperse what we will not name. Make our windows a welcome, our tree a sign, and our eyes able to see you in the poor who still have no room. Amen.",
    prayerHeading: "A prayer when the lights go on",
    related: [
      { href: "/blog/christmas-tree/", label: "The Christmas tree" },
      { href: "/blog/christmas-day/", label: "Christmas Day" },
      { href: "/blog/three-wise-men/", label: "The Magi and the Star" },
      { href: "/blog/advent/", label: "Advent" },
      { href: "/blog/catholic-christmas/", label: "Catholic Christmas" },
    ],
    faqs: [
      { question: "What do Christmas lights mean for Catholics?", answer: "They are a sign of Christ, the Light of the world. The custom is later than the feast. The meaning is as old as Isaiah 9 and John 1." },
      { question: "Should the tree lights be on during Advent?", answer: "The rite lights them after the Christmas blessing. An unlit tree in late Advent is a form of waiting. A fully lit tree in November is the shop's season." },
      { question: "Is a candle in the window Catholic?", answer: "It is a Christian custom of welcome, strong in Irish homes: room for the Holy Family. Pair it with actual hospitality." },
      { question: "What is a parol?", answer: "A Filipino star lantern hung for Christmas, recalling the star of Bethlehem. It is popular piety, not a requirement of the Roman Missal." },
      { question: "Did Catholics invent electric Christmas lights?", answer: "No. Edward Johnson hung electric lights on a tree in 1882. Catholics may use them. The invention is not a feast." },
      { question: "Are outdoor light displays too worldly?", answer: "They can be. They can also be a quiet witness if the Child is findable. Wattage is not holiness." },
      { question: "Which Christmas Mass is about light?", answer: "All of them, in sequence: Night (Isaiah 9), Dawn (\"a light will shine upon us\"), Day (John 1). The Vigil still sounds like tomorrow." },
      { question: "When do the lights come down?", answer: "With the tree, usually by Epiphany. The liturgical season lasts until the Baptism of the Lord, January 10, 2027." },
    ],
  },
  {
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
  },
  christmasIdeas,
  christmasDay,
];

export function christmasMomentGuideBySlug(slug: string): LiturgicalFeastGuide | undefined {
  return CHRISTMAS_MOMENT_GUIDES.find((guide) => guide.slug === slug);
}
