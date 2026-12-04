import { Plane, Hotel, Bus, Sun } from "lucide-react";
import { travel } from "@/data/wedding";
import { WordReveal } from "../WordReveal";

const icons = { plane: Plane, hotel: Hotel, bus: Bus, sun: Sun } as const;

/** Research: travel & stay is the most-used page on wedding sites for out-of-town guests. */
export function Travel() {
  return (
    <section className="sec" id="travel" aria-labelledby="travelH">
      <div className="wrap">
        <div className="sec-head" data-observe>
          <span className="eyebrow">Chapter four · Travel &amp; stay</span>
          <span className="kicker">Getting to us</span>
          <h2 className="h2" id="travelH"><WordReveal parts={["Plan your", { em: "trip" }]} /></h2>
          <p className="lede">Everything you need to arrive rested, find your room and never miss a shuttle.</p>
        </div>
        <div className="travel-grid">
          {travel.map((t, i) => {
            const Icon = icons[t.icon];
            return (
              <article key={t.title} className="travel-card card-soft lift" data-reveal="up" data-reveal-delay={String(i)}>
                <div className="tc-head">
                  <span className="ico"><Icon aria-hidden /></span>
                  <h4>{t.title}</h4>
                </div>
                <p>{t.text}</p>
                <span className="tag">{t.tag}</span>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
