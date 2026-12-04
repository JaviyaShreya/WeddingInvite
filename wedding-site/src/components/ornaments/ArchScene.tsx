import { memo } from "react";
import { seeded } from "@/lib/utils";

/**
 * Hero scene (after the reference reel): a carved ivory stone arch with fluted columns,
 * rose garlands, a softly painted lakeside landscape seen through the arch, and two
 * swans whose necks form a heart. Drawn in the invitation's ivory / champagne / gold
 * palette, with blush and ivory roses. Coordinates: 600 × 1000.
 */

type Pal = "blush" | "ivory" | "champ" | "dusty";
const PALS: Pal[] = ["blush", "ivory", "champ", "dusty"];
const GOLDLINE = "rgb(160 124 62 / 0.55)";

function Rose({ x, y, r, pal, d, rot = 0 }: { x: number; y: number; r: number; pal: Pal; d: number; rot?: number }) {
  const outer = [0, 72, 144, 216, 288];
  const mid = [36, 126, 216, 306];
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <g className="rose" style={{ ["--d" as string]: `${d}s` }}>
        <circle r={r * 1.02} fill={`url(#sh-${pal})`} opacity=".35" transform={`translate(${r * 0.12} ${r * 0.18})`} />
        {outer.map((a) => (
          <ellipse key={a} cx="0" cy={-r * 0.48} rx={r * 0.56} ry={r * 0.5} fill={`url(#rp-${pal})`} stroke={`url(#re-${pal})`} strokeWidth=".7" transform={`rotate(${a})`} />
        ))}
        {mid.map((a) => (
          <ellipse key={a} cx="0" cy={-r * 0.26} rx={r * 0.4} ry={r * 0.34} fill={`url(#rp-${pal})`} stroke={`url(#re-${pal})`} strokeWidth=".6" transform={`rotate(${a})`} />
        ))}
        <circle r={r * 0.3} fill={`url(#rc-${pal})`} />
        <path d={`M${-r * 0.16} ${r * 0.02} a${r * 0.16} ${r * 0.16} 0 1 1 ${r * 0.2} ${r * 0.12} M${-r * 0.05} ${-r * 0.06} a${r * 0.07} ${r * 0.07} 0 1 1 ${r * 0.1} ${r * 0.05}`} fill="none" stroke={`url(#re-${pal})`} strokeWidth=".9" strokeLinecap="round" />
      </g>
    </g>
  );
}

function Leaf({ x, y, s, rot, d }: { x: number; y: number; s: number; rot: number; d: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <g className="leaf" style={{ ["--d" as string]: `${d}s` }}>
        <path d="M0 0 C7 -8 20 -8 28 0 C20 8 7 8 0 0 Z" fill="url(#leaf)" />
        <path d="M1 0 H25" stroke="rgb(90 105 70 / 0.45)" strokeWidth=".6" />
      </g>
    </g>
  );
}

function Breath({ x, y, d, n = 7, seed = 1 }: { x: number; y: number; d: number; n?: number; seed?: number }) {
  const rnd = seeded(seed);
  return (
    <g className="breath" style={{ ["--d" as string]: `${d}s` }} transform={`translate(${x} ${y})`}>
      {Array.from({ length: n }, (_, i) => {
        const a = rnd() * Math.PI * 2;
        const rr = 4 + rnd() * 16;
        return <circle key={i} cx={Math.cos(a) * rr} cy={Math.sin(a) * rr} r={1.3 + rnd() * 1.4} fill="#fffaf0" stroke="rgb(190 160 110 / 0.6)" strokeWidth=".4" />;
      })}
    </g>
  );
}

