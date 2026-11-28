/* Drawn for this demo. A real site would use the restaurant's photographs. */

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
