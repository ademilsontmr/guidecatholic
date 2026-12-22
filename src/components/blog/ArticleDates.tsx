import { useLocation } from "react-router-dom";
import { Calendar } from "lucide-react";
import { ARTICLE_DATES, ARTICLE_UPDATED } from "@/data/articleDates";

/** "November 19, 2026" — formatted in UTC so the prerendered HTML and the browser agree. */
function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
}

interface ArticleDatesProps {
  /** ISO dates; only template pages pass them. Other articles are looked up by URL. */
  published?: string;
  updated?: string;
}

/** "Published May 14, 2026 · Updated October 20, 2026"; the second part only after a real update. */
export function ArticleDates({ published, updated }: ArticleDatesProps) {
  const { pathname } = useLocation();
  const slug = pathname.match(/^\/blog\/([^/]+)\/?$/)?.[1] ?? "";
  const from = published ?? ARTICLE_DATES[slug];
  const to = published ? updated : ARTICLE_UPDATED[slug];
  if (!from) return null;

  return (
    <span className="flex items-center gap-1">
      <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>
        Published <time dateTime={from}>{formatDate(from)}</time>
        {to && to > from && (
          <>
            {" · "}Updated <time dateTime={to}>{formatDate(to)}</time>
          </>
        )}
      </span>
    </span>
  );
}