/** a cluster of roses, leaves and baby's breath around (cx, cy) */
function Cluster({ cx, cy, seed, roses, spread, size, d0 }: { cx: number; cy: number; seed: number; roses: number; spread: number; size: number; d0: number }) {
  const rnd = seeded(seed);
  const leaves = Array.from({ length: roses * 2 + 2 }, (_, i) => {
    const a = rnd() * Math.PI * 2;
    const rr = spread * (0.6 + rnd() * 0.7);
    return <Leaf key={i} x={cx + Math.cos(a) * rr} y={cy + Math.sin(a) * rr * 0.8} s={0.8 + rnd() * 0.7} rot={(a * 180) / Math.PI + (rnd() - 0.5) * 40} d={d0 + rnd() * 0.5} />;
  });
  const rs = Array.from({ length: roses }, (_, i) => {
    const a = (i / roses) * Math.PI * 2 + rnd();
    const rr = i === 0 ? 0 : spread * (0.35 + rnd() * 0.55);
    return { x: cx + Math.cos(a) * rr, y: cy + Math.sin(a) * rr * 0.75, r: size * (i === 0 ? 1 : 0.62 + rnd() * 0.35), pal: PALS[Math.floor(rnd() * PALS.length)], rot: rnd() * 360 };
  }).sort((p, q) => p.r - q.r);
  return (
    <g>
      {leaves}
      <Breath x={cx - spread * 0.7} y={cy - spread * 0.5} d={d0 + 0.6} seed={seed + 3} />
      <Breath x={cx + spread * 0.8} y={cy - spread * 0.2} d={d0 + 0.7} seed={seed + 5} />
      {rs.map((p, i) => <Rose key={i} {...p} d={d0 + 0.15 + i * 0.09} />)}
    </g>
  );
}

function Swan() {
  return (
    <g>
      <path d="M94 92 C92 80 80 74 66 74 C50 70 30 66 14 56 C15 72 22 86 40 94 C58 100 84 100 94 92 Z" fill="url(#swan)" stroke="rgb(190 165 120 / 0.7)" strokeWidth=".7" />
      <path d="M72 77 C58 56 36 50 18 54 C32 62 44 70 50 85 C58 81 65 79 72 77 Z" fill="url(#swanW)" stroke="rgb(190 165 120 / 0.6)" strokeWidth=".6" />
      <path d="M58 82 C48 72 38 66 28 64 M64 79 C56 70 46 64 36 61" stroke="rgb(190 165 120 / 0.5)" strokeWidth=".6" fill="none" />
      <path d="M90 84 C77 68 69 48 73 33 C77 19 91 14 98 24" fill="none" stroke="url(#swan)" strokeWidth="7.5" strokeLinecap="round" />
      <path d="M90 84 C77 68 69 48 73 33 C77 19 91 14 98 24" fill="none" stroke="rgb(190 165 120 / 0.55)" strokeWidth=".6" transform="translate(-3.4 0)" />
      <path d="M93 19 C98 17 103 21 101 27 L100.5 35 C97 31 94 27 93 19 Z" fill="url(#swan)" />
      <path d="M99.5 27 L100.6 35.5 L98.4 30 Z" fill="#c8894a" />
      <circle cx="97.2" cy="22.6" r=".9" fill="#3a2a1a" />
    </g>
  );
}

function Swans() {
  return (
    <g>
      <g className="swan-l"><Swan /></g>
      <g transform="translate(200 0) scale(-1 1)"><g className="swan-r"><Swan /></g></g>
    </g>
  );
}

function Trees({ side }: { side: 1 | -1 }) {
  const rnd = seeded(side === 1 ? 7 : 19);
  const far = Array.from({ length: 12 }, () => ({ x: 120 + rnd() * 170, y: 600 + rnd() * 90, rx: 18 + rnd() * 22, ry: 26 + rnd() * 30, c: ["#dfe2cc", "#d3d9bf", "#e6e5d0"][Math.floor(rnd() * 3)] }));
  const near = Array.from({ length: 16 }, (_, i) => {
    const t = i / 15;
    return { x: 104 + t * 96 + rnd() * 26, y: 470 + rnd() * 230 + t * 30, rx: 20 + rnd() * 30, ry: 34 + rnd() * 52, c: ["#c4cbad", "#b3bd9b", "#a3b08c", "#d6dbc2", "#98a682"][Math.floor(rnd() * 5)] };
  });
  return (
    <g>
      {far.map((b, i) => <ellipse key={`f${i}`} cx={b.x} cy={b.y} rx={b.rx} ry={b.ry} fill={b.c} opacity=".7" />)}
      <path d="M128 720 C130 640 126 590 134 530 M168 720 C168 660 172 620 178 580 M206 720 C206 690 210 660 214 640" stroke="#8f8a6c" strokeWidth="2.6" opacity=".3" fill="none" />
      {near.map((b, i) => <ellipse key={`n${i}`} cx={b.x} cy={b.y} rx={b.rx} ry={b.ry} fill={b.c} opacity=".8" />)}
    </g>
  );
}

