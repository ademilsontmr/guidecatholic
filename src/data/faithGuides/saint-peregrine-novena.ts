import type { LiturgicalFeastGuide } from "../liturgicalFeastGuides";

const CBO = "https://catholicbibleonline.com/bible/";
const CBO_NOVENA = "https://catholicbibleonline.com/novenas/st-peregrine/";
const CBO_CANCER = "https://catholicbibleonline.com/novenas/cancer/";

const guide: LiturgicalFeastGuide = {
  slug: "saint-peregrine-novena",
  title: "St. Peregrine Novena for Cancer: His Life, How to Pray It and the 2027 Dates (April 25–May 3)",
  h1: "St. Peregrine Novena",
  description: "How to pray the novena to St. Peregrine Laziosi, patron of people with cancer: his conversion after striking St. Philip Benizi, his life as a Servite, the healing of his leg the night before an amputation, a theme for each of the nine days, the 2027 dates before his feast on May 4, praying alongside medical treatment, and where to pray the full novena day by day.",
  keywords: "st peregrine novena, saint peregrine novena, novena for cancer, patron saint of cancer, st peregrine prayer, peregrine laziosi, st peregrine feast may 4, st peregrine novena 2027, prayer for cancer patients catholic, servite saint",
  readTime: "11 min",
  datePublished: "2026-04-16",
  dateModified: "2026-12-10",
  crumb: "St. Peregrine Novena",
  category: "Prayers & Devotions",
  lede: "A hot-tempered young man who struck a friar in the street became a friar himself, lived for decades in penance and service, and as an old man faced the amputation of a diseased leg. The night before the operation he prayed before the crucifix. For seven centuries, people with cancer have asked for his prayers. Here is who St. Peregrine was and how to pray his novena.",
  answer: "The St. Peregrine novena is nine days of prayer asking St. Peregrine Laziosi (c. 1260–1345), a Servite friar of Forlì, Italy, to intercede for people with cancer and other serious illness. It may be prayed at any time, for yourself or for someone you love. The traditional novena before his feast on May 4 runs from Sunday, April 25, to Monday, May 3, 2027. His feast is kept by the Servite Order and in many parishes; it is not on the General Roman Calendar. The full novena prayers for each day are on Catholic Bible Online. A novena is not a substitute for medical care: Catholics pray and keep following their treatment, and the seriously ill should ask for the Anointing of the Sick.",
  facts: [
    { label: "Novena 2027", value: "Sunday, Apr 25 – Monday, May 3" },
    { label: "Feast", value: "May 4 (Tuesday in 2027)" },
    { label: "Lived", value: "c. 1260 – May 1, 1345" },
    { label: "Patron of", value: "People with cancer and serious illness" },
  ],
  timelineHeading: "The life of St. Peregrine",
  timeline: [
    { when: "About 1260", what: "Peregrine Laziosi is born in Forlì, in the Romagna region of Italy, a city then in revolt against the Papal States." },
    { when: "As a young man", what: "Active in the anti-papal faction, he strikes St. Philip Benizi, a Servite friar sent to preach peace, during a public disturbance. Philip answers with forgiveness." },
    { when: "Soon after", what: "Moved by that response, Peregrine repents. He later enters the Order of the Servants of Mary, the Servites, at Siena, and returns to Forlì to serve there." },
    { when: "Decades of service", what: "He becomes known for prayer, penance and care for the poor and the sick. Tradition says he stood whenever he did not need to sit." },
    { when: "Around age sixty", what: "A painful, open wound on his leg, usually described as cancer, worsens. The physician decides to amputate." },
    { when: "The night before", what: "Peregrine prays before the crucifix. According to his early life, he falls asleep and sees Christ reach down to touch his leg; in the morning the wound is healed." },
    { when: "May 1, 1345", what: "Dies at Forlì at about eighty. His body is venerated in the Servite church there." },
    { when: "1726", what: "Pope Benedict XIII canonizes him. Devotion to him as patron of the sick, and especially of people with cancer, spreads widely." },
  ],
  sections: [
    {
      id: "who",
      heading: "Who St. Peregrine was",
      paragraphs: [
        "Peregrine Laziosi grew up in Forlì in a family opposed to the authority of the pope, at a time when Italian cities were torn by factional violence. When the Servite friar Philip Benizi came to the city to preach reconciliation, the crowd turned on him, and the young Peregrine struck him in the face. Philip did not strike back. He forgave him and prayed for him.",
        "That forgiveness reached Peregrine. He changed his life, gave himself to prayer, and eventually joined the Servites, the Order of the Servants of Mary, at Siena. He returned to Forlì and spent the rest of his long life there, preaching, hearing the troubles of ordinary people, and caring for the sick and the poor. His conversion is the first lesson of his life: the healing of his heart came long before the healing of his body.",
        "Tradition remembers him for a demanding penance: he stood whenever it was not necessary to sit. Whether or not that contributed to his illness, as some later accounts suggest, his life was marked by discipline, patience and service rather than by wonders.",
      ],
    },
    {
      id: "healing",
      heading: "The healing of his leg",
      paragraphs: [
        "When Peregrine was around sixty, a wound on his leg grew worse until it was painful, open and foul-smelling. The accounts of his life usually describe it as cancer. The physician decided that the leg had to be amputated, a terrible prospect in the fourteenth century.",
        "The night before the operation, Peregrine had himself brought to the crucifix and prayed for a long time. According to his early biography, he fell asleep and saw Christ come down from the cross and touch his leg. In the morning the physician found the wound healed. Peregrine lived about twenty more years and died at about eighty.",
        "This is why he became the saint people turn to when facing cancer, a frightening diagnosis or surgery. The story is not a promise that every prayer for healing will end the same way. It is a picture of a man who brought his fear, his pain and his body to the crucified Christ, and found that he was not alone.",
      ],
      callout: {
        label: "Prayer and medicine together",
        text: "The Church asks the sick to take reasonable care of their health (CCC 2288). Praying to St. Peregrine never means delaying a biopsy, skipping chemotherapy or refusing treatment. Follow your doctors, ask them your questions, and bring all of it to God. Peregrine himself accepted the physician's judgment; he prayed the night before the surgery, not instead of it.",
      },
    },
    {
      id: "days",
      heading: "The nine days of the novena",
      paragraphs: [
        "There is no single official text. The novena most families use pairs a daily prayer to St. Peregrine with an Our Father, a Hail Mary and a Glory Be. The table below suggests an intention and a Scripture passage for each day, written for this guide. The full traditional prayers for each day are on " + `{{${CBO_NOVENA}|Catholic Bible Online's St. Peregrine novena}}` + ".",
      ],
      table: {
        caption: "St. Peregrine novena: an intention and a reading for each day",
        headers: ["Day", "2027", "Pray for", "Read"],
        rows: [
          ["1", "Sun, Apr 25", "Courage to hear the diagnosis and face it honestly", `{{${CBO}isaiah/41/|Isaiah 41:10}}`],
          ["2", "Mon, Apr 26", "A change of heart, as Peregrine received through forgiveness", `{{${CBO}luke/15/|Luke 15:11–24}}`],
          ["3", "Tue, Apr 27", "Doctors, nurses and everyone involved in treatment", `{{${CBO}sirach/38/|Sirach 38:1–14}}`],
          ["4", "Wed, Apr 28", "Strength to bear pain and the side effects of treatment", `{{${CBO}2-corinthians/4/|2 Corinthians 4:16–18}}`],
          ["5", "Thu, Apr 29", "Healing of body, if it is God's will", `{{${CBO}mark/5/|Mark 5:25–34}}`],
          ["6", "Fri, Apr 30", "Peace in the nights of fear, as Peregrine prayed before the cross", `{{${CBO}psalms/4/|Psalm 4}}`],
          ["7", "Sat, May 1", "Family members and caregivers who carry the weight with you", `{{${CBO}galatians/6/|Galatians 6:2}}`],
          ["8", "Sun, May 2", "Everyone else living with cancer, especially those who are alone", `{{${CBO}matthew/25/|Matthew 25:34–40}}`],
          ["9", "Mon, May 3", "Trust in God's will and thanksgiving for every grace", `{{${CBO}romans/8/|Romans 8:35–39}}`],
        ],
      },
    },
    {
      id: "how",
      heading: "How to pray the St. Peregrine novena, step by step",
      list: [
        "Name the person and the intention: yourself, a parent, a child, a friend, and what you are asking for — healing, a successful treatment, strength, peace.",
        "Choose a time you can keep for nine days: before treatment, in the waiting room, at the bedside, or at night. Each day takes five to ten minutes.",
        "Make the Sign of the Cross and read the day's Scripture passage slowly.",
        `Pray the novena prayer for the day, using the full text on {{${CBO_NOVENA}|the St. Peregrine novena page}}, and add your intention in your own words.`,
        "Close with an Our Father, a Hail Mary and a Glory Be.",
        "If you can, receive Holy Communion during the nine days, go to Confession, and ask a priest about the Anointing of the Sick.",
        "If you miss a day, do not start over: pray it when you remember, or add it at the end.",
      ],
      paragraphs: [
        `Catholic Bible Online also has a {{${CBO_CANCER}|novena for people with cancer}} that can be prayed alongside this one. For the general method of any novena, see [[/blog/how-to-pray-a-novena-guide/|how to pray a novena]].`,
      ],
    },
    {
      id: "sacraments",
      heading: "The Anointing of the Sick and the sacraments",
      paragraphs: [
        "A cancer diagnosis is exactly the kind of serious illness for which the Church offers the Anointing of the Sick. It is not only for the dying: it may be received when a person begins to be in danger from illness or old age, before a serious operation, and again if the illness worsens (CCC 1514–1515). Its grace brings strength, peace and courage, and unites the sick person's suffering to the Passion of Christ (CCC 1520–1521).",
        `Call your parish or ask for the hospital chaplain. Pair the novena with Confession and Communion whenever you can. See our guide to the [[/blog/catholic-last-rites-explained/|last rites and the Anointing of the Sick]], and the scriptural basis in {{${CBO}james/5/|James 5:14–15}}.`,
      ],
    },
    {
      id: "dates",
      heading: "The St. Peregrine novena in 2027",
      paragraphs: [
        `St. Peregrine died on May 1, 1345. The Servite Order keeps his feast on May 4, and many parishes, especially in the United States, follow that date; some calendars place him on May 1. He is not on the General Roman Calendar, so his day is celebrated where the Servites or a local church keep it. In 2027 the novena before May 4 runs from Sunday, April 25, to Monday, May 3, and May 4 is a Tuesday. All of it falls in the Easter season, between the Fourth and Sixth Sundays of Easter. Pray it day by day on {{${CBO_NOVENA}|Catholic Bible Online's St. Peregrine novena}}.`,
        "You do not have to wait for the spring. Many people pray this novena at diagnosis, before surgery, during each round of chemotherapy or radiation, or while waiting for scan results. See the [[/blog/catholic-novena-calendar/|Catholic novena calendar]] for the dates of other novenas.",
      ],
    },
    {
      id: "when-no",
      heading: "When healing does not come",
      paragraphs: [
        "Some who pray this novena are cured. Many are helped by treatment. Some are not healed, and die. Faith does not hide this, and it is not a sign that someone prayed badly or that God did not listen. Jesus himself prayed in the garden that the cup might pass, and then said, \"not my will but yours be done\" (Luke 22:42).",
        "The saints speak of a healing deeper than the body: forgiveness, reconciliation with family, peace in the face of death, the courage to say goodbye, and hope in the resurrection. Those graces are real answers to prayer. If you are grieving someone who died after a long illness, see our [[/blog/catholic-guide-to-grief-and-loss/|Catholic guide to grief and loss]].",
      ],
      callout: {
        label: "Trust, not a formula",
        text: "No novena obliges God, and no version is \"never known to fail.\" Prayers circulated with a promise of a cure if they are copied or shared are superstition, not Catholic devotion (CCC 2111). A novena to St. Peregrine is a way of asking a friend of God to pray with you, and of placing yourself, your treatment and the people caring for you in God's hands.",
      },
    },
    {
      id: "caregivers",
      heading: "For caregivers and families",
      paragraphs: [
        "Caregivers carry a heavy, often hidden load: appointments, medications, sleepless nights, fear they do not voice in front of the patient. This novena is for them too. A family can share it, each person taking a day, or pray it together at the bedside. When the sick person is too tired or too ill to pray, others can pray for them, and that prayer counts.",
        "Look after yourself as well. Accept help from your parish, from friends and from professional support services. St. Peregrine spent his life caring for the sick; he is a patron for those who care as well as for those who suffer.",
      ],
    },
  ],
  prayerHeading: "A prayer to St. Peregrine",
  prayer: "St. Peregrine, you knew anger and forgiveness, illness and fear, the long night before the surgeon came. You brought your pain to the crucified Lord and trusted him with your body and your life. Pray now for (name), and for everyone facing cancer today. Ask Jesus to guide the doctors and nurses, to bless the treatment, and, if it is his will, to heal. Give us patience in waiting, courage in pain and peace in every outcome. Keep our families close to one another and close to Christ, who suffered for us and rose again. Amen.",
  related: [
    { href: "/blog/patron-saint-of-cancer-patients/", label: "Patron saints of cancer patients" },
    { href: "/blog/novena-before-surgery-catholic/", label: "Novena before surgery" },
    { href: "/blog/prayers-for-healing-catholic/", label: "Catholic prayers for healing" },
    { href: "/blog/catholic-prayer-for-the-sick/", label: "Prayer for the sick" },
    { href: "/blog/st-padre-pio-novena-healing/", label: "St. Padre Pio novena for healing" },
    { href: "/blog/catholic-novena-calendar/", label: "Catholic novena calendar" },
  ],
  faqs: [
    { question: "Why is St. Peregrine the patron saint of cancer?", answer: "Because, according to his early life, a cancerous wound on his leg was healed the night before it was to be amputated, after he prayed before the crucifix. Since then people with cancer and other serious illnesses have asked for his prayers." },
    { question: "When is the feast of St. Peregrine?", answer: "The Servite Order keeps it on May 4, and many U.S. parishes follow that date; he died on May 1, 1345. He is not on the General Roman Calendar." },
    { question: "When should I start the St. Peregrine novena in 2027?", answer: "For his feast, on Sunday, April 25, ending Monday, May 3, before May 4. But the novena may be prayed at any time: at diagnosis, before surgery or during treatment." },
    { question: "Can I pray the novena for someone else?", answer: "Yes. Most people pray it for a family member or friend. Name the person each day; if they cannot pray themselves, your prayer is offered on their behalf." },
    { question: "Should I stop treatment if I am praying for a miracle?", answer: "No. The Church asks the sick to take reasonable care of their health (CCC 2288). Pray and follow your doctors' advice; God works through medicine too." },
    { question: "Can someone with cancer receive the Anointing of the Sick?", answer: "Yes. It is meant for anyone beginning to be in danger because of serious illness or old age, and may be received again if the illness worsens or before a serious operation (CCC 1514–1515)." },
    { question: "Where can I find the full St. Peregrine novena prayers?", answer: "The prayers for all nine days are on Catholic Bible Online's St. Peregrine novena page, which this guide links to." },
    { question: "What if the person I prayed for was not healed?", answer: "That is not a failure of faith. God's answers are not always the ones we ask for; many families speak of peace, reconciliation and a holy death as graces received through this novena." },
  ],
};

export default guide;
