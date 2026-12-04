import { useEffect, useRef, useState } from "react";
import { store } from "@/lib/store";
import { musicOn } from "@/lib/music";
import { petalShower } from "@/lib/fx";
import { createCurtains, type Curtains } from "@/lib/curtains";
import { cn, prefersReducedMotion } from "@/lib/utils";

/** A leafy sprig pressed into the door paper (tone-on-tone; the emboss comes from CSS light & shadow). */
function EmbossSprig() {
  const leaves: [number, number, number][] = [[84, 1, 1], [70, -1, 1.05], [56, 1, 1], [42, -1, 0.95], [29, 1, 0.85], [17, -1, 0.75]];
  return (
    <svg viewBox="0 0 60 100" aria-hidden>
      <g fill="#f4eada" stroke="#f4eada" strokeLinecap="round">
        <path d="M31 99 C29 78 33 52 30 26 C29 16 31 8 33 3" fill="none" strokeWidth="1.8" />
        {leaves.map(([y, side, k], i) => {
          const x = 30 + (y < 40 ? 0.6 : 0);
          return (
            <g key={i} transform={`translate(${x} ${y}) rotate(${side > 0 ? -38 : 218}) scale(${k})`}>
              <path d="M0 0 C6 -7.5 17 -9 24 -1.5 C17 4.5 6 5 0 0 Z" stroke="none" />
            </g>
          );
        })}
        <path d="M33 3 C30 -3 36 -6 37 -1 C37 2 35 3 33 3 Z" stroke="none" />
      </g>
      {/* fine veins, pressed slightly deeper */}
      <g fill="none" stroke="rgb(176 146 98 / 0.35)" strokeWidth=".55" strokeLinecap="round">
        {leaves.map(([y, side, k], i) => (
          <path key={i} d="M1.5 -0.4 C8 -2.6 15 -3 22 -1.6" transform={`translate(30 ${y}) rotate(${side > 0 ? -38 : 218}) scale(${k})`} />
        ))}
      </g>
    </svg>
  );
}

/** Scalloped plaque with a gold filigree border (as on the reference door), bearing the N & G monogram. */
function Cartouche() {
  const shape = "M100 8 C112 8 118 18 130 18 C150 18 156 6 172 14 C186 22 178 40 190 52 C198 60 198 70 192 80 V140 C198 150 198 160 190 168 C178 180 186 198 172 206 C156 214 150 202 130 202 C118 202 112 212 100 212 C88 212 82 202 70 202 C50 202 44 214 28 206 C14 198 22 180 10 168 C2 160 2 150 8 140 V80 C2 70 2 60 10 52 C22 40 14 22 28 14 C44 6 50 18 70 18 C82 18 88 8 100 8 Z";
  const sprig = (
    <g fill="none" stroke="#a8823f" strokeWidth="1.1" strokeLinecap="round">
      <path d="M100 0 V-14" />
      <path d="M100 -4 C95 -6 92 -10 92 -14 C96 -13 99 -9 100 -4 Z M100 -4 C105 -6 108 -10 108 -14 C104 -13 101 -9 100 -4 Z" fill="rgb(201 163 94 / 0.35)" />
      <path d="M100 -12 C98 -15 99 -18 100 -19 C101 -18 102 -15 100 -12 Z" fill="rgb(201 163 94 / 0.5)" />
    </g>
  );
  return (
    <svg viewBox="0 0 200 220" aria-hidden>
      <defs>
        <linearGradient id="cartFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fdf3e6" /><stop offset=".55" stopColor="#f6e2cb" /><stop offset="1" stopColor="#efd4b6" />
        </linearGradient>
        <linearGradient id="cartGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3dc9f" /><stop offset=".35" stopColor="#b8924a" /><stop offset=".55" stopColor="#f6e3b0" /><stop offset=".8" stopColor="#9c7633" /><stop offset="1" stopColor="#e2c27e" />
        </linearGradient>
      </defs>
      <path d={shape} fill="url(#cartFill)" stroke="url(#cartGold)" strokeWidth="5" />
      <path d={shape} fill="none" stroke="#fff8ec" strokeWidth="1" transform="translate(100 110) scale(.955) translate(-100 -110)" opacity=".9" />
      <path d={shape} fill="none" stroke="url(#cartGold)" strokeWidth="1.4" transform="translate(100 110) scale(.86) translate(-100 -110)" />
      {/* filigree scrolls at the crest and the foot */}
      <g fill="none" stroke="url(#cartGold)" strokeWidth="1.3" strokeLinecap="round">
        <path d="M100 30 C92 30 86 34 80 34 C74 34 72 29 76 27 M100 30 C108 30 114 34 120 34 C126 34 128 29 124 27" />
        <path d="M100 190 C92 190 86 186 80 186 C74 186 72 191 76 193 M100 190 C108 190 114 186 120 186 C126 186 128 191 124 193" />
        <circle cx="100" cy="30" r="2.2" fill="#c9a35e" stroke="none" />
        <circle cx="100" cy="190" r="2.2" fill="#c9a35e" stroke="none" />
      </g>
      <g transform="translate(0 74)">{sprig}</g>
      {/* the couple's monogram; the seam runs through the ampersand, so it parts as the doors open */}
      <text x="70" y="132" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="54" fill="#6b4f2a">N</text>
      <text x="131" y="132" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="54" fill="#6b4f2a">G</text>
      <text x="100.5" y="127" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="30" fill="#b08a43">&amp;</text>
      <g transform="translate(0 150) scale(1 -1) translate(0 -2)">{sprig}</g>
    </svg>
  );
}

