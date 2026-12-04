import { useId } from "react";

/**
 * The couple's mark: N & G in italic serif inside a fine double gold ring,
 * crowned by a tiny leaf sprig with a bud and finished with a small heart.
 */
export function Logo({ className, title = "Nayan & Gopi" }: { className?: string; title?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg className={className} viewBox="0 0 100 100" {...(title ? { role: "img", "aria-label": title } : { "aria-hidden": true })}>
      <defs>
        <linearGradient id={`lg${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#E9CF8F" />
          <stop offset=".5" stopColor="#B8924A" />
          <stop offset="1" stopColor="#8C6A2F" />
        </linearGradient>
        <radialGradient id={`lb${id}`} cx=".5" cy=".4" r=".65">
          <stop offset="0" stopColor="#FFFDF8" />
          <stop offset="1" stopColor="#F6ECDA" />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#lb${id})`} stroke={`url(#lg${id})`} strokeWidth="2" />
      <circle cx="50" cy="50" r="41.5" fill="none" stroke={`url(#lg${id})`} strokeWidth=".7" strokeDasharray="0.1 2.6" strokeLinecap="round" />
      {/* sprig */}
      <g fill={`url(#lg${id})`}>
        <path d="M50 17.5 C46 15 41.5 15.6 39 18.4 C42.6 20.2 46.6 19.8 50 17.5 Z" />
        <path d="M50 17.5 C54 15 58.5 15.6 61 18.4 C57.4 20.2 53.4 19.8 50 17.5 Z" />
        <path d="M50 17.4 C47.6 14 47.8 10.4 50 8.6 C52.2 10.4 52.4 14 50 17.4 Z" />
      </g>
      <circle cx="50" cy="19.4" r="1.6" fill="#E7B8A8" stroke="#B8924A" strokeWidth=".4" />
      {/* letters */}
      <text x="33" y="63" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="34" fill="#5E4A36">N</text>
      <text x="67.5" y="63" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontStyle="italic" fontWeight="500" fontSize="34" fill="#5E4A36">G</text>
      <text x="50.5" y="59" textAnchor="middle" fontFamily="'Pinyon Script', 'Segoe Script', Georgia, serif" fontSize="19" fill={`url(#lg${id})`}>&amp;</text>
      {/* heart */}
      <path d="M50 84.5 C46.2 81.8 44.6 79.6 45.6 77.6 C46.5 75.9 48.8 75.9 50 77.8 C51.2 75.9 53.5 75.9 54.4 77.6 C55.4 79.6 53.8 81.8 50 84.5 Z" fill="#E7B8A8" stroke="#B8924A" strokeWidth=".7" />
      <path d="M30 79 Q40 74 44.2 77.4 M70 79 Q60 74 55.8 77.4" fill="none" stroke={`url(#lg${id})`} strokeWidth=".8" strokeLinecap="round" />
    </svg>
  );
}
