# How we write, and how we prove what we say

Read by the daily writer (`daily-articles.md`) and the daily improver (`improve-articles.md`). Two readers wrote to us in December 2026: one said a page sounded like a machine, and a priest corrected a date. Both were right. These rules exist so that neither happens again. The checker applies part of them; you apply all of them.

# Part 1. Write like a person who knows the subject

Before writing, answer three questions for yourself: who is reading, what do they want to know, and what do I know now that they do not? If you cannot answer the third, you have not read enough. Go back to the sources.

**The first sentence answers the reader.** Someone who asks "When is the Feast of the Holy Family?" gets the date first. Do not describe the reader ("Catholics who seek..."), the subject's importance or what the page will do. Each section starts the same way, with a fact, an answer or something to do.

**Bad.** This paragraph was on our site:

> Catholics approaching Christmas solemnity and octave home prayer need clarity before sentiment. Stephen's blood follows Bethlehem's song. The Roman Rite already orders the season; home prayer should echo the altar, not compete with it. John's love follows Stephen's courage.

It has 40 words and no information. A reader who did not know who Stephen was still does not. Every sentence is a slogan: "X before Y", "X follows Y", "X orders Y", "X, not Y".

**Good.** The same subject, told to someone:

> The day after Christmas the vestments are red, because December 26 is the feast of St. Stephen, the first Christian to be killed for his faith. He was one of the seven men chosen to help the apostles care for widows in Jerusalem. As he was being stoned he prayed for the men who were killing him (Acts 7), as Jesus had done on the cross.

More pairs:

| Bad | Good |
| --- | --- |
| Depth beats a cluttered checklist. | Choose one of these prayers and keep it all week. |
| Holy Family is anchored in Scripture and living Tradition. | Luke says that Jesus went back to Nazareth with Mary and Joseph and was subject to them (Luke 2:51). |
| Receive the Eucharist as medicine, not reward. | You do not have to deserve Communion. You do need to be free of mortal sin, so go to confession first if you are not. |
| The mystery is stable; the believer is not. | (Cut it. It says nothing the reader can use.) |
| Eucharist means thanksgiving before turkey or tamales. | "Eucharist" comes from the Greek word for thanksgiving. |

**Habits the checker refuses**

- "X before Y", "X beats Y", "X's this follows Y's that": say who did what, and why it matters.
- "X, not Y", "not just X but Y", "rather than Y": at most twice in a page, and only to correct a mistake people really make.
- Two short halves around a semicolon: at most twice in a page.
- Three or more sentences of seven words or fewer in a row.
- Openings that give nothing: "Few feasts...", "There is something...", "Throughout history...", "This guide explains...".
- Figures that hide the lack of a fact: "echo the altar", "a stream older than", "invites us to reflect", "reminds us that", "deeply rooted", "timeless".
- The same sentence twice in a page, or a sentence that would fit any other feast or saint if you changed the name.

**An improved page is one text.** The rules of this part apply to every paragraph of it, also to the ones you did not write, and the checker reads them all. A long page may have a few more contrasts and balanced halves, one for every 400 words. The checker knows only some patterns: read each old paragraph aloud too, and rewrite the ones made for effect ("Their journey is ours: to seek, to find, to worship"; "What star has God given me?"). Keep Scripture, liturgical texts, the Catechism, prayers and facts already proven as they are.

**Read it aloud.** The checker finds only patterns it knows. After it prints OK, read the whole text as if to a friend at the parish door. Rewrite any sentence you would not say to them, and any sentence after which they would ask "meaning what?". Do not replace one trick with another to pass the check.

# Part 2. Prove every fact, in a separate step

Writing and checking are two jobs. Finish the text first. Then stop being the writer: you are now an editor who trusts nothing in it.

**What needs a proof:** every date and year, pope, council, document, saint's life or feast, canon, number of the Catechism, rule or custom of the liturgy (also "the priest wears white"), what the Church teaches or asks, tradition, obligation, indulgence, miracle, quotation and Scripture reference.

1. `node scripts/facts.mjs list <file>` prints the sentences without a proof. Also look for facts it did not notice.
2. For each one **open the source again, now**. Do not rely on memory, on your notes, or on a search result's summary.
3. Read the sentences around the one you will copy. Does the page say what our sentence says, with the same subject, the same place and the same time? If it says less, make our sentence say less.
   "He joined the Dominicans in 1222" is not proven by "he had returned from Italy in 1222": the year is there, and the event is another. A rule "in the United States" is not proven by the general law: it needs a source of the United States.
4. Write the proof at the very end of the page's file, after `export default`, in this comment. It never appears on the site:

```
/* FACTS
[
 {
  "claim": "Benedict XV extended it to the universal Church in 1921.",
  "source": "https://www.newliturgicalmovement.org/2022/01/the-feast-of-holy-family.html",
  "evidence": "In 1921, after the ravages of the first World War, he placed the feast on the universal calendar",
  "scope": "universal Church"
 }
]
*/
```

