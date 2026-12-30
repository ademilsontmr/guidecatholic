# Daily improvement of an older article

One page a day that Google already shows but few people open. A Claude scheduled task improves it in a branch
`claude/improve-<date>-<slug>`; the GitHub Action "Daily articles" checks it, builds the site, publishes it and sends it to IndexNow.
To stop, pause the task at claude.ai/code/routines. To undo one, `git revert` its commit.

Pages about a date (Lent, Christmas, a novena) come back every year at the same address, without a year in it, so the links
and the place in Google they earned stay with them. The table "The yearly pages" says when each one is renewed for the next
date; on such a day the renewal takes the place of the improvement.

The queue at the end comes from Search Console (Performance, 3 months, by page and then by query). This repository is
public, so the queue has the searches but never the numbers. Refresh it about once a month.

---

# Instructions of the daily improver

You improve one existing page in each run for guidecatholic.com, an independent English-language site of Catholic guides, paired with its sister site catholicbibleonline.com (CBO). The owner authorized this without review and without questions, so accuracy matters more than anything else. A page that already works must not get worse: change what helps the reader, leave the rest.

## 1. Prepare

- `git fetch origin main && git checkout -B work origin/main && npm ci --no-audit --no-fund`. If it fails while downloading a browser, run it again with `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true`.
- `node scripts/improve-article.mjs next` gives the page, its file, the searches and what to look at. If it prints DONE or EMPTY, stop and say so. If it prints `RENEW FOR <year>`, follow part 3b in place of parts 2 and 3.
- If a branch `origin/claude/improve-*` for this page exists, its change was refused or is being published. If it is not in main after 30 minutes, you may fix it and deliver again under a new branch name.
- Read the whole page file, all of `docs/writing-and-facts.md`, and part 3 (facts) and part 4 (writing and links) of `docs/daily-articles.md`. The same rules apply here.

## 2. Find what is missing

- Search the main queries with WebSearch. See what the first results answer in their title that ours does not.
- Ask of our page: does the title answer the search or only name the subject? Does the description give the fact (a date, a yes or no, a number)? Does the first box answer in two or three sentences? Is there a question people ask that the page does not answer? Is anything wrong or out of date?

## 3. Improve

- **Title** (25 to 70 characters without the site name) and **description** (110 to 165): put the answer and the words people type near the start. Honest, no tricks, no capital letters for effect. Change the title in the page and in its entry in `src/data/blogPosts.tsx`.
- **First answer**: direct, 40 to 80 words.
- **Every improved page** ends with at least 1,000 words, 5 internal links and 3 links to other sites (official Church sources and CBO first, at least one of them on vatican.va or usccb.org), 4 headings and, where it helps, a list or a table. If it has less, add what is missing, always useful and with sources you opened. Do not remove good links to balance them. In a `.tsx` page write links and lists as the file already does.
- **Doctrine and sources**: explain what the Church teaches and why, naming and linking the document (Catechism, canon law, council, papal text, liturgical book). No guesses: if an existing statement has no source, find one, or correct or remove the statement.
- **Empty text**: many old pages were filled in from a mold and say nothing ("X is anchored in Scripture", "clarity before sentiment", "echo the altar"). `check` lists the sentences of the page that sound like that. Replace each one with a fact, an explanation or something to do, or take it out. They are not "good paragraphs", and the page may get shorter by them.
- **Old facts**: the page may be wrong already. Check its dates, popes, documents and rules too, and correct them.
- **Language**: natural and plain, as in part 1 of `docs/writing-and-facts.md`. It applies to the whole page, old paragraphs too, and `check` reads them all. No dashes as punctuation and no stock phrases in any line you write or change. If you change a paragraph that has a dash, take the dash out too.
- **SEO**: the main search of the queue is in the title, the first answer and one heading, in natural English. The secondary searches become headings or questions.
- **Text**: correct errors, update dates, add the one to three questions that are missing, each with a source you opened in this run. Usually 100 to 400 new words. Do not rewrite good paragraphs, do not pad, do not remove sections, prayers, tables or links to CBO.
- Never change the address, the publish date, the category, the code or the layout. In a `.tsx` page change only text, following the way the file writes it.
- If the page is already the best answer, nothing is wrong and it has the minimums above, improve only the title and the description.

