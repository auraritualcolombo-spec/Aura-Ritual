import { Expand } from 'lucide-react';
import { SPACE_GALLERY, type GalleryItem } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

interface SpaceGalleryProps {
  onSelectMedia: (item: GalleryItem) => void;
}

export function SpaceGallery({ onSelectMedia }: SpaceGalleryProps) {
  const { ref, visible } = useReveal();
  const [tour2, auraWall, polishWall, tour1, heroHighlight] = SPACE_GALLERY;

  return (
    <section
      id="space"
      ref={ref}
      className={`bg-cream py-20 text-cream-foreground md:py-32 reveal ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-7xl px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <h2 className="font-display text-4xl font-light md:text-6xl">
            Step into the
            <br />
            <span className="italic">jungle of calm</span>
          </h2>
          <p className="text-[11px] uppercase tracking-[0.45em] text-accent">
            Highlights &middot; The Space
          </p>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-12 md:grid-rows-[repeat(4,10rem)] md:gap-4">
          {/* Salon Tour 2 */}
          <button
            type="button"
            onClick={() => onSelectMedia(tour2)}
            className="group relative col-span-2 aspect-[4/5] w-full overflow-hidden text-left md:col-span-4 md:row-span-4 md:aspect-auto md:h-full cursor-pointer"
            aria-label={`View ${tour2.caption}`}
          >
            <video
              src={tour2.src}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              autoPlay={visible}
              muted
              loop
              playsInline
              preload="none"
            />
            <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-background/70 text-foreground opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Aura Wall */}
          <button
            type="button"
            onClick={() => onSelectMedia(auraWall)}
            className="group relative col-span-2 aspect-[16/10] w-full overflow-hidden text-left md:col-span-5 md:row-span-2 md:aspect-auto md:h-full cursor-pointer"
            aria-label={`View ${auraWall.caption}`}
          >
            <img
              src={auraWall.src}
              alt={auraWall.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-background/70 text-foreground opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Hero Reel Highlight */}
          <button
            type="button"
            onClick={() => onSelectMedia(heroHighlight)}
            className="group relative col-span-2 aspect-[9/16] w-full overflow-hidden bg-black text-left md:col-span-3 md:row-span-4 md:aspect-auto md:h-full cursor-pointer"
            aria-label={`View ${heroHighlight.caption}`}
          >
            <video
              src={heroHighlight.src}
              poster="/media/styling_stations.jpeg"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              autoPlay={visible}
              muted
              loop
              playsInline
              preload="none"
            />
            <span className="absolute left-3 bottom-3 bg-background/80 px-2.5 py-1 text-[10px] uppercase tracking-[0.22em] text-primary backdrop-blur-xs">
              Highlight
            </span>
            <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-background/70 text-foreground opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Polish Wall */}
          <button
            type="button"
            onClick={() => onSelectMedia(polishWall)}
            className="group relative aspect-square w-full overflow-hidden text-left md:col-span-2 md:row-span-2 md:aspect-auto md:h-full cursor-pointer"
            aria-label={`View ${polishWall.caption}`}
          >
            <img
              src={polishWall.src}
              alt={polishWall.alt}
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
            <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-background/70 text-foreground opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* Salon Tour 1 */}
          <button
            type="button"
            onClick={() => onSelectMedia(tour1)}
            className="group relative aspect-square w-full overflow-hidden text-left md:col-span-3 md:row-span-2 md:aspect-auto md:h-full cursor-pointer"
            aria-label={`View ${tour1.caption}`}
          >
            <video
              src={tour1.src}
              className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              autoPlay={visible}
              muted
              loop
              playsInline
              preload="none"
            />
            <span className="absolute right-3 bottom-3 flex h-8 w-8 items-center justify-center bg-background/70 text-foreground opacity-0 backdrop-blur-xs transition-opacity group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        <p className="mx-auto mt-20 max-w-3xl text-center font-display text-3xl italic leading-snug md:text-4xl">
          &ldquo;More than a salon — a ritual of presence, where every detail is
          perfected.&rdquo;
        </p>
      </div>
    </section>
  );
}
