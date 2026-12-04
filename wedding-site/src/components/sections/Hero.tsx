import { useSyncExternalStore } from "react";
import { Heart } from "lucide-react";
import { ArchScene } from "../ornaments/ArchScene";
import { useStore } from "@/lib/store";
import { couple } from "@/data/wedding";
import { cn } from "@/lib/utils";

/**
 * Hero (after the reference reel): a carved stone arch dressed in roses, looking out on
 * a soft lakeside view with two swans forming a heart. The garlands bloom, the view
 * settles in and the names write in once the invitation is opened.
 */
const WIDE_Q = "(min-width: 820px) and (min-aspect-ratio: 1/1)";
const subscribeWide = (cb: () => void) => {
  const m = window.matchMedia(WIDE_Q);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};
/** landscape screens get the wider arch; phones keep the tall one from the reference */
const useWide = () => useSyncExternalStore(subscribeWide, () => window.matchMedia(WIDE_Q).matches, () => false);

export function Hero() {
  const wide = useWide();
  const opened = useStore((s) => s.opened);
  const d = (s: number) => ({ ["--hd" as string]: `${s}s` });

  return (
    <section className={cn("hero", opened && "is-playing")} id="top" aria-labelledby="heroNames">
      <div className={cn("scene", wide && "is-wide")}>
        <ArchScene wide={wide} />
        <div className="scene-text">
          <span className="wday hero-in hero-blur" style={d(1.1)}>Wedding Day</span>
          <span className="wdate hero-in" style={d(1.5)} aria-label="2 February 2027">02 · 02 · 27</span>
          <h1 className="snames" id="heroNames">
            <span className="hero-in hero-blur" style={d(1.9)}>{couple.groom}</span>
            <span className="amp hero-in" style={d(2.5)} aria-hidden>&amp;</span>
            <span className="sr-only-x">and</span>
            <span className="hero-in hero-blur" style={d(2.8)}>{couple.bride}</span>
          </h1>
          <a className="sdown hero-in" style={d(3.6)} href="#dates">
            Scroll down
            <Heart aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
