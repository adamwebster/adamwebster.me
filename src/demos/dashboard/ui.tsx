/** The logo of whichever brand is being shown. */
export function Mark({ path }: { path: string }) {
  return (
    <span className="mark inline-flex size-8 shrink-0">
      <svg viewBox="0 0 32 32" className="size-full" aria-hidden="true">
        <path
          d={path}
          fill="none"
          stroke="#fff"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/** A company's initials. Decorative: the name is always written beside it. */
export function Avatar({ name }: { name: string }) {
  // The same name always gets the same colour.
  const tint = ([...name].reduce((n, c) => n + c.charCodeAt(0), 0) % 5) + 1;
  return (
    <span
      aria-hidden="true"
      className="avatar inline-flex size-9 shrink-0 items-center justify-center text-xs font-semibold"
      style={{ color: `var(--tint-${tint})` }}
    >
      {name
        .split(' ')
        .slice(0, 2)
        .map(word => word[0])
        .join('')}
    </span>
  );
}

const TONES = {
  good: 'bg-good/10 text-good',
  accent: 'bg-accent/10 text-accent',
  critical: 'bg-critical/10 text-critical',
  muted: 'bg-muted/10 text-muted',
};

/** A state, said in words with a mark beside it, so colour is not needed. */
export function Badge({
  tone,
  mark,
  children,
}: {
  tone: keyof typeof TONES;
  mark: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium ${TONES[tone]}`}
    >
      <span aria-hidden="true">{mark}</span>
      {children}
    </span>
  );
}
