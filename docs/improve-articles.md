# Daily improvement of an older article

Older pages, one in each run and at most two a day. A Claude scheduled task improves the page in a branch
`claude/improve-<date>-<slug>`; the GitHub Action "Daily articles" checks it, builds the site, publishes it and sends it to IndexNow.
To stop, pause the task at claude.ai/code/routines. To undo one, `git revert` its commit.

Pages about a date (Lent, Christmas, a novena) come back every year at the same address, without a year in it, so the links
and the place in Google they earned stay with them. The table "The yearly pages" says when each one is renewed for the next
date; the renewal is the first run of such a day, and at most two improvements follow it.

The queue at the end has the old pages that must be written again and pages from Search Console (Performance, 3 months, by page and then by query). This repository is
public, so the queue has the searches but never the numbers. Refresh it about once a month.

---

# Instructions of the daily improver

You improve one existing page in each run for guidecatholic.com, an independent English-language site of Catholic guides, paired with its sister site catholicbibleonline.com (CBO). The owner authorized this without review and without questions, so accuracy matters more than anything else. A page that already works must not get worse: change what helps the reader, leave the rest.

## 1. Prepare

- `git fetch origin main && git checkout -B work origin/main && npm ci --no-audit --no-fund`. If it fails while downloading a browser, run it again with `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true`.
- One run does one page, even when more are allowed today. `node scripts/improve-article.mjs next` gives the page, its file, the searches and what to look at. If it prints DONE or EMPTY, stop and say so. If it prints `RENEW FOR <year>`, follow part 3b in place of parts 2 and 3.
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

## 3c. Write an old page again

When `look at` starts with "Old page", the text came from a mold: the same sentences with another name. Parts 1, 2, 4 and 5 apply, and from part 3 the minimums, the title, the description, the sources and the language. Do not mend it sentence by sentence.

- Use the old text only as a list of things to verify. Research the subject as for a new article, and write every paragraph again. Keep a prayer, a table, a reading or a link only if it is right and helps. Links to CBO stay.
- Many of these pages already bring people from Google, and that must not be lost. Keep the subject and the main search in the title, the first answer and a heading, and keep every list, table, prayer or question that answers a search, corrected and in new words.
- The address, the publish date, the category and the code do not change. `check` lets these pages lose the old text; the finished page still has at least 1,000 useful words. If the subject honestly gives less, skip it and say so.
- The headings come from what this subject needs. Never repeat the headings of another page, and never write a sentence that would fit another saint or feast.
- **Saint of the day** (`saint-of-the-day/<month>-<day>`): write the new file `next` names, in the format of `src/data/faithGuides/` (`LiturgicalFeastGuide`, imported as a type from `"../../liturgicalFeastGuides"`), with `slug: "saint-of-the-day/<month>-<day>"`, `datePublished: "2026-05-30"`, `dateModified` of today and `category: "Saint of the Day"`. The Action updates the card. Every fact in it needs a proof, because the file is new.
  - First confirm whom the Church remembers on that day: the calendar of the United States (USCCB) and the Roman Martyrology. The old text may name a saint of another day, or a day the calendar moved in 1969. Say plainly when the saint is not in the general calendar, or when the feast is kept elsewhere or on another date. If the old name is wrong for the day, write about the right one.
  - Tell this person's life: where and when, what they did, what is known and what is legend, how the Church came to honor them, why people ask their help. One story told well is better than a list of virtues. Little is known about some early martyrs: say so.
  - The title has the name and the date. `related` has the calendar (`/blog/saint-of-the-day/`), the day before and the day after.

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

The pages marked "Old page" were filled in from a mold in 2026 and still sound like a machine. The owner asked on December 30, 2026 that the daily improvement go through all of them. The rows go from top to bottom: one that people already see on Google, then one by date or by how bad it sounds, and now and then a page that only needs a better answer.

