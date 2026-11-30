import Image from 'next/image';

/** The photograph and heading at the top of an inner page. */
export function PageBanner({
  eyebrow,
  title,
  position,
  children,
}: {
  eyebrow: string;
  title: string;
  /** Which part of the photograph to show. */
  position: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="band relative isolate overflow-hidden px-6 py-20 text-center md:py-24">
      <Image
        src="/demos/restaurant/dining-room.jpg"
        alt=""
        fill
        preload
        sizes="100vw"
        className="-z-20 object-cover"
        style={{ objectPosition: position }}
      />
      {/* Darkens the photograph enough to read the text on top of it. */}
      <div className="absolute inset-0 -z-10 bg-[#1f0b15]/80" />
      <p className="eyebrow rise">{eyebrow}</p>
      <h1 className="display rise mt-3 text-5xl md:text-6xl">{title}</h1>
      {children && (
        <p className="rise mx-auto mt-4 max-w-md text-muted">{children}</p>
      )}
    </div>
  );
}
