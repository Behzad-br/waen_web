import { useEffect } from "react";

/*
 * Animation gate
 * Looping CSS and SVG animations keep the browser busy on every frame, even when they are far off screen,
 * and that is what made scrolling stutter on phones. This watches each page section and marks the ones
 * that are out of view with [data-offscreen]; a rule in global.css pauses every animation inside them.
 * They carry on from the same point as soon as the section comes back near the screen.
 */

const SECTIONS = "section, header:not(.site-header), footer, [data-anim-scope]";

export function useAnimationGate() {
  useEffect(() => {
    const root = document.getElementById("root");
    if (!root || !("IntersectionObserver" in window)) return;

    const watched = new Set<Element>();

    const setPaused = (el: Element, paused: boolean) => {
      if (paused) el.setAttribute("data-offscreen", "");
      else el.removeAttribute("data-offscreen");
      // SVG <animate>/<animateMotion> are not CSS animations, so they are paused separately
      el.querySelectorAll("svg").forEach((svg) => {
        if (paused) svg.pauseAnimations?.();
        else svg.unpauseAnimations?.();
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) setPaused(entry.target, !entry.isIntersecting);
      },
      // start a little before a section scrolls into view, so it is already moving when it appears
      { rootMargin: "25% 0px 25% 0px" },
    );

    let timer = 0;
    const scan = () => {
      timer = 0;
      for (const el of watched) {
        if (!el.isConnected) {
          io.unobserve(el);
          watched.delete(el);
        }
      }
      root.querySelectorAll(SECTIONS).forEach((el) => {
        if (watched.has(el)) return;
        watched.add(el);
        io.observe(el);
      });
    };

    scan();
    // pages load lazily and change on navigation, so new sections are picked up as they appear
    // (batched, because counters and similar effects change the DOM many times a second)
    const mo = new MutationObserver(() => {
      if (!timer) timer = window.setTimeout(scan, 150);
    });
    mo.observe(root, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
      window.clearTimeout(timer);
      watched.forEach((el) => el.removeAttribute("data-offscreen"));
    };
  }, []);
}
