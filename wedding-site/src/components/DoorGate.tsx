import { useEffect, useRef, useState } from "react";
import { Hand } from "lucide-react";
import { Spray } from "./ornaments/Spray";
import { Logo } from "./ornaments/Logo";
import { store } from "@/lib/store";
import { musicOn } from "@/lib/music";
import { petalShower } from "@/lib/fx";
import { createCurtains, type Curtains } from "@/lib/curtains";
import { cn, prefersReducedMotion } from "@/lib/utils";

/** Gold wax seal with an embossed leaf sprig (as in the reference reel). */
function SprigSeal() {
  return (
    <div className="sprig-seal" aria-hidden>
      <svg viewBox="0 0 100 100">
        <g fill="none" stroke="#7d5a22" strokeWidth="1.6" strokeLinecap="round" opacity=".75">
          <path d="M50 78 C50 62 50 44 50 26" />
          {[30, 40, 50, 60].map((y, i) => (
            <g key={y}>
              <path d={`M50 ${y + 6} C${42 - i} ${y + 2} ${38 - i} ${y - 4} ${37 - i} ${y - 9} C${43 - i} ${y - 8} ${48} ${y - 2} 50 ${y + 6}`} />
              <path d={`M50 ${y + 6} C${58 + i} ${y + 2} ${62 + i} ${y - 4} ${63 + i} ${y - 9} C${57 + i} ${y - 8} ${52} ${y - 2} 50 ${y + 6}`} />
            </g>
          ))}
        </g>
        <g fill="none" stroke="#fff4d2" strokeWidth=".8" strokeLinecap="round" opacity=".55" transform="translate(-.7 -.7)">
          <path d="M50 78 C50 62 50 44 50 26" />
        </g>
      </svg>
    </div>
  );
}

/** small gold fleuron for the door panels */
function Fleur({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 60 30" aria-hidden>
      <g fill="none" stroke="#B8924A" strokeWidth="1" strokeLinecap="round">
        <path d="M30 26 C30 18 30 12 30 4" />
        <path d="M30 22 C24 21 19 16 18 9 C24 11 28 15 30 22 Z M30 22 C36 21 41 16 42 9 C36 11 32 15 30 22 Z" fill="rgb(233 207 143 / 0.35)" />
        <path d="M18 9 C12 8 7 11 4 16 M42 9 C48 8 53 11 56 16" />
        <circle cx="30" cy="4" r="2" fill="#E7B8A8" />
        <circle cx="4" cy="16" r="1.2" fill="#B8924A" stroke="none" />
        <circle cx="56" cy="16" r="1.2" fill="#B8924A" stroke="none" />
      </g>
    </svg>
  );
}

type Phase = "closed" | "pressed" | "open" | "framed" | "gone";

/**
 * Opening, in two acts:
 *  1. (from the reference reel) frosted ivory double doors under a gold arch, sealed with
 *     a gold sprig seal. Tap → the seal parts and the doors swing open…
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
            <div className="dframe" />
            {/* identical sprays on both doors (mirrored), growing from the outer corners only */}
            <div className={cn("dflora", side === "right" && "is-mirror")}>
              {/* raised, lattice-filled panels (each door its own arched panel) */}
              <div className="dpan up"><Fleur className="dfleur" /></div>
              <div className="dpan low"><Fleur className="dfleur" /></div>
              <Spray kind="babys" seed={11} base={[0, 300]} angle={-72} len={150} bloom style={{ left: -4, bottom: "2%", width: "min(47vw, 300px)" }} />
              <Spray kind="babys" seed={23} base={[0, 0]} angle={52} len={115} bloom style={{ left: -4, top: -4, width: "min(38vw, 230px)" }} />
            </div>
          </div>
          {/* the couple's monogram sits across the seam; each door carries half of it */}
          <div className="dmedal"><Logo title="" /></div>
          <div className="dseal"><SprigSeal /></div>
        </div>
      ))}
      <div className="dlight" aria-hidden />
      <button ref={btn} className="dseal-btn" type="button" onClick={open} aria-label="Tap the gold seal to open the invitation" />
      <span className="door-hint"><Hand aria-hidden />Tap to open</span>
    </div>
  );
}