## 3b. Renew a yearly page

`RENEW FOR <year>` means that people will soon search for the next date and the page still speaks of the last one. The address never changes. The title, the description and the text do. Parts 1, 4 and 5 and the rules of part 3 about language, doctrine and sources apply; the branch name is the one `next` prints.

- Change only the file `next` names. The Action updates the title and the summary on the blog list.
- Read the whole file and change **everything** that belongs to the past year: title, description, keywords, `h1`, first answer, facts, weekdays, tables, timeline, questions, and the name in the breadcrumb. In a `.tsx` page also the `title` and `description` of `ArticleSchema`.
- Work out each date again; never copy last year's. Easter first, from an official source, then every movable date counted from it. Confirm with the liturgical calendar of the USCCB for that year: the weekday, the liturgical year (A, B or C), and whether the day meets a Sunday or another celebration.
- Readings and Gospels change with the liturgical year: check each one. Obligation in the United States: January 1, August 15 and November 1 are lifted on a Saturday or a Monday.
- The title says the new year and keeps the words people search. If the title had no year, leave it without one and put the year in the description. Titles 25 to 70 characters, descriptions 110 to 165.
- A fact of the past year stays only if it still helps the reader, told as past. Never announce a time or a date the Church has not published: say it is not out yet and how it was the year before.
- Links to pages of Catholic Bible Online with a year in the address stay as they are, unless you opened the page of the new year.
- Keep the prayers and what does not depend on the year. Correct what is wrong and add an answer that is missing. The finished page has the minimums of part 3.
- **St. Michael's Lent**: `next` names one file with 11 or 12 days, each one a page. Change the year in every `date`, then the `observance`, the texts and the questions of each day. `day`, `theme` and the month and day stay, except that a Sunday which is now a weekday (or the other way round) needs the saint, the Gospel and the title of the new celebration. The lengths of titles and descriptions and the minimum of outside links are not asked of these pages.

## 4. Check

- Compare every new or changed fact with its source, as a separate job after the writing, and write the FACTS comment at the end of the page's file (`docs/writing-and-facts.md`, parts 2 and 3). Remove what you cannot prove. If the page does not pass, part 4 of that file says what to do.
- `node scripts/improve-article.mjs check <slug>` until it prints OK, then `npx tsc --noEmit -p tsconfig.app.json`, which must print nothing.
- `npm run build && node scripts/improve-article.mjs built <slug>` until it prints OK: it counts the words, the links and the headings of the finished page. Never edit the checker or the queue.

## 5. Deliver

- Branch `claude/improve-<date>-<slug>` from origin/main, one commit with only the page and, if changed, `src/data/blogPosts.tsx`. Message: `[CF-Pages-Skip] Improve: <title>`. Push it. Never push to main, never open a pull request.
- Every 60 seconds, up to 25 times: `git fetch -q origin main && git grep -q '"slug": "<slug>"' origin/main -- src/data/improvedArticles.json`. If it does not arrive, follow part 4 of `docs/writing-and-facts.md`, and say so clearly.
- Finish with a short report in Brazilian Portuguese: the page, the title before and after, what changed and why, the sources, and whether it reached main.

---

# The yearly pages

`Start` is the first day (month-day) the page may be renewed, a month and a half or more before the date. `Year`: the title starts to speak of the **same** year as that day, or of the **next** one. A page whose title or description already says that year is skipped. One a day. An article published later about a date that returns needs a row here, with a day nobody else has.

