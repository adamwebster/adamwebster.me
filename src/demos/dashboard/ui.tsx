export function Card({
  title,
  children,
  className = '',
}: {
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={`card rise rounded-xl border border-border bg-surface p-5 ${className}`}
    >
      {title && <h2 className="mb-4 font-semibold">{title}</h2>}
      {children}
    </section>
  );
}

export const buttonClass =
  'rounded-lg border border-border bg-surface px-4 py-2 text-sm font-medium hover:border-accent disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border';

export const primaryButtonClass =
  'rounded-lg bg-accent px-4 py-2 text-sm font-medium text-on-accent shadow-sm transition hover:brightness-110';

export const fieldClass =
  'w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm';

/** The invented product's logo. */
export function Mark() {
  return (
    <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
      <rect width="32" height="32" rx="9" fill="var(--series-1)" />
      <path
        d="M7 22l6-8 5 5 7-10"
        fill="none"
        stroke="#fff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** A company's initials. Decorative: the name is always written beside it. */
export function Avatar({ name }: { name: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-semibold text-accent"
    >
      {name
        .split(' ')
        .slice(0, 2)
        .map(word => word[0])
        .join('')}
    </span>
  );
}

export function Skeleton({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-md bg-border motion-reduce:animate-none ${className}`}
    />
  );
}

export function EmptyState({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-lg border border-dashed border-border px-6 py-14 text-center">
      <h2 className="font-semibold">{title}</h2>
      <div className="mt-2 text-sm text-muted">{children}</div>
    </div>
  );
}

export function ErrorState({ onRetry }: { onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="rounded-lg border border-border bg-surface px-6 py-14 text-center"
    >
      <h2 className="font-semibold">
        <span aria-hidden="true" className="text-critical">
          ▲{' '}
        </span>
        We couldn’t load this data
      </h2>
      <p className="mt-2 text-sm text-muted">
        This is a simulated error. In a real product, check your connection and
        try again.
      </p>
      <button type="button" onClick={onRetry} className={`mt-5 ${buttonClass}`}>
        Try again
      </button>
    </div>
  );
}
