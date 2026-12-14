import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../data/salonData';

interface LightboxProps {
  item: GalleryItem | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
}

export function Lightbox({ item, onClose, onPrev, onNext }: LightboxProps) {
  useEffect(() => {
    if (!item) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && onPrev) onPrev();
      if (e.key === 'ArrowRight' && onNext) onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [item, onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm md:p-10"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close viewer"
        className="absolute top-5 right-5 z-10 flex h-10 w-10 items-center justify-center border border-border/60 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>

      {onPrev && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onPrev();
          }}
          aria-label="Previous item"
          className="absolute left-4 z-10 hidden h-11 w-11 items-center justify-center border border-border/60 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary md:flex cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      )}

      {onNext && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          aria-label="Next item"
          className="absolute right-4 z-10 hidden h-11 w-11 items-center justify-center border border-border/60 bg-background/80 text-foreground transition-colors hover:border-primary hover:text-primary md:flex cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      <div
        className="relative max-h-[85vh] w-full max-w-5xl"
        onClick={(e) => e.stopPropagation()}
      >
        {item.type === 'video' ? (
          <video
            src={item.src}
            controls
            autoPlay
            playsInline
            className="max-h-[78vh] w-full border border-border bg-black object-contain"
          />
        ) : (
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[78vh] w-full border border-border bg-black object-contain"
          />
        )}
        <p className="mt-3 text-center font-display text-lg italic text-foreground/85">
          {item.caption}
        </p>
      </div>
    </div>
  );
}
