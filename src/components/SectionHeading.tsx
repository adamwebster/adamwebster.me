/** The small label and heading that open a section of a page. */
export function SectionHeading({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  /** A link beside the heading. */
  children?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2
          id={id}
          className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
        >
          {title}
        </h2>
      </div>
      {children}
    </div>
  );
}
