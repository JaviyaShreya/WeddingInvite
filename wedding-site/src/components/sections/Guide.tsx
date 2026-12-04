import { useEffect, useRef, useState } from "react";
import { BadgeCheck, PartyPopper } from "lucide-react";
import { guideRules } from "@/data/wedding";
import { burstAt } from "@/lib/fx";

export function Guide() {
  const ref = useRef<HTMLElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const [level, setLevel] = useState(0);
  const [shown, setShown] = useState(0);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setLevel(85); io.disconnect(); } }, { threshold: 0.4 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  // count-up like the portfolio's [data-count]
  useEffect(() => {
    const from = shown;
    const t0 = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / 1200);
      setShown(Math.round(from + (level - from) * (1 - Math.pow(1 - k, 3))));
      if (k < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [level]);

  const full = level >= 100;
  return (
    <section className="sec" aria-labelledby="guideH" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <aside className="guide" ref={ref} data-reveal="up">
          <div className="guide-grid">
            <div>
              <span className="eyebrow start">Field notes</span>
              <h3 id="guideH">Baraat &amp; Shaadi <em>Survival Guide</em></h3>
              <div className="meter-top"><span>Nayan's dance stamina vs. dessert hype</span><b>{full && shown === 100 ? "Maximum baraat" : `${shown}% ready`}</b></div>
              <div className="meter-track"><div className="meter-bar" style={{ width: `${level}%` }} /></div>
              <button
                ref={btn}
                className="btn btn-gold mt-6"
                type="button"
                data-magnetic
                onClick={() => {
                  const el = btn.current;
                  if (el) { el.classList.remove("shake"); void el.offsetWidth; el.classList.add("shake"); }
                  setLevel((l) => Math.min(100, l + 5));
                  burstAt(btn.current, full ? 110 : 28, full ? 1 : 0.7);
                }}
              >
                <PartyPopper aria-hidden />{full ? "Fully charged · dhol is ready" : "Boost the fun meter"}
              </button>
            </div>
            <ul className="rules">
              {guideRules.map((r) => (
                <li key={r}><BadgeCheck aria-hidden />{r}</li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}
