/**
 * One full-screen canvas for the opening petal shower and the small
 * confetti bursts on interactions. The loop only runs while particles exist,
 * so after the petals fall nothing keeps animating.
 */
import { prefersReducedMotion } from "./utils";

type Petal = { x: number; y: number; s: number; vy: number; vx: number; ph: number; sw: number; r: number; vr: number; fl: number; vf: number; c: [string, string] };
type Bit = { x: number; y: number; vx: number; vy: number; r: number; vr: number; w: number; h: number; c: string; life: number; circ: boolean };

let ctx: CanvasRenderingContext2D | null = null;
let W = 0;
let H = 0;
let raf = 0;
const petals: Petal[] = [];
const bits: Bit[] = [];
const rnd = (a: number, b: number) => a + Math.random() * (b - a);
const PETALS: [string, string][] = [
  ["#FFFFFF", "#F4E9DC"],
  ["#FBEDE8", "#EFCFC5"],
  ["#F7E8C8", "#E3C88E"],
  ["#F1D9A5", "#C9A35E"],
  ["#FFFDF7", "#EADBC4"],
];
const CONFETTI = ["#C9A35E", "#E3C88E", "#F7DFA6", "#FFFDF9", "#8C6A2F", "#EFCFC5"];

function resize(canvas: HTMLCanvasElement) {
  const d = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * d;
  canvas.height = H * d;
  ctx?.setTransform(d, 0, 0, d, 0, 0);
}

export function mountFx(canvas: HTMLCanvasElement) {
  ctx = canvas.getContext("2d");
  resize(canvas);
  const onResize = () => resize(canvas);
  window.addEventListener("resize", onResize);
  return () => {
    window.removeEventListener("resize", onResize);
    cancelAnimationFrame(raf);
    raf = 0;
    ctx = null;
  };
}

function drawPetal(c: CanvasRenderingContext2D, p: Petal) {
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.r);
  c.scale(1, 0.3 + 0.7 * Math.abs(Math.cos(p.fl)));
  const g = c.createLinearGradient(0, -p.s, 0, p.s);
  g.addColorStop(0, p.c[0]);
  g.addColorStop(1, p.c[1]);
  c.fillStyle = g;
  c.shadowColor = "rgba(140,106,47,.18)";
  c.shadowBlur = 4;
  c.beginPath();
  c.moveTo(0, -p.s);
  c.bezierCurveTo(p.s * 0.95, -p.s * 0.55, p.s * 0.7, p.s * 0.75, 0, p.s);
  c.bezierCurveTo(-p.s * 0.7, p.s * 0.75, -p.s * 0.95, -p.s * 0.55, 0, -p.s);
  c.fill();
  c.restore();
}

function frame() {
  const c = ctx;
  if (!c) return;
  c.clearRect(0, 0, W, H);
  for (let i = petals.length - 1; i >= 0; i--) {
    const p = petals[i];
    p.ph += 0.015; p.fl += p.vf; p.r += p.vr;
    p.x += p.vx + Math.sin(p.ph) * p.sw; p.y += p.vy;
    if (p.y > H + 30) { petals.splice(i, 1); continue; }
    drawPetal(c, p);
  }
  for (let i = bits.length - 1; i >= 0; i--) {
    const b = bits[i];
    b.vy += 0.2; b.vx *= 0.985; b.vy *= 0.985; b.x += b.vx; b.y += b.vy; b.r += b.vr; b.life -= 0.008;
    if (b.life <= 0 || b.y > H + 30) { bits.splice(i, 1); continue; }
    c.save();
    c.globalAlpha = Math.min(1, b.life * 1.5);
    c.translate(b.x, b.y);
    c.rotate(b.r);
    c.fillStyle = b.c;
    if (b.circ) { c.beginPath(); c.arc(0, 0, b.w / 2.4, 0, 7); c.fill(); }
    else { c.scale(1, Math.cos(b.r * 2)); c.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); }
    c.restore();
  }
  if (petals.length || bits.length) raf = requestAnimationFrame(frame);
  else { c.clearRect(0, 0, W, H); raf = 0; }
}
const run = () => { if (!raf && ctx) raf = requestAnimationFrame(frame); };

/** Petals fall once (used right after the doors open). */
export function petalShower(n = W < 700 ? 38 : 70) {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < n; i++)
    petals.push({ x: rnd(-20, W + 20), y: rnd(-H * 0.35, -20), s: rnd(6, 12), vy: rnd(1.7, 2.9), vx: rnd(-0.3, 0.3), ph: rnd(0, 6.28), sw: rnd(0.5, 1.3), r: rnd(0, 6.28), vr: rnd(-0.03, 0.03), fl: rnd(0, 6.28), vf: rnd(0.03, 0.06), c: PETALS[(Math.random() * PETALS.length) | 0] });
  run();
}

export function burst(x: number, y: number, n = 80, spread = 1) {
  if (prefersReducedMotion()) return;
  for (let i = 0; i < n; i++) {
    const a = rnd(0, 6.28);
    const v = rnd(3, 8.5) * spread;
    bits.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - rnd(2, 5), r: rnd(0, 6.28), vr: rnd(-0.3, 0.3), w: rnd(4, 8), h: rnd(6, 11), c: CONFETTI[(Math.random() * CONFETTI.length) | 0], life: 1, circ: Math.random() < 0.35 });
  }
  run();
}

export function burstAt(el: Element | null, n = 80, spread = 1) {
  if (!el) return;
  const r = el.getBoundingClientRect();
  burst(r.left + r.width / 2, r.top + r.height / 2, n, spread);
}
