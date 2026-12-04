import { useEffect, useRef, useState } from "react";
import { Heart, Hand } from "lucide-react";
import { burst, burstAt } from "@/lib/fx";
import { store } from "@/lib/store";
import { cn } from "@/lib/utils";
import { WordReveal } from "../WordReveal";

const HEART = "M50,86 C50,86 8,58 8,28 C8,14 19,4 32,4 C41,4 47,9 50,15 C53,9 59,4 68,4 C81,4 92,14 92,28 C92,58 50,86 50,86 Z";
const hearts = [
  // inside each heart: only a number and one short word, so it always fits; the event goes underneath
  { value: "01", small: ["Mon"], day: "Haldi & Sangeet" },
  { value: "02", small: ["Tue"], day: "The big ‘I do’" },
  { value: "Feb", small: ["2027"], day: "Save the date" },
];

function heartPath(c: CanvasRenderingContext2D, w: number, h: number) {
  const sx = w / 100, sy = h / 92;
  c.beginPath();
  c.moveTo(50 * sx, 86 * sy);
  c.bezierCurveTo(50 * sx, 86 * sy, 8 * sx, 58 * sy, 8 * sx, 28 * sy);
  c.bezierCurveTo(8 * sx, 14 * sy, 19 * sx, 4 * sy, 32 * sx, 4 * sy);
  c.bezierCurveTo(41 * sx, 4 * sy, 47 * sx, 9 * sy, 50 * sx, 15 * sy);
  c.bezierCurveTo(53 * sx, 9 * sy, 59 * sx, 4 * sy, 68 * sx, 4 * sy);
  c.bezierCurveTo(81 * sx, 4 * sy, 92 * sx, 14 * sy, 92 * sx, 28 * sy);
  c.bezierCurveTo(92 * sx, 58 * sy, 50 * sx, 86 * sy, 50 * sx, 86 * sy);
  c.closePath();
}