/** Where the pressed sprigs sit on the left door (x %, y %, rotation, scale); mirrored on the right. */
const SPRIGS: [number, number, number, number][] = [
  [22, 9, -24, 1], [66, 17, 30, 0.82], [30, 31, 14, 1.08], [64, 37, -36, 0.86],
  [20, 52, 28, 0.95], [40, 67, -18, 1.05], [70, 76, 40, 0.8], [24, 86, -30, 1.02], [58, 94, 18, 0.9],
];

type Phase = "closed" | "pressed" | "open" | "framed" | "gone";

/**
 * Opening, in two acts:
 *  1. (from the reference reel) textured champagne-paper doors with pressed botanical
 *     sprigs and a scalloped gold "tap to open" plaque on the seam. Tap → the plaque parts
 *     and the doors swing open…
 *  2. …onto premium velvet theatre curtains (WebGL, see lib/curtains.ts), which then
 *     draw apart and are tied back, revealing the invitation.
 */
export function DoorGate({ replayKey }: { replayKey: number }) {
  const [phase, setPhase] = useState<Phase>("closed");
  const btn = useRef<HTMLButtonElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const curtains = useRef<Curtains | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => {
    if (!canvas.current) return;
    curtains.current = createCurtains(canvas.current);
    return () => { curtains.current?.destroy(); curtains.current = null; };
  }, []);

  useEffect(() => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    curtains.current?.reset();
    document.body.classList.add("is-locked");
    store.setOpened(false);
    setPhase("closed");
    window.scrollTo(0, 0);
    if (replayKey) window.setTimeout(() => btn.current?.focus({ preventScroll: true }), 80);
  }, [replayKey]);

  // once framing the page, the curtains are scrubbed out of view by scrolling
  useEffect(() => {
    if (phase !== "framed") return;
    let raf = 0;
    const update = () => { raf = 0; curtains.current?.setExit(window.scrollY / (window.innerHeight * 0.6)); };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, [phase]);

  const open = () => {
    if (phase !== "closed") return;
    const reduce = prefersReducedMotion();
    const hasCurtains = !!curtains.current && !reduce;
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, reduce ? 0 : ms));
    musicOn();
    setPhase("pressed"); // the gold seal parts
    at(450, () => setPhase("open")); // the doors swing open onto the curtains
    if (hasCurtains) {
      curtains.current!.play(2100); // the curtains start parting as the doors clear
      at(2500, () => store.setOpened(true)); // the invitation reveals through the widening gap
      at(3500, () => petalShower());
      at(5400, () => {
        // the curtains stay, framing the invitation, and draw away as the guest scrolls
        setPhase("framed");
        document.body.classList.remove("is-locked");
      });
    } else {
      at(260, () => store.setOpened(true));
      at(900, () => petalShower());
      at(2300, () => { setPhase("gone"); document.body.classList.remove("is-locked"); });
    }
  };

  const pressed = phase !== "closed";
  const opened = phase === "open" || phase === "framed" || phase === "gone";

  return (
    <div
      className={cn("doors", pressed && "is-pressed", opened && "is-open", phase === "framed" && "is-framed", phase === "gone" && "is-gone")}
      role="dialog"
      aria-label="Wedding invitation, sealed"
      aria-hidden={phase === "framed" || phase === "gone"}
    >
      <canvas ref={canvas} className="curtain-gl" aria-hidden />
      {(["left", "right"] as const).map((side) => (
        <div key={side} className={cn("dpanel", side)}>
          <div className="dpanel-in">
            <div className={cn("demboss", side === "right" && "is-mirror")}>
              {SPRIGS.map(([x, y, r, k], i) => (
                <span key={i} className="esprig" style={{ left: `${x}%`, top: `${y}%`, ["--r" as string]: `${r}deg`, ["--s" as string]: k }}>
                  <EmbossSprig />
                </span>
              ))}
            </div>
          </div>
          <div className="dcart"><Cartouche /></div>
        </div>
      ))}
      <div className="dlight" aria-hidden />
      <button ref={btn} className="dseal-btn" type="button" onClick={open} aria-label="Tap to open the invitation" />
    </div>
  );
}
