import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Church, CircleDot, Search, Smartphone, Sparkles, BookOpen, X, type LucideIcon } from "lucide-react";
import { blogPosts } from "@/data/blogPosts";
import { getCanonicalCategory } from "@/lib/blogCategories";
import { buildSearchIndex, searchIndex } from "@/lib/blogSearch";

const STEP = 20;

interface Result {
  path: string;
  title: string;
  excerpt: string;
  category: string;
  icon: LucideIcon;
  bgColor: string;
  iconColor: string;
}

const page = (path: string, title: string, excerpt: string, icon: LucideIcon): Result => ({
  path, title, excerpt, icon, category: "Tool", bgColor: "bg-amber-50", iconColor: "text-amber-700",
});

/** The pages outside the blog that people also look for. */
const PAGES: Result[] = [
  page("/daily-mass-readings/", "Daily Mass Readings", "Today's readings, psalm and Gospel, with a reflection.", Church),
  page("/rosary/", "Pray the Rosary", "A guided Rosary, bead by bead, with today's mysteries.", CircleDot),
  page("/daily-verses/", "Bible Verse of the Day", "Today's verse with a reflection and a prayer.", BookOpen),
  page("/random-bible-verse/", "Random Bible Verse", "Draw a Bible verse whenever you want one.", Sparkles),
  page("/lockscreen/", "Lock Screen Wallpapers", "Make a Catholic wallpaper for your phone.", Smartphone),
];

interface BlogSearchBoxProps {
  query: string;
  onChange: (query: string) => void;
  /** Changes each time the reader asks for the search from the top bar. */
  focusKey?: number;
}

export function BlogSearchBox({ query, onChange, focusKey }: BlogSearchBoxProps) {
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Not on touch screens: it would pop the keyboard over the list
    if (focusKey && !window.matchMedia("(pointer: coarse)").matches) input.current?.focus();
  }, [focusKey]);

  return (
    <form
      role="search"
      className="relative mx-auto max-w-2xl"
      onSubmit={(e) => {
        e.preventDefault();
        input.current?.blur(); // closes the keyboard of the phone
      }}
    >
      <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-text-muted" aria-hidden="true" />
      <input
        ref={input}
        type="search"
        enterKeyHint="search"
        autoComplete="off"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        aria-label="Search the articles"
        placeholder="Search prayers, saints, feasts…"
        className="h-14 w-full rounded-2xl border border-border bg-surface pl-12 pr-12 text-base text-text shadow-sm placeholder:text-text-muted focus-visible:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          aria-label="Clear the search"
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
          className="absolute right-2 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full text-text-muted hover:text-text"
        >
          <X className="h-5 w-5" />
        </button>
      )}
    </form>
  );
}

export function BlogSearchResults({ query }: { query: string }) {
  const index = useMemo(
    () => buildSearchIndex<Result>([
      ...PAGES,
      ...blogPosts.map((p) => ({ ...p, path: `/blog/${p.slug}/`, category: getCanonicalCategory(p.category) })),
    ]),
    [],
  );
  const results = useMemo(() => searchIndex(index, query), [index, query]);
  const [shown, setShown] = useState(STEP);
  useEffect(() => setShown(STEP), [query]);

  return (
    <section aria-label="Search results" className="mx-auto max-w-2xl">
      <p role="status" className="mb-3 text-sm text-text-muted">
        {results.length === 0
          ? `Nothing found for “${query}”. Try fewer words or another spelling.`
          : `${results.length.toLocaleString("en-US")} ${results.length === 1 ? "result" : "results"}`}
      </p>
      <ul className="divide-y divide-border/60">
        {results.slice(0, shown).map(({ path, title, excerpt, category, icon: Icon, bgColor, iconColor }) => (
          <li key={path}>
            <Link to={path} className="group flex gap-4 py-4">
              <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${bgColor}`}>
                <Icon className={`h-6 w-6 ${iconColor}`} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block font-semibold leading-snug text-text transition-colors group-hover:text-accent">{title}</span>
                <span className="mt-1 line-clamp-2 text-sm text-text-muted">{excerpt}</span>
                <span className="mt-1 block text-xs font-medium text-accent">{category}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      {results.length > shown && (
        <button
          type="button"
          onClick={() => setShown(shown + STEP)}
          className="mx-auto mt-6 flex h-11 items-center rounded-full border border-border px-6 text-sm font-semibold text-text hover:border-accent"
        >
          Show more
        </button>
      )}
    </section>
  );
}