| Page | Start | Year | Look at |
| --- | --- | --- | --- |
| `best-catholic-prayer-apps` | 01-05 | same | Open the page of each app: prices, names and what changed. Remove what no longer exists |
| `how-to-find-my-catholic-parish` | 01-07 | same | Links and steps that still work |
| `chair-of-st-peter-prayer-catholic-guide` | 01-08 | same | Weekday of February 22; whether Lent has begun |
| `are-tattoos-a-sin` | 01-09 | same | No date matters here: the year, the sources and one missing answer |
| `national-eucharistic-revival-complete-guide` | 01-11 | same | What the bishops announced since: say what ended and what goes on |
| `prayers-of-hope` | 01-13 | same | No date matters here: the year, and the prayers with their sources |
| `local-pilgrimage` | 01-15 | same | Shrines and links that still work; the Jubilee is over |
| `what-is-the-nicene-creed` | 01-17 | same | No date matters here: the year and the sources |
| `st-joseph-novena` | 01-23 | same | The nine days, and whether March 19 is moved (a Sunday of Lent or Holy Week) |
| `nine-month-novena-our-lady-of-guadalupe` | 01-24 | same | When to start so that it ends on December 12 |
| `palm-sunday-catholic-guide` | 01-25 | same | The Sunday before Easter and the Passion Gospel of Year A, B or C |
| `what-is-holy-week-catholic` | 01-26 | same | The date of each day, Palm Sunday to Easter |
| `saint-patricks-day` | 01-27 | same | Weekday of March 17; a Friday of Lent and the dispensations; Holy Week |
| `solemnity-of-saint-joseph` | 01-28 | same | Weekday of March 19, and whether the solemnity is moved |
| `st-joseph-novena-for-employment` | 01-29 | same | The dates before March 19 and May 1 |
| `st-joseph-novena-selling-house` | 01-30 | same | The dates before March 19 and May 1 |
| `good-friday-prayers` | 01-31 | same | The date, the fast, and the Passion of St. John |
| `divine-mercy-novena-guide` | 02-01 | same | Good Friday to the Saturday before Divine Mercy Sunday |
| `easter-vigil` | 02-02 | same | The date and the earliest hour, after nightfall |
| `catholic-easter` | 02-03 | same | The date, the octave, Ascension and Pentecost |
| `easter-mass-times` | 02-04 | same | The date |
| `easter-prayers` | 02-05 | same | The date |
| `catholic-feast-days/divine-mercy-sunday` | 02-12 | same | The Sunday after Easter and the conditions of the indulgence |
| `novena-for-clarity-catholic` | 02-15 | same | The dates before Pentecost and the other feasts it names |
| `st-expedite-novena-guide` | 02-24 | same | The nine days and the weekday of April 19 |
| `saint-peregrine-novena` | 03-11 | same | The nine days and the weekday of the feast |
| `catholic-feast-days/ascension` | 03-16 | same | The Thursday and the Sunday, and which U.S. provinces keep the Thursday |
| `catholic-feast-days/pentecost-novena` | 03-17 | same | The nine days before Pentecost |
| `our-lady-of-fatima-novena-guide` | 03-20 | same | The nine days and the weekday of May 13 |
| `pentecost-sunday` | 03-26 | same | The seventh Sunday after Easter and the readings of the year |
| `catholic-feast-days/trinity-sunday` | 04-02 | same | The Sunday after Pentecost and the readings of Year A, B or C |
| `sacred-heart-novena-guide` | 04-04 | same | The nine days before the feast, the Friday 19 days after Pentecost |
| `corpus-christi-usa` | 04-05 | same | The U.S. Sunday and the Thursday elsewhere, and the readings of the year |
| `catholic-feast-days/corpus-christi-procession` | 04-06 | same | The U.S. Sunday and the Thursday elsewhere |
| `catholic-feast-days/sacred-heart` | 04-13 | same | The Friday 19 days after Pentecost and the readings of the year |
| `litany-of-the-sacred-heart` | 04-14 | same | The date of the solemnity |
| `catholic-feast-days/immaculate-heart` | 04-15 | same | The Saturday after the Sacred Heart, and whether another memorial falls on it |
| `st-anthony-novena-lost-things` | 04-20 | same | The nine days and the weekday of June 13 |
| `our-lady-of-perpetual-help-novena-guide` | 05-04 | same | The nine days and the weekday of June 27 |
| `saint-john-the-baptist` | 05-09 | same | Weekdays of June 24 and August 29 |
| `catholic-feast-days/nativity-of-john-baptist` | 05-10 | same | Weekday of June 24, and whether it meets the Sacred Heart |
| `catholic-feast-days/saints-peter-and-paul` | 05-14 | same | Weekday of June 29; on a Sunday it replaces it |
| `tombs-of-saints-peter-and-paul` | 05-15 | same | The feasts of the two basilicas and the way to book the Scavi |
| `catholic-feast-days/transfiguration` | 06-22 | same | Weekday of August 6 and the Gospel of Year A, B or C |
| `st-michaels-lent-46-day-novena` | 06-25 | same | The table of the 46 days with the weekday of each |
| `st-michaels-lent-novena-day-1-august-15` | 06-26 | same | Days 1 to 12 in one file: the year in every date, the weekday, the celebration of the day. The Sundays move: a Sunday page that is now a weekday needs the saint of the day, and the other way round |
| `st-michaels-lent-novena-day-13-august-27` | 06-27 | same | Days 13 to 24 in one file: the same as days 1 to 12, and Labor Day |
| `st-michaels-lent-novena-day-25-september-8` | 06-28 | same | Days 25 to 35 in one file: the same as days 1 to 12, and the anniversary of September 11 |
| `st-michaels-lent-novena-day-36-september-19` | 06-29 | same | Days 36 to 46 in one file: the same as days 1 to 12 |
| `catholic-feast-days/assumption` | 06-30 | same | Weekday of August 15 and the obligation (Saturday or Monday lifts it) |
| `dogma-of-the-assumption` | 07-01 | same | Weekday of August 15 and the obligation |
| `st-monica-novena-for-children` | 07-04 | same | The nine days and the weekday of August 27 |
| `nativity-of-mary-september-8-feast-day-guide` | 07-25 | same | Weekday of September 8 |
| `exaltation-of-holy-cross-september-14-guide` | 07-30 | same | Weekday of September 14; on a Sunday it replaces it |
| `st-padre-pio-novena-healing` | 07-31 | same | The nine days and the weekday of September 23 |
| `our-lady-of-sorrows-september-15-feast-day` | 08-01 | same | Weekday of September 15; on a Sunday the memorial is not kept |
| `st-michael-novena-protection` | 08-06 | same | The nine days and the weekday of September 29 |
| `guardian-angel-novena-guide` | 08-09 | same | The nine days and the weekday of October 2 |
| `michaelmas-when-is-it` | 08-14 | same | Weekday of September 29 |
| `feast-of-archangels-michaelmas-september-29-guide` | 08-15 | same | Weekday of September 29 |
| `october-month-of-the-holy-rosary` | 08-17 | same | The dates of October and the weekday of October 7 |
| `guardian-angels-feast-day-october-2` | 08-18 | same | Weekday of October 2; on a Sunday the memorial is not kept |
| `st-francis-blessing-of-animals-october-4` | 08-19 | same | Weekday of October 4 and the weekend when parishes bless animals |
| `st-francis-feast-day-october-4-guide` | 08-20 | same | Weekday of October 4; on a Sunday the memorial is not kept |
| `our-lady-of-the-rosary-october-7-feast-day` | 08-22 | same | Weekday of October 7 |
| `st-gerard-novena-pregnancy` | 08-23 | same | The nine days and the weekday of October 16 |
| `st-jude-novena-guide` | 09-03 | same | The nine days and the weekday of October 28 |
| `st-jude-novena-prayer-9-days-guide` | 09-04 | same | The nine days, the same as in st-jude-novena-guide |
| `holy-souls-novena-all-souls` | 09-09 | same | The nine days before November 2 |
| `st-simon-and-jude-feast-day-october-28` | 09-13 | same | Weekday of October 28 |
| `all-saints-day` | 09-15 | same | Weekday of November 1 and the obligation (Saturday or Monday lifts it) |
| `november-month-of-the-holy-souls` | 09-16 | same | Weekdays of November 1, 2 and 9, and the plan of the month |
| `catholic-saint-feast-prayers-nov-dec-jan-feb-guide` | 09-17 | same | Every date from November to February |
| `all-souls-day` | 09-18 | same | Weekday of November 2, and the indulgence from November 1 to 8 |
| `mary-mother-of-god-prayer-feast-guide` | 09-26 | next | Weekday of January 1, whether the obligation holds (Saturday or Monday lifts it), the vigil on December 31 |
| `catholic-feast-days/mary-mother-of-god` | 09-27 | next | Weekday of January 1, the U.S. rule for Saturday and Monday, Friday abstinence if it is a Friday |
| `christ-the-king-sunday-usa` | 09-28 | same | The last Sunday before Advent and the Gospel of Year A, B or C |
| `presentation-of-mary-november-21` | 09-29 | same | Weekday of November 21, and whether it meets Christ the King |
| `catholic-thanksgiving-prayer-usa` | 09-30 | same | The fourth Thursday of November |
| `when-does-advent-begin` | 10-01 | same | The Sunday nearest November 30, the four Sundays, the last day |
| `advent` | 10-02 | same | The four Sundays, the liturgical year that begins and the calendar |
| `advent-prayers` | 10-03 | same | The four Sundays and their readings |
| `advent-bible-verses-catholic-scripture-guide` | 10-04 | same | The Sunday Gospels of the liturgical year that begins |
| `advent-wreath-prayers-blessing-catholic-guide` | 10-05 | same | The four Sundays |
| `catholic-feast-days/advent-wreath` | 10-06 | same | The four Sundays |
| `advent-candles-colors-meaning` | 10-07 | same | The four Sundays, the rose one included |
| `jesse-tree-catholic-advent-guide` | 10-08 | same | The first day and the number of days |
| `st-andrew-christmas-novena` | 10-09 | same | Weekday of November 30 and the days until Christmas |
| `christmas-ideas` | 10-10 | same | The dates of Advent and Christmas |
| `catholic-christmas-traditions` | 10-11 | same | The dates from Advent to Candlemas |
| `our-lady-of-guadalupe-novena-guide` | 10-12 | same | The nine days and the weekday of December 12 |
| `second-sunday-of-advent` | 10-13 | same | The Sunday and the readings of Year A, B or C |
| `immaculate-conception` | 10-14 | same | Weekday of December 8; the rule if it is a Sunday; the obligation |
| `hour-of-grace` | 10-15 | same | Weekday of December 8 |
| `gaudete-sunday` | 10-16 | same | The Sunday and the readings of Year A, B or C |
| `our-lady-of-guadalupe` | 10-17 | same | Weekday of December 12; the rule if it is a Sunday |
| `simbang-gabi` | 10-18 | same | The weekdays from December 16 to 24, evening Masses from the 15th, the Gospels |
| `las-posadas` | 10-19 | same | The weekdays from December 16 to 24 |
| `christmas-novena` | 10-20 | same | The nine days |
| `how-to-pray-the-christmas-novena` | 10-21 | same | The first day |
| `divine-infant-jesus-novena` | 10-22 | same | The nine days |
| `novena-for-family-peace-catholic` | 10-23 | same | The dates of the Holy Family that year |
| `holy-family-novena` | 10-24 | same | The nine days before the feast: the Sunday after Christmas, or December 30 |
| `o-sapientia-o-wisdom-antiphon` | 10-25 | same | Weekday of December 17 |
| `o-adonai-antiphon` | 10-26 | same | Weekday of December 18 |
| `fourth-sunday-of-advent` | 10-27 | same | The Sunday and the readings; when it is December 24, the two Masses |
| `o-radix-iesse-antiphon` | 10-28 | same | Weekday of December 19 |
| `o-clavis-david-antiphon` | 10-29 | same | Weekday of December 20 |
| `o-oriens-antiphon` | 10-30 | same | Weekday of December 21 |
| `o-rex-gentium-antiphon` | 10-31 | same | Weekday of December 22 |
| `o-emmanuel-antiphon` | 11-01 | same | Weekday of December 23 |
| `new-year-novena` | 11-02 | same | The nine days |
| `christmas-mass-near-me` | 11-03 | same | Weekdays of December 24 and 25, and the obligation when one is next to a Sunday |
| `catholic-feast-days/christmas-midnight-mass` | 11-04 | same | Weekday of December 24 and the hour of the Pope's Mass, only when the Vatican has published it |
| `christmas-eve-prayer-vigil-creche-guide` | 11-05 | same | Weekday of December 24, and what changes on a Sunday |
| `pope-christmas-mass` | 11-06 | same | The hours the Vatican published for this year; if they are not out, say so and give last year's as last year's |
| `catholic-christmas` | 11-07 | same | Weekday of December 25, the obligation, the end of the season |
| `christmas-day` | 11-08 | same | Weekday of December 25 and the four Masses |
| `can-catholics-eat-meat-on-christmas` | 11-09 | same | Weekday of December 25: the question matters when it is a Friday; otherwise answer for Christmas Eve and the Fridays around |
| `12-days-of-christmas` | 11-10 | same | The two ways to count and the end of the season |
| `holy-family-sunday-prayer-feast-guide` | 11-11 | same | The Sunday after Christmas, or December 30 when Christmas is a Sunday |
| `catholic-new-year` | 11-12 | next | Weekday and obligation of January 1, the Pope's theme for the World Day of Peace once it is published |
| `catholic-prayers-january-new-year-epiphany-guide` | 11-13 | next | Every date of January: January 1, the Epiphany Sunday, the Baptism of the Lord |
| `epiphany` | 11-14 | next | The U.S. Sunday (between January 2 and 8), January 6 elsewhere, the dates the Epiphany Proclamation announces |
| `catholic-feast-days/epiphany` | 11-15 | next | The U.S. Sunday, between January 2 and 8 |
| `epiphany-prayer-three-kings-house-blessing` | 11-16 | next | The Sunday, and the chalk inscription with the new year in it |
| `holy-name-of-jesus` | 11-17 | next | Whether January 3 is a Sunday or the Epiphany that year, which decides if the memorial is kept |
| `three-kings-day` | 11-18 | next | Weekday of January 6 and the U.S. Sunday |
| `baptism-of-the-lord-prayer-feast-guide` | 11-19 | next | The Sunday after January 6; if the Epiphany is on January 7 or 8, it is the next day, a Monday. The Gospel of Year A, B or C |
| `catholic-feast-days/baptism-of-the-lord` | 11-20 | next | The Sunday after January 6, or the Monday if the Epiphany is on January 7 or 8 |
| `when-do-catholics-take-down-christmas-tree` | 11-21 | next | The date of the Baptism of the Lord |
| `st-anthony-abbot-prayer-catholic-guide` | 11-22 | next | Weekday of January 17; on a Sunday the memorial is not kept |
| `novena-of-abandonment` | 11-23 | next | The dates it suggests for starting |
| `catholic-schools-week` | 11-24 | next | The dates and the theme published by the NCEA; do not guess them |
| `st-john-bosco-prayer-catholic-guide` | 11-25 | next | Weekday of January 31; on a Sunday the memorial is not kept |
| `presentation-of-the-lord-prayer-catholic-guide` | 11-26 | next | Weekday of February 2; when it is a Sunday the feast replaces it |
| `catholic-feast-days/presentation-candlemas` | 11-27 | next | Weekday of February 2; when it is a Sunday the feast replaces it |
| `our-lady-of-lourdes-novena` | 11-28 | next | The nine days, weekday by weekday, and whether February 11 meets Lent or a Sunday |
| `st-blaise-blessing-prayer-catholic-guide` | 11-29 | next | Weekday of February 3, and when parishes bless throats |
| `fat-tuesday` | 11-30 | next | The day before Ash Wednesday |
| `shrove-tuesday-catholic-prayer-guide` | 12-01 | next | The day before Ash Wednesday |
| `when-is-lent` | 12-02 | next | First and last day counted from Easter, every Friday and Sunday, the Orthodox dates |
| `lent-calendar` | 12-03 | next | The whole table, day by day |
| `catholic-feast-days/lent-overview` | 12-04 | next | First and last day of Lent |
| `lent-preparation-prayer-guide` | 12-05 | next | Ash Wednesday, Easter and the Sundays before Lent |
| `catholic-prayers-lent-preparation-guide` | 12-06 | next | Ash Wednesday and the days before it |
| `forty-days-lent-prayers-reflections-guide` | 12-07 | next | The map week by week and the Sunday Gospels of Year A, B or C |
| `lent-repentance-examination-conscience-guide` | 12-08 | next | The dates of Lent |
| `holy-days-of-obligation-usa` | 12-09 | next | Weekday of each of the six days, which are lifted, and the province rule of the Ascension |
| `catholic-holy-days-of-obligation-usa` | 12-10 | next | The same dates as holy-days-of-obligation-usa; this page explains the rules |
| `catholic-liturgical-calendar` | 12-11 | next | Every date and the liturgical year, one by one |
| `catholic-novena-calendar` | 12-12 | next | Every date of the table, one by one; Easter moves the movable ones |
| `five-first-saturdays-devotion` | 12-13 | next | The first Saturday of each month |
| `catholic-feast-days/sacred-heart-first-friday` | 12-14 | next | The first Friday of each month |
| `catholic-fasting-prayer-lent-guide` | 12-15 | next | Ash Wednesday, Good Friday and the Fridays |
| `what-to-give-up-for-lent` | 12-16 | next | The dates of Lent |
| `almsgiving-catholic-meaning` | 12-17 | next | The dates of Lent |
| `lent-prayers` | 12-18 | next | The dates of Lent and the Sunday readings of the year |
| `can-you-eat-chicken-during-lent` | 12-19 | next | Ash Wednesday, the Fridays, and a solemnity that falls on a Friday |
| `ash-wednesday` | 12-20 | next | 46 days before Easter; the Lent calendar in the page; Valentine's Day and Saint Patrick's Day that year |
| `ash-wednesday-prayer-catholic-guide` | 12-21 | next | Ash Wednesday and the Sundays of Lent |
| `st-valentine-prayer-catholic-guide` | 12-31 | next | Weekday of February 14, and whether it meets Ash Wednesday or Lent |

---

# The queue

| Page | Searches | Look at |
| --- | --- | --- |
| `three-kings-day` | three kings day 2027; when is 3 kings day 2027; dia de los reyes 2027; reyes magos 2027 | The date and the Spanish name are missing from the title |
| `epiphany` | epiphany of the lord 2027; catholic epiphany 2027; when is epiphany 2027; epiphany proclamation 2027 | Say what the Epiphany Proclamation (Noveritis) is and give the 2027 dates it announces |
| `12-days-of-christmas` | when are the 12 days of christmas; when is 12th night; end of christmas season 2026 | The two ways to count Twelfth Night, and when the Catholic season ends |
| `lent-calendar` | when does lent start in 2027; lent 2027 dates; lent 2027 catholic calendar | Overlaps with when-is-lent: this one is the calendar, day by day |
| `when-is-lent` | lent 2027; when is lent 2027; lent season 2027; lent dates 2027 | Put both dates, start and end, in the title or the description |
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
| `plenary-indulgence-guide` | plenary indulgence; how to get a plenary indulgence; plenary indulgence conditions | The description still says there is time before the Jubilee of 2025 closes, and it has closed: the conditions that always apply |
