import { Coffee, Gem, PartyPopper } from "lucide-react";
import { families, people, story } from "@/data/wedding";
import { Crest, RingsKnot } from "../ornaments/Art";
import { WordReveal } from "../WordReveal";

const icons = { coffee: Coffee, gem: Gem, party: PartyPopper } as const;

export function Couple() {
  return (
    <section className="sec" id="couple" aria-labelledby="coupleH">
      <div className="wrap">
        <div className="family" data-reveal="up">
          <span className="deva" lang="sa">{families.invocation}</span>
          <span className="eyebrow">With the blessings of</span>
          <h3>{families.title}</h3>
          <p>{families.brideParents}<span className="and">&amp;</span>{families.groomParents}</p>
          <p className="tiny">{families.aside}</p>
        </div>

        <div className="sec-head" data-observe>
          <span className="eyebrow">Chapter two · The couple</span>
          <span className="kicker">The stars of the show</span>
          <h2 className="h2" id="coupleH"><WordReveal parts={["Meet", { em: "Nayan" }, "&", { em: "Gopi" }]} /></h2>
        </div>

        <div className="couple">
          {people.map((p, i) => (
            <article key={p.key} className="person" data-reveal={i === 0 ? "left" : "right"} data-reveal-delay={String(i)}>
              <div className="portrait">
                {/* To use a real photo, replace <Crest/> with <img src="/nayan.jpg" alt="Nayan" /> */}
                <Crest letter={p.letter} theme={p.key} label={`Floral monogram crest for ${p.name}`} />
              </div>
              <span className="role">{p.role}</span>
              <h3>{p.name}</h3>
              <p>{p.bio}</p>
            </article>
          ))}
          <span className="knot" data-reveal="scale" data-reveal-delay="4" aria-hidden><RingsKnot /></span>
        </div>

        <ol className="story">
          {story.map((s, i) => {
            const Icon = icons[s.icon];
            return (
              <li key={s.act} className="act" data-reveal="up" data-reveal-delay={String(i)}>
                <span className="act-ico"><Icon aria-hidden /></span>
                <div className="act-card">
                  <span className="act-no">{s.act}</span>
                  <h4>{s.title}</h4>
                  <p>{s.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
