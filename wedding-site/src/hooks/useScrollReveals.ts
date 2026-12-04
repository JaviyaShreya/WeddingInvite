import { useEffect } from "react";
import { prefersReducedMotion } from "@/lib/utils";

/**
 * Same pattern as the portfolio: one IntersectionObserver for every
 * [data-reveal] element (directional blur reveals with a stagger delay),
 * plus [data-observe] elements that only need `.is-revealed` (florals, headings).
 */
export function useScrollReveals() {
  // Sections that are off screen pause their looping animations (sway, spin, marquee…),
  // so a phone only animates what the guest can actually see.
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>("main > section, main > footer, section.sec, footer.closing");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.classList.toggle("is-offscreen", !e.isIntersecting)),
      { rootMargin: "120px 0px" },
    );
    blocks.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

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
