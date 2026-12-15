import { BOOKING_URL, MEDIA } from '../data/salonData';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[620px] h-[92svh] items-end overflow-hidden bg-black"
    >
      <video
        src={MEDIA.heroVideo}
        poster={MEDIA.stylingStations}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Aura Ritual Colombo atmosphere"
        className="absolute inset-0 h-full w-full object-cover object-center transform-gpu contrast-[1.06] saturate-[1.08] brightness-[1.04]"
      />
      {/* Bottom-focused gradient so the upper/center video stays crystal clear */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-background via-background/65 to-transparent" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background/60 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 pb-14 md:px-10 md:pb-20">
        <p className="text-[11px] uppercase tracking-[0.45em] text-primary">
          Presence | Perfected
        </p>

        <h1 className="mt-5 font-display text-6xl font-light leading-[0.94] tracking-[-0.01em] sm:text-7xl md:text-[8.5rem]">
          Aura Ritual
        </h1>

        <div className="mt-7 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md font-display text-2xl italic text-gold md:text-3xl">
            Let go. Let your aura linger.
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-gold px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book a ritual
            </a>

            <a
              href="#rituals"
              className="inline-flex items-center justify-center border border-foreground/35 bg-transparent px-7 py-4 text-xs uppercase tracking-[0.25em] text-foreground transition-colors hover:border-foreground/70 hover:bg-foreground/10"
            >
              Explore
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
