import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const BUDGET_TEMPLATE = "https://excel.directory/templates/budget/";

const guide: LiturgicalFeastGuide = {
  slug: "catholic-family-budget",
  title: "Catholic Family Budget: How to Plan a Month at Home",
  h1: "How to Make a Catholic Family Budget, One Month at a Time",
  description:
    "A simple way to plan family money at home: giving first, a sample month with amounts, First Communion and Christmas costs, and a 20-minute money talk.",
  keywords:
    "catholic family budget, christian family budget, family budget spreadsheet, how to make a family budget, monthly family budget example, church giving in a budget, household budget for catholics, budgeting as a couple, catholic budgeting",
  readTime: "8 min",
  datePublished: "2026-12-23",
  crumb: "Catholic Family Budget",
  category: "Catholic Living",
  lede:
    "Most families do not need a lecture about money. They need to know, on an ordinary evening, whether the car repair and the First Communion dress can both happen this month. A budget answers that question before it turns into an argument. This is a plain way to make one, with room in it for the parish, the poor and the feasts you want to celebrate.",
  answer:
    "To make a Catholic family budget, write down the income you can count on after taxes, set aside what you will give, then cover housing, food, bills and debt. Next come savings and the costs of the year that you already know are coming, such as Christmas or a First Communion. What is left is for everything else. Write down what you spend, and look at it together once a week. The Church does not set a percentage for giving. It asks each person to help according to his or her abilities.",
  facts: [
    { label: "Time to set up", value: "About one evening" },
    { label: "Time to keep going", value: "About 20 minutes a week" },
    { label: "What you need", value: "Recent bank statements, and a notebook or a spreadsheet" },
    { label: "How much to give", value: "No fixed percentage; according to your means (CCC 2043)" },
  ],
  timelineHeading: "Your first month, step by step",
  timeline: [
    { when: "Before you start", what: "Gather the last two or three bank and card statements. You are only looking, not judging anyone." },
    { when: "The first evening", what: "Write down your income, your giving and your fixed bills. Then give every remaining dollar a purpose." },
    { when: "Each week", what: "Enter what you spent and check two or three categories. Groceries and eating out usually tell you the most." },
    { when: "Mid-month", what: "Move money between categories if you need to. Changing the plan is part of having one." },
    { when: "The last day", what: "Compare the plan with what happened, thank God for what was provided, and correct next month's numbers." },
  ],
  sections: [
    {
      id: "why-it-belongs-to-faith",
      heading: "Is a budget a matter of faith?",
      paragraphs: [
        `In a small way, yes. Jesus once asked a crowd which of them, "having a mind to build a tower, doth not first sit down and reckon the charges that are necessary" ({{${CBO}luke/14/|Luke 14:28}}). He was speaking about the cost of following him, but everyone understood the picture. Sensible people sit down and count first.`,
        `He also said, "He that is faithful in that which is least is faithful also in that which is greater" ({{${CBO}luke/16/|Luke 16:10}}). The grocery bill is a good example of "that which is least."`,
        "None of this means that a tidy budget makes anyone holier, or that a family short of money has failed. Many budgets are tight because wages are low or someone is sick. For the teaching behind this, with the Catechism references, read our guide to [[/blog/catholic-stewardship-financial-responsibility/|Catholic stewardship and family money]]. This page stays at the kitchen table.",
      ],
    },
    {
      id: "giving-first",
      heading: "Put your giving on the first line",
      paragraphs: [
        `If you give from what is left at the end of the month, there is often nothing left. St. Paul gave the Corinthians a practical habit: "On the first day of the week, let every one of you put apart with himself, laying up what it shall well please him" ({{${CBO}1-corinthians/16/|1 Corinthians 16:2}}). Decide early, set it aside, and stop worrying about it.`,
        "How much? The Church gives no number. Some families give a tenth, and others begin with one or two percent and raise it when they can. Our [[/blog/catholic-tithing-guide/|guide to Catholic tithing]] explains the question of ten percent.",
        `If this is a year when you are the ones who need help, a very small amount is enough, and so is an hour of your time. Jesus noticed the widow with two small coins ({{${CBO}mark/12/|Mark 12:41-44}}). You may also ask your parish for help without shame. That is one of the things the collection is for.`,
      ],
    },
    {
      id: "sample-month",
      heading: "A sample month for a family of four",
      paragraphs: [
        "This is an invented family with $5,200 a month after taxes. The amounts are only an example, because rent in one city can be double the rent in another. Look at the order of the lines and at the total, which comes to exactly $5,200. Nothing is left without a purpose.",
      ],
      table: {
        caption: "Example: one month, $5,200 after taxes",
        headers: ["Category", "Plan", "What goes in it"],
        rows: [
          ["Parish and charity", "$260", "Sunday offering, second collections, a cause you support"],
          ["Housing", "$1,650", "Rent or mortgage"],
          ["Utilities", "$290", "Power, water, internet, phones"],
          ["Groceries", "$820", "Food and household supplies"],
          ["Transportation", "$480", "Gas, car payment, repairs, bus fares"],
          ["Insurance and health", "$420", "Premiums, prescriptions, visits to the doctor"],
          ["Debt payments", "$300", "Cards and loans"],
          ["Children and school", "$230", "Fees, shoes, sports, religious education"],
          ["Feasts and family events", "$120", "Saved every month; see the next section"],
          ["Savings", "$350", "Emergencies first, then longer goals"],
          ["Eating out and fun", "$180", "Enjoyed without guilt, because it was planned"],
          ["Everything else", "$100", "The things nobody saw coming"],
        ],
      },
      list: [
        "If the total is more than your income, change the plan now, on paper, where it hurts less.",
        "If your income goes up and down, plan with a low month. In a good month, put the difference into savings.",
        "Give each adult a small amount that needs no explanation. It prevents a surprising number of quarrels.",
      ],
    },
    {
      id: "feasts-and-sacraments",
      heading: "Plan for the costs of the Church year",
      paragraphs: [
        "Christmas comes on the same day every year and still surprises many bank accounts. A First Communion or a Confirmation is known months ahead. Add up these costs for the whole year, divide by twelve, and save that amount monthly. For our example family it looks like this.",
      ],
      table: {
        caption: "Example: yearly costs turned into a monthly amount",
        headers: ["Occasion", "For the year"],
        rows: [
          ["Christmas gifts and meals", "$720"],
          ["A Baptism, First Communion or Confirmation in the family", "$240"],
          ["Easter dinner and clothes for the children", "$120"],
          ["Parish camp, retreat or pilgrimage", "$240"],
          ["Extra almsgiving in Lent and Advent", "$120"],
          ["Total", "$1,440, or $120 a month"],
        ],
      },
      callout: {
        label: "A feast does not have to be expensive",
        text: `Proverbs says, "It is better to be invited to herbs with love, than to a fatted calf with hatred" ({{${CBO}proverbs/15/|Proverbs 15:17}}). A borrowed Communion dress and a cake made at home are enough. The sacrament is the great gift of the day.`,
      },
    },
    {
      id: "notebook-or-spreadsheet",
      heading: "Notebook or spreadsheet?",
      paragraphs: [
        "Use whatever you will still be using in March. A notebook is fine for a simple month: one page, two columns, plan and actual. Some couples prefer cash in envelopes because they can see the money going down.",
        `A spreadsheet helps when there are many categories, or when two people need to see the same numbers. You can build one yourself, or begin with a ready-made file such as this free {{${BUDGET_TEMPLATE}|monthly budget spreadsheet}}. It holds a full year in one file, works in Excel and Google Sheets, and shows the plan, the actual amount and what is left in each category.`,
        "Whichever file you choose, change the category names before anything else. Most budget templates have no line for the parish or for a First Communion, so type over the ones you do not need. In that file, the names are on the Setup sheet, and the example entries should be cleared before you add your own.",
        "Do not write card numbers or passwords in a budget file. It only needs dates, descriptions and amounts.",
      ],
    },
    {
      id: "money-talk",
      heading: "The 20-minute money talk",
      paragraphs: [
        "The numbers are usually the easy part. Talking about them is harder, especially when one of you saves and the other spends. A short talk at a fixed time, perhaps on Sunday afternoon, is kinder than a long one after a bad surprise.",
      ],
      list: [
        "Begin with a short prayer, even one Our Father. \"Give us this day our daily bread\" is a prayer about the household.",
        "Name one thing that went well this week.",
        "Look at the categories that are nearly used up, and decide together what to do.",
        "Say what is coming in the next two weeks: a birthday, a bill, a school trip.",
        "Stop after 20 minutes. If something is still open, write it down for next week.",
      ],
      callout: {
        label: "What about the children?",
        text: "They do not need to carry adult worries, but they can learn. Let them put the envelope in the collection basket, or help choose the family's charity in Lent. Three jars marked give, save and spend teach a small child most of what is on this page.",
      },
    },
    {
      id: "when-it-does-not-work",
      heading: "When the month does not add up",
      paragraphs: [
        "Almost nobody gets the first month right. You will forget a bill, and the grocery number will be too hopeful. Correct it and go on. By the third month the plan usually begins to look like your real life.",
        "If the income does not cover the basics even with a careful plan, the budget has still told you something true, and it is time to ask for help. Speak with your parish office, the St. Vincent de Paul Society or your local Catholic Charities. For debt, look for a nonprofit credit counselor, and be careful with any company that wants a fee before it has done anything for you.",
        "Worry about money can be heavy at night. You can bring it to God with the [[/blog/novena-for-financial-help-catholic/|novena for financial help]] while you take the practical steps during the day.",
      ],
    },
  ],
  prayerHeading: "A prayer before you open the bills",
  prayer:
    "Lord, everything in this house came from your hand. Thank you for the work we have and for the food on this table. Give us clear heads and gentle words as we look at these numbers. Show us what we truly need, what can wait, and what belongs to someone poorer than we are. Keep us from fear and from envy. St. Joseph, who worked to feed the Holy Family, pray for our home. Amen.",
  related: [
    { href: "/blog/catholic-stewardship-financial-responsibility/", label: "Catholic stewardship and family money" },
    { href: "/blog/catholic-tithing-guide/", label: "Catholic tithing: do you have to give ten percent?" },
    { href: "/blog/almsgiving-catholic-meaning/", label: "What almsgiving means for Catholics" },
    { href: "/blog/what-is-the-domestic-church/", label: "What is the domestic church?" },
    { href: "/blog/prayer-to-st-joseph/", label: "Prayer to St. Joseph" },
    { href: "https://catholicbibleonline.com/novenas/financial-help/", label: "Novena for financial help with St. Matthew on Catholic Bible Online" },
  ],
  faqs: [
    {
      question: "How do I start a family budget if I have never made one?",
      answer:
        "Start with one month. Write down your income after taxes, your giving, your fixed bills and an honest guess for groceries and gas. Give the rest a purpose, then record what you spend. The first month is mostly for learning your real numbers.",
    },
    {
      question: "How much should a Catholic family give to the Church?",
      answer:
        "The Church does not set a percentage. The Catechism says the faithful provide for the needs of the Church, each according to his own ability (CCC 2043). Some families give ten percent, and others start with much less and increase it over time.",
    },
    {
      question: "Should we give to the parish if we are in debt?",
      answer:
        "You must be just to the people you owe, and you must feed your family. Within those limits, many people in debt still give a small, steady amount. When money is not possible, time and prayer are real gifts too. A priest can help you decide in peace.",
    },
    {
      question: "What categories should a Catholic family budget have?",
      answer:
        "Giving, housing, utilities, groceries, transportation, insurance and health, debt, children and school, feasts and family events, savings, fun, and a small line for surprises. Fewer categories are easier to keep up.",
    },
    {
      question: "Is a spreadsheet better than a budgeting app?",
      answer:
        "Neither is better for everyone. An app can bring in transactions for you, but it may charge a fee and ask for access to your bank. A spreadsheet takes a few minutes of typing each week and stays in your own files.",
    },
    {
      question: "How do we budget when our income changes every month?",
      answer:
        "Plan around a low month and cover giving, housing, food and bills first. When a better month comes, move the extra into savings so that it can carry you through the next slow one.",
    },
  ],
};

export default guide;
