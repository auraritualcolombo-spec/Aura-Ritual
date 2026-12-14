import { useState } from 'react';
import { FoundersSection } from './components/FoundersSection';
import { Hero } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { RitualDrawer } from './components/RitualDrawer';
import { RitualsSection } from './components/RitualsSection';
import { SpaceGallery } from './components/SpaceGallery';
import { VisitSection } from './components/VisitSection';
import { SPACE_GALLERY, type GalleryItem } from './data/salonData';

export function App() {
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  const toggleService = (serviceKey: string) => {
    setSelectedServices((prev) =>
      prev.includes(serviceKey)
        ? prev.filter((item) => item !== serviceKey)
        : [...prev, serviceKey]
    );
  };

  const activeGalleryIndex = lightboxItem
    ? SPACE_GALLERY.findIndex((g) => g.id === lightboxItem.id)
    : -1;

  const handlePrev =
    activeGalleryIndex > -1
      ? () =>
          setLightboxItem(
            SPACE_GALLERY[
              (activeGalleryIndex - 1 + SPACE_GALLERY.length) %
                SPACE_GALLERY.length
            ]
          )
      : undefined;

  const handleNext =
    activeGalleryIndex > -1
      ? () =>
          setLightboxItem(
            SPACE_GALLERY[(activeGalleryIndex + 1) % SPACE_GALLERY.length]
          )
      : undefined;

  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <Navbar
        selectedCount={selectedServices.length}
        onOpenRitual={() => setDrawerOpen(true)}
      />

      <main>
        <Hero />
        <RitualsSection />
        <MenuSection
          selectedServices={selectedServices}
          onToggleService={toggleService}
          onOpenRitual={() => setDrawerOpen(true)}
        />
        <FoundersSection />
        <SpaceGallery onSelectMedia={setLightboxItem} />
        <ReviewsSection />
        <VisitSection />
      </main>

      <footer className="border-t border-border py-8 text-center text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
        &copy; Aura Ritual &middot; Presence | Perfected
      </footer>

      <RitualDrawer
        open={drawerOpen}
        selectedServices={selectedServices}
        onClose={() => setDrawerOpen(false)}
        onRemoveService={toggleService}
        onClearAll={() => setSelectedServices([])}
      />

      <Lightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  );
}

export default App;
