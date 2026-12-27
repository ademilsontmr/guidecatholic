/** Search of the blog list, in the reader's browser: every word must be in the article's card. */
export interface Searchable {
  title: string;
  excerpt: string;
  category: string;
}

const STOP_WORDS = new Set(
  "a an and are at can catholic catholics do does for from how i in is it of on or s the to what when where which who why with".split(" "),
);

/** Lower case, no accents or punctuation; "St." and "Sts." become "saint", as people search both ways. */
function words(text: string): string[] {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f'’]/g, "")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
    .map((w) => (w === "st" || w === "sts" ? "saint" : w));
}

/** Plural to singular, enough to match by the start of the word: "novenas" also finds "novena". */
const singular = (w: string) =>
  w.length > 4 && w.endsWith("ies") ? w.slice(0, -3) : w.length > 3 && /[^sui]s$/.test(w) ? w.slice(0, -1) : w;

/** One letter missing, extra, wrong or swapped with its neighbor. */
function nearlyEqual(a: string, b: string): boolean {
  if (Math.abs(a.length - b.length) > 1) return false;
  let i = 0;
  while (i < a.length && a[i] === b[i]) i++;
  const [x, y] = [a.slice(i), b.slice(i)];
  return (
    x.slice(1) === y.slice(1) || x.slice(1) === y || x === y.slice(1) ||
    (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2))
  );
}

export interface SearchEntry<T> {
  item: T;
  title: string[];
  rest: string[];
}

export function buildSearchIndex<T extends Searchable>(items: T[]): SearchEntry<T>[] {
  return items.map((item) => ({ item, title: words(item.title), rest: words(`${item.category} ${item.excerpt}`) }));
}

function rank<T>(index: SearchEntry<T>[], terms: string[], fuzzy: boolean): T[] {
  const found: { item: T; score: number }[] = [];
  for (const { item, title, rest } of index) {
    let score = 0;
    const all = terms.every((term) => {
      const stem = singular(term);
      const like = (w: string) => (fuzzy && term.length > 4 ? nearlyEqual(w, term) || w.startsWith(stem) : w.startsWith(stem));
      const same = (w: string) => w === term || w === stem;
      const at = title.findIndex(same);
      // A word at the start of the title usually is its subject.
      const points = at >= 0 ? (at < 3 ? 12 : 10) : title.some(like) ? 6 : rest.some(same) ? 3 : rest.some(like) ? 1 : 0;
      score += points;
      return points > 0;
    });
    if (!all) continue;
    if (` ${title.join(" ")} `.includes(` ${terms.join(" ")} `)) score += 5;
    found.push({ item, score: score - title.length / 100 }); // between equals, the shorter title
  }
  return found.sort((a, b) => b.score - a.score).map((f) => f.item);
}

/** Best results first. With no exact result, accepts one wrong letter in the longer words. */
export function searchIndex<T>(index: SearchEntry<T>[], query: string): T[] {
  const all = words(query);
  const useful = all.filter((w) => !STOP_WORDS.has(w));
  const terms = useful.length ? useful : all;
  if (!terms.length) return [];
  const exact = rank(index, terms, false);
  return exact.length ? exact : rank(index, terms, true);
}
