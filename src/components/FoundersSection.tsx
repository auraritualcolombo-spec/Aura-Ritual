import { MEDIA } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

interface Founder {
  name: string;
  role: string;
  image: string;
  alt: string;
  bio: string[];
}

const FOUNDERS: Founder[] = [
  {
    name: 'Eranga Wijayasinghe',
    role: 'Founder & Managing Director',
    image: MEDIA.erangaPortrait,
    alt: 'Eranga Wijayasinghe, Founder & Managing Director of Aura Ritual',
    bio: [
      'With more than a decade of experience building ventures across local and international markets, Eranga Wijayasinghe has always been drawn to the ideas that bring people, expertise and exceptional experiences together.',
      'He founded Aura Ritual with a clear vision: to make beauty and self-care feel considered, personal and worthy of slowing down for. In Colombo, that vision comes to life through thoughtful service, genuine hospitality and a meticulous eye for detail. Mumbai is the next chapter in Aura Ritual’s growth, extending the brand’s vision across two vibrant beauty markets.',
      'Eranga’s relationships across South Indian and Bollywood entertainment circles have given him a close appreciation of the care, craft and attention to detail behind on-screen beauty. Through Aura Ritual, he brings that perspective together with curated experiences and the insight of renowned dermatologists—helping shape a beauty and wellness offering that feels both elevated and personal.',
      'For Eranga, Aura Ritual is a lasting commitment to trust, thoughtful care and the confidence that comes from feeling truly looked after.',
    ],
  },
  {
    name: 'Geeth Peter',
    role: 'Co-Founder & Styling Director',
    image: MEDIA.geethPortrait,
    alt: 'Geeth Peter, Co-Founder & Styling Director of Aura Ritual',
    bio: [
      'With 17 years of experience at some of Colombo’s leading salons, Geeth Peter has built her reputation through skill, consistency and the trust she earns with every client.',
      'Her experience also includes styling and caring for clients from the South Indian and Bollywood film industries—an opportunity that reflects the confidence placed in her expertise and her understanding of the high standards expected in the world of entertainment.',
      'At Aura Ritual, Geeth leads each consultation with care: listening closely, understanding what suits the client and recommending a look that feels both beautiful and personal. Clients return to her for the quality of her work, her honest guidance and the reassurance of knowing they are in experienced hands.',
      'For Geeth, great styling is more than a transformation. It is the beginning of a relationship built on trust—and the reason so many clients choose to return.',
    ],
  },
];

export function FoundersSection() {
  const { ref, visible } = useReveal(0.08);

  return (
    <section
      id="founders"
      ref={ref}
      className={`mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-32 reveal ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-10 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.45em] text-primary">
            Leadership
          </p>
          <h2 className="mt-4 font-display text-4xl font-light md:text-6xl">
            The people behind <span className="italic text-gold">the ritual</span>
          </h2>
        </div>
        <p className="text-[11px] uppercase tracking-[0.35em] text-muted-foreground">
          Colombo &middot; Mumbai
        </p>
      </div>

      <div className="mt-14 space-y-20 md:space-y-24">
        {FOUNDERS.map((founder, idx) => (
          <article
            key={founder.name}
            className="grid items-start gap-10 md:grid-cols-12 md:gap-12"
          >
            <div
              className={`md:col-span-5 ${
                idx % 2 === 1 ? 'md:order-2 md:col-start-8' : ''
              }`}
            >
              <div className="overflow-hidden border border-border/60 bg-card/40 p-2.5">
                <img
                  src={founder.image}
                  alt={founder.alt}
                  loading="lazy"
                  className="aspect-[4/5] w-full object-cover object-top"
                />
              </div>
            </div>

            <div
              className={`md:col-span-7 ${
                idx % 2 === 1 ? 'md:order-1 md:col-start-1' : ''
              }`}
            >
              <p className="text-[11px] uppercase tracking-[0.35em] text-primary">
                {founder.role}
              </p>
              <h3 className="mt-3 font-display text-4xl font-light md:text-5xl">
                {founder.name}
              </h3>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted-foreground">
                {founder.bio.map((paragraph, pIdx) => (
                  <p key={pIdx}>{paragraph}</p>
                ))}
              </div>

              <p className="mt-7 text-[11px] uppercase tracking-[0.35em] text-gold">
                Presence | Perfected
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