| Page | Searches | Look at |
| --- | --- | --- |
| `epiphany` | epiphany of the lord 2027; catholic epiphany 2027; when is epiphany 2027; epiphany proclamation 2027 | Say what the Epiphany Proclamation (Noveritis) is and give the 2027 dates it announces |
| `three-kings-day` | three kings day 2027; when is 3 kings day 2027; dia de los reyes 2027; reyes magos 2027 | The date and the Spanish name are missing from the title |
| `list-of-saints-and-what-they-protect` | list of saints and what they protect | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/queenship-of-mary` | queenship of mary | Old page from a mold: write it again from the start (part 3c) |
| `catholic-saints-list` | catholic saints list | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/january-20` | St. Sebastian; saint of the day january 20; january 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 20 |
| `catholic-christmas` | catholic christmas 2026; christmas mass 2026; christmas holy day of obligation; midnight mass | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/dedication-of-lateran` | dedication of lateran | Old page from a mold: write it again from the start (part 3c) |
| `12-days-of-christmas` | when are the 12 days of christmas; when is 12th night; end of christmas season 2026 | The two ways to count Twelfth Night, and when the Catholic season ends |
| `lent-calendar` | when does lent start in 2027; lent 2027 dates; lent 2027 catholic calendar | Old page from a mold: write it again from the start (part 3c). Overlaps with when-is-lent: this one is the calendar, day by day |
| `saint-of-the-day/january-23` | St. Marianne Cope; saint of the day january 23; january 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 23 |
| `christmas-day` | christmas day; christmas day 2026; christmas day catholic; nativity of the lord | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/presentation-candlemas` | presentation candlemas | Old page from a mold: write it again from the start (part 3c) |
| `st-jude-novena-prayer-9-days-guide` | st jude novena prayer 9 days guide | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/january-26` | St. Timothy and St. Titus; saint of the day january 26; january 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 26 |
| `advent` | advent; advent 2026; advent calendar; catholic advent calendar | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/lent-overview` | lent overview | Old page from a mold: write it again from the start (part 3c) |
| `what-is-pre-cana` | pre cana; precana; pre cana meaning; pre cana requirements | Old page from a mold: write it again from the start (part 3c). The meaning of the name, who must do it, how long |
| `saint-of-the-day/january-29` | St. Gildas the Wise; saint of the day january 29; january 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 29 |
| `living-together-before-marriage-catholic` | living together before marriage catholic | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/chrism-mass` | chrism mass | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/mary-mother-of-god` | mary mother of god | Old page from a mold: write it again from the start (part 3c) |
| `when-is-lent` | lent 2027; when is lent 2027; lent season 2027; lent dates 2027 | Put both dates, start and end, in the title or the description |
| `saint-of-the-day/february-1` | St. Brigid of Ireland; saint of the day february 1; february 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 1 |
| `how-long-is-rcia-process` | how long is rcia process | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/laetare-sunday` | laetare sunday | Old page from a mold: write it again from the start (part 3c) |
| `can-a-divorced-catholic-get-remarried` | can a divorced catholic get remarried | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/february-4` | St. Joan of France; saint of the day february 4; february 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 4 |
| `catholic-new-year` | catholic new year 2027; catholic new year resolutions; mary mother of god january 1 2027; world day of peace | Old page from a mold: write it again from the start (part 3c) |
| `catholic-first-communion-guide` | first communion; what is a first communion; first communion meaning; how long does it take | The first box: what it is, at what age, how long it takes |
| `catholic-feast-days/nativity-of-mary` | nativity of mary | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-6` | St. Leonard of Noblac; saint of the day november 6; november 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 6 |
| `saint-of-the-day/february-7` | St. Colette of Corbie; saint of the day february 7; february 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 7 |
| `how-long-should-a-catholic-engagement-be` | how long should a catholic engagement be | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/gaudete-sunday` | gaudete sunday | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-1` | All Saints; saint of the day november 1; november 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 1 |
| `seven-deadly-sins` | 7 deadly sins list; opposite of 7 deadly sins; 7 deadly sins meanings | The list and the opposite virtues at the very top |
| `saint-of-the-day/february-10` | St. Scholastica; saint of the day february 10; february 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 10 |
| `three-wise-men` | three wise men; magi; star of bethlehem; caspar melchior balthasar | Old page from a mold: write it again from the start (part 3c) |
| `catholic-wedding-planning-checklist` | catholic wedding planning checklist | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-17` | St. Lazarus of Bethany; saint of the day december 17; december 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 17 |
| `saint-of-the-day/february-13` | St. Catherine de' Ricci; saint of the day february 13; february 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 13 |
| `catholic-wedding-vows` | catholic wedding vows | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/exaltation-of-holy-cross` | exaltation of holy cross | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/divine-mercy-sunday` | divine mercy sunday | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/february-16` | St. Juliana of Nicomedia; saint of the day february 16; february 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 16 |
| `st-rita-novena-impossible-causes` | st rita novena impossible causes | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/epiphany-chalk-blessing` | epiphany chalk blessing | Old page from a mold: write it again from the start (part 3c) |
| `saint-john-paul-ii` | saint john paul ii; john paul ii feast day october 22; john paul ii canonization; totus tuus | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/february-19` | St. Conrad of Piacenza; saint of the day february 19; february 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 19 |
| `catholic-church-hierarchy` | catholic church hierarchy; church ranks; catholic church hierarchy pyramid; catholic hierarchy chart | People look for a chart in order: is it at the top? |
| `saint-of-the-day/november-15` | St. Albert the Great; saint of the day november 15; november 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 15 |
| `catholic-feast-days/advent-wreath` | advent wreath | Old page from a mold: write it again from the start (part 3c) |
| `biblical-numbers-meanings` | biblical numbers meanings | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/february-22` | Chair of St. Peter; saint of the day february 22; february 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 22 |
| `saint-of-the-day/december-19` | St. Anastasius I; saint of the day december 19; december 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 19 |
| `beatitudes-catholic-explained` | beatitudes catholic explained | Old page from a mold: write it again from the start (part 3c) |
| `catholic-last-rites-explained` | last rites catholic; what are the last rites; last rights catholic church | What they are, who may receive them, whom to call now |
| `catholic-wedding-bible-readings` | catholic wedding bible readings | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/february-25` | St. Walburga; saint of the day february 25; february 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 25 |
| `saint-of-the-day/november-21` | Presentation of the Blessed Virgin Mary; saint of the day november 21; november 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 21 |
| `catholic-feast-days/guardian-angels` | guardian angels | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/january-1` | St. Mary, Mother of God; saint of the day january 1; january 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 1 |
| `saint-of-the-day/february-28` | St. Romaric; saint of the day february 28; february 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 28 |
| `three-days-of-darkness-prophecy` | 3 days of darkness in the bible; warning signs of the three days of darkness; is it in revelation | It is a private revelation, not doctrine: say so early, without fear |
| `saint-of-the-day/december-31` | St. Sylvester I; saint of the day december 31; december 31 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 31 |
| `catholic-feast-days/annunciation` | annunciation | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/september-22` | St. Maurice and the Theban Legion; saint of the day september 22; september 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 22 |
| `saint-of-the-day/march-3` | St. Katharine Drexel; saint of the day march 3; march 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 3 |
| `saint-of-the-day/november-29` | St. Saturninus of Toulouse; saint of the day november 29; november 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 29 |
| `catholic-newlywed-first-year` | catholic newlywed first year | Old page from a mold: write it again from the start (part 3c) |
| `can-catholics-eat-meat-on-fridays` | can catholics eat chicken on friday; what can catholics eat on friday; is it a sin outside of lent | Chicken, fish and eggs in the first box; the United States rule outside Lent |
| `o-antiphons-advent-prayer-guide` | o antiphons advent; o antiphons prayer; december 17 23 antiphons; advent vespers antiphons catholic | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/march-6` | St. Chrodegang of Metz; saint of the day march 6; march 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 6 |
| `saint-of-the-day/november-19` | St. Mechtilde of Hackeborn; saint of the day november 19; november 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 19 |
| `catholic-feast-days/epiphany` | epiphany | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/january-14` | St. Felix of Nola; saint of the day january 14; january 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 14 |
| `saint-of-the-day/march-9` | St. Frances of Rome; saint of the day march 9; march 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 9 |
| `catholic-eucharistic-fast` | what is the eucharistic fast; canon 919; do catholics have to fast before communion | The one hour, water and medicine, the sick; link to canon 919 |
| `christmas-lights` | christmas lights; christmas lights meaning; catholic christmas lights; light of the world christmas | Old page from a mold: write it again from the start (part 3c) |
| `catholic-feast-days/lent-fasting-rules` | lent fasting rules | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-23` | St. Clement I; saint of the day november 23; november 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 23 |
| `saint-of-the-day/march-12` | St. Maximilian of Tebessa; saint of the day march 12; march 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 12 |
| `saint-of-the-day/july-24` | St. Christina the Astonishing; saint of the day july 24; july 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 24 |
| `st-blaise-blessing-prayer-catholic-guide` | st blaise blessing throats; st blaise prayer february 3; blessing of throats catholic; st blaise 2027 | Old page from a mold: write it again from the start (part 3c) |
| `st-anthony-prayer` | st anthony prayer; prayer to st anthony; st anthony prayer for lost things; for a missing person | The prayer itself before the history |
| `saint-of-the-day/october-29` | St. Narcissus of Jerusalem; saint of the day october 29; october 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 29 |
| `saint-of-the-day/march-15` | St. Longinus; saint of the day march 15; march 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 15 |
| `saint-of-the-day/march-4` | St. Casimir; saint of the day march 4; march 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 4 |
| `how-to-take-young-children-to-mass` | how to take young children to mass | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-24` | St. Adele of Pfalzel; saint of the day december 24; december 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 24 |
| `saint-of-the-day/march-18` | St. Cyril of Jerusalem; saint of the day march 18; march 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 18 |
| `sign-of-the-cross-catholic` | sign of the cross in latin and english; how to do the sign of the cross catholic | The words in Latin and English, and the hand movement, at the top |
| `saint-of-the-day/november-11` | St. Martin of Tours; saint of the day november 11; november 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 11 |
| `catholic-marriage-in-the-later-years` | catholic marriage in the later years | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/october-25` | Sts. Crispin and Crispinian; saint of the day october 25; october 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 25 |
| `saint-of-the-day/march-21` | St. Nicholas of Flüe; saint of the day march 21; march 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 21 |
| `dignity-of-work` | dignity of work | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/march-24` | St. Catherine of Sweden; saint of the day march 24; march 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 24 |
| `plenary-indulgence-guide` | plenary indulgence; how to get a plenary indulgence; plenary indulgence conditions | The description still says there is time before the Jubilee of 2025 closes, and it has closed: the conditions that always apply |
| `bible-verses-for-healing-and-recovery` | bible verses for healing and recovery | Old page from a mold: write it again from the start (part 3c) |
| `am-i-ready-to-get-married-catholic` | am i ready to get married catholic | Old page from a mold: write it again from the start (part 3c) |
| `virtue-of-humility-catholic` | virtue of humility catholic | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/march-27` | St. John of Egypt; saint of the day march 27; march 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 27 |
| `saint-of-the-day/october-21` | St. Hilarion the Great; saint of the day october 21; october 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 21 |
| `guardian-angels-guide` | guardian angels guide | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/october-14` | St. Callistus I; saint of the day october 14; october 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 14 |
| `saint-of-the-day/march-30` | St. John Climacus; saint of the day march 30; march 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 30 |
| `saint-of-the-day/october-3` | St. Theodore Guerin; saint of the day october 3; october 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 3 |
| `jubilee-pilgrimage-guide` | jubilee pilgrimage guide | Old page from a mold: write it again from the start (part 3c) |
| `ephesians-5-marriage-catholic` | ephesians 5 marriage catholic | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-2` | St. Francis of Paola; saint of the day april 2; april 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 2 |
| `bible-verses-for-strength-during-hard-times` | bible verses for strength during hard times | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-5` | St. Vincent Ferrer; saint of the day april 5; april 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 5 |
| `st-andrew-prayer-catholic-guide` | st andrew prayer; st andrew novena; st andrew advent novena; november 30 st andrew | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-8` | St. Julie Billiart; saint of the day april 8; april 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 8 |
| `christmas-emojis-for-catholic-posts` | christmas emojis for catholic posts | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-11` | St. Stanislaus of Kraków; saint of the day april 11; april 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 11 |
| `bible-verses-about-happiness` | bible verses about happiness | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-for-mothers` | bible verses for mothers | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-12` | St. Josaphat Kuntsevych; saint of the day november 12; november 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 12 |
| `saint-of-the-day/april-14` | St. Benedict Joseph Labre; saint of the day april 14; april 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 14 |
| `christmas-gifts` | christmas gifts; christmas gifts catholic; meaning of christmas gifts; magi gifts | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-for-success` | bible verses for success | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-25` | Nativity of the Lord; saint of the day december 25; december 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 25 |
| `saint-of-the-day/april-17` | St. Kateri Tekakwitha; saint of the day april 17; april 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 17 |
| `saint-of-the-day/may-13` | Our Lady of Fatima; saint of the day may 13; may 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 13 |
| `bible-verses-for-women` | bible verses for women | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-about-strength` | bible verses about strength | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-20` | St. Agnes of Montepulciano; saint of the day april 20; april 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 20 |
| `saint-of-the-day/october-9` | St. Denis and Companions; saint of the day october 9; october 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 9 |
| `catholic-feast-days/baptism-of-the-lord` | baptism of the lord | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-17` | St. Elizabeth of Hungary; saint of the day november 17; november 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 17 |
| `saint-of-the-day/april-23` | St. George; saint of the day april 23; april 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 23 |
| `gifts-holy-spirit` | gifts holy spirit | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-about-marriage` | bible verses about marriage | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-21` | St. Peter Canisius; saint of the day december 21; december 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 21 |
| `saint-of-the-day/april-26` | Our Lady of Good Counsel; saint of the day april 26; april 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 26 |
| `bible-verses-for-men` | bible verses for men | Old page from a mold: write it again from the start (part 3c) |
| `catholic-fasting-prayer-lent-guide` | catholic fasting prayer lent; isaiah 58 lent; lent fast rules us | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-26` | St. Sylvester Gozzolini; saint of the day november 26; november 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 26 |
| `saint-of-the-day/april-29` | St. Catherine of Siena; saint of the day april 29; april 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 29 |
| `saint-of-the-day/november-10` | St. Leo the Great; saint of the day november 10; november 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 10 |
| `saint-of-the-day/may-2` | St. Athanasius of Alexandria; saint of the day may 2; may 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 2 |
| `saint-of-the-day/august-3` | St. Lydia of Philippi; saint of the day august 3; august 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 3 |
| `bible-verses-for-a-broken-heart` | bible verses for a broken heart | Old page from a mold: write it again from the start (part 3c) |
| `christmas-ideas` | christmas ideas; christmas ideas catholic; catholic christmas ideas; christmas ideas for families | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/may-5` | St. Hilary of Arles; saint of the day may 5; may 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 5 |
| `saint-of-the-day/march-17` | St. Patrick; saint of the day march 17; march 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 17 |
| `saint-of-the-day/may-8` | St. Peter of Tarsus; saint of the day may 8; may 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 8 |
| `examination-of-conscience-guide` | examination of conscience guide | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/may-11` | St. Ignatius of Laconi; saint of the day may 11; may 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 11 |
| `saint-of-the-day/september-2` | St. Ingrid of Skänninge; saint of the day september 2; september 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 2 |
| `saint-of-the-day/may-14` | St. Carthage of Lismore; saint of the day may 14; may 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 14 |
| `saint-of-the-day/october-26` | St. Alfred the Great; saint of the day october 26; october 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 26 |
| `saint-of-the-day/may-17` | St. Paschal Baylon; saint of the day may 17; may 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 17 |
| `saint-of-the-day/july-18` | St. Frederick of Utrecht; saint of the day july 18; july 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 18 |
| `short-bible-verses-about-love` | short bible verses about love | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-about-family` | bible verses about family | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/may-20` | St. Bernardino of Siena; saint of the day may 20; may 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 20 |
| `powerful-bible-verses` | powerful bible verses | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-about-fear` | bible verses about fear | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-about-gods-plan` | bible verses about gods plan | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/may-23` | St. John Baptist Rossi; saint of the day may 23; may 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 23 |
| `saint-of-the-day/november-30` | St. Andrew the Apostle; saint of the day november 30; november 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 30 |
| `bible-verses-about-forgiveness` | bible verses about forgiveness | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-about-trusting-god` | bible verses about trusting god | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/may-26` | St. Philip Neri; saint of the day may 26; may 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 26 |
| `saint-of-the-day/october-20` | St. Paul of the Cross; saint of the day october 20; october 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 20 |
| `bible-verses-about-hope` | bible verses about hope | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-20` | St. Edmund the Martyr; saint of the day november 20; november 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 20 |
| `saint-of-the-day/may-29` | St. Maximinus of Trier; saint of the day may 29; may 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 29 |
| `saint-of-the-day/december-14` | St. John of the Cross; saint of the day december 14; december 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 14 |
| `st-valentine-prayer-catholic-guide` | st valentine prayer catholic; february 14 saint valentine; valentine feast day catholic; prayer for couples catholic | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-2` | St. Bibiana; saint of the day december 2; december 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 2 |
| `saint-of-the-day/june-1` | St. Justin Martyr; saint of the day june 1; june 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 1 |
| `saint-of-the-day/january-27` | St. Angela Merici; saint of the day january 27; january 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 27 |
| `bible-verses-about-life` | bible verses about life | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/august-12` | St. Jane Frances de Chantal; saint of the day august 12; august 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 12 |
| `saint-of-the-day/june-4` | St. Optatus of Milevis; saint of the day june 4; june 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 4 |
| `saint-of-the-day/june-15` | St. Vitus; saint of the day june 15; june 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 15 |
| `bible-verses-for-anxiety-and-fear` | bible verses for anxiety and fear | Old page from a mold: write it again from the start (part 3c) |
| `reasons-not-to-marry-catholic` | reasons not to marry catholic | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/june-7` | St. Robert of Newminster; saint of the day june 7; june 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 7 |
| `saint-of-the-day/december-11` | St. Damasus I; saint of the day december 11; december 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 11 |
| `catholic-online-dating` | catholic online dating | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-29` | St. Thomas Becket; saint of the day december 29; december 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 29 |
| `saint-of-the-day/june-10` | St. Getulius and Companions; saint of the day june 10; june 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 10 |
| `bible-verses-for-children` | bible verses for children | Old page from a mold: write it again from the start (part 3c) |
| `how-to-pray-with-your-spouse-catholic` | how to pray with your spouse catholic | Old page from a mold: write it again from the start (part 3c) |
| `how-to-fight-fair-catholic-marriage` | how to fight fair catholic marriage | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/june-13` | St. Anthony of Padua; saint of the day june 13; june 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 13 |
| `saint-of-the-day/march-25` | Annunciation of the Lord; saint of the day march 25; march 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 25 |
| `saint-of-the-day/june-16` | St. Lutgardis of Aywières; saint of the day june 16; june 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 16 |
| `saint-of-the-day/may-16` | St. Brendan the Navigator; saint of the day may 16; may 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 16 |
| `bible-verses-about-peace` | bible verses about peace | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-16` | St. Drogo of Sebourg; saint of the day april 16; april 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 16 |
| `saint-of-the-day/june-19` | St. Romuald; saint of the day june 19; june 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 19 |
| `saint-of-the-day/june-26` | St. Josemaría Escrivá; saint of the day june 26; june 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 26 |
| `saint-of-the-day/june-22` | Sts. Thomas More and John Fisher; saint of the day june 22; june 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 22 |
| `saint-of-the-day/april-25` | St. Mark the Evangelist; saint of the day april 25; april 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 25 |
| `bible-verses-for-stress` | bible verses for stress | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/september-8` | Nativity of the Blessed Virgin Mary; saint of the day september 8; september 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 8 |
| `saint-of-the-day/june-25` | St. William of Montevergine; saint of the day june 25; june 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 25 |
| `saint-of-the-day/may-31` | Visitation of the Blessed Virgin Mary; saint of the day may 31; may 31 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 31 |
| `saint-of-the-day/june-28` | St. Irenaeus of Lyon; saint of the day june 28; june 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 28 |
| `saint-of-the-day/january-18` | St. Margaret of Hungary; saint of the day january 18; january 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 18 |
| `saint-of-the-day/july-1` | St. Junipero Serra; saint of the day july 1; july 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 1 |
| `saint-of-the-day/december-16` | St. Adelaide of Italy; saint of the day december 16; december 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 16 |
| `saint-of-the-day/july-4` | St. Elizabeth of Portugal; saint of the day july 4; july 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 4 |
| `saint-of-the-day/april-19` | St. Expeditus; saint of the day april 19; april 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 19 |
| `chair-of-st-peter-prayer-catholic-guide` | chair of st peter prayer; february 22 feast chair peter; pope prayer catholic; matthew 16 keys catholic | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/may-19` | St. Celestine V; saint of the day may 19; may 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 19 |
| `saint-of-the-day/july-7` | St. Willibald; saint of the day july 7; july 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 7 |
| `saint-of-the-day/december-5` | St. Sabas of Mar Saba; saint of the day december 5; december 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 5 |
| `lent-repentance-examination-conscience-guide` | lent examination of conscience; confession preparation lent; catholic repentance guide | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-27` | St. John the Apostle; saint of the day december 27; december 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 27 |
| `saint-of-the-day/july-10` | St. Veronica Giuliani; saint of the day july 10; july 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 10 |
| `saint-of-the-day/august-20` | St. Bernard of Clairvaux; saint of the day august 20; august 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 20 |
| `saint-of-the-day/july-13` | St. Henry II; saint of the day july 13; july 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 13 |
| `saint-of-the-day/february-27` | St. Gabriel of Our Lady of Sorrows; saint of the day february 27; february 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 27 |
| `saint-of-the-day/july-16` | Our Lady of Mount Carmel; saint of the day july 16; july 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 16 |
| `saint-of-the-day/september-16` | Sts. Cornelius and Cyprian; saint of the day september 16; september 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 16 |
| `saint-of-the-day/july-19` | St. Macrina the Younger; saint of the day july 19; july 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 19 |
| `saint-of-the-day/february-6` | St. Paul Miki and Companions; saint of the day february 6; february 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 6 |
| `exaltation-of-holy-cross-september-14-guide` | exaltation of holy cross september 14 guide | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-20` | St. Dominic of Silos; saint of the day december 20; december 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 20 |
| `saint-of-the-day/july-22` | St. Mary Magdalene; saint of the day july 22; july 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 22 |
| `saint-of-the-day/april-3` | St. Richard of Chichester; saint of the day april 3; april 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 3 |
| `bible-verses-for-difficult-times` | bible verses for difficult times | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/september-28` | St. Wenceslaus of Bohemia; saint of the day september 28; september 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 28 |
| `saint-of-the-day/july-25` | St. James the Apostle; saint of the day july 25; july 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 25 |
| `saint-of-the-day/september-24` | St. Gerard Majella; saint of the day september 24; september 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 24 |
| `bible-verses-about-anxiety` | bible verses about anxiety | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-9` | St. Casilda of Toledo; saint of the day april 9; april 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 9 |
| `saint-of-the-day/july-28` | St. Innocent I; saint of the day july 28; july 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 28 |
| `saint-of-the-day/september-15` | Our Lady of Sorrows; saint of the day september 15; september 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 15 |
| `bible-verses-for-fathers` | bible verses for fathers | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/may-9` | St. Pachomius the Great; saint of the day may 9; may 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 9 |
| `saint-of-the-day/july-31` | St. Ignatius of Loyola; saint of the day july 31; july 31 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 31 |
| `saint-of-the-day/november-18` | St. Rose Philippine Duchesne; saint of the day november 18; november 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 18 |
| `inspirational-bible-verses` | inspirational bible verses | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/january-6` | St. André Bessette; saint of the day january 6; january 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 6 |
| `saint-of-the-day/august-6` | Transfiguration of the Lord; saint of the day august 6; august 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 6 |
| `saint-of-the-day/november-24` | Sts. Andrew Dung-Lac and Vietnamese Martyrs; saint of the day november 24; november 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 24 |
| `saint-of-the-day/august-9` | St. Teresa Benedicta of the Cross; saint of the day august 9; august 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 9 |
| `saint-of-the-day/january-9` | St. Adrian of Canterbury; saint of the day january 9; january 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 9 |
| `saint-of-the-day/august-15` | Assumption of the Blessed Virgin Mary; saint of the day august 15; august 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 15 |
| `bible-verses-for-sleep` | bible verses for sleep | Old page from a mold: write it again from the start (part 3c) |
| `catholic-prayers-lent-preparation-guide` | catholic prayers lent preparation; lent prayers before ash wednesday; joel 2 lent; psalm 51 lent | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/may-4` | St. Florian of Lorch; saint of the day may 4; may 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 4 |
| `saint-of-the-day/august-18` | St. Helena; saint of the day august 18; august 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 18 |
| `bible-verses-about-love` | bible verses about love | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-about-faith` | bible verses about faith | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-13` | St. Martin I; saint of the day april 13; april 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 13 |
| `saint-of-the-day/august-21` | St. Pius X; saint of the day august 21; august 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 21 |
| `saint-of-the-day/january-28` | St. Thomas Aquinas; saint of the day january 28; january 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 28 |
| `bible-verses-about-gods-love` | bible verses about gods love | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/january-13` | St. Hilary of Poitiers; saint of the day january 13; january 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 13 |
| `saint-of-the-day/august-24` | St. Bartholomew the Apostle; saint of the day august 24; august 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 24 |
| `saint-of-the-day/october-17` | St. Ignatius of Antioch; saint of the day october 17; october 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 17 |
| `bible-verses-about-healing` | bible verses about healing | Old page from a mold: write it again from the start (part 3c) |
| `bible-verses-about-protection` | bible verses about protection | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/august-27` | St. Monica; saint of the day august 27; august 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 27 |
| `saint-of-the-day/september-20` | Sts. Eustace and Companions; saint of the day september 20; september 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 20 |
| `bible-verses-about-prayer` | bible verses about prayer | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-13` | St. Frances Xavier Cabrini; saint of the day november 13; november 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 13 |
| `saint-of-the-day/august-30` | St. Fiacre; saint of the day august 30; august 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 30 |
| `saint-of-the-day/october-31` | St. Wolfgang of Regensburg; saint of the day october 31; october 31 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 31 |
| `encouraging-bible-verses` | encouraging bible verses | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/january-22` | St. Vincent of Saragossa; saint of the day january 22; january 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 22 |
| `saint-of-the-day/september-5` | St. Teresa of Calcutta; saint of the day september 5; september 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 5 |
| `saint-of-the-day/december-7` | St. Ambrose of Milan; saint of the day december 7; december 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 7 |
| `bible-verses-for-grief` | bible verses for grief | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/march-26` | St. Braulio of Zaragoza; saint of the day march 26; march 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 26 |
| `saint-of-the-day/september-11` | St. Paphnutius the Confessor; saint of the day september 11; september 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 11 |
| `saint-of-the-day/september-14` | Exaltation of the Holy Cross; saint of the day september 14; september 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 14 |
| `easter-emojis-for-catholics` | easter emojis for catholics | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-26` | St. Stephen the Protomartyr; saint of the day december 26; december 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 26 |
| `saint-of-the-day/september-17` | St. Hildegard of Bingen; saint of the day september 17; september 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 17 |
| `saint-of-the-day/september-27` | St. Vincent de Paul; saint of the day september 27; september 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 27 |
| `st-francis-blessing-of-animals-october-4` | st francis blessing of animals october 4 | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/june-3` | St. Charles Lwanga and Companions; saint of the day june 3; june 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 3 |
| `saint-of-the-day/september-23` | St. Padre Pio of Pietrelcina; saint of the day september 23; september 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 23 |
| `saint-of-the-day/august-26` | St. Elizabeth Bichier des Ages; saint of the day august 26; august 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 26 |
| `saint-of-the-day/september-26` | Sts. Cosmas and Damian; saint of the day september 26; september 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 26 |
| `saint-of-the-day/october-2` | Guardian Angels; saint of the day october 2; october 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 2 |
| `saint-of-the-day/september-29` | Sts. Michael, Gabriel, and Raphael; saint of the day september 29; september 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 29 |
| `saint-of-the-day/april-10` | St. Michael de Sanctis; saint of the day april 10; april 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 10 |
| `bible-verses-about-friendship` | bible verses about friendship | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-2` | All Souls; saint of the day november 2; november 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 2 |
| `saint-of-the-day/october-5` | St. Faustina Kowalska; saint of the day october 5; october 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 5 |
| `saint-of-the-day/february-18` | St. Bernadette Soubirous; saint of the day february 18; february 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 18 |
| `saint-of-the-day/october-8` | St. Pelagia the Penitent; saint of the day october 8; october 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 8 |
| `saint-of-the-day/june-9` | St. Ephrem the Syrian; saint of the day june 9; june 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 9 |
| `saint-of-the-day/october-11` | St. John XXIII; saint of the day october 11; october 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 11 |
| `saint-of-the-day/july-15` | St. Bonaventure; saint of the day july 15; july 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 15 |
| `holy-souls-novena-all-souls` | holy souls novena all souls | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/april-4` | St. Isidore of Seville; saint of the day april 4; april 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 4 |
| `saint-of-the-day/october-23` | St. John of Capistrano; saint of the day october 23; october 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 23 |
| `saint-of-the-day/january-3` | St. Genevieve; saint of the day january 3; january 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 3 |
| `bible-verses-about-depression` | bible verses about depression | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-8` | Blessed John Duns Scotus; saint of the day november 8; november 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 8 |
| `shrove-tuesday-catholic-prayer-guide` | shrove tuesday catholic prayer; pancake tuesday lent; february 9 2027 shrove tuesday; prepare for ash wednesday | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/october-6` | St. Bruno of Cologne; saint of the day october 6; october 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 6 |
| `feast-of-archangels-michaelmas-september-29-guide` | feast of archangels michaelmas september 29 guide | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-6` | St. Nicholas of Myra; saint of the day december 6; december 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 6 |
| `saint-hedwig-prayer` | saint hedwig prayer; st hedwig prayer; santa edwiges prayer; prayer to saint hedwig | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-8` | Immaculate Conception of the Blessed Virgin Mary; saint of the day december 8; december 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 8 |
| `saint-of-the-day/november-4` | St. Charles Borromeo; saint of the day november 4; november 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 4 |
| `saint-of-the-day/november-7` | St. Willibrord; saint of the day november 7; november 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 7 |
| `catholic-saint-feast-prayers-nov-dec-jan-feb-guide` | catholic saint feast prayers november december january february; feast day prayers winter; advent christmas saint prayers 2026; holy days november february | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/august-22` | Queenship of the Blessed Virgin Mary; saint of the day august 22; august 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 22 |
| `church-changes-post-2025` | church changes post 2025 | Old page from a mold: write it again from the start (part 3c) |
| `quality-sleep-and-faith-catholic` | quality sleep and faith catholic | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-16` | St. Margaret of Scotland; saint of the day november 16; november 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 16 |
| `saint-of-the-day/may-7` | St. Rose Venerini; saint of the day may 7; may 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 7 |
| `can-you-eat-chicken-during-lent` | can you eat chicken during lent; can you eat chicken on fridays during lent; can catholics eat chicken during lent; is chicken meat for lent | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/july-6` | St. Maria Goretti; saint of the day july 6; july 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 6 |
| `saint-of-the-day/november-22` | St. Cecilia; saint of the day november 22; november 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 22 |
| `saint-of-the-day/may-15` | St. Isidore the Farmer; saint of the day may 15; may 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 15 |
| `lent-preparation-prayer-guide` | lent preparation prayer; prepare for lent 2027; ash wednesday preparation; lent planning catholic | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/november-27` | St. Virgil of Salzburg; saint of the day november 27; november 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 27 |
| `saint-of-the-day/november-25` | St. Catherine of Alexandria; saint of the day november 25; november 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 25 |
| `saint-of-the-day/february-21` | St. Peter Damian; saint of the day february 21; february 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 21 |
| `saint-of-the-day/november-28` | St. Catherine Labouré; saint of the day november 28; november 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 28 |
| `saint-of-the-day/july-30` | St. Peter Chrysologus; saint of the day july 30; july 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 30 |
| `saint-of-the-day/december-1` | St. Edmund Campion; saint of the day december 1; december 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 1 |
| `saint-of-the-day/march-14` | St. Matilda of Saxony; saint of the day march 14; march 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 14 |
| `what-to-give-up-for-lent` | what to give up for lent; things to give up for lent; lent ideas; what to give up for lent 2027 | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/december-12` | Our Lady of Guadalupe; saint of the day december 12; december 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 12 |
| `saint-of-the-day/december-4` | St. John Damascene; saint of the day december 4; december 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 4 |
| `saint-of-the-day/august-31` | St. Raymond Nonnatus; saint of the day august 31; august 31 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 31 |
| `faith-mental-health` | faith mental health | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/october-18` | St. Luke the Evangelist; saint of the day october 18; october 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 18 |
| `saint-of-the-day/december-10` | St. Gregory III; saint of the day december 10; december 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 10 |
| `saint-of-the-day/may-27` | St. Augustine of Canterbury; saint of the day may 27; may 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 27 |
| `saint-of-the-day/december-13` | St. Lucy of Syracuse; saint of the day december 13; december 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 13 |
| `saint-of-the-day/october-7` | Our Lady of the Rosary; saint of the day october 7; october 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 7 |
| `saint-of-the-day/december-22` | St. Frances Xavier Cabrini; saint of the day december 22; december 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 22 |
| `saint-of-the-day/january-15` | St. Paul the First Hermit; saint of the day january 15; january 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 15 |
| `st-simon-and-jude-feast-day-october-28` | st simon and jude feast day october 28 | Old page from a mold: write it again from the start (part 3c) |
| `saint-of-the-day/february-15` | St. Claude la Colombière; saint of the day february 15; february 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 15 |
| `saint-of-the-day/december-28` | Holy Innocents; saint of the day december 28; december 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 28 |
| `saint-of-the-day/may-28` | St. Germanus of Paris; saint of the day may 28; may 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 28 |
| `saint-of-the-day/january-21` | St. Agnes of Rome; saint of the day january 21; january 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 21 |
| `saint-of-the-day/september-12` | St. Ailbhe of Emly; saint of the day september 12; september 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 12 |
| `saint-of-the-day/january-24` | St. Francis de Sales; saint of the day january 24; january 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 24 |
| `saint-of-the-day/june-24` | St. John the Baptist; saint of the day june 24; june 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 24 |
| `saint-of-the-day/january-25` | St. Paul the Apostle; saint of the day january 25; january 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 25 |
| `saint-of-the-day/march-11` | St. Constantine; saint of the day march 11; march 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 11 |
| `saint-of-the-day/january-30` | St. Hyacintha Mariscotti; saint of the day january 30; january 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 30 |
| `saint-of-the-day/november-3` | St. Martin de Porres; saint of the day november 3; november 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 3 |
| `saint-of-the-day/january-31` | St. John Bosco; saint of the day january 31; january 31 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 31 |
| `saint-of-the-day/october-1` | St. Thérèse of Lisieux; saint of the day october 1; october 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 1 |
| `saint-of-the-day/february-2` | Presentation of the Lord; saint of the day february 2; february 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 2 |
| `saint-of-the-day/september-6` | St. Zachary; saint of the day september 6; september 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 6 |
| `saint-of-the-day/february-3` | St. Blaise; saint of the day february 3; february 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 3 |
| `saint-of-the-day/july-5` | St. Anthony Mary Zaccaria; saint of the day july 5; july 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 5 |
| `saint-of-the-day/february-5` | St. Agatha of Sicily; saint of the day february 5; february 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 5 |
| `saint-of-the-day/april-28` | St. Peter Chanel; saint of the day april 28; april 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 28 |
| `saint-of-the-day/february-8` | St. Josephine Bakhita; saint of the day february 8; february 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 8 |
| `saint-of-the-day/april-18` | St. Apollonius the Apologist; saint of the day april 18; april 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 18 |
| `saint-of-the-day/february-9` | St. Apollonia; saint of the day february 9; february 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 9 |
| `saint-of-the-day/april-21` | St. Anselm of Canterbury; saint of the day april 21; april 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 21 |
| `saint-of-the-day/february-11` | Our Lady of Lourdes; saint of the day february 11; february 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 11 |
| `saint-of-the-day/may-6` | St. Dominic Savio; saint of the day may 6; may 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 6 |
| `saint-of-the-day/february-12` | St. Eulalia of Barcelona; saint of the day february 12; february 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 12 |
| `saint-of-the-day/march-28` | St. Gontran; saint of the day march 28; march 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 28 |
| `saint-of-the-day/february-14` | Sts. Cyril and Methodius; saint of the day february 14; february 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 14 |
| `saint-of-the-day/september-4` | St. Rosalia of Palermo; saint of the day september 4; september 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 4 |
| `saint-of-the-day/february-17` | Seven Holy Founders of the Servites; saint of the day february 17; february 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 17 |
| `saint-of-the-day/june-12` | St. John of Sahagún; saint of the day june 12; june 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 12 |
| `saint-of-the-day/february-20` | St. Wulfric of Haselbury; saint of the day february 20; february 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 20 |
| `saint-of-the-day/january-17` | St. Anthony of Egypt; saint of the day january 17; january 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 17 |
| `saint-of-the-day/february-23` | St. Polycarp of Smyrna; saint of the day february 23; february 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 23 |
| `saint-of-the-day/march-1` | St. David of Wales; saint of the day march 1; march 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 1 |
| `saint-of-the-day/february-24` | St. Matthias the Apostle; saint of the day february 24; february 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 24 |
| `saint-of-the-day/june-17` | St. Emily de Vialar; saint of the day june 17; june 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 17 |
| `saint-of-the-day/february-26` | St. Porphyry of Gaza; saint of the day february 26; february 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on February 26 |
| `saint-of-the-day/november-14` | St. Lawrence O'Toole; saint of the day november 14; november 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 14 |
| `saint-of-the-day/march-2` | St. Agnes of Prague; saint of the day march 2; march 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 2 |
| `saint-of-the-day/april-22` | St. Soter and St. Caius; saint of the day april 22; april 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 22 |
| `saint-of-the-day/march-5` | St. John Joseph of the Cross; saint of the day march 5; march 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 5 |
| `saint-of-the-day/april-24` | St. Fidelis of Sigmaringen; saint of the day april 24; april 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 24 |
| `saint-of-the-day/march-7` | Sts. Perpetua and Felicity; saint of the day march 7; march 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 7 |
| `saint-of-the-day/september-13` | St. John Chrysostom; saint of the day september 13; september 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 13 |
| `saint-of-the-day/march-8` | St. John of God; saint of the day march 8; march 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 8 |
| `saint-of-the-day/may-3` | Sts. Philip and James the Apostles; saint of the day may 3; may 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 3 |
| `saint-of-the-day/march-10` | St. John Ogilvie; saint of the day march 10; march 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 10 |
| `saint-of-the-day/january-4` | St. Elizabeth Ann Seton; saint of the day january 4; january 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 4 |
| `saint-of-the-day/march-13` | St. Leander of Seville; saint of the day march 13; march 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 13 |
| `saint-of-the-day/april-7` | St. John Baptist de La Salle; saint of the day april 7; april 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 7 |
| `saint-of-the-day/march-16` | St. Abban of Magheranoidhe; saint of the day march 16; march 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 16 |
| `saint-of-the-day/september-3` | St. Gregory the Great; saint of the day september 3; september 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 3 |
| `saint-of-the-day/march-19` | St. Joseph; saint of the day march 19; march 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 19 |
| `saint-of-the-day/october-30` | St. Alphonsus Rodriguez; saint of the day october 30; october 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 30 |
| `saint-of-the-day/march-20` | St. Cuthbert of Lindisfarne; saint of the day march 20; march 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 20 |
| `saint-of-the-day/october-4` | St. Francis of Assisi; saint of the day october 4; october 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 4 |
| `saint-of-the-day/march-22` | St. Lea of Rome; saint of the day march 22; march 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 22 |
| `saint-of-the-day/june-23` | St. Joseph Cafasso; saint of the day june 23; june 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 23 |
| `saint-of-the-day/march-23` | St. Turibius of Mogrovejo; saint of the day march 23; march 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 23 |
| `saint-of-the-day/december-30` | St. Egwin of Evesham; saint of the day december 30; december 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 30 |
| `saint-of-the-day/march-29` | St. Berthold of Calabria; saint of the day march 29; march 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 29 |
| `saint-of-the-day/june-8` | St. Medard of Noyon; saint of the day june 8; june 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 8 |
| `saint-of-the-day/march-31` | St. Stephen of Mar Saba; saint of the day march 31; march 31 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on March 31 |
| `saint-of-the-day/june-21` | St. Aloysius Gonzaga; saint of the day june 21; june 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 21 |
| `saint-of-the-day/april-1` | St. Hugh of Grenoble; saint of the day april 1; april 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 1 |
| `saint-of-the-day/august-17` | St. Hyacinth of Poland; saint of the day august 17; august 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 17 |
| `saint-of-the-day/april-6` | St. William of Eskilsoe; saint of the day april 6; april 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 6 |
| `saint-of-the-day/may-30` | St. Joan of Arc; saint of the day may 30; may 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 30 |
| `saint-of-the-day/april-12` | St. Teresa of the Andes; saint of the day april 12; april 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 12 |
| `saint-of-the-day/june-6` | St. Norbert of Xanten; saint of the day june 6; june 6 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 6 |
| `saint-of-the-day/april-15` | St. Ruadhan of Lorrha; saint of the day april 15; april 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 15 |
| `saint-of-the-day/september-1` | St. Giles of Assisi; saint of the day september 1; september 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 1 |
| `saint-of-the-day/april-27` | St. Zita of Lucca; saint of the day april 27; april 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 27 |
| `saint-of-the-day/august-8` | St. Dominic de Guzmán; saint of the day august 8; august 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 8 |
| `saint-of-the-day/april-30` | St. Pius V; saint of the day april 30; april 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on April 30 |
| `saint-of-the-day/november-9` | Dedication of St. John Lateran; saint of the day november 9; november 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 9 |
| `saint-of-the-day/may-1` | St. Joseph the Worker; saint of the day may 1; may 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 1 |
| `saint-of-the-day/july-9` | St. Augustine Zhao Rong and Companions; saint of the day july 9; july 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 9 |
| `saint-of-the-day/may-10` | St. Damien of Molokai; saint of the day may 10; may 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 10 |
| `saint-of-the-day/january-2` | St. Basil the Great and St. Gregory Nazianzen; saint of the day january 2; january 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 2 |
| `saint-of-the-day/may-12` | St. Nereus and St. Achilleus; saint of the day may 12; may 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 12 |
| `saint-of-the-day/august-1` | St. Alphonsus Liguori; saint of the day august 1; august 1 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 1 |
| `saint-of-the-day/may-18` | St. John I; saint of the day may 18; may 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 18 |
| `saint-of-the-day/september-18` | St. Joseph of Cupertino; saint of the day september 18; september 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 18 |
| `saint-of-the-day/may-21` | St. Christopher Magallanes; saint of the day may 21; may 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 21 |
| `saint-of-the-day/january-7` | St. Raymond of Penyafort; saint of the day january 7; january 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 7 |
| `saint-of-the-day/may-22` | St. Rita of Cascia; saint of the day may 22; may 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 22 |
| `saint-of-the-day/june-14` | St. Eliseus the Prophet; saint of the day june 14; june 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 14 |
| `saint-of-the-day/may-24` | St. Vincent of Lérins; saint of the day may 24; may 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 24 |
| `saint-of-the-day/january-5` | St. John Neumann; saint of the day january 5; january 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 5 |
| `saint-of-the-day/may-25` | St. Bede the Venerable; saint of the day may 25; may 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on May 25 |
| `saint-of-the-day/august-4` | St. John Vianney; saint of the day august 4; august 4 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 4 |
| `saint-of-the-day/june-2` | Sts. Marcellinus and Peter; saint of the day june 2; june 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 2 |
| `saint-of-the-day/january-16` | St. Berard and Companions; saint of the day january 16; january 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 16 |
| `saint-of-the-day/june-5` | St. Boniface of Mainz; saint of the day june 5; june 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 5 |
| `saint-of-the-day/october-22` | St. John Paul II; saint of the day october 22; october 22 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 22 |
| `saint-of-the-day/june-11` | St. Barnabas the Apostle; saint of the day june 11; june 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 11 |
| `saint-of-the-day/august-28` | St. Augustine of Hippo; saint of the day august 28; august 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 28 |
| `saint-of-the-day/june-18` | St. Elizabeth of Schönau; saint of the day june 18; june 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 18 |
| `saint-of-the-day/july-27` | St. Pantaleon; saint of the day july 27; july 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 27 |
| `saint-of-the-day/june-20` | St. Silverius; saint of the day june 20; june 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 20 |
| `saint-of-the-day/january-10` | St. William of Bourges; saint of the day january 10; january 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 10 |
| `saint-of-the-day/june-27` | St. Cyril of Alexandria; saint of the day june 27; june 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 27 |
| `saint-of-the-day/september-7` | St. Cloud of France; saint of the day september 7; september 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 7 |
| `saint-of-the-day/june-29` | Sts. Peter and Paul; saint of the day june 29; june 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 29 |
| `saint-of-the-day/december-23` | St. John of Kanty; saint of the day december 23; december 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 23 |
| `saint-of-the-day/june-30` | First Martyrs of the Church of Rome; saint of the day june 30; june 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on June 30 |
| `saint-of-the-day/august-16` | St. Stephen of Hungary; saint of the day august 16; august 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 16 |
| `saint-of-the-day/july-2` | St. Bernardino Realino; saint of the day july 2; july 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 2 |
| `saint-of-the-day/january-19` | St. Wulfstan; saint of the day january 19; january 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 19 |
| `saint-of-the-day/july-3` | St. Thomas the Apostle; saint of the day july 3; july 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 3 |
| `saint-of-the-day/september-9` | St. Peter Claver; saint of the day september 9; september 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 9 |
| `saint-of-the-day/july-8` | St. Grimbald of Winchester; saint of the day july 8; july 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 8 |
| `saint-of-the-day/august-25` | St. Louis IX of France; saint of the day august 25; august 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 25 |
| `saint-of-the-day/july-11` | St. Benedict of Nursia; saint of the day july 11; july 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 11 |
| `saint-of-the-day/september-30` | St. Jerome; saint of the day september 30; september 30 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 30 |
| `saint-of-the-day/july-12` | St. John Gualbert; saint of the day july 12; july 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 12 |
| `saint-of-the-day/october-12` | St. Wilfrid of York; saint of the day october 12; october 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 12 |
| `saint-of-the-day/july-14` | St. Camillus de Lellis; saint of the day july 14; july 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 14 |
| `saint-of-the-day/august-14` | St. Maximilian Kolbe; saint of the day august 14; august 14 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 14 |
| `saint-of-the-day/july-17` | St. Leo IV; saint of the day july 17; july 17 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 17 |
| `saint-of-the-day/august-13` | Sts. Pontian and Hippolytus; saint of the day august 13; august 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 13 |
| `saint-of-the-day/july-20` | St. Apollinaris of Ravenna; saint of the day july 20; july 20 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 20 |
| `saint-of-the-day/october-27` | St. Frumentius of Ethiopia; saint of the day october 27; october 27 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 27 |
| `saint-of-the-day/july-21` | St. Lawrence of Brindisi; saint of the day july 21; july 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 21 |
| `saint-of-the-day/august-23` | St. Rose of Lima; saint of the day august 23; august 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 23 |
| `saint-of-the-day/july-23` | St. Bridget of Sweden; saint of the day july 23; july 23 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 23 |
| `saint-of-the-day/december-3` | St. Francis Xavier; saint of the day december 3; december 3 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 3 |
| `saint-of-the-day/july-26` | Sts. Anne and Joachim; saint of the day july 26; july 26 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 26 |
| `saint-of-the-day/july-29` | St. Martha; saint of the day july 29; july 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on July 29 |
| `saint-of-the-day/august-2` | St. Eusebius of Vercelli; saint of the day august 2; august 2 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 2 |
| `saint-of-the-day/august-5` | St. Oswald of Northumbria; saint of the day august 5; august 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 5 |
| `saint-of-the-day/august-7` | St. Cajetan of Thiene; saint of the day august 7; august 7 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 7 |
| `saint-of-the-day/august-10` | St. Lawrence of Rome; saint of the day august 10; august 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 10 |
| `saint-of-the-day/august-11` | St. Clare of Assisi; saint of the day august 11; august 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 11 |
| `saint-of-the-day/august-19` | St. John Eudes; saint of the day august 19; august 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 19 |
| `saint-of-the-day/august-29` | Beheading of St. John the Baptist; saint of the day august 29; august 29 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on August 29 |
| `saint-of-the-day/september-10` | St. Nicholas of Tolentino; saint of the day september 10; september 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 10 |
| `saint-of-the-day/september-19` | St. Januarius; saint of the day september 19; september 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 19 |
| `saint-of-the-day/september-21` | St. Matthew the Apostle; saint of the day september 21; september 21 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 21 |
| `saint-of-the-day/september-25` | St. Finbar of Cork; saint of the day september 25; september 25 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on September 25 |
| `saint-of-the-day/october-10` | St. Francis Borgia; saint of the day october 10; october 10 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 10 |
| `saint-of-the-day/october-13` | St. Edward the Confessor; saint of the day october 13; october 13 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 13 |
| `saint-of-the-day/october-15` | St. Teresa of Avila; saint of the day october 15; october 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 15 |
| `saint-of-the-day/october-16` | St. Hedwig of Silesia; saint of the day october 16; october 16 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 16 |
| `saint-of-the-day/october-19` | Sts. Isaac Jogues and North American Martyrs; saint of the day october 19; october 19 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 19 |
| `saint-of-the-day/october-24` | St. Anthony Mary Claret; saint of the day october 24; october 24 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 24 |
| `saint-of-the-day/october-28` | Sts. Simon and Jude; saint of the day october 28; october 28 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on October 28 |
| `saint-of-the-day/november-5` | St. Elizabeth of the Trinity; saint of the day november 5; november 5 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on November 5 |
| `saint-of-the-day/december-9` | St. Juan Diego Cuauhtlatoatzin; saint of the day december 9; december 9 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 9 |
| `saint-of-the-day/december-15` | St. Mary di Rosa; saint of the day december 15; december 15 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 15 |
| `saint-of-the-day/december-18` | St. Flannan of Killaloe; saint of the day december 18; december 18 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on December 18 |
| `saint-of-the-day/january-8` | St. Lawrence Giustiniani; saint of the day january 8; january 8 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 8 |
| `saint-of-the-day/january-11` | St. Theodosius the Cenobiarch; saint of the day january 11; january 11 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 11 |
| `saint-of-the-day/january-12` | St. Benedict Biscop; saint of the day january 12; january 12 catholic saint | Old page from a mold: write it again from the start (part 3c). Confirm first whom the Church remembers on January 12 |
