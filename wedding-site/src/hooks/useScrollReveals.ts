import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Same pattern as the portfolio: one IntersectionObserver for every
 * [data-reveal] element (directional blur reveals with a stagger delay),
 * plus [data-observe] elements that only need `.is-revealed` (florals, headings).
 */
export function useScrollReveals() {
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const reveal = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observe = document.querySelectorAll<HTMLElement>("[data-observe]");

    if (reduced) {
      reveal.forEach((el) => el.classList.add("is-revealed"));
      observe.forEach((el) => el.classList.add("is-revealed"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const delay = Number(el.dataset.revealDelay ?? 0) * 90;
          el.style.setProperty("--reveal-delay", `${delay}ms`);
          el.classList.add("is-revealed");
          io.unobserve(el);
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );

    reveal.forEach((el) => {
      el.classList.add("scroll-reveal");
      io.observe(el);
    });
    observe.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}
