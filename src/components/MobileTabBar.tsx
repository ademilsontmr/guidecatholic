import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { BookOpen, Church, Flame, Search, type LucideProps } from "lucide-react";
import { NO_ADS_PATH } from "@/lib/adsense";
import { MASS_READINGS_PATH, todayMassReadingsPath } from "@/lib/massReadingsPaths";

const BLOG_PATH = "/blog/";
const PRAYERS_PATH = "/blog/daily-catholic-prayers/";

/** A ring of beads with the crucifix below; lucide has no rosary. */
function RosaryIcon({ className }: LucideProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.9} strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6" strokeWidth={2.8} strokeDasharray="0 3.77" />
      <path d="M12 15.500v7M9.500 18h5" />
    </svg>
  );
}

const TABS = [
  { to: MASS_READINGS_PATH, label: "Readings", Icon: Church },
  { to: "/rosary/", label: "Rosary", Icon: RosaryIcon },
  { to: PRAYERS_PATH, label: "Prayers", Icon: Flame },
  { to: "/daily-verses/", label: "Verse", Icon: BookOpen },
  { to: BLOG_PATH, label: "Search", Icon: Search }, // the blog list, with the search box at its top
];

/** Quick links fixed at the bottom of small screens. Not on the quiz and payment pages, which should not distract. */
export function MobileTabBar() {
  const { pathname } = useLocation();
  // As in the Navbar: the prerendered HTML links to the readings hub, and after load to today's readings.
  const [readingsPath, setReadingsPath] = useState(MASS_READINGS_PATH);
  useEffect(() => setReadingsPath(todayMassReadingsPath()), []);

  if (NO_ADS_PATH.test(pathname)) return null;

  const path = pathname.endsWith("/") ? pathname : `${pathname}/`;
  // Pages below a tab mark it too, except the articles, which are not the search.
  const active = TABS.find(({ to }) => path.startsWith(to === BLOG_PATH && path !== to ? "/blog/page/" : to))?.to;

  return (
    <>
      {/* Keeps the end of the footer above the bar */}
      <div className="h-16 md:hidden" aria-hidden="true" />
      <nav
        aria-label="Quick links"
        className="fixed inset-x-0 bottom-0 z-40 grid h-16 grid-cols-5 border-t border-border bg-surface md:hidden print:hidden"
      >
        {TABS.map(({ to, label, Icon }) => (
          <Link
            key={to}
            to={to === MASS_READINGS_PATH ? readingsPath : to}
            onClick={() => path === to && window.scrollTo({ top: 0 })}
            aria-current={to === active ? (path === to ? "page" : "true") : undefined}
            className={`flex flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors ${
              to === active ? "text-accent" : "text-text-muted hover:text-text"
            }`}
          >
            <Icon className="h-6 w-6" strokeWidth={1.9} aria-hidden="true" />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
