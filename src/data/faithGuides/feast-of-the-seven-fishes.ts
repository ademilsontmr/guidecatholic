import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_BLOG = "https://catholicbibleonline.com/blog/";
const USCCB_PENANCE =
  "https://www.usccb.org/prayer-and-worship/liturgical-year-and-calendar/lent/us-bishops-pastoral-statement-on-penance-and-abstinence";
const PAENITEMINI =
  "https://www.vatican.va/content/paul-vi/en/apost_constitutions/documents/hf_p-vi_apc_19660217_paenitemini.html";

const guide: LiturgicalFeastGuide = {
  slug: "feast-of-the-seven-fishes",
  title: "Feast of the Seven Fishes: Catholic Meaning, Menu and Prayers",
  h1: "Feast of the Seven Fishes: The Catholic Meaning of the Christmas Eve Dinner",
  description:
    "What the Feast of the Seven Fishes is, why Italian American Catholics eat fish on Christmas Eve, why seven, a simple menu, and a blessing to pray at the table.",
  keywords:
    "feast of the seven fishes, feast of the 7 fishes, seven fishes christmas eve, why seven fishes, la vigilia, feast of the seven fishes catholic, feast of the seven fishes meaning, feast of the seven fishes menu, why do catholics eat fish on christmas eve, can catholics eat meat on christmas eve",
  readTime: "9 min",
  datePublished: "2026-12-22",
  crumb: "Feast of the Seven Fishes",
  category: "Catholic Living",
  lede:
    "On December 24, kitchens in Italian American homes smell of garlic, lemon and frying fish. The Feast of the Seven Fishes is loud, long and delicious, and it began as something quiet: a meal without meat while the family waited for the birth of Jesus. Here is what it means, why there are seven, and how to pray it as well as eat it.",
  answer:
    "The Feast of the Seven Fishes is an Italian American Christmas Eve dinner of seafood dishes, usually seven. It grew out of La Vigilia, the southern Italian vigil supper. For centuries Catholics fasted and ate no meat on the day before Christmas, so families cooked fish. It is a family custom, not a feast on the Church's calendar, and nobody knows for certain why the number is seven. The most common explanation is the seven sacraments. Catholics are no longer required to avoid meat on Christmas Eve, but many keep the custom out of love for the vigil.",
  facts: [
    { label: "When", value: "Christmas Eve, December 24" },
    { label: "Italian name", value: "La Vigilia, \"the vigil\"" },
    { label: "Why fish", value: "Christmas Eve was once a day of fasting and no meat" },
    { label: "Why seven", value: "Not certain; often said to be the seven sacraments" },
    { label: "Required today?", value: "No. It is a family custom" },
  ],
  timelineHeading: "How the custom developed",
  timeline: [
    { when: "For centuries", what: "Catholics prepare for great feasts with a day of fasting, the vigil. On the vigil of Christmas they eat no meat, and in southern Italy fish takes its place." },
    { when: "1880s–1930s", what: "Italian immigrants bring La Vigilia to American cities. Seafood is easier to buy, tables grow, and the simple supper becomes a feast." },
    { when: "1917", what: "The Code of Canon Law lists the vigil of Christmas among the days of both fasting and abstinence from meat (canon 1252)." },
    { when: "1966", what: "St. Paul VI reorganizes the days of penance. The US bishops explain that vigils \"no longer oblige to fast and abstinence.\"" },
    { when: "Today", what: "The rule is gone, but the dinner remains one of the best-loved Catholic family customs in the United States." },
  ],
  sections: [
    {
      id: "what-is-it",
      heading: "What is the Feast of the Seven Fishes?",
      paragraphs: [
        "It is a Christmas Eve dinner in which every main dish comes from the sea. Some families serve seven courses one after another. Others put everything on the table at once, or cook one big seafood stew with seven kinds of fish. Some have never counted at all.",
        "Despite its name, it is not a feast day of the Church. You will not find it in the missal, and no Catholic is obliged to keep it. In Italy most people simply speak of la vigilia or the cenone, the big Christmas Eve supper, and customs change from town to town. The name \"Feast of the Seven Fishes\" belongs above all to Italian Americans.",
      ],
    },
    {
      id: "why-fish",
      heading: "Why do Catholics eat fish on Christmas Eve?",
      paragraphs: [
        "Because the day before Christmas used to be a day of penance. The Church had the wise habit of fasting before feasting: you prepared your body and your heart for a great day by going without. On the vigil of Christmas, Catholics fasted and ate no meat. Fish was allowed, so fish went on the table.",
        `The obligation ended in 1966. In their statement on penance that year, the bishops of the United States wrote that vigils "no longer oblige to fast and abstinence," and then invited Catholics to keep "a fast before a feast" freely ({{${USCCB_PENANCE}|Pastoral Statement on Penance and Abstinence, no. 17}}).`,
        "So the fish dinner is a memory of that waiting. The table says, \"Not yet. He is almost here.\"",
      ],
      callout: {
        label: "Can Catholics eat meat on Christmas Eve?",
        text: "Yes. Christmas Eve is no longer a day of abstinence. The exception is a year when December 24 falls on a Friday: then the usual Friday penance applies, and in the United States you may choose abstinence from meat or another penance.",
      },
    },
    {
      id: "why-seven",
      heading: "Why seven fishes?",
      paragraphs: [
        "Nobody knows for certain. No Church document sets the number, and families give different reasons:",
      ],
      list: [
        "The seven sacraments: Baptism, Confirmation, the Eucharist, Penance, the Anointing of the Sick, Holy Orders and Matrimony. This is the explanation heard most often.",
        `The seven days of creation, which end with God's rest on the seventh day ({{${CBO}genesis/2/|Genesis 2:1–3}}).`,
        "The seven gifts of the Holy Spirit, or the seven hills of Rome.",
      ],
    },
    {
      id: "fish-in-the-bible",
      heading: "Fish in the Bible and in Christian faith",
      paragraphs: [
        `Fish run all through the Gospels. Jesus called fishermen and told them, "I will make you to be fishers of men" ({{${CBO}matthew/4/|Matthew 4:19}}). He fed the crowd with loaves and fishes ({{${CBO}john/6/|John 6:1–14}}). After the Resurrection he ate a piece of broiled fish in front of his disciples ({{${CBO}luke/24/|Luke 24:42–43}}), and he cooked them breakfast on the shore: "Come and dine" ({{${CBO}john/21/|John 21:9–13}}).`,
        "The early Christians also used the fish as a sign of their faith. The letters of the Greek word for fish, ichthys, stand for \"Jesus Christ, Son of God, Savior.\" This is not where the Christmas Eve menu comes from, but it is a lovely thing to tell the children while the plates go around.",
      ],
    },
    {
      id: "menu",
      heading: "A simple seven fishes menu",
      paragraphs: [
        "There is no official list. Baccalà (salt cod), fried smelts, calamari and clams are the classics. This menu keeps the work reasonable, because several dishes can be made ahead or bought ready.",
      ],
      table: {
        caption: "Seven dishes for Christmas Eve",
        headers: ["Dish", "Fish", "Make it easier"],
        rows: [
          ["Shrimp cocktail", "Shrimp", "Buy cooked shrimp and serve cold"],
          ["Baccalà salad", "Salt cod", "Soak the cod one to two days ahead, changing the water; make it the day before"],
          ["Fried calamari", "Squid", "Fry at the last minute, or bake"],
          ["Stuffed clams", "Clams", "Fill in the morning, bake before dinner"],
          ["Fried smelts", "Smelts", "Dust with flour and fry in minutes"],
          ["Linguine with anchovy and garlic", "Anchovies", "Pantry ingredients, ready in 15 minutes"],
          ["Baked whitefish with lemon", "Cod, flounder or whiting", "One pan in the oven"],
        ],
      },
      list: [
        "Small family? Make one fish stew or one pasta with several kinds of seafood.",
        "Tight budget? Canned tuna, sardines, anchovies and clams all count. The custom began with poor families.",
        "Someone cannot eat shellfish? Keep it off the shared plates and cook it separately, or choose only fish with fins. Nobody should be left out, or put at risk, for the sake of a number.",
      ],
    },
    {
      id: "how-to-pray-it",
      heading: "How to keep the vigil as a Catholic family",
      paragraphs: ["Good food is part of the feast. A few small things keep Jesus at the center of it."],
      list: [
        "Keep the day simple. Eat lightly until the evening, and offer that small hunger as you wait for the Lord.",
        "Light the four Advent candles one last time before you sit down.",
        `Read the birth of Jesus from {{${CBO}luke/2/|Luke 2:1–20}}. Give each reader a few verses.`,
        "Say the blessing below, then eat.",
        "Name the family members who have died and used to cook this meal, and pray a Hail Mary for them.",
        "Place the figure of the Child Jesus in the manger. See the [[/blog/christmas-eve-prayer-vigil-creche-guide/|Christmas Eve prayer at the crib]].",
        "Go to Mass together. Find a time with the guide to [[/blog/christmas-mass-near-me/|Christmas Mass near you]].",
      ],
      callout: {
        label: "Dinner before Midnight Mass",
        text: "Catholics fast from food and drink, except water and medicine, for at least one hour before receiving Holy Communion. Finish the last course in time, and if you serve wine, make sure someone can drive safely.",
      },
    },
    {
      id: "friday",
      heading: "What about meat on Christmas Day?",
      paragraphs: [
        `Christmas Day is a solemnity and a holy day of obligation, so meat is always allowed, even when December 25 is a Friday. St. Paul VI's norms ask for abstinence on Fridays that do "not fall on a day of obligation" ({{${PAENITEMINI}|Paenitemini, norm II}}). For the details, see [[/blog/can-catholics-eat-meat-on-christmas-2026/|can Catholics eat meat on Christmas?]]`,
      ],
    },
    {
      id: "other-vigil-suppers",
      heading: "Other Catholic Christmas Eve suppers without meat",
      paragraphs: [
        "Italians are not the only ones. In Poland the Christmas Eve supper is Wigilia: it traditionally has twelve meatless dishes, begins when the first star appears, and leaves an empty place for an unexpected guest. Slovak, Ukrainian and Lithuanian families keep similar suppers. Different foods, one reason: the whole Church is waiting for the same Child. Find more in [[/blog/catholic-christmas-traditions/|Catholic Christmas traditions]].",
      ],
    },
  ],
  prayerHeading: "A blessing for the Christmas Eve table",
  prayer:
    "Leader: In the name of the Father, and of the Son, and of the Holy Spirit. All: Amen. Leader: Lord Jesus, tonight we wait for you as Mary and Joseph waited. You called fishermen to follow you, you fed the hungry with loaves and fishes, and you made breakfast for your friends on the shore. Come and be the guest at our table. Bless this food and the hands that prepared it. Remember those who sat here before us, and give them a place at your table in heaven. Feed those who are hungry tonight, and teach us to share. Make our hearts ready for your birth. All: Come, Lord Jesus. Amen.",
  related: [
    { href: "/blog/christmas-eve-prayer-vigil-creche-guide/", label: "Christmas Eve prayer at the crib" },
    { href: "/blog/catholic-feast-days/christmas-midnight-mass/", label: "Midnight Mass: meaning and what to expect" },
    { href: "/blog/prayer-before-christmas-dinner-catholic-grace/", label: "Prayer before Christmas dinner" },
    { href: "/blog/can-catholics-eat-meat-on-christmas-2026/", label: "Can Catholics eat meat on Christmas?" },
    { href: "/blog/catholic-christmas-traditions/", label: "Catholic Christmas traditions" },
    { href: "/blog/malocchio-prayer-evil-eye-catholic/", label: "The malocchio prayer and Christmas Eve" },
    { href: `${CBO_BLOG}christmas-eve-prayer-vigil-creche-guide/`, label: "Christmas Eve vigil prayers on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "What is the Feast of the Seven Fishes?",
      answer:
        "It is an Italian American Christmas Eve dinner made of fish and seafood dishes, usually seven. It comes from La Vigilia, the meatless supper Catholics in southern Italy ate on the vigil of Christmas.",
    },
    {
      question: "Is the Feast of the Seven Fishes Catholic?",
      answer:
        "It has Catholic roots, because Christmas Eve was once a day of fasting without meat. But it is a family custom, not a feast on the Church's calendar, and no one is obliged to keep it.",
    },
    {
      question: "Why are there seven fishes?",
      answer:
        "No one knows for certain. The most common explanation is the seven sacraments. Others mention the seven days of creation or the seven gifts of the Holy Spirit.",
    },
    {
      question: "What are the seven fishes?",
      answer:
        "There is no fixed list. Popular choices are baccalà (salt cod), calamari, shrimp, clams, smelts, anchovies and a baked whitefish. Mussels, scallops, lobster, eel and octopus are also common.",
    },
    {
      question: "Can Catholics eat meat on Christmas Eve?",
      answer:
        "Yes. Since 1966 Christmas Eve has not been a day of required fasting or abstinence. If December 24 falls on a Friday, the ordinary Friday penance applies.",
    },
    {
      question: "Do you have to serve exactly seven dishes?",
      answer:
        "No. Some families serve three, some thirteen, and some put seven kinds of seafood in one stew. The number is a custom, not a rule.",
    },
    {
      question: "Do people in Italy celebrate the Feast of the Seven Fishes?",
      answer:
        "Many Italians, especially in the south, eat fish on Christmas Eve, but they usually call it la vigilia or the cenone. In some places, such as parts of Calabria, a set number of dishes is traditional. The English name is mainly Italian American.",
    },
  ],
};

export default guide;
