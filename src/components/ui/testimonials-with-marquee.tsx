import { ArrowUpRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  TestimonialCard,
  type TestimonialAuthor,
} from '@/components/ui/testimonial-card';

interface TestimonialsSectionProps {
  eyebrow?: string;
  title: string;
  description: string;
  ctaHref?: string;
  ctaLabel?: string;
  testimonials: Array<{
    author: TestimonialAuthor;
    text: string;
    href?: string;
  }>;
  className?: string;
}

export function TestimonialsSection({
  eyebrow = 'Client Notes',
  title,
  description,
  ctaHref,
  ctaLabel,
  testimonials,
  className,
}: TestimonialsSectionProps) {
  return (
    <section
      id="reviews"
      className={cn(
        'border-t border-border/60 bg-background text-foreground',
        'py-16 sm:py-24 md:py-28 px-0',
        className
      )}
    >
      <div className="mx-auto flex max-w-[1280px] flex-col items-center gap-6 text-center sm:gap-12">
        <div className="flex flex-col items-center gap-4 px-5 sm:gap-5">
          <p className="text-[11px] uppercase tracking-[0.45em] text-primary">
            {eyebrow}
          </p>
          <h2 className="max-w-[720px] font-display text-4xl font-light leading-tight sm:text-5xl md:text-6xl">
            {title}
          </h2>
          <p className="max-w-[560px] text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description}
          </p>
          {ctaHref && ctaLabel && (
            <a
              href={ctaHref}
              target="_blank"
              rel="noreferrer"
              className="mt-1 inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.28em] text-primary transition-opacity hover:opacity-80"
            >
              <span>{ctaLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden">
          <div className="group flex flex-row overflow-hidden p-2 [--duration:40s] [--gap:1.25rem] [gap:var(--gap)]">
            <div className="flex shrink-0 flex-row justify-around [gap:var(--gap)] animate-marquee group-hover:[animation-play-state:paused]">
              {[...Array(4)].map((_, setIndex) =>
                testimonials.map((testimonial, i) => (
                  <TestimonialCard
                    key={`${setIndex}-${i}`}
                    {...testimonial}
                  />
                ))
              )}
            </div>
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-1/5 bg-gradient-to-r from-background to-transparent sm:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-1/5 bg-gradient-to-l from-background to-transparent sm:block" />
        </div>
      </div>
    </section>
  );
}