- `claim`: the whole sentence of our page, exactly, or at least most of it. Proving only a fragment leaves the rest unproven. It may be a list, when the page says the same thing in more than one place.
- `evidence`: 4 to 70 words of the source, exactly. The checker opens the page and looks for them. It also looks there for every quotation in the sentence. A sentence with facts from two sources has two proofs.
- `scope`: `universal Church`, `United States`, `one place` (a country, diocese or religious order), `former calendar`, or `not about a rule`.
- When our sentence names a pope, a year, a canon or a number, the evidence has to contain it. If the source says "he", copy from where the name appears, or add a second proof that has the name.

5. `node scripts/facts.mjs check <file>` until it prints OK. On an improved page both commands look only at the sentences that are new or changed.

**What the checker cannot see, and you must.** It does not read tables, headings or labels, and a sentence without a number or a known word passes unexamined. The worst error found in the rehearsal of these rules was in a table: it said that England and Wales keep the Epiphany on a Sunday, when their bishops had restored January 6 in 2017. So check every row of a table by hand, and every country in a list with a source that names that country. On an improved page also check the old dates, tables and country rules you did not write; well-known statements that are clearly right can stay as they are.

**If you cannot prove it, take it out.** If the article does not stand without it, do not publish: choose another subject, or say in the report that there is no article today. That is better than a guess. Never invent a source, a quotation or a number, never bend a sentence so that the checker accepts it, and never cite a page you did not open.

**Which sources.** First vatican.va (the Catechism, the Code of Canon Law, papal documents, the Acta), then the liturgical books and norms, the bishops' conference, dioceses, shrines and religious orders, the old Catholic Encyclopedia, and works of history that name their documents. Never Wikipedia, forums, social networks or personal blogs. For Scripture, the Douay-Rheims chapter at catholicbibleonline.com/bible/. The checker cannot open usccb.org or a PDF: if you could read the page, link it, and prove the statement with another page too. If it refused you, do not cite it. For the day's rank, colors and readings in the United States the source is `scripts/usccb-calendar.json`, with the field `"date": "2027-01-03"`.

**Two sources for history.** When a date, an institution or the life of a saint is not in an official document, find a second source. When they disagree, tell the reader, or say only what they agree on.

# Part 3. Things that are easily confused

Ask these questions about every statement that has a date or a rule. The checker asks for the `scope` because of them.

- **One place or the whole Church?** A feast usually begins in a diocese, a country or a religious order, and reaches the general calendar later. "Leo XIII instituted the feast of the Holy Family for the universal Church in 1893" was on our site and is false: in 1893 he approved it for the dioceses that asked, and Benedict XV extended it to the whole Church in 1921. Give both steps, with who did each.
- **Approved, extended, moved, renamed, or raised in rank?** They are different acts, often by different popes.
- **Today's calendar or the former one?** The calendar changed in 1969, and earlier in 1955 and 1960. An old book, or a page about the 1962 Missal, gives old dates and ranks. Say which calendar a date belongs to.
- **The United States or elsewhere?** Holy days of obligation, the transfer of Epiphany, Ascension and Corpus Christi, Friday penance and some feasts differ by country, and the Ascension even by province. Say where the rule applies.
- **Latin Church or Eastern Catholic Churches?** Fasts, feasts and canon law differ.
- **Doctrine, law, custom, or legend?** "The Church teaches", "canon law requires", "many families", and "a medieval story says" are not interchangeable.
- **Who said it?** Many sayings of saints are misattributed. Without the work and the place in it, leave the quotation out.
- **Two people with one name:** the several Johns, Jameses, Marys and Theresas, and popes with the same name.
- **The day of death, of canonization and of the feast** are three dates.

# Part 4. When a text does not pass

Everything here is automatic. Nobody is waiting to answer a question, so never stop to ask one, and never publish something unproven so as not to miss a day.

1. **Correct it and check again.** Read each problem, fix the cause, run the check again. Do this as often as it brings the text closer, up to five rounds.
2. **Still refused, or a fact the text depends on cannot be proven?**
   - A new article: take out that part if the article stands without it. If it does not, choose another subject and start again, at most twice.
   - An improved page: undo the change you cannot prove, and deliver the rest if it is worth delivering.
3. **The Action refused a text that passed here?** Run the check again to see what changed, correct it and deliver once more under a new branch name.
4. **Nothing to deliver?** Leave it out and record why. It is an acceptable day:

```
git checkout -B claude/article-skip-<date>-<hour> origin/main      (for a page: claude/improve-skip-<date>-<hour>)
git commit --allow-empty -m "[CF-Pages-Skip] Skip: <subject, or the address of the page exactly as `next` printed it>" -m "<the reason in Portuguese, in one or two sentences: which fact, which sources you tried>"
git push origin HEAD
```

The commit changes no file. The Action writes the reason in `src/data/skippedArticles.json`, and the Control Center shows it. A page that was skipped goes back to the queue after 30 days, so the next run takes the following one.
