import { useEffect, useRef, useState } from "react";
import { CalendarPlus, MapPin, Navigation, Map as MapIcon } from "lucide-react";
import { events, venue } from "@/data/wedding";
import { cn, downloadIcs, mapUrl, prefersReducedMotion } from "@/lib/utils";
import { store } from "@/lib/store";
import { WordReveal } from "../WordReveal";
import { Pavilion } from "../ornaments/Pavilion";
import { DiamondRing } from "../ornaments/Art";

/**
 * Event timeline. A small ring travels down the axis from event to event as you
 * read, and each event lights up as the ring arrives on its dot.
 */
export function Schedule() {
  const line = useRef<HTMLDivElement>(null);
  const ringEl = useRef<HTMLDivElement>(null);
  const dots = useRef<(HTMLSpanElement | null)[]>([]);
  const [lit, setLit] = useState<boolean[]>(() => events.map(() => false));

  useEffect(() => {
    // The ring travels down the line from event to event, in order, and always comes to
    // rest on a dot. Its position eases toward the target every frame (frame-rate
    // independent), and only transform is animated.
    let raf = 0;
    let cur = Number.NaN;
    let last = 0;
    const frame = (now: number) => {
      raf = 0;
      const el = line.current;
      const ring = ringEl.current;
      if (!el || !ring) return;
      const top = el.getBoundingClientRect().top;
      const ys = dots.current.map((d) => {
        if (!d) return 0;
        const r = d.getBoundingClientRect();
        return r.top + r.height / 2 - top;
      });
      // the ring only ever settles ON a dot: the target is the dot nearest the reading line,
      // and the ring glides there (it passes between dots only while travelling)
      const anchor = window.innerHeight * 0.55 - top;
      let k = 0;
      ys.forEach((y, i) => { if (Math.abs(anchor - y) < Math.abs(anchor - ys[k])) k = i; });
      const target = ys[k];
      const dt = last ? Math.min(64, now - last) : 16;
      last = now;
      if (Number.isNaN(cur) || prefersReducedMotion()) cur = target;
      else cur += (target - cur) * (1 - Math.pow(1 - 0.085, dt / 16.7));
      if (Math.abs(target - cur) < 0.3) cur = target;
      ring.style.transform = `translate3d(0, ${cur.toFixed(2)}px, 0)`;
      const next = ys.map((y) => y <= cur + 2);
      setLit((prev) => (prev.some((v, i) => v !== next[i]) ? next : prev));
      if (cur !== target) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(frame); };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section className="sec schedule" id="schedule" aria-labelledby="schedH">
      <div className="wrap">
        <div className="sec-head" data-observe>
          <span className="eyebrow">Chapter three · The celebrations</span>
          <span className="kicker">1 &amp; 2 February 2027</span>
          <h2 className="h2" id="schedH"><WordReveal parts={["The Grand", { em: "Celebration" }]} /></h2>
          <p className="lede">Follow the ring through two days of turmeric, questionable dance moves and unforgettable food.</p>
        </div>

        <div className="tline" ref={line}>
          <div className="tline-axis" aria-hidden />
          <div className="tline-ring" ref={ringEl} aria-hidden><div><DiamondRing withThread={false} /></div></div>
          {events.map((ev, i) => {
            const right = i % 2 === 1;
            return (
              <article key={ev.slug} className={cn("ev", right && "is-right", lit[i] && "is-lit")}>
                <span className="ev-dot" ref={(el) => { dots.current[i] = el; }} aria-hidden />
                <div className="ev-card card-soft lift" data-reveal={right ? "right" : "left"}>
                  <div className="ev-time"><b>{ev.time}</b><span>{ev.day}</span></div>
                  <h3>{ev.title}</h3>
                  <p className="sub">{ev.sub}</p>
                  <p className="venue"><MapPin aria-hidden />{ev.venue}</p>
                  <p className="note">{ev.note}</p>
                  <p className="dress">
                    <span className="swatches" aria-hidden>{ev.swatches.map((c) => <i key={c} style={{ background: c }} />)}</span>
                    {ev.dress}
                  </p>
                  <div className="ev-actions">
                    <a className="btn btn-gold" href={mapUrl(ev.venue)} target="_blank" rel="noopener noreferrer"><MapIcon aria-hidden />View map</a>
                    <button
                      className="btn btn-line"
                      type="button"
                      onClick={() => {
                        downloadIcs({ title: `${ev.title} · Nayan & Gopi`, start: ev.start, end: ev.end, venue: ev.venue, slug: ev.slug });
                        store.toast("Added. Your calendar just got more festive.");
                      }}
                    >
                      <CalendarPlus aria-hidden />Calendar
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="venue-block" id="venue">
          <div className="mx-auto" style={{ width: "min(520px, 100%)" }} data-reveal="scale"><Pavilion /></div>
          <div data-reveal="up" data-reveal-delay="1">
            <span className="eyebrow">Where it finally happens</span>
            <h3>{venue.name}</h3>
            <div className="city">{venue.city}</div>
            <div><span className="pill"><b>{venue.date}</b><span>{venue.time}</span></span></div>
            <div className="mt-7">
              <a className="btn btn-gold" href={mapUrl(venue.mapQuery)} target="_blank" rel="noopener noreferrer" data-magnetic><Navigation aria-hidden />Get directions</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