/** wide screens: the palace wall continues with blind arched niches and rose beds */
function SideBays({ centers }: { centers: number[] }) {
  return (
    <g className="bays">
      {centers.map((cx, i) => {
        const w = 118, sp = 500;
        return (
          <g key={cx}>
            <path d={`M${cx - w} 1000 V${sp} A${w} ${w} 0 0 1 ${cx + w} ${sp} V1000 Z`} fill="url(#niche)" />
            <path d={`M${cx - w} 1000 V${sp} A${w} ${w} 0 0 1 ${cx + w} ${sp} V1000`} fill="none" stroke={GOLDLINE} strokeWidth="1.2" />
            <path d={`M${cx - w - 14} 1000 V${sp} A${w + 14} ${w + 14} 0 0 1 ${cx + w + 14} ${sp} V1000`} fill="none" stroke={GOLDLINE} strokeWidth=".7" />
            <g transform={`translate(${cx} ${sp - 40})`} fill="none" stroke={GOLDLINE}>
              <circle r="26" strokeWidth=".9" />
              {[0, 45, 90, 135].map((a) => <ellipse key={a} rx="3.5" ry="13" transform={`rotate(${a})`} strokeWidth=".6" />)}
            </g>
            <Cluster cx={cx - w + 10} cy={960} seed={60 + i} roses={5} spread={44} size={28} d0={0.4} />
            <Cluster cx={cx + w - 10} cy={970} seed={70 + i} roses={4} spread={36} size={24} d0={0.5} />
            <Cluster cx={cx} cy={sp - w - 8} seed={80 + i} roses={3} spread={26} size={18} d0={0.7} />
          </g>
        );
      })}
    </g>
  );
}

/** column drawn for an opening whose left edge is at x = 110 and springs at y = 330 */
function Column() {
  const flutes = [74, 81.5, 89, 96.5, 104];
  return (
    <g>
      <rect x="66" y="344" width="46" height="680" fill="url(#col)" />
      {flutes.map((x) => <path key={x} d={`M${x} 356 V1010`} stroke="rgb(150 118 64 / 0.28)" strokeWidth="1.4" />)}
      <path d="M58 318 H120 L116 332 H62 Z" fill="url(#stone)" stroke={GOLDLINE} strokeWidth=".8" />
      <rect x="62" y="332" width="54" height="12" fill="url(#col)" stroke={GOLDLINE} strokeWidth=".8" />
      <circle cx="62" cy="330" r="6" fill="none" stroke={GOLDLINE} strokeWidth="1.2" />
      <circle cx="116" cy="330" r="6" fill="none" stroke={GOLDLINE} strokeWidth="1.2" />
      <rect x="60" y="950" width="58" height="22" fill="url(#col)" stroke={GOLDLINE} strokeWidth=".8" />
      <rect x="54" y="972" width="70" height="40" fill="url(#stone)" stroke={GOLDLINE} strokeWidth=".8" />
    </g>
  );
}

type Geo = { W: number; hw: number; ry: number; sy: number };
const NARROW: Geo = { W: 600, hw: 190, ry: 190, sy: 330 };
const WIDE: Geo = { W: 1000, hw: 300, ry: 205, sy: 345 };

