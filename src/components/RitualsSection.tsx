import { RITUAL_PILLARS } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

export function RitualsSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="rituals"
      ref={ref}
      className={`mx-auto max-w-7xl px-5 pt-16 pb-20 md:px-10 md:pt-24 md:pb-28 reveal ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.45em] text-primary">
            Our Rituals
          </p>
          <h2 className="mt-5 font-display text-4xl font-light leading-tight md:text-6xl">
            Crafted for every version of you
          </h2>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
            A sanctuary of deep greens, warm wood and golden light — where hair,
            nails and beauty become a ritual of calm.
          </p>
        </div>

        <div className="md:col-span-7 md:col-start-6">
          {RITUAL_PILLARS.map((pillar) => (
            <div
              key={pillar.no}
              className="group grid grid-cols-[auto_minmax(0,1fr)] gap-6 border-t border-border py-10 transition-colors hover:border-primary/60 md:gap-10"
            >
              <span className="font-display text-xl text-gold transition-transform duration-300 group-hover:translate-x-0.5">
                {pillar.no}
              </span>
              <div className="min-w-0">
                <h3 className="font-display text-3xl font-normal md:text-4xl">
                  {pillar.title}
                </h3>
                <ul className="mt-5 grid gap-x-8 gap-y-2 text-sm text-muted-foreground sm:grid-cols-2">
                  {pillar.items.map((item) => (
                    <li key={item} className="flex items-center gap-2.5">
                      <span className="h-1 w-1 rounded-full bg-primary/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
