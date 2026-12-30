# Guide Catholic

Source of [guidecatholic.com](https://guidecatholic.com), an independent English-language site of Catholic guides: articles, popes, saints of the day, feast days, daily verses, daily Mass readings, the rosary, lock screens and a quiz. Its sister site is [catholicbibleonline.com](https://catholicbibleonline.com).

Built with React 18, TypeScript, Vite, Tailwind CSS and shadcn/ui. Every page in the sitemap is prerendered to static HTML and served by Cloudflare Pages.

## Run it locally

Use Node.js 24, the version the GitHub Action uses.

```sh
npm ci
npm run dev
```

The site opens at http://localhost:8080. If `npm ci` fails while downloading a browser, run it again with `PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true`; only the share images need that browser.

`npm run dev` does not run the payment functions in `functions/`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Full build in `dist/`: app, prerendered pages and `data/status.json` |
| `npm run build:spa` | App only, without prerendering |
| `npm run preview` | Serves the last build |
| `npm run lint` | ESLint |
| `npx tsc --noEmit -p tsconfig.app.json` | Type check |
| `node --test tests/*.test.mjs` | Tests of the Control Center and of the calendar check |
| `npm run generate:sitemap` | Rebuilds the sitemap and the article dates (needs the full git history) |
| `npm run generate:og` | Share images of new or changed titles; run it after a build, then build again |
| `npm run generate:og:fixed` | Share images of the home page, the rosary and the Mass readings |
| `node scripts/check-calendar.mjs` | Compares the Mass readings with the official U.S. calendar, and every written weekday with the real one |
| `npm run indexnow` | Sends every sitemap URL to IndexNow; run it only after the deploy |

## Where things are

| Path | Content |
| --- | --- |
| `src/App.tsx` | Routes of the site |
| `src/blogRoutes.ts` | Routes and redirects of the articles |
| `src/pages/` | Pages; articles with a page of their own are in `src/pages/blog/` |
| `src/data/` | Texts and data; `faithGuides/` has one file per article |
| `src/components/`, `src/lib/` | Interface and shared code |
| `src/entry-server.tsx` | Server rendering used by the prerender step |
| `functions/` | Cloudflare Pages Functions for the quiz payment |
| `monitor/` | Control Center, a separate Cloudflare Worker |
| `scripts/` | Build, content, sitemap and image scripts |
| `public/` | Static files, including `_headers`, `_redirects` and `sitemap.xml` |
| `docs/` | Rules of the automatic articles |

## Add an article by hand

1. Create `src/data/faithGuides/<slug>.ts`, using a recent file in that folder as the model.
2. Run `node scripts/new-article.mjs check <slug>` until it prints OK.
3. Add its slug to `GUIDE_TEMPLATES` in `src/blogRoutes.ts` and its card to `src/data/blogPosts.tsx`.
4. Run `npm run generate:sitemap`, then `npm run build`.

`new-article.mjs register` does step 3 for the daily articles and also records the article in `autoArticles.json`, so it counts toward the two of the day.

## Automatic articles

Scheduled Claude tasks write two new articles a day and improve one older page a day. Each pushes a `claude/article-*` or `claude/improve-*` branch. The [Daily articles](.github/workflows/daily-articles.yml) workflow checks the branch, builds the site and pushes the result to `main` without human review. If a check fails, `main` does not change: the writer corrects the text, takes another subject or leaves it out, and the Control Center shows the reason.

Every new or improved article must have at least 1,000 words, an official Church source, balanced internal and outside links, no dashes as punctuation, and complete headings and search data; `scripts/page-quality.mjs` checks the finished page.

Three checks run by themselves on every text: `scripts/natural-language.mjs` refuses writing that sounds like a machine, `scripts/facts.mjs` opens the source of each date, pope, document, rule and quotation again, and `page-quality.mjs` looks at the finished page. `node scripts/audit-language.mjs`, after a build, measures the whole site.

- [Writing and facts](docs/writing-and-facts.md): how the text must sound and how each fact is proven
- [New articles](docs/daily-articles.md): schedule, rules and topics
- [Improved articles](docs/improve-articles.md): rules and queue

To stop them, pause the tasks at claude.ai/code/routines. To undo an article, `git revert` its commit.

## Deploy

A push to `main` starts the Cloudflare Pages build and publishes the site.

The same push also deploys the Control Center, a separate Worker configured in [monitor/wrangler.jsonc](monitor/wrangler.jsonc), through Cloudflare Workers Builds. Every hour it checks that the site is online, that the page of today's Mass readings shows the right Gospel and that the daily articles arrived.

Every build compares the 364 days of Mass readings (citations, color and rank) with the Liturgical Calendar of the U.S. bishops, kept as plain facts in `scripts/usccb-calendar.json`, and checks the weekday of every full date in the texts. A difference does not stop the build: it turns the Control Center red. A daily article with a wrong weekday is refused. For the next liturgical year, add its days to that file from the bishops' new PDF.

Every published or updated page is sent to IndexNow once it is live: the daily articles by their own workflow, and texts pushed by hand by [indexnow.yml](.github/workflows/indexnow.yml). Changes of design send nothing.

## Secrets

Set these in Cloudflare. Never commit them: this repository is public.

| Secret | Where | Used for |
| --- | --- | --- |
| `STRIPE_SECRET_KEY` | Pages project | Creating and verifying the quiz payment |
| `ADMIN_PASSWORD` | `guidecatholic-monitor` Worker | Signing in to the Control Center (12 characters or more) |
| `DEPLOY_HOOK_URL` | `guidecatholic-monitor` Worker | Starting a new build of the site |
