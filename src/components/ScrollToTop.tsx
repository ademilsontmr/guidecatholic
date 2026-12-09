import { useEffect, useLayoutEffect } from "react";

// useLayoutEffect warns during server rendering; the prerender only needs the same tree shape.
const useIsomorphicLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
import { useLocation, useNavigationType } from "react-router-dom";

/**
 * Start every page opened from a link (e.g. "Continue Reading") at the top.
 * Back/forward (POP) keeps the browser's own scroll restoration, and #anchor links are left alone.
 *
 * Rendered by the prerender too (src/entry-server.tsx), so React's useId values
 * (e.g. Radix aria-controls) match between the static HTML and the browser.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const navigationType = useNavigationType();

  useIsomorphicLayoutEffect(() => {
    if (navigationType === "POP" || hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash, navigationType]);

  return null;
}
