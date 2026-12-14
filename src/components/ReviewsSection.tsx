import { TestimonialsSection } from '@/components/ui/testimonials-with-marquee';
import { BOOKING_URL, CLIENT_REVIEWS } from '@/data/salonData';

export function ReviewsSection() {
  const testimonials = CLIENT_REVIEWS.map((review) => ({
    author: {
      name: review.author,
      handle: review.badge
        ? `${review.badge} · ${review.timeAgo}`
        : `Google · ${review.timeAgo}`,
    },
    text: review.quote,
    href: BOOKING_URL,
  }));

  return (
    <TestimonialsSection
      eyebrow="Client Notes"
      title="Words from our guests"
      description="Reflections shared by guests who have experienced Aura Ritual in Colombo."
      ctaHref={BOOKING_URL}
      ctaLabel="Read reviews on Google"
      testimonials={testimonials}
    />
  );
}
