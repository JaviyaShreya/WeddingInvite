import { useMemo, type CSSProperties } from "react";
import { seeded, cn } from "@/lib/utils";

type Props = {
  kind: "babys" | "blossom";
  seed: number;
  base: [number, number];
  angle: number;
  len?: number;
  depth?: number;
  className?: string;
  style?: CSSProperties;
  bloom?: boolean;
  observe?: boolean;
};

type Stem = { d: string; w: number };
type Floret = { x: number; y: number; r: number; o: number };

/**
 * Procedural floral spray: recursive curved stems ending in florets.
 * "babys" = baby's breath (ivory florets, gold stems), "blossom" = golden tree blossoms.
 * Stems draw on (pathLength=1) and florets pop in when the svg gets `.bloom` or `.is-revealed`.
 */
export function Spray({ kind, seed, base, angle, len = 140, depth = 4, className, style, bloom, observe }: Props) {
  const { stems, florets, id } = useMemo(() => {
    const R = seeded(seed);
    const babys = kind === "babys";
    const stems: Stem[] = [];
    const tips: [number, number, number][] = [];
    const branch = (x: number, y: number, a: number, l: number, d: number) => {
      const rad = (a * Math.PI) / 180;
      const x2 = x + Math.cos(rad) * l;
      const y2 = y + Math.sin(rad) * l;
      const bend = (R() - 0.5) * l * 0.4;
      const cx = (x + x2) / 2 + Math.cos(rad + Math.PI / 2) * bend;
      const cy = (y + y2) / 2 + Math.sin(rad + Math.PI / 2) * bend;
      stems.push({ d: `M${x.toFixed(1)} ${y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, w: babys ? 0.45 + d * 0.32 : 0.6 + d * 0.55 });
      if (d <= 0) { tips.push([x2, y2, 1]); return; }
      const n = 2 + (R() < 0.55 ? 1 : 0);
      for (let i = 0; i < n; i++) {
        const t = 0.4 + R() * 0.6;
        const px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * x2;
        const py = (1 - t) * (1 - t) * y + 2 * (1 - t) * t * cy + t * t * y2;
        branch(px, py, a + (R() - 0.5) * 84, l * (0.52 + R() * 0.2), d - 1);
      }
      if (d <= 2 && R() < 0.6) tips.push([x2, y2, 0.7]);
    };
    branch(base[0], base[1], angle, len, depth);
    branch(base[0], base[1], angle + (R() < 0.5 ? -1 : 1) * (18 + R() * 14), len * 0.78, depth - 1);
    const florets: Floret[] = [];
    tips.forEach(([x, y, sc]) => {
      const n = babys ? 1 + (R() < 0.5 ? 1 : 0) + (R() < 0.3 ? 1 : 0) : 2 + (R() < 0.5 ? 1 : 0);
      for (let k = 0; k < n; k++)
        florets.push({ x: x + (R() - 0.5) * (babys ? 9 : 13), y: y + (R() - 0.5) * (babys ? 9 : 13), r: (babys ? 2.4 + R() * 2.2 : 3.4 + R() * 3.6) * sc, o: 0.75 + R() * 0.25 });
    });
    return { stems, florets, id: `spray-${kind}-${seed}`, delay: -R() * 6 };
  }, [kind, seed, base, angle, len, depth]);

  const babys = kind === "babys";
  return (
    <svg
      className={cn("spray", bloom && "bloom", className)}
      style={{ transformOrigin: `${(base[0] / 3).toFixed(1)}% ${(base[1] / 3).toFixed(1)}%`, animationDelay: `${-(seed % 6)}s`, ...style }}
      viewBox="0 0 300 300"
      aria-hidden
      data-observe={observe ? "" : undefined}
    >
      <defs>
        <radialGradient id={id} cx=".4" cy=".35" r=".7">
          <stop offset="0" stopColor="#FFF3D4" />
          <stop offset=".6" stopColor="#EDBE6A" />
          <stop offset="1" stopColor="#C98F33" />
        </radialGradient>
      </defs>
      <g>
        {stems.map((s, i) => (
          <path key={i} className="stem" d={s.d} pathLength={1} stroke={babys ? "#B8924A" : "#9A7433"} strokeWidth={s.w} strokeOpacity={0.85} />
        ))}
        {florets.map((f, i) => (
          <g key={i} className="fl" style={{ ["--i" as string]: i }}>
            {babys ? (
              <>
                <circle cx={f.x} cy={f.y} r={f.r} fill="#FFFEFB" stroke="#E7D6B4" strokeWidth={0.5} />
                <circle cx={f.x} cy={f.y} r={f.r * 0.32} fill="#E8CF97" />
              </>
            ) : (
              <>
                <circle cx={f.x} cy={f.y} r={f.r} fill={`url(#${id})`} opacity={f.o} />
                <circle cx={f.x} cy={f.y} r={f.r * 0.3} fill="#FFF6DE" opacity={0.85} />
              </>
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}
