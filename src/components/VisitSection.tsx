import { ArrowUpRight, Instagram, Linkedin, MapPin } from 'lucide-react';
import { BOOKING_URL, MEDIA } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

const SOCIAL_LINKS = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/auraritual.colombo/',
    icon: Instagram,
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@auraritual.colombo',
    icon: null,
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/aura-ritual/',
    icon: Linkedin,
  },
] as const;

export function VisitSection() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="visit"
      ref={ref}
      className={`border-t border-border/60 px-5 py-20 md:px-10 md:py-28 reveal ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
        {/* Left: Monogram & Booking Info */}
        <div className="lg:col-span-5">
          <div className="flex items-center gap-4">
            <img
              src={MEDIA.logo}
              alt="Aura Ritual gold monogram"
              loading="lazy"
              className="h-16 w-16 border border-border/60 object-cover"
            />
            <div>
              <p className="text-[11px] uppercase tracking-[0.45em] text-primary">
                Visit
              </p>
              <h2 className="mt-1 font-display text-4xl font-light md:text-5xl">
                Your ritual awaits
              </h2>
            </div>
          </div>

          <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
            Find us on Google Maps for directions, hours and reviews — and book
            your visit.
          </p>

          <div className="mt-7 grid max-w-md gap-4 border-y border-border/60 py-5 text-xs text-muted-foreground sm:grid-cols-2">
            <div>
              <p className="uppercase tracking-[0.25em] text-primary">
                Consultations
              </p>
              <p className="mt-1.5 leading-relaxed">
                Available prior to advanced skin, lash, or colour rituals.
              </p>
            </div>
            <div>
              <p className="uppercase tracking-[0.25em] text-primary">
                Directions &amp; Hours
              </p>
              <p className="mt-1.5 leading-relaxed">
                Live opening hours &amp; reviews on Google.
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 bg-gold px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              <MapPin className="h-3.5 w-3.5" />
              <span>Find us &amp; book</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Social Pages */}
          <div className="mt-8">
            <p className="text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
              Follow Aura Ritual
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 border border-border/70 bg-card/40 px-4 py-2.5 text-[11px] uppercase tracking-[0.22em] text-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    {Icon ? (
                      <Icon className="h-3.5 w-3.5" />
                    ) : (
                      <svg
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      >
                        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.21 8.21 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.14Z" />
                      </svg>
                    )}
                    <span>{social.name}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Location Map */}
        <div className="lg:col-span-7">
          <div className="overflow-hidden border border-border/70 bg-card/40 p-2">
            <iframe
              title="Aura Ritual Location Map"
              src="https://maps.google.com/maps?q=Aura+Ritual+Colombo&t=&z=15&ie=UTF8&iwloc=&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[340px] w-full border-0 md:h-[420px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
