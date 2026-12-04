import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";
import { WordReveal } from "../WordReveal";
import type { Wish } from "@/data/wedding";

function Row({ items, reverse, dur }: { items: Wish[]; reverse?: boolean; dur: number }) {
  // duplicated once so the marquee loops seamlessly (portfolio StackMarquee pattern)
  return (
    <div className={cn("wishes wishes-row", reverse && "reverse")}>
      <div className="wishes-track" style={{ ["--dur" as string]: `${dur}s` }}>
        {[0, 1].map((copy) =>
          items.map((w, i) => (
            <figure key={`${copy}-${i}`} className={cn("wish", w.isNew && "is-new")} aria-hidden={copy === 1 || undefined} style={{ margin: 0 }}>
              <p>“{w.text}”</p>
              <figcaption className="who"><span className="av">{w.name[0]}</span>{w.name}</figcaption>
            </figure>
          )),
        )}
      </div>
    </div>
  );
}

/** Guest blessings wall. New RSVP wishes appear here instantly. */
export function Wishes() {
  const wishes = useStore((s) => s.wishes);
  const half = Math.ceil(wishes.length / 2);
  return (
    <section className="sec" aria-labelledby="wishesH" style={{ paddingTop: 0 }}>
      <div className="wrap sec-head" data-observe style={{ marginBottom: 36 }}>
        <span className="eyebrow">The wishes wall</span>
        <span className="kicker">Love notes from our people</span>
        <h2 className="h2" id="wishesH"><WordReveal parts={["Blessings &", { em: "roasts" }]} /></h2>
      </div>
      <Row items={wishes.slice(0, half)} dur={Math.max(40, half * 9)} />
      <Row items={wishes.slice(half)} reverse dur={Math.max(44, (wishes.length - half) * 10)} />
    </section>
  );
}