/** Gold-foil scratch heart. Reveals when ~60% is scratched off. */
function ScratchHeart({ value, small, done, onDone, resetKey }: { value: string; small: string[]; done: boolean; onDone: () => void; resetKey: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [scratching, setScratching] = useState(false);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const paint = () => {
    const c = ref.current;
    const x = c?.getContext("2d");
    if (!c || !x) return;
    const w = (c.width = (c.offsetWidth || 110) * 2);
    const h = (c.height = (c.offsetHeight || 100) * 2);
    x.globalCompositeOperation = "source-over";
    x.clearRect(0, 0, w, h);
    x.save();
    heartPath(x, w, h);
    x.clip();
    const g = x.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#EBD29A"); g.addColorStop(0.35, "#C9A35E"); g.addColorStop(0.6, "#F3DFAF"); g.addColorStop(1, "#A5803C");
    x.fillStyle = g;
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 180; i++) { x.fillStyle = `rgba(255,255,255,${Math.random() * 0.3})`; x.fillRect(Math.random() * w, Math.random() * h, 2, 2); }
    x.fillStyle = "rgba(94,74,54,.75)";
    x.font = `500 ${Math.round(w * 0.075)}px Jost, sans-serif`;
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillText("S C R A T C H", w / 2, h * 0.44);
    x.restore();
  };

  useEffect(() => {
    setScratching(false);
    paint();
    const again = () => { if (!ref.current?.closest(".is-done")) paint(); };
    document.fonts?.ready.then(again);
    window.addEventListener("resize", again);
    return () => window.removeEventListener("resize", again);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  useEffect(() => {
    const c = ref.current;
    const x = c?.getContext("2d");
    if (!c || !x) return;
    let down = false;
    let last: [number, number] | null = null;
    const pos = (e: PointerEvent): [number, number] => {
      const r = c.getBoundingClientRect();
      return [((e.clientX - r.left) / r.width) * c.width, ((e.clientY - r.top) / r.height) * c.height];
    };
    const scratch = (e: PointerEvent) => {
      const [px, py] = pos(e);
      setScratching(true);
      x.globalCompositeOperation = "destination-out";
      x.lineCap = "round"; x.lineJoin = "round"; x.lineWidth = c.width * 0.22;
      x.beginPath();
      x.moveTo(...(last ?? [px, py]));
      x.lineTo(px + 0.1, py + 0.1);
      x.stroke();
      last = [px, py];
    };
    const cleared = () => {
      const d = x.getImageData(0, 0, c.width, c.height).data;
      let t = 0, z = 0;
      for (let i = 3; i < d.length; i += 32) { t++; if (d[i] === 0) z++; }
      return z / t;
    };
    const onDown = (e: PointerEvent) => { down = true; last = null; c.setPointerCapture(e.pointerId); scratch(e); };
    const onMove = (e: PointerEvent) => { if (down) scratch(e); };
    const onUp = () => { if (!down) return; down = false; last = null; if (cleared() > 0.6) onDoneRef.current(); };
    c.addEventListener("pointerdown", onDown);
    c.addEventListener("pointermove", onMove);
    c.addEventListener("pointerup", onUp);
    c.addEventListener("pointercancel", onUp);
    return () => {
      c.removeEventListener("pointerdown", onDown);
      c.removeEventListener("pointermove", onMove);
      c.removeEventListener("pointerup", onUp);
      c.removeEventListener("pointercancel", onUp);
    };
  }, []);

  return (
    <div className={cn("heart", scratching && "is-scratching", done && "is-done")}>
      <svg viewBox="0 0 100 92" aria-hidden><path d={HEART} fill="currentColor" stroke="#DCC08A" strokeWidth="1.5" /></svg>
      <div className="val"><b>{value}</b><small>{small.map((s, i) => <span key={i} className="block">{s}</span>)}</small></div>
      <canvas ref={ref} aria-label={`Scratch to reveal ${value}`} />
    </div>
  );
}

export function SaveTheDate() {
  const [done, setDone] = useState([false, false, false]);
  const [resetKey, setResetKey] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const all = done.every(Boolean);

  useEffect(() => {
    if (!all) return;
    store.toast("Saved! See you on 1 & 2 February 2027");
    burstAt(wrap.current, 100);
  }, [all]);

  const finish = (i: number) => () =>
    setDone((d) => {
      if (d[i]) return d;
      const el = wrap.current?.children[i];
      if (el) { const r = el.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 24, 0.6); }
      return d.map((v, k) => (k === i ? true : v));
    });

  return (
    <section className="sec" id="dates" aria-labelledby="datesH">
      <div className="wrap std">
        <div className="hearts-card" data-reveal="left">
          <span className="hint">Scratch the three little hearts</span>
          <div className="hearts" ref={wrap}>
            {hearts.map((h, i) => (
              <ScratchHeart key={i} value={h.value} small={h.small} done={done[i]} onDone={finish(i)} resetKey={resetKey} />
            ))}
          </div>
          <div className="heart-days" aria-hidden>{hearts.map((h) => <span key={h.day}>{h.day}</span>)}</div>
          <button
            className="btn btn-line mt-6"
            type="button"
            onClick={() => {
              if (all) { setDone([false, false, false]); setResetKey((k) => k + 1); return; }
              [0, 1, 2].forEach((i) => window.setTimeout(() => setDone((d) => d.map((v, k) => (k === i ? true : v))), i * 260));
            }}
          >
            <Heart aria-hidden />{all ? "Scratch them again" : "Reveal all three"}
          </button>
        </div>

        <div className="std-copy text-center min-[900px]:text-left" data-reveal="right" data-reveal-delay="1">
          <span className="eyebrow min-[900px]:justify-start">Chapter one · Save the date</span>
          <span className="block font-script text-gold" style={{ fontSize: "clamp(34px,5vw,48px)", lineHeight: 1.1, margin: "16px 0 4px" }}>Two days, one forever</span>
          <h2 className="h2" id="datesH"><WordReveal parts={["Mark your", { em: "calendars" }]} /></h2>
          <p className="lede min-[900px]:ml-0">Two families, zero sleep, maximum drama and delicious food. Nayan and Gopi are tying the knot, and you are on the guest list.</p>
          <div
            className={cn("flip", flipped && "is-on")}
            role="button"
            tabIndex={0}
            aria-pressed={flipped}
            aria-label="Reveal the official dress and shagun policy"
            onClick={() => setFlipped((f) => !f)}
            onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setFlipped((f) => !f); } }}
          >
            <div className="flip-inner">
              <div className="flip-face flip-front">
                <Hand aria-hidden />
                <p>Tap to reveal the official<br />Dress &amp; Shagun Policy</p>
                <small>Classified · Family eyes only</small>
              </div>
              <div className="flip-face flip-back">
                <h4>Secret policy unlocked</h4>
                <p>Bring your best dance moves, an empty stomach, and generous envelopes. No excuses accepted.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
