import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_HEDWIG = "https://catholicbibleonline.com/saints/st-hedwig/";
const CBO_PRAYER = "https://catholicbibleonline.com/blog/saint-hedwig-prayer/";
const CBO_NOVENA = "https://catholicbibleonline.com/blog/saint-hedwig-novena/";
const CBO_FINANCE = "https://catholicbibleonline.com/blog/saint-hedwig-financial-help/";

const guide: LiturgicalFeastGuide = {
  slug: "saint-hedwig-prayer",
  title: "Saint Hedwig Prayer: Catholic Petitions for Need and Charity",
  h1: "Saint Hedwig Prayer: How to Ask Her Intercession Without a Bargain",
  description: "Catholic prayers to Saint Hedwig of Silesia: short petitions for need, gratitude, and charity, with Scripture — not a guaranteed debt miracle.",
  keywords: "saint hedwig prayer, st hedwig prayer, santa edwiges prayer, prayer to saint hedwig, hedwig prayer for debt, hedwig prayer for money",
  readTime: "11 min",
  datePublished: "2026-11-05",
  crumb: "Saint Hedwig Prayer",
  category: "Prayers & Devotions",
  lede: "A prayer to Saint Hedwig is an act of intercession: you ask a friend of God to pray with you. It is not a spell that clears a credit card. The best Hedwig prayers sound like her life — honest need, open hands, and love of the poor.",
  answer: "Catholics pray to Saint Hedwig by asking her to intercede before God for a named need — often poverty, debt, or the grace to live simply. Keep the prayer short, add an Our Father and Hail Mary if you wish, and couple it with duty and alms. Full texts and the same URL live on " + `{{${CBO_PRAYER}|Catholic Bible Online's Saint Hedwig prayer page}}` + ". Her life is told in " + `{{${CBO_HEDWIG}|the Saint Hedwig guide}}` + "; nine days are in " + `{{${CBO_NOVENA}|the novena}}` + "; money questions in " + `{{${CBO_FINANCE}|financial help}}` + ". Begin with " + `{{${CBO}matthew/6/|Matthew 6}}` + ".",
  facts: [
    { label: "Kind of prayer", value: "Intercession — she prays with you; God alone grants" },
    { label: "Best length", value: "One clear intention, two or three minutes" },
    { label: "When", value: "Any day; feast October 16" },
    { label: "Same URL on CBO", value: "catholicbibleonline.com/blog/saint-hedwig-prayer/" },
  ],
  timeline: [
    { when: "Any morning of need", what: "Name the bill, the landlord, the debt. Pray the short petition below." },
    { when: "After Mass", what: "Thank God first. Then ask Hedwig to join your petition." },
    { when: "When money arrives", what: "Pray the thanksgiving. Give a portion away if you can." },
    { when: "October 16", what: "Feast day — a natural day for the collect spirit: leave empty pomp for the Cross." },
  ],
  sections: [
    {
      id: "how-intercession-works",
      heading: "How prayer to a saint works",
      paragraphs: [
        "The Church teaches that the saints in heaven can pray for us (CCC 956, 2683). You do not worship Hedwig. You ask a sister who already sees God to speak for you. Christ alone saves; the saints accompany the Church with their prayers.",
        "Petition for daily bread is in the Our Father itself. Anxiety about money is named and answered in " + `{{${CBO}matthew/6/|Matthew 6:25–34}}` + ": seek first the kingdom. Paul can ask God for needs and still work (" + `{{${CBO}philippians/4/|Philippians 4:6–19}}` + "; " + `{{${CBO}2-corinthians/8/|2 Corinthians 8}}` + "). On wealth and contentment, read " + `{{${CBO}1-timothy/6/|1 Timothy 6}}` + ". Hedwig's prayer belongs in that company: ask, work, share.",
      ],
      callout: {
        label: "No guaranteed outcome",
        text: "If a card or video promises that nine days will erase every debt, close it. That is not Catholic. See [[/blog/saint-hedwig-financial-help/|financial help]] and " + `{{${CBO_FINANCE}|the same guide on Catholic Bible Online}}` + ".",
      },
    },
    {
      id: "short-prayers",
      heading: "Short prayers to Saint Hedwig",
      paragraphs: [
        "Use one. Repeat it daily if you are in a crisis. These are original texts for Guide Catholic — devotion, not Missal texts. Copy them with the button below the prayer section, or pray from " + `{{${CBO_PRAYER}|Catholic Bible Online}}` + ".",
      ],
      table: {
        caption: "Which prayer for which moment",
        headers: ["Situation", "What to ask"],
        rows: [
          ["Urgent bill or rent", "Intercession for help, honesty with creditors, next right step"],
          ["Chronic debt", "Courage to face numbers, amend habits, accept help"],
          ["Enough money, tight heart", "Simplicity like Hedwig; open hands to the poor"],
          ["After a gift received", "Thanksgiving; do not skip the poor who still wait"],
        ],
      },
      list: [
        "In need: \"Saint Hedwig, mother of the poor, you spent what you had on those who had less. Ask God for the help I need in (name it), and for a heart that stays honest and generous. Amen.\"",
        "For simplicity: \"Saint Hedwig, you wore the clothes of the poor while you held a duchess's purse for charity. Teach me to want less and to love more. Amen.\"",
        "In thanksgiving: \"God of Providence, through Saint Hedwig's prayers I give you thanks for (name it). Keep me from forgetting the poor. Amen.\"",
      ],
    },
    {
      id: "how-to-pray",
      heading: "A simple way to pray",
      paragraphs: [
        "Keep a pattern you can finish on a bad day. Link it to the [[/blog/saint-hedwig-novena/|novena]] when you need nine days of structure.",
      ],
      list: [
        "Sign of the Cross.",
        "One sentence naming the intention (write it once).",
        "The short prayer of need above — or the longer prayer at the end of this page.",
        "Our Father. Hail Mary. Glory Be.",
        "One verse: " + `{{${CBO}matthew/6/|Matthew 6:33}}` + " or " + `{{${CBO}matthew/25/|Matthew 25:40}}` + ".",
        "One duty the same day: call the creditor, open the spreadsheet, apply for help, or give a small alms.",
      ],
    },
    {
      id: "with-the-poor",
      heading: "Pray with open hands",
      paragraphs: [
        "Hedwig's intercession sits oddly with a prayer that never gives. Even a person in debt can offer time, a kind word, or a small share (" + `{{${CBO}luke/6/|Luke 6:38}}` + "; " + `{{${CBO}james/2/|James 2}}` + "). If you have received help, the [[/blog/catholic-tithing-guide/|Catholic guide to giving]] explains stewardship without treating God as a vendor.",
      ],
    },
  ],
  prayer: "O Saint Hedwig, you were the refuge of the poor and the friend of those in need.\nIn heaven you enjoy the reward of the charity you practiced on earth.\nBe my advocate before God, that I may receive the help I urgently need: (name the intention).\nObtain also for me the grace of a just and generous heart, and the supreme grace of eternal salvation.\nSaint Hedwig, pray for us. Amen.",
  prayerHeading: "A prayer to Saint Hedwig in need",
  related: [
    { href: "/blog/saint-hedwig/", label: "Saint Hedwig of Silesia" },
    { href: "/blog/saint-hedwig-novena/", label: "Saint Hedwig novena" },
    { href: "/blog/saint-hedwig-financial-help/", label: "Financial help" },
    { href: "/blog/novena-of-abandonment/", label: "Novena of abandonment" },
    { href: "/blog/catholic-tithing-guide/", label: "Catholic tithing" },
  ],
  faqs: [
    { question: "What is the Saint Hedwig prayer?", answer: "Any sincere petition asking her intercession. A common pattern thanks God for her charity, names a need, and asks for salvation as well as help." },
    { question: "Can I pray to Saint Hedwig for money?", answer: "Yes, as petition for legitimate need. No, as a demand that God owe you wealth. Pair prayer with honest work and justice toward creditors." },
    { question: "Is there an official Church prayer I must use?", answer: "The Mass of her memorial has official texts. Popular prayers are devotion. The texts on this page are original aids, not Missal propers." },
    { question: "How often should I pray it?", answer: "Daily in a crisis is fine. A novena gives nine consecutive days. Frequency does not purchase an outcome." },
    { question: "Where is the same guide on Catholic Bible Online?", answer: "https://catholicbibleonline.com/blog/saint-hedwig-prayer/ — the same path as this page." },
    { question: "Should I light a candle?", answer: "You may. A candle is a sacramental sign, not a fee. Prayer without superstition is enough." },
    { question: "What if nothing changes?", answer: "Keep praying, keep acting, consider confession and counsel. God's answer may be strength, a new path, or help through other people." },
    { question: "Can children pray this?", answer: "Yes. Teach them to name a real need and to share something small with someone else." },
  ],
};

export default guide;
