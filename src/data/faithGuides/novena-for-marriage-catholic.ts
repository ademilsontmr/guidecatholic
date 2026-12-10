import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_MARRIAGE = "https://catholicbibleonline.com/novenas/marriage/";
const CBO_GOOD_HUSBAND = "https://catholicbibleonline.com/novenas/good-husband/";
const CBO_GOOD_WIFE = "https://catholicbibleonline.com/novenas/good-wife/";

const guide: LiturgicalFeastGuide = {
  slug: "novena-for-marriage-catholic",
  title: "Novena for Marriage: A 9-Day Catholic Prayer for a Struggling Marriage, a Stronger Marriage or a Future Spouse",
  h1: "Novena for Marriage",
  description: "How to pray a Catholic novena for marriage: for a marriage in trouble, for a good marriage to grow, or for a future husband or wife. What the Church teaches about marriage, the saints to ask (Louis and Zélie Martin, Joachim and Anne, St. Rita, St. Monica, St. Raphael), an intention and a reading for each of the nine days, practical help such as Retrouvaille, and what to do when there is abuse.",
  keywords: "novena for marriage, catholic novena for marriage, prayer for a struggling marriage, novena for marriage restoration, novena for a future spouse, prayer to find a husband, prayer to find a wife, patron saint of marriage, louis and zelie martin novena, novena for marriage problems",
  readTime: "11 min",
  datePublished: "2026-05-30",
  dateModified: "2026-12-10",
  crumb: "Novena for Marriage",
  category: "Prayers & Devotions",
  lede: "Some people pray for their marriage because it is breaking. Others pray because it is good and they want it to last. And many pray for a marriage that has not begun yet, for the person they hope to meet. A novena for marriage holds all three before God for nine days and asks for the grace the sacrament promises.",
  answer: "A novena for marriage is nine consecutive days of prayer for a marriage: to heal one in trouble, to strengthen one that is good, or to ask God for a faithful spouse. It can be prayed at any time, alone or as a couple. Catholics often ask the intercession of Sts. Louis and Zélie Martin (memorial July 12), Sts. Joachim and Anne (July 26), St. Rita, St. Monica, St. Raphael the Archangel and Mary, Undoer of Knots. A novena works with, not instead of, the practical help a marriage may need: honest conversation, counseling, a program such as Retrouvaille, Confession and the Eucharist. Where there is abuse, the first duty is safety; the Church does not ask anyone to stay in danger.",
  facts: [
    { label: "Length", value: "Nine consecutive days, any time" },
    { label: "Patrons", value: "Louis and Zélie Martin, Joachim and Anne" },
    { label: "Key reading", value: "Tobit 8:4–8" },
    { label: "Catechism", value: "CCC 1601, 1638–1642" },
  ],
  timelineHeading: "Marriage in the story of salvation",
  timeline: [
    { when: "The beginning", what: "God creates man and woman and makes them \"one flesh\" (Genesis 2:24). Marriage is part of creation before it is a sacrament." },
    { when: "Book of Ruth", what: "Ruth's faithfulness to Naomi and her marriage to Boaz place a foreigner in the line of David and of Jesus." },
    { when: "Book of Tobit", what: "The archangel Raphael guides Tobias to Sarah. On their wedding night the couple pray together before anything else (Tobit 8:4–8)." },
    { when: "Cana", what: "Jesus works his first sign at a wedding, at his mother's request, when the wine runs out (John 2:1–11)." },
    { when: "Jesus' teaching", what: "\"What God has joined together, no human being must separate\" (Mark 10:9)." },
    { when: "1st century", what: "St. Paul calls husbands and wives to \"be subordinate to one another out of reverence for Christ\" and compares marriage to Christ's love for the Church (Ephesians 5:21–33)." },
    { when: "October 18, 2015", what: "Pope Francis canonizes Louis and Zélie Martin, the parents of St. Thérèse, the first married couple canonized together." },
  ],
  sections: [
    {
      id: "teaching",
      heading: "What the Church teaches about marriage",
      paragraphs: [
        "The Catechism describes marriage as a covenant by which a man and a woman establish \"a partnership of the whole of life,\" ordered to their good and to the procreation and education of children, and raised by Christ to the dignity of a sacrament (CCC 1601). The spouses themselves are the ministers of the sacrament; the grace they receive is meant \"to perfect the couple's love and to strengthen their indissoluble unity\" (CCC 1641).",
        "That grace does not run out on the wedding day. It is there for the ordinary years and the hard ones. Praying a novena for your marriage is a way of asking God to do what he promised at the altar: to stay in the marriage with you. Read the wedding at Cana in {{" + CBO + "john/2/|John 2}} and the prayer of Tobias and Sarah in {{" + CBO + "tobit/8/|Tobit 8}}.",
      ],
      callout: {
        label: "Mutual, not one-sided",
        text: "Ephesians 5 is sometimes quoted as if only the wife has duties. The passage begins with \"Be subordinate to one another out of reverence for Christ\" (Ephesians 5:21) and asks husbands to love their wives \"as Christ loved the church and handed himself over for her.\" It is a call to self-giving on both sides, never a license for control.",
      },
    },
    {
      id: "intentions",
      heading: "Three ways to pray this novena",
      list: [
        "For a struggling marriage. Name the wound honestly: distance, resentment, infidelity, money, in-laws, addiction, grief. Ask for the grace of conversion in yourself first, then for your spouse, and for one concrete step toward healing. If your spouse will not pray with you, pray alone; you are still praying for the marriage.",
        "For a good marriage to grow. Couples who are doing well pray this novena too: before an anniversary, a move, a new baby, or simply because they do not want to drift. Pray it together if you can, even for five minutes before bed.",
        "For a future spouse. Single Catholics pray for the person they hope to marry, often asking St. Raphael, who led Tobias to Sarah, and St. Anne. Pray also for your own readiness: freedom, generosity, and the patience to wait. Catholic Bible Online has a {{" + CBO_GOOD_HUSBAND + "|novena for a good husband}} and a {{" + CBO_GOOD_WIFE + "|novena for a good wife}}.",
      ],
    },
    {
      id: "days",
      heading: "The nine days of the novena",
      paragraphs: [
        "Use these intentions with the daily prayers of the {{" + CBO_MARRIAGE + "|novenas for marriage on Catholic Bible Online}}. Each day add an Our Father, a Hail Mary and a Glory Be, and, if you can, read the passage listed.",
      ],
      table: {
        caption: "A novena for marriage: an intention and a reading for each day",
        headers: ["Day", "Pray for", "Read"],
        rows: [
          ["1", "Gratitude for the gift of marriage, and for your spouse (or future spouse) as God sees them", "{{" + CBO + "genesis/2/|Genesis 2:18–24}}"],
          ["2", "Humility to see your own part in what has gone wrong", "{{" + CBO + "matthew/7/|Matthew 7:1–5}}"],
          ["3", "Patient, kind love that keeps no record of wrongs", "{{" + CBO + "1-corinthians/13/|1 Corinthians 13:4–7}}"],
          ["4", "Forgiveness asked and given, and the courage to say \"I'm sorry\" first", "{{" + CBO + "colossians/3/|Colossians 3:12–15}}"],
          ["5", "Honest, gentle conversation, and the help of a good counselor or priest", "{{" + CBO + "ephesians/4/|Ephesians 4:25–32}}"],
          ["6", "Mutual self-giving, as Christ gave himself for the Church", "{{" + CBO + "ephesians/5/|Ephesians 5:21–33}}"],
          ["7", "Your children, your families of origin, and peace with in-laws", "{{" + CBO + "ruth/1/|Ruth 1:16–17}}"],
          ["8", "Faithfulness in body and heart, and protection from temptation", "{{" + CBO + "song-of-solomon/8/|Song of Songs 8:6–7}}"],
          ["9", "That your home be a place where Christ is welcome, and thanksgiving for every grace", "{{" + CBO + "tobit/8/|Tobit 8:4–8}}"],
        ],
      },
    },
    {
      id: "how",
      heading: "How to pray the novena, step by step",
      list: [
        "Choose your intention: healing, growth, or a future spouse. Write it down.",
        "Pick a time you can keep for nine days. Couples often pray at night; five or ten minutes is enough.",
        "Begin with the Sign of the Cross and a moment of silence. Offer the day's intention from the table above.",
        "Pray the day's prayer from the {{" + CBO_MARRIAGE + "|Catholic Bible Online marriage novena}}, then an Our Father, a Hail Mary and a Glory Be.",
        "Read the day's passage slowly. If you are praying together, each of you can say one sentence about it, without arguing.",
        "End by asking the intercession of Sts. Louis and Zélie Martin, St. Rita or St. Monica, and make the Sign of the Cross.",
        "If you can, go to Confession and Mass during the nine days. If you miss a day, pray it when you remember and continue.",
      ],
      paragraphs: [
        "For the general method of any novena, see [[/blog/how-to-pray-a-novena-guide/|how to pray a novena]]. For short prayers to use every day, see our [[/blog/catholic-prayer-for-marriage/|Catholic prayers for marriage]] and [[/blog/how-to-pray-with-your-spouse-catholic/|how to pray with your spouse]].",
      ],
    },
    {
      id: "saints",
      heading: "Saints to ask for help",
      list: [
        "Sts. Louis and Zélie Martin. A watchmaker and a lace-maker in 19th-century France who buried four of their nine children and kept faith through illness and grief. Memorial July 12. A novena ending on July 12 runs from July 3 to July 11 (in 2027, Saturday to Sunday).",
        "Sts. Joachim and Anne. The parents of Mary, honored on July 26, are invoked for married couples and for grandparents.",
        "St. Rita of Cascia. Married to a violent man, she prayed for him until his conversion, and is invoked for difficult marriages. See the [[/blog/st-rita-novena-impossible-causes/|St. Rita novena]].",
        "St. Monica. Patient with a hot-tempered husband who was baptized before his death. See the [[/blog/st-monica-novena-for-children/|St. Monica novena]].",
        "St. Raphael the Archangel. The guide of Tobias, invoked by those praying for a spouse. His feast is September 29 with Michael and Gabriel.",
        "Mary, Undoer of Knots. For marriages tangled by old hurts. See the [[/blog/undoer-of-knots-novena-guide/|Undoer of Knots novena]].",
      ],
    },
    {
      id: "practical",
      heading: "Prayer and practical help together",
      paragraphs: [
        "God usually answers prayer for a marriage through people and choices. While you pray, take one step each week that you can actually keep.",
      ],
      list: [
        "Talk with a priest, or with a counselor who respects your faith and your marriage vows.",
        "If the marriage is in serious trouble, look into Retrouvaille, a Catholic-rooted program for couples in deeply troubled marriages, including couples already separated.",
        "Pray together daily, even briefly, and go to Mass together when you can.",
        "Protect time for each other: a walk, a meal, an evening without screens.",
        "Ask your parish about marriage enrichment, and for engaged couples, a good marriage preparation program.",
        "Read our [[/blog/catholic-marriage-guide/|guide to Catholic marriage]] and, if your whole household needs peace, the [[/blog/novena-for-family-peace-catholic/|novena for family peace]].",
      ],
      callout: {
        label: "If there is abuse",
        text: "Abuse is not a cross you must carry in silence. If you or your children are in danger, call 911 or the National Domestic Violence Hotline at 1-800-799-7233 (U.S.). The Church permits separation when living together has become dangerous or unbearable (CCC 2383). Praying for your spouse never requires you to remain in harm's way.",
      },
    },
    {
      id: "separation",
      heading: "After separation or divorce",
      paragraphs: [
        "If you are already separated, you can still pray this novena: for healing, for your children, and, where it is safe and possible, for reconciliation. Divorced Catholics remain members of the Church and are welcome at Mass; a divorced Catholic who has not remarried may receive Communion. Questions about the validity of a marriage are handled through the tribunal. See our pages on [[/blog/catholic-teaching-on-divorce/|what the Church teaches about divorce]] and the [[/blog/catholic-annulment-process/|annulment process]], and the [[/blog/novena-for-broken-heart-catholic/|novena for a broken heart]].",
      ],
    },
    {
      id: "when",
      heading: "When to pray it",
      paragraphs: [
        "A marriage novena has no fixed date. Many couples finish it on their wedding anniversary, on July 12 (Louis and Zélie Martin) or July 26 (Joachim and Anne), or before a hard conversation, a move or the birth of a child. You can also place it in the year using the [[/blog/catholic-novena-calendar/|Catholic novena calendar]], and pray the daily prayers on {{" + CBO_MARRIAGE + "|Catholic Bible Online}}.",
      ],
      callout: {
        label: "Trust, not a formula",
        text: "A novena does not override anyone's free will, including your spouse's, and no prayer is \"guaranteed\" to restore a marriage by a certain date. It opens your own heart to grace and entrusts the other person to God. Keep praying after the ninth day, and let the novena change how you act toward your spouse today.",
      },
    },
  ],
  prayerHeading: "A prayer for our marriage",
  prayer: "Lord Jesus, you were a guest at the wedding in Cana and you did not let the feast run dry. Look at our marriage (or the marriage I hope for) and see what is missing. Where there is hurt, bring healing. Where there is distance, bring us back to each other. Where pride keeps us apart, give me the humility to take the first step. Teach us to love as you love, to forgive as you forgive, and to make our home a place of peace. Saints Louis and Zélie, Saint Rita and Saint Monica, pray for us. Holy Mary, Mother of God, pray for us. Amen.",
  related: [
    { href: "/blog/catholic-prayer-for-marriage/", label: "Catholic prayers for marriage" },
    { href: "/blog/how-to-pray-with-your-spouse-catholic/", label: "How to pray with your spouse" },
    { href: "/blog/undoer-of-knots-novena-guide/", label: "Mary, Undoer of Knots novena" },
    { href: "/blog/novena-for-family-peace-catholic/", label: "Novena for family peace" },
    { href: "/blog/st-rita-novena-impossible-causes/", label: "St. Rita novena" },
    { href: "/blog/catholic-marriage-guide/", label: "Guide to Catholic marriage" },
  ],
  faqs: [
    { question: "Who is the patron saint of marriage?", answer: "Several saints are invoked. Sts. Louis and Zélie Martin, canonized together in 2015, are widely asked for married couples; Sts. Joachim and Anne, St. Rita of Cascia and St. Monica are also traditional patrons. St. Raphael is invoked by those praying for a spouse." },
    { question: "Can I pray a novena for my marriage if my spouse won't pray with me?", answer: "Yes. Pray it on your own and include your spouse by name each day. Ask first for your own conversion; that is the part of the marriage you can change." },
    { question: "Is there a novena to find a husband or wife?", answer: "Yes. Many single Catholics ask St. Raphael, who guided Tobias to Sarah, or St. Anne. Catholic Bible Online has a novena for a good husband and a novena for a good wife. Pray also for your own readiness for marriage." },
    { question: "Does the Church require me to stay in an abusive marriage?", answer: "No. The Church permits separation when living together has become dangerous (CCC 2383). If you are in danger, call 911 or the National Domestic Violence Hotline at 1-800-799-7233." },
    { question: "What is Retrouvaille?", answer: "A Catholic-rooted program for couples in seriously troubled marriages, including couples who are already separated. It combines a weekend with follow-up sessions led by couples who have been through crisis themselves." },
    { question: "When should I finish a marriage novena?", answer: "Any day. Many couples end it on their wedding anniversary, on July 12 (Louis and Zélie Martin) or on July 26 (Joachim and Anne)." },
    { question: "Can a divorced Catholic pray this novena?", answer: "Yes. Divorced Catholics remain members of the Church. Pray for healing, for your children and, where safe and possible, for reconciliation." },
    { question: "Where can I find the daily prayers?", answer: "The full daily prayers are on Catholic Bible Online's marriage novena page, catholicbibleonline.com/novenas/marriage/." },
  ],
};

export default guide;
