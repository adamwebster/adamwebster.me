/* Drawn for this demo. A real site would use the restaurant's photographs. */

const SEEDS = [
  [-10, 6],
  [8, 4],
  [-2, 20],
  [14, 22],
  [-15, 26],
  [4, 36],
];

function Fig({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r})`}>
      <path d="M0-62v-18" stroke="#6f7d45" strokeWidth="7" />
      <path
        d="M0-62C10-40 52-22 52 18C52 50 28 66 0 66S-52 50-52 18C-52-22-10-40 0-62Z"
        fill="#5d2a4a"
      />
      <ellipse cx="0" cy="18" rx="36" ry="38" fill="#e9c9a5" />
      <ellipse cx="0" cy="20" rx="27" ry="30" fill="#b8445c" />
      {SEEDS.map(([cx, cy]) => (
        <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r="3" fill="#f0c98f" />
      ))}
    </g>
  );
}

export function PlateArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      className={className}
      role="img"
      aria-label="Illustration of two halved figs on a plate"
    >
      <circle cx="200" cy="200" r="190" fill="#b5652f" />
      <circle cx="200" cy="200" r="168" fill="#f6ead8" />
      <circle cx="200" cy="200" r="128" fill="#fffaf0" />
      <path
        d="M95 255c40 45 150 60 215-5"
        fill="none"
        stroke="#d99a3d"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <Fig x={160} y={195} r={-24} />
      <Fig x={255} y={185} r={32} />
      <path d="M268 105c30-42 74-34 82-30-6 34-44 55-82 30Z" fill="#6f7d45" />
    </svg>
  );
}

export function MapArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 240"
      className={className}
      role="img"
      aria-label="Illustrated map showing the restaurant on Example Street, near the park"
    >
      <rect width="400" height="240" fill="#efe4d2" />
      <rect x="24" y="24" width="120" height="76" rx="8" fill="#b9c59a" />
      <path
        d="M0 125H400M170 0V240M320 0V240"
        stroke="#fffaf0"
        strokeWidth="22"
      />
      <path
        d="M0 205C120 175 260 235 400 195"
        stroke="#a9c4cc"
        strokeWidth="14"
        fill="none"
      />
      <circle cx="245" cy="100" r="14" fill="#8a2f4b" />
      <circle cx="245" cy="100" r="5" fill="#fffaf0" />
      <g fill="#4d3a30" fontSize="13" fontFamily="sans-serif">
        <text x="66" y="66">
          Park
        </text>
        <text x="24" y="130">
          Example Street
        </text>
        <text x="200" y="76">
          The Copper Fig
        </text>
      </g>
    </svg>
  );
}
