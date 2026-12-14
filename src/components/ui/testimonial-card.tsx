import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

export interface TestimonialAuthor {
  name: string;
  handle: string;
  avatar?: string;
}

export interface TestimonialCardProps {
  author: TestimonialAuthor;
  text: string;
  href?: string;
  className?: string;
}

function getInitials(name: string): string {
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function TestimonialCard({
  author,
  text,
  href,
  className,
}: TestimonialCardProps) {
  const Card = href ? 'a' : 'div';

  return (
    <Card
      {...(href ? { href, target: '_blank', rel: 'noreferrer' } : {})}
      className={cn(
        'flex flex-col justify-between border border-border/60 border-t-primary/40',
        'bg-gradient-to-b from-card/85 to-card/30',
        'p-5 text-start sm:p-6',
        'hover:border-primary/60 hover:from-card hover:to-card/50',
        'w-[300px] shrink-0 sm:w-[340px]',
        'transition-colors duration-300',
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Avatar className="h-11 w-11 border border-primary/35">
              {author.avatar && (
                <AvatarImage src={author.avatar} alt={author.name} />
              )}
              <AvatarFallback>{getInitials(author.name)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col items-start">
              <h3 className="font-display text-lg font-medium leading-tight text-foreground">
                {author.name}
              </h3>
              <p className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                {author.handle}
              </p>
            </div>
          </div>

          <div
            className="flex items-center gap-0.5 text-primary"
            aria-label="5 out of 5 stars"
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-primary text-primary" />
            ))}
          </div>
        </div>

        <p className="mt-4 font-display text-lg italic leading-relaxed text-foreground/90">
          &ldquo;{text}&rdquo;
        </p>
      </div>
    </Card>
  );
}
