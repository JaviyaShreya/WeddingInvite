import { useId, useMemo } from "react";

/* ---------------------------------------------------------------
   Small reusable artworks: wax seal, diamond ring, flourish,
   mandala, monogram crest, rings knot.
---------------------------------------------------------------- */

export function WaxSeal() {
  return (
    <div className="wax-seal" aria-hidden>
      <span className="mono">N<i>&amp;</i>G</span>
    </div>
  );
}

/** The diamond ring from the reference, hanging from a thread. Anchor = ring centre (y≈38). */
export function DiamondRing({ withThread = true }: { withThread?: boolean }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 46 58" aria-hidden>
      <defs>
        <linearGradient id={`band${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF1CF" />
          <stop offset=".45" stopColor="#D4AF5F" />
          <stop offset="1" stopColor="#8C6A2F" />
        </linearGradient>
        <radialGradient id={`gem${id}`} cx=".35" cy=".3" r=".8">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset=".55" stopColor="#EAF3F8" />
          <stop offset="1" stopColor="#B9CBD6" />
        </radialGradient>
      </defs>
      {withThread && <path d="M23 -2 V17" stroke="#B8924A" strokeWidth="0.8" />}
      <circle cx="23" cy="38" r="15" fill="none" stroke={`url(#band${id})`} strokeWidth="4.2" />
      <circle cx="23" cy="38" r="12.6" fill="none" stroke="#FFFDF9" strokeWidth=".7" opacity=".85" />
      <path d="M17.5 22.5 L23 26.5 L28.5 22.5" fill="none" stroke="#B8924A" strokeWidth="1.2" />
      <path d="M16 18 L19.5 13.5 H26.5 L30 18 L23 25 Z" fill={`url(#gem${id})`} stroke="#9FB3BF" strokeWidth=".6" />
      <path d="M16 18 H30 M19.5 13.5 L21.5 18 L23 25 L24.5 18 L26.5 13.5" fill="none" stroke="#FFFFFF" strokeWidth=".5" opacity=".9" />
    </svg>
  );
}

export function Sparkle({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 10 10" aria-hidden>
      <path d="M5 0 L6 4 L10 5 L6 6 L5 10 L4 6 L0 5 L4 4 Z" fill="#F2D38A" />
    </svg>
  );
}

export function Flourish({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 180 18" fill="none" stroke="#B8924A" strokeWidth="1" aria-hidden style={{ display: "block", width: 180, height: 18, margin: "22px auto 0" }}>
      <path className="draw-1" pathLength={1} d="M4 9 H70" />
      <path className="draw-1" pathLength={1} d="M110 9 H176" />
      <path className="draw-1" pathLength={1} d="M90 1 L97 9 L90 17 L83 9 Z" />
      <path className="draw-1" pathLength={1} d="M90 5 L94 9 L90 13 L86 9 Z" />
      <circle cx="76" cy="9" r="1.8" />
      <circle cx="104" cy="9" r="1.8" />
    </svg>
  );
}

export function RingsKnot() {
  return (
    <svg viewBox="0 0 40 30" aria-hidden>
      <circle cx="15" cy="16" r="9" fill="none" stroke="#B8924A" strokeWidth="2" />
      <circle cx="25" cy="16" r="9" fill="none" stroke="#DCC08A" strokeWidth="2" />
      <path d="M25 3 l2.5 3.5 -2.5 2.5 -2.5 -2.5 Z" fill="#B8924A" />
    </svg>
  );
}

export function Mandala() {
  const G = "#C9A35E";
  return (
    <svg viewBox="-100 -100 200 200" aria-hidden>
      {[96, 78, 44, 22].map((r, i) => (
        <circle key={r} r={r} fill="none" stroke={G} strokeWidth={i % 2 ? 0.35 : 0.55} strokeDasharray={i === 1 ? "1 3" : undefined} />
      ))}
      {Array.from({ length: 24 }, (_, i) => (
        <path key={`a${i}`} d="M0 -46 C10 -58 10 -72 0 -88 C-10 -72 -10 -58 0 -46 Z" fill="none" stroke={G} strokeWidth={0.5} transform={`rotate(${i * 15})`} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <path key={`b${i}`} d="M0 -24 C8 -30 8 -38 0 -44 C-8 -38 -8 -30 0 -24 Z" fill="none" stroke={G} strokeWidth={0.5} transform={`rotate(${i * 30 + 15})`} />
      ))}
      {Array.from({ length: 48 }, (_, i) => (
        <circle key={`c${i}`} cx={0} cy={-92} r={0.8} fill={G} transform={`rotate(${i * 7.5})`} />
      ))}
    </svg>
  );
}

/** Floral monogram crest used in place of portraits (swap for <img> when photos exist). */
export function Crest({ letter, theme, label }: { letter: string; theme: "groom" | "bride"; label: string }) {
  const id = useId().replace(/:/g, "");
  const T =
    theme === "groom"
      ? { a: "#FFFCF5", b: "#EBD9B6", leaf: "#C9A35E", leaf2: "#8C6A2F", fl: "#E8C27A", fl2: "#FFF3D4", flS: "#D9C39A", ray: "rgba(184,146,74,.12)" }
      : { a: "#FFFCF8", b: "#F2DCD3", leaf: "#A9B89E", leaf2: "#B8924A", fl: "#E9B3A5", fl2: "#C9A35E", flS: "#B97F72", ray: "rgba(184,146,74,.1)" };
  const cx = 100, cy = 130, R = 60;
  const leaves = useMemo(() => {
    const out: { x: number; y: number; rot: number; size: number; dark: boolean }[] = [];
    [-1, 1].forEach((side) => {
      for (let k = 0; k < 11; k++) {
        const deg = 90 + side * (14 + k * 15);
        const a = (deg * Math.PI) / 180;
        const out2 = k % 2 ? 7 : -5;
        out.push({ x: cx + (R + out2) * Math.cos(a), y: cy + (R + out2) * Math.sin(a), rot: deg + (side < 0 ? 180 : 0) + (k % 2 ? 35 : -35) * side, size: 1.1 - k * 0.045, dark: k % 3 === 0 });
      }
    });
    return out;
  }, []);
  const flowers: [number, number, number][] = [[cx, cy + R + 4, 9], [cx - 22, cy + R - 2, 6], [cx + 22, cy + R - 2, 6], [cx - R + 4, cy - 34, 5], [cx + R - 4, cy - 34, 5]];
  return (
    <svg className="crest" viewBox="0 0 200 268" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label}>
      <defs>
        <radialGradient id={`cg${id}`} cx=".5" cy=".42" r=".8">
          <stop offset="0" stopColor={T.a} />
          <stop offset="1" stopColor={T.b} />
        </radialGradient>
      </defs>
      <rect width="200" height="268" fill={`url(#cg${id})`} />
      <g className="rays-c">
        {Array.from({ length: 36 }, (_, i) => (
          <path key={i} d={`M${cx} ${cy} L${cx - 3} ${cy - 160} L${cx + 3} ${cy - 160} Z`} fill={T.ray} transform={`rotate(${i * 10} ${cx} ${cy})`} />
        ))}
      </g>
      <circle cx={cx} cy={cy} r={R + 15} fill="none" stroke={T.leaf2} strokeWidth=".6" strokeDasharray="1 4" />
      {leaves.map((l, i) => (
        <g key={i} transform={`translate(${l.x.toFixed(1)} ${l.y.toFixed(1)}) rotate(${l.rot.toFixed(1)}) scale(${l.size.toFixed(2)})`}>
          <path className="lf" style={{ ["--i" as string]: i }} d="M0 0 C6 -6 6 -15 0 -20 C-6 -15 -6 -6 0 0 Z" fill={l.dark ? T.leaf2 : T.leaf} />
        </g>
      ))}
      {flowers.map(([x, y, r], n) => (
        <g key={n} transform={`translate(${x} ${y})`}>
          <g className="cfl" style={{ ["--i" as string]: n }}>
            {[0, 72, 144, 216, 288].map((d) => (
              <ellipse key={d} cx={0} cy={-r * 0.75} rx={r * 0.5} ry={r * 0.75} fill={T.fl} stroke={T.flS} strokeWidth=".6" transform={`rotate(${d})`} />
            ))}
            <circle r={r * 0.4} fill={T.fl2} />
          </g>
        </g>
      ))}
      <text className="ltr" x={cx} y={cy + 26} textAnchor="middle" fontFamily="Cormorant Garamond, serif" fontStyle="italic" fontSize="86" fill="#5E4A36">
        {letter}
      </text>
    </svg>
  );
}
