import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Cross, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MASS_READINGS_PATH, todayMassReadingsPath } from "@/lib/massReadingsPaths";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";

const NAV_LINKS = [
  { to: MASS_READINGS_PATH, label: "Daily Mass Readings", short: "Mass Readings", readings: true },
  { to: "/rosary/", label: "Rosary" },
  { to: "/blog/", label: "Blog" },
  { to: "/daily-verses/", label: "Daily Verse" },
  { to: "/random-bible-verse/", label: "Random Bible Verse", wideOnly: true },
];

/** The menu of small screens: what the MobileTabBar at the bottom does not have (there the blog is only "Search"). */
const MENU_LINKS = [
  { to: "/blog/", label: "Blog" },
  { to: "/blog/saint-of-the-day/", label: "Saint of the Day" },
  { to: "/blog/catholic-feast-days/", label: "Feast Days" },
  { to: "/blog/list-of-all-popes-catholic-complete-guide/", label: "Popes" },
  { to: "/lockscreen/", label: "Lock Screens" },
  { to: "/random-bible-verse/", label: "Random Bible Verse" },
];

export function Navbar() {
  // The prerendered HTML links to the readings hub; after load the link opens today's readings.
  const [readingsPath, setReadingsPath] = useState(MASS_READINGS_PATH);
  useEffect(() => setReadingsPath(todayMassReadingsPath()), []);
  const links = NAV_LINKS.map((l) => (l.readings ? { ...l, to: readingsPath } : l));

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between gap-2 h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-1.5 md:gap-2 shrink-0" aria-label="Guide Catholic home">
            <div className="w-7 h-7 md:w-8 md:h-8 shrink-0 rounded-full bg-gradient-accent flex items-center justify-center">
              <Cross className="w-4 h-4 text-button-text" />
            </div>
            <span className="font-display text-base min-[400px]:text-lg md:text-xl font-bold text-accent whitespace-nowrap">
              Guide Catholic
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-3 lg:gap-6 xl:gap-8">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`text-text-muted hover:text-text transition-colors whitespace-nowrap ${link.wideOnly ? "hidden xl:inline" : ""}`}
              >
                {link.short ? (
                  <>
                    <span className="xl:hidden">{link.short}</span>
                    <span className="hidden xl:inline">{link.label}</span>
                  </>
                ) : (
                  link.label
                )}
              </Link>
            ))}
            <Link
              to="/blog/"
              state={{ search: Date.now() }}
              aria-label="Search"
              className="-mx-2 lg:mx-0 flex h-10 w-10 items-center justify-center rounded-full text-text-muted hover:bg-background-muted hover:text-text transition-colors"
            >
              <Search className="h-5 w-5" aria-hidden="true" />
            </Link>
            <Link
              to="/donate/"
              className="inline-flex items-center h-10 px-5 rounded-full bg-[#3C7E44] hover:bg-[#336C3A] text-white font-semibold transition-colors"
            >
              Donate
            </Link>
            <Button asChild className="bg-gradient-accent hover:opacity-90 text-accent-foreground font-semibold">
              <Link to="/quiz-intro/">Take the Quiz</Link>
            </Button>
          </div>

          {/* Mobile: Donate, Quiz, Menu. The name always shows; on very narrow screens Quiz, then Donate, are only in the menu */}
          <div className="flex md:hidden items-center gap-1 min-[400px]:gap-1.5 shrink-0">
            <Link
              to="/donate/"
              className="inline-flex max-[304px]:hidden items-center h-9 px-3 min-[400px]:px-3.5 rounded-full bg-[#3C7E44] hover:bg-[#336C3A] text-white text-[13px] min-[400px]:text-sm font-semibold transition-colors"
            >
              Donate
            </Link>
            <Link
              to="/quiz-intro/"
              className="inline-flex max-[359px]:hidden items-center h-9 px-3 min-[400px]:px-3.5 rounded-full bg-accent hover:opacity-90 text-accent-foreground text-[13px] min-[400px]:text-sm font-semibold transition-opacity"
            >
              Quiz
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="inline-flex items-center h-10 px-2.5 min-[400px]:px-3 rounded-xl border border-border bg-surface text-text text-[13px] min-[400px]:text-sm hover:bg-background-muted transition-colors"
                >
                  Menu
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="w-72">
                <SheetTitle className="font-display text-accent">Guide Catholic</SheetTitle>
                <div className="mt-6 flex flex-col">
                  {MENU_LINKS.map((link) => (
                    <SheetClose asChild key={link.to}>
                      <Link to={link.to} className="py-3 border-b border-border/60 text-text hover:text-accent transition-colors">
                        {link.label}
                      </Link>
                    </SheetClose>
                  ))}
                  <SheetClose asChild>
                    <Link
                      to="/donate/"
                      className="mt-6 inline-flex items-center justify-center h-10 px-5 rounded-full bg-[#3C7E44] hover:bg-[#336C3A] text-white font-semibold transition-colors"
                    >
                      Donate
                    </Link>
                  </SheetClose>
                  <SheetClose asChild>
                    <Button asChild className="mt-3 w-full bg-gradient-accent hover:opacity-90 text-accent-foreground font-semibold">
                      <Link to="/quiz-intro/">Take the Quiz</Link>
                    </Button>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </nav>
  );
}
