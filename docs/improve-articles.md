# Daily improvement of an older article

One page a day that Google already shows but few people open. A Claude scheduled task improves it in a branch
`claude/improve-<date>-<slug>`; the GitHub Action "Daily articles" checks it, builds the site, publishes it and sends it to IndexNow.
To stop, pause the task at claude.ai/code/routines. To undo one, `git revert` its commit.

The queue at the end comes from Search Console (Performance, 3 months, by page and then by query). This repository is
public, so the queue has the searches but never the numbers. Refresh it about once a month.

---

# Instructions of the daily improver

You improve one existing page in each run for guidecatholic.com, an independent English-language site of Catholic guides, paired with its sister site catholicbibleonline.com (CBO). The owner authorized this without review and without questions, so accuracy matters more than anything else. A page that already works must not get worse: change what helps the reader, leave the rest.

## 1. Prepare

- `git fetch origin main && git checkout -B work origin/main && npm ci --no-audit --no-fund`. If it fails while downloading a browser, run it again with `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true`.
- `node scripts/improve-article.mjs next` gives the page, its file, the searches and what to look at. If it prints DONE or EMPTY, stop and say so.
- If a branch `origin/claude/improve-*` for this page exists, its change was refused or is being published. If it is not in main after 30 minutes, you may fix it and deliver again under a new branch name.
- Read the whole page file, and part 3 (facts) and part 4 (writing and links) of `docs/daily-articles.md`. The same rules apply here.

## 2. Find what is missing

- Search the main queries with WebSearch. See what the first results answer in their title that ours does not.
- Ask of our page: does the title answer the search or only name the subject? Does the description give the fact (a date, a yes or no, a number)? Does the first box answer in two or three sentences? Is there a question people ask that the page does not answer? Is anything wrong or out of date?

## 3. Improve

- **Title** (25 to 70 characters without the site name) and **description** (110 to 165): put the answer and the words people type near the start. Honest, no tricks, no capital letters for effect. Change the title in the page and in its entry in `src/data/blogPosts.tsx`.
- **First answer**: direct, 40 to 80 words.
- **Every improved page** ends with at least 1,000 words, 5 internal links and 3 links to other sites (official Church sources and CBO first, at least one of them on vatican.va or usccb.org), 4 headings and, where it helps, a list or a table. If it has less, add what is missing, always useful and with sources you opened. Do not remove good links to balance them. In a `.tsx` page write links and lists as the file already does.
- **Doctrine and sources**: explain what the Church teaches and why, naming and linking the document (Catechism, canon law, council, papal text, liturgical book). No guesses: if an existing statement has no source, find one, or correct or remove the statement.
- **Language**: natural and plain, as in part 4 of `docs/daily-articles.md`. No dashes as punctuation and no stock phrases in any line you write or change. If you change a paragraph that has a dash, take the dash out too.
- **SEO**: the main search of the queue is in the title, the first answer and one heading, in natural English. The secondary searches become headings or questions.
- **Text**: correct errors, update dates, add the one to three questions that are missing, each with a source you opened in this run. Usually 100 to 400 new words. Do not rewrite good paragraphs, do not pad, do not remove sections, prayers, tables or links to CBO.
- Never change the address, the publish date, the category, the code or the layout. In a `.tsx` page change only text, following the way the file writes it.
- If the page is already the best answer, nothing is wrong and it has the minimums above, improve only the title and the description.

## 4. Check

- Compare every new or changed fact with the page you opened. Remove what does not match.
- `node scripts/improve-article.mjs check <slug>` until it prints OK, then `npx tsc --noEmit -p tsconfig.app.json`, which must print nothing.
- `npm run build && node scripts/improve-article.mjs built <slug>` until it prints OK: it counts the words, the links and the headings of the finished page. Never edit the checker or the queue.

## 5. Deliver

- Branch `claude/improve-<date>-<slug>` from origin/main, one commit with only the page and, if changed, `src/data/blogPosts.tsx`. Message: `[CF-Pages-Skip] Improve: <title>`. Push it. Never push to main, never open a pull request.
- Every 60 seconds, up to 25 times: `git fetch -q origin main && git grep -q '"slug": "<slug>"' origin/main -- src/data/improvedArticles.json`. If it does not arrive, say so clearly.
- Finish with a short report in Brazilian Portuguese: the page, the title before and after, what changed and why, the sources, and whether it reached main.

---

# The queue

| Page | Searches | Look at |
| --- | --- | --- |
| `three-kings-day` | three kings day 2027; when is 3 kings day 2027; dia de los reyes 2027; reyes magos 2027 | The date and the Spanish name are missing from the title |
| `epiphany` | epiphany of the lord 2027; catholic epiphany 2027; when is epiphany 2027; epiphany proclamation 2027 | Say what the Epiphany Proclamation (Noveritis) is and give the 2027 dates it announces |
| `12-days-of-christmas` | when are the 12 days of christmas; when is 12th night; end of christmas season 2026 | The two ways to count Twelfth Night, and when the Catholic season ends |
| `lent-calendar` | when does lent start in 2027; lent 2027 dates; lent 2027 catholic calendar | Overlaps with lent-2027: this one is the calendar, day by day |
| `lent-2027` | lent 2027; when is lent 2027; lent season 2027; lent dates 2027 | Put both dates, start and end, in the title or the description |
| `catholic-first-communion-guide` | first communion; what is a first communion; first communion meaning; how long does it take | The first box: what it is, at what age, how long it takes |
| `seven-deadly-sins` | 7 deadly sins list; opposite of 7 deadly sins; 7 deadly sins meanings | The list and the opposite virtues at the very top |
| `what-is-pre-cana` | pre cana; precana; pre cana meaning; pre cana requirements | The meaning of the name, who must do it, how long |
| `catholic-church-hierarchy` | catholic church hierarchy; church ranks; catholic church hierarchy pyramid; catholic hierarchy chart | People look for a chart in order: is it at the top? |
| `catholic-last-rites-explained` | last rites catholic; what are the last rites; last rights catholic church | What they are, who may receive them, whom to call now |
| `three-days-of-darkness-prophecy` | 3 days of darkness in the bible; warning signs of the three days of darkness; is it in revelation | It is a private revelation, not doctrine: say so early, without fear |
| `can-catholics-eat-meat-on-fridays` | can catholics eat chicken on friday; what can catholics eat on friday; is it a sin outside of lent | Chicken, fish and eggs in the first box; the United States rule outside Lent |
| `catholic-eucharistic-fast` | what is the eucharistic fast; canon 919; do catholics have to fast before communion | The one hour, water and medicine, the sick; link to canon 919 |
| `st-anthony-prayer` | st anthony prayer; prayer to st anthony; st anthony prayer for lost things; for a missing person | The prayer itself before the history |
| `sign-of-the-cross-catholic` | sign of the cross in latin and english; how to do the sign of the cross catholic | The words in Latin and English, and the hand movement, at the top |
