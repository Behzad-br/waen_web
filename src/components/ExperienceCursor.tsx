import { useEffect, useRef } from "react";
import { gsap } from "../lib/motion";

export function ExperienceCursor() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLSpanElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!root || !ring || !label) return;
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    document.documentElement.classList.add("cinema-cursor");
    const xDot = gsap.quickTo(root, "x", { duration: 0.16, ease: "power3.out" });
    const yDot = gsap.quickTo(root, "y", { duration: 0.16, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.38, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.38, ease: "power3.out" });

    const setState = (target: Element | null) => {
      const interactive = target?.closest(
        "[data-cursor], a, button, input, textarea, select, summary",
      );
      const next =
        interactive?.getAttribute("data-cursor") ??
        (interactive?.matches("input, textarea, select")
          ? "TYPE"
          : interactive
            ? "OPEN"
            : "");
      root.classList.toggle("is-hot", Boolean(interactive));
      label.textContent = next;
    };

    const onMove = (event: PointerEvent) => {
      xDot(event.clientX);
      yDot(event.clientY);
      xRing(event.clientX);
      yRing(event.clientY);
      setState(event.target as Element);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      document.documentElement.classList.remove("cinema-cursor");
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <div className="cinema-cursor-root" aria-hidden="true">
      <div className="cinema-cursor-dot" ref={rootRef}>
        <span ref={labelRef} />
      </div>
      <span className="cinema-cursor-ring" ref={ringRef} />
    </div>
  );
}
