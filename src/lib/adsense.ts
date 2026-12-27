import { useEffect } from "react";

/**
 * AdSense auto ads are loaded by an inline script in index.html, which skips
 * these paths and pauses ad requests until <AdSenseLoader /> resumes them.
 * Keep NO_ADS_PATH in sync with the regex there.
 */
export const NO_ADS_PATH = /^\/(quiz|quiz-intro|get-result|checkout|result)(\/|$)/;
const ADSENSE_SRC = "pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";
const ADSENSE_URL = `https://${ADSENSE_SRC}?client=ca-pub-7369074864505211`;

function adSenseLoaded(): boolean {
  return !!document.querySelector(`script[src*="${ADSENSE_SRC}"]`);
}

function loadAdSense(): void {
  if (typeof document === "undefined") return;
  if (adSenseLoaded()) return;
  const s = document.createElement("script");
  s.async = true;
  s.src = ADSENSE_URL;
  s.crossOrigin = "anonymous";
  document.head.appendChild(s);
}

/**
 * Keeps ad-free pages ad-free across client-side navigation.
 *
 * Auto ads can't be switched off once adsbygoogle.js has run, so a reader who
 * reaches the quiz from an article (script already loaded) gets one full
 * reload of the same URL; index.html then skips the loader. Leaving for a
 * normal page loads the script there, so that page gets its ads back.
 */
export function useNoAds(): void {
  useEffect(() => {
    if (adSenseLoaded()) {
      window.location.reload();
      return;
    }
    return () => {
      // Runs after the router has moved to the next URL.
      if (!NO_ADS_PATH.test(window.location.pathname)) loadAdSense();
    };
  }, []);
}

/**
 * Resumes AdSense ad requests once the page has hydrated.
 *
 * Auto ads insert their own elements (div.google-auto-placed) inside the
 * React-rendered markup. If that happens before hydration finishes, which is
 * common on slow phones, React finds nodes it did not render, throws away the
 * prerendered HTML and redraws the whole page (React errors #418 and #422),
 * which delays LCP and shifts the layout. index.html loads adsbygoogle.js with
 * the page but sets pauseAdRequests; rendered inside the route Suspense
 * boundary, this effect runs right after that boundary has hydrated.
 */
export function AdSenseLoader(): null {
  useEffect(() => {
    if (NO_ADS_PATH.test(window.location.pathname)) return;
    const w = window as Window & { adsbygoogle?: unknown[] & { pauseAdRequests?: number } };
    (w.adsbygoogle = w.adsbygoogle || []).pauseAdRequests = 0;
    // Pages first rendered without the index.html loader still get ads.
    loadAdSense();
  }, []);
  return null;
}