export const ArchScene = memo(function ArchScene({ wide = false }: { wide?: boolean }) {
  const { W, hw, ry, sy } = wide ? WIDE : NARROW;
  const cx = W / 2;
  const x0 = cx - hw;
  const x1 = cx + hw;
  const OPEN = `M${x0} 1010 V${sy} A${hw} ${ry} 0 0 1 ${x1} ${sy} V1010 Z`;
  const onArch = (deg: number, off: number) => {
    const r = (deg * Math.PI) / 180;
    return [cx + Math.cos(r) * (hw + off), sy + Math.sin(r) * (ry + off)] as const;
  };
  const xt = (t: number) => x0 + t * 2 * hw;
  const nCoffer = wide ? 15 : 11;
  const coffers = Array.from({ length: nCoffer }, (_, i) => 195 + (i * 150) / (nCoffer - 1));
  const nRose = wide ? 14 : 10;
  const garland = Array.from({ length: nRose }, (_, i) => 200 + (i * 140) / (nRose - 1));
  const nLeaf = wide ? 42 : 30;
  const grnd = seeded(33);
  const colShift = `translate(${x0 - 110} ${sy - 330})`;
  const swanS = wide ? 1 : 0.88;
  const bays = [cx - (hw + 325), cx - (hw + 695), cx + (hw + 325), cx + (hw + 695)];

  return (
    <div className="arch-layers" aria-hidden>
    {/* layer 1: the painted view (blurred, static: drawn once, moved only by the GPU) */}
    <svg className="arch-scene arch-bg" viewBox={`0 0 ${W} 1000`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf4e6" /><stop offset=".45" stopColor="#f8ead0" /><stop offset=".72" stopColor="#f4e0b9" /><stop offset="1" stopColor="#efdcb6" />
        </linearGradient>
        <radialGradient id="sun" cx=".5" cy=".5" r=".5">
          <stop offset="0" stopColor="#fffaf0" stopOpacity=".95" /><stop offset="1" stopColor="#fff4dc" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3e5c6" /><stop offset=".5" stopColor="#e9d7b2" /><stop offset="1" stopColor="#dfc89c" />
        </linearGradient>
        <linearGradient id="mist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffaf0" stopOpacity="0" /><stop offset=".5" stopColor="#fffaf0" stopOpacity=".5" /><stop offset="1" stopColor="#fffaf0" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6eddc" /><stop offset="1" stopColor="#efe4cf" />
        </linearGradient>
        <linearGradient id="niche" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e7d6b4" /><stop offset=".5" stopColor="#efe2c9" /><stop offset="1" stopColor="#e9dabd" />
        </linearGradient>
        <linearGradient id="col" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#e2cfaa" /><stop offset=".45" stopColor="#fcf7ec" /><stop offset="1" stopColor="#dcc69d" />
        </linearGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbf6ea" /><stop offset="1" stopColor="#e6d4b1" />
        </linearGradient>
        <radialGradient id="band" cx="0" cy="0" r={hw + 40} gradientUnits="userSpaceOnUse" gradientTransform={`translate(${cx} ${sy}) scale(1 ${(ry + 40) / (hw + 40)})`}>
          <stop offset={hw / (hw + 40)} stopColor="#e9d8b6" /><stop offset={(hw + 20) / (hw + 40)} stopColor="#fbf5e8" /><stop offset="1" stopColor="#e6d2ad" />
        </radialGradient>
        <linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b9c4a1" /><stop offset="1" stopColor="#7f9070" />
        </linearGradient>
        <linearGradient id="swan" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fffdf8" /><stop offset="1" stopColor="#eadfc8" />
        </linearGradient>
        <linearGradient id="swanW" x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fffdf8" /><stop offset="1" stopColor="#efe4cd" />
        </linearGradient>
        {(
          [
            ["blush", "#fbeae3", "#e7b9ab", "#c98e80", "#d9a293"],
            ["ivory", "#fffcf4", "#eddcc0", "#c9ab7a", "#e2cba3"],
            ["champ", "#f9e9c6", "#dfbd80", "#b38a45", "#cfa765"],
            ["dusty", "#f2cfc6", "#cf968a", "#a3665c", "#bb7f73"],
          ] as const
        ).map(([k, a, b, e, c]) => (
          <g key={k}>
            <radialGradient id={`rp-${k}`} cx=".5" cy=".85" r=".9"><stop offset="0" stopColor={a} /><stop offset="1" stopColor={b} /></radialGradient>
            <radialGradient id={`rc-${k}`} cx=".5" cy=".5" r=".6"><stop offset="0" stopColor={c} /><stop offset="1" stopColor={b} /></radialGradient>
            <linearGradient id={`re-${k}`}><stop offset="0" stopColor={e} stopOpacity=".55" /><stop offset="1" stopColor={e} stopOpacity=".35" /></linearGradient>
            <radialGradient id={`sh-${k}`}><stop offset=".6" stopColor="#6b5030" stopOpacity=".5" /><stop offset="1" stopColor="#6b5030" stopOpacity="0" /></radialGradient>
          </g>
        ))}
        <clipPath id="openClip"><path d={OPEN} /></clipPath>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.6" /></filter>
        <filter id="hazy" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="5" /></filter>
        <filter id="softer" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="7" /></filter>
        <filter id="refl" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.4" /></filter>
      </defs>

      {/* painted landscape through the arch */}
      <g clipPath="url(#openClip)">
        <g className="land">
          <rect x={x0 - 20} y="100" width={2 * hw + 40} height="920" fill="url(#sky)" />
          <circle cx={cx} cy="640" r={hw * 1.25} fill="url(#sun)" />
          <path d={`M${xt(-0.05)} 690 C${xt(0.16)} 650 ${xt(0.32)} 660 ${xt(0.45)} 676 C${xt(0.58)} 642 ${xt(0.79)} 646 ${xt(1.05)} 682 V740 H${xt(-0.05)} Z`} fill="#e8dcc1" filter="url(#hazy)" />
          <g filter="url(#soft)">
            <g transform={`translate(${x0 - 110} 0)`}><Trees side={1} /></g>
            <g transform={`translate(${x1 + 110} 0) scale(-1 1)`}><Trees side={-1} /></g>
          </g>
          <rect x={x0 - 20} y="722" width={2 * hw + 40} height="300" fill="url(#water)" />
          <g transform="translate(0 1444) scale(1 -1)" opacity=".3" filter="url(#softer)">
            <g transform={`translate(${x0 - 110} 0)`}><Trees side={1} /></g>
            <g transform={`translate(${x1 + 110} 0) scale(-1 1)`}><Trees side={-1} /></g>
          </g>
          <ellipse cx={cx} cy="740" rx={hw * 0.8} ry="12" fill="#fff8e8" opacity=".7" filter="url(#hazy)" />
        </g>
      </g>
      <path d={OPEN} fill="none" stroke="rgb(120 90 40 / 0.22)" strokeWidth="6" filter="url(#hazy)" clipPath="url(#openClip)" />
    </svg>
    {/* layer 2: the moving bits (mist, glints, swans), kept apart so they never force the blur to redraw */}
    <svg className="arch-scene arch-life" viewBox={`0 0 ${W} 1000`} preserveAspectRatio="xMidYMid slice">
      <g clipPath="url(#openClip)">
        <g className="life">
          <rect className="mist" x={x0 - 70} y="636" width={2 * hw + 140} height="100" fill="url(#mist)" />
          {Array.from({ length: wide ? 20 : 14 }, (_, i) => {
            const x = x0 + 20 + grnd() * (2 * hw - 60);
            const y = 745 + grnd() * 230;
            return <rect key={i} className="shim" x={x} y={y} width={18 + grnd() * 34} height="1.4" rx=".7" fill="#fffdf6" style={{ ["--d" as string]: `${(grnd() * 4).toFixed(2)}s` }} />;
          })}
          <g transform={`translate(${cx - 100 * swanS} ${wide ? 762 : 772}) scale(${swanS})`}>
            <g className="swans">
              <g transform="translate(0 200) scale(1 -1)" opacity=".28" filter="url(#refl)"><Swans /></g>
              <Swans />
              <ellipse cx="100" cy="99" rx="96" ry="4" fill="#fffaf0" opacity=".55" />
            </g>
          </g>
        </g>
      </g>

    </svg>
    {/* layer 3: carved stone and flowers */}
    <svg className="arch-scene arch-fg" viewBox={`0 0 ${W} 1000`} preserveAspectRatio="xMidYMid slice">
      {/* carved stone */}
      <path d={`M-1800 -400 H2800 V1010 H-1800 Z ${OPEN}`} fillRule="evenodd" fill="url(#wall)" />
      <path d="M-1800 30 H2800 V54 H-1800 Z" fill="url(#stone)" stroke={GOLDLINE} strokeWidth=".8" />
      {Array.from({ length: 330 }, (_, i) => <rect key={i} x={-1800 + i * 14} y="56" width="8" height="8" fill="#eadbbd" stroke={GOLDLINE} strokeWidth=".5" />)}
      <SideBays centers={bays} />
      <path d={`M${x0 - 40} ${sy} A${hw + 40} ${ry + 40} 0 0 1 ${x1 + 40} ${sy} H${x1} A${hw} ${ry} 0 0 0 ${x0} ${sy} Z`} fill="url(#band)" />
      {[0, 6, 34, 40].map((o) => <path key={o} d={`M${x0 - o} ${sy} A${hw + o} ${ry + o} 0 0 1 ${x1 + o} ${sy}`} fill="none" stroke={GOLDLINE} strokeWidth={o === 6 || o === 34 ? 0.7 : 1.2} />)}
      {coffers.map((a) => {
        const [x, y] = onArch(a, 20);
        return (
          <g key={a} transform={`translate(${x} ${y}) rotate(${a + 90})`} stroke={GOLDLINE} fill="none" strokeWidth=".8">
            <rect x="-7" y="-7" width="14" height="14" rx="2" />
            <circle r="3.6" />
            <path d="M0 -6 V6 M-6 0 H6" strokeWidth=".5" />
          </g>
        );
      })}
      <path d={`M${cx - 20} ${sy - ry - 48} H${cx + 20} L${cx + 13} ${sy - ry + 8} H${cx - 13} Z`} fill="url(#stone)" stroke={GOLDLINE} strokeWidth="1" />
      <path d={`M${cx} ${sy - ry - 36} C${cx - 8} ${sy - ry - 26} ${cx - 8} ${sy - ry - 14} ${cx} ${sy - ry - 2} C${cx + 8} ${sy - ry - 14} ${cx + 8} ${sy - ry - 26} ${cx} ${sy - ry - 36} Z M${cx} ${sy - ry - 34} V${sy - ry - 4}`} fill="none" stroke={GOLDLINE} strokeWidth=".8" />
      {[x0 - 54, x1 + 54].map((x) => (
        <g key={x} transform={`translate(${x} ${sy - 180})`} fill="none" stroke={GOLDLINE}>
          <circle r="30" strokeWidth="1" /><circle r="24" strokeWidth=".6" />
          {[0, 45, 90, 135].map((a) => <ellipse key={a} rx="4" ry="15" transform={`rotate(${a})`} strokeWidth=".7" />)}
        </g>
      ))}
      <g transform={colShift}><Column /></g>
      <g transform={`translate(${2 * cx} 0) scale(-1 1)`}><g transform={colShift}><Column /></g></g>

      {/* garland over the arch */}
      <g className="garland">
        {Array.from({ length: nLeaf }, (_, i) => {
          const a = 196 + (i * 148) / (nLeaf - 1);
          const [x, y] = onArch(a, 46 + (i % 2 ? 8 : -6));
          const mid = (nLeaf - 1) / 2;
          return <Leaf key={i} x={x} y={y} s={0.9 + (i % 3) * 0.2} rot={a + (i % 2 ? 60 : -120)} d={0.4 + Math.abs(i - mid) * 0.035} />;
        })}
        {garland.map((a, i) => {
          const [x, y] = onArch(a, 44);
          const mid = (nRose - 1) / 2;
          const big = Math.abs(i - mid) < 1;
          return <Rose key={a} x={x} y={y} r={big ? 21 : 15 + (i % 3) * 3} pal={PALS[(i * 3) % 4]} rot={a * 2} d={0.6 + Math.abs(i - mid) * 0.1} />;
        })}
        <Breath x={cx} y={sy - ry - 56} d={1.2} seed={41} n={9} />
        <Breath x={onArch(238, 60)[0]} y={onArch(238, 60)[1]} d={1.3} seed={43} />
        <Breath x={onArch(302, 60)[0]} y={onArch(302, 60)[1]} d={1.3} seed={47} />
        <Cluster cx={x0 - 18} cy={sy - 30} seed={5} roses={5} spread={34} size={22} d0={0.3} />
        <Cluster cx={x1 + 18} cy={sy - 30} seed={9} roses={5} spread={34} size={22} d0={0.3} />
        {[50, 120, 190, 270].map((dy, i) => (
          <g key={dy}>
            <Leaf x={x0 + 8} y={sy + dy} s={0.9} rot={i % 2 ? 20 : 150} d={0.9 + i * 0.12} />
            <Leaf x={x1 - 8} y={sy + dy + 20} s={0.9} rot={i % 2 ? 160 : 30} d={0.9 + i * 0.12} />
          </g>
        ))}
        <Rose x={x0 + 6} y={sy + 100} r={11} pal="blush" d={1.2} />
        <Rose x={x1 - 6} y={sy + 140} r={11} pal="ivory" d={1.3} />
      </g>

      {/* rose beds at the foot of the columns */}
      <g className="beds">
        <Cluster cx={x0 - 40} cy={950} seed={13} roses={7} spread={62} size={34} d0={0.1} />
        <Cluster cx={x0 + 60} cy={990} seed={17} roses={4} spread={34} size={24} d0={0.35} />
        <Cluster cx={x1 + 40} cy={950} seed={21} roses={7} spread={62} size={34} d0={0.1} />
        <Cluster cx={x1 - 60} cy={990} seed={25} roses={4} spread={34} size={24} d0={0.35} />
      </g>
    </svg>
    </div>
  );
});
