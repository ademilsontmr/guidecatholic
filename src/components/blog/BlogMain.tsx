import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

const SIDEBAR_SLOT = "6440189646"; // "guide sidebar"
const WIDE = "(min-width: 1280px)";

/**
 * A 300x600 ad, only on screens 1280px and wider (the aside that holds it is hidden below that).
 * The <ins> is rendered only once the screen is known to be wide: AdSense cannot fill a hidden unit.
 * The adsbygoogle.js loader already lives in index.html.
 */
function SidebarUnit() {
  const [wide, setWide] = useState(false);
  const pushed = useRef(false);

  useEffect(() => {
    setWide(window.matchMedia(WIDE).matches);
  }, []);

  useEffect(() => {
    if (!wide || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // A second push against the same unit throws. Ignore it.
    }
  }, [wide]);

  if (!wide) return null;
  return (
    <ins
      className="adsbygoogle"
      style={{ display: "inline-block", width: 300, height: 600 }}
      data-ad-client="ca-pub-7369074864505211"
      data-ad-slot={SIDEBAR_SLOT}
    />
  );
}

/**
 * The <main> of an article page, and of the Mass readings, daily verse and random verse pages. On screens 1280px and wider it puts a sticky 300x600 ad beside the content;
 * below that the page is unchanged. The content column keeps the articles' 896px (max-w-4xl) reading width.
 * Keyed by pathname so moving to another article mounts and requests a fresh ad.
 */
export function BlogMain({ children, className }: { children: ReactNode; className?: string }) {
  const { pathname } = useLocation();
  return (
    <main className={className}>
      {/* Fixed columns: the ad's space exists before its HTML arrives, so the text never slides sideways. */}
      <div className="xl:mx-auto xl:grid xl:max-w-[1280px] xl:grid-cols-[minmax(0,56rem)_300px] xl:justify-center xl:gap-8 xl:px-6">
        <div className="min-w-0">{children}</div>
        <aside className="hidden w-[300px] pt-12 xl:block" aria-label="Advertisement">
          <div className="sticky top-24 min-h-[600px]">
            <SidebarUnit key={pathname} />
          </div>
        </aside>
      </div>
    </main>
  );
}
