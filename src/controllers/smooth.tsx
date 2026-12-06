import { useEffect, useRef, type PropsWithChildren } from "react";
import Lenis from "lenis";
import { useLocation } from "react-router-dom";
import { gsap, ScrollTrigger } from "./motion";
import "lenis/dist/lenis.css";

export function SmoothScroll({ children }: PropsWithChildren) {
  const { pathname } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  // the For Schools 3D page runs its own scroller; two at once fight over the wheel
  const ownScroller = /^\/for-schools\/?$/.test(pathname);

  useEffect(() => {
    if (ownScroller || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.12,
      smoothWheel: true,
      // lets the chat window and other inner scroll areas scroll on their own
      allowNestedScroll: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);
    const ticker = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(ticker);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(ticker);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [ownScroller]);

  useEffect(() => {
    // forget any momentum left over from the previous page
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.resize();
      lenis.scrollTo(window.scrollY, { immediate: true, force: true });
    }
    ScrollTrigger.refresh();
  }, [pathname]);

  // images and videos that load late change the page height, so scroll positions are measured again
  useEffect(() => {
    let timer = 0;
    let height = document.body.offsetHeight;
    const observer = new ResizeObserver(() => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        if (Math.abs(document.body.offsetHeight - height) < 4) return;
        ScrollTrigger.refresh();
        lenisRef.current?.resize();
        height = document.body.offsetHeight;
      }, 250);
    });
    observer.observe(document.body);
    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return children;
}
