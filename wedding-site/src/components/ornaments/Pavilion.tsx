/** Gold palace pavilion (reference: "Grand Wedding Pavilion"). The ring's journey ends at its door. */
export function Pavilion() {
  return (
    <svg className="pavilion" viewBox="0 0 520 300" role="img" aria-label="Gold illustration of the wedding pavilion">
      <defs>
        <linearGradient id="pvG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3DFAF" /><stop offset="1" stopColor="#C9A35E" /></linearGradient>
        <linearGradient id="pvD" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9B873" /><stop offset="1" stopColor="#A5803C" /></linearGradient>
        <radialGradient id="pvGlow" cx=".5" cy=".55" r=".5"><stop offset="0" stopColor="#FFF4D6" /><stop offset="1" stopColor="#FFF4D6" stopOpacity="0" /></radialGradient>
        <radialGradient id="pvFire" cx=".5" cy=".7" r=".6"><stop offset="0" stopColor="#FFF6CF" /><stop offset=".5" stopColor="#F5B83D" /><stop offset="1" stopColor="#D9731E" /></radialGradient>
      </defs>
      <ellipse cx="260" cy="170" rx="250" ry="140" fill="url(#pvGlow)" />
      <g fill="url(#pvD)" stroke="#8C6A2F" strokeWidth=".8">
        <rect x="52" y="120" width="44" height="140" />
        <rect x="424" y="120" width="44" height="140" />
        <path d="M48 120 Q74 78 100 120 Z" />
        <path d="M420 120 Q446 78 472 120 Z" />
      </g>
      <path d="M74 82 V70 M446 82 V70" stroke="#8C6A2F" strokeWidth="1.2" />
      <circle cx="74" cy="67" r="3" fill="#B8924A" />
      <circle cx="446" cy="67" r="3" fill="#B8924A" />
      <rect x="96" y="140" width="328" height="120" fill="url(#pvG)" stroke="#8C6A2F" strokeWidth=".8" />
      <path d="M150 140 Q260 30 370 140 Z" fill="url(#pvD)" stroke="#8C6A2F" strokeWidth=".8" />
      <path d="M260 62 V44" stroke="#8C6A2F" strokeWidth="1.4" />
      <path d="M260 30 L266 42 L260 50 L254 42 Z" fill="#B8924A" />
      <rect x="90" y="132" width="340" height="10" fill="#B8924A" />
      <g fill="#FFF8EA" stroke="#8C6A2F" strokeWidth=".8">
        <path d="M222 260 V196 Q260 150 298 196 V260 Z" />
        <path d="M120 260 V206 Q144 178 168 206 V260 Z" />
        <path d="M178 260 V206 Q196 186 214 206 V260 Z" />
        <path d="M306 260 V206 Q324 186 342 206 V260 Z" />
        <path d="M352 260 V206 Q376 178 400 206 V260 Z" />
      </g>
      <g className="garl"><path d="M222 196 Q260 230 298 196" fill="none" stroke="#E8A317" strokeWidth="5" strokeLinecap="round" strokeDasharray="0 6.5" /></g>
      <g className="garl" style={{ animationDelay: "-2s" }}><path d="M120 208 Q144 226 168 208 M352 208 Q376 226 400 208" fill="none" stroke="#E8A317" strokeWidth="4" strokeLinecap="round" strokeDasharray="0 6" /></g>
      <circle className="glowp" cx="260" cy="236" r="22" fill="#FFD27A" opacity=".3" />
      <path className="lamp" d="M260 222 C266 232 268 240 260 246 C252 240 254 232 260 222 Z" fill="url(#pvFire)" />
      <rect x="80" y="260" width="360" height="9" fill="#D9B873" />
      <rect x="60" y="269" width="400" height="9" fill="#C9A35E" />
      <rect x="40" y="278" width="440" height="9" fill="#B8924A" />
      {[36, 484].map((x) => (
        <g key={x} transform={`translate(${x} 262)`}>
          <circle className="glowp" cx="0" cy="-6" r="13" fill="#FFD27A" opacity=".3" />
          <path d="M-8 0 Q0 7 8 0 Z" fill="#8C6A2F" />
          <path className="lamp" d="M0 -13 C3 -8 4 -4 0 -1 C-4 -4 -3 -8 0 -13 Z" fill="url(#pvFire)" />
        </g>
      ))}
    </svg>
  );
}
