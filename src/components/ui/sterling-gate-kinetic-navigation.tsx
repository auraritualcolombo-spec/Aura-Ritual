import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { CustomEase } from 'gsap/CustomEase';
import { ShoppingBag } from 'lucide-react';
import { BOOKING_URL, MEDIA } from '@/data/salonData';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(CustomEase);
}

export interface KineticNavLink {
  href: string;
  label: string;
  shape: string;
}

const DEFAULT_LINKS: KineticNavLink[] = [
  { href: '#rituals', label: 'Rituals', shape: '1' },
  { href: '#menu', label: 'Treatments', shape: '2' },
  { href: '#founders', label: 'Founders', shape: '3' },
  { href: '#space', label: 'The Space', shape: '4' },
  { href: '#reviews', label: 'Reviews', shape: '5' },
  { href: '#visit', label: 'Visit', shape: '1' },
];

interface KineticNavigationProps {
  links?: KineticNavLink[];
  selectedCount?: number;
  onOpenRitual?: () => void;
}

export function Component({
  links = DEFAULT_LINKS,
  selectedCount = 0,
  onOpenRitual,
}: KineticNavigationProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Hover shape animations
  useEffect(() => {
    if (!containerRef.current) return;

    try {
      if (!gsap.parseEase('main')) {
        CustomEase.create('main', '0.65, 0.01, 0.05, 0.99');
        gsap.defaults({ ease: 'main', duration: 0.7 });
      }
    } catch {
      gsap.defaults({ ease: 'power2.out', duration: 0.7 });
    }

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const root = containerRef.current;
      if (!root) return;

      const menuItems = root.querySelectorAll('.menu-list-item[data-shape]');
      const shapesContainer = root.querySelector('.ambient-background-shapes');

      menuItems.forEach((item) => {
        const shapeIndex = item.getAttribute('data-shape');
        const shape = shapesContainer?.querySelector(`.bg-shape-${shapeIndex}`);
        if (!shape) return;

        const shapeEls = shape.querySelectorAll('.shape-element');

        const onEnter = () => {
          shapesContainer
            ?.querySelectorAll('.bg-shape')
            .forEach((s) => s.classList.remove('active'));
          shape.classList.add('active');

          gsap.fromTo(
            shapeEls,
            { scale: 0.5, opacity: 0, rotation: -10 },
            {
              scale: 1,
              opacity: 1,
              rotation: 0,
              duration: 0.6,
              stagger: 0.08,
              ease: 'back.out(1.7)',
              overwrite: 'auto',
            }
          );
        };

        const onLeave = () => {
          gsap.to(shapeEls, {
            scale: 0.8,
            opacity: 0,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => shape.classList.remove('active'),
            overwrite: 'auto',
          });
        };

        item.addEventListener('mouseenter', onEnter);
        item.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          item.removeEventListener('mouseenter', onEnter);
          item.removeEventListener('mouseleave', onLeave);
        });
      });
    }, containerRef);

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, []);

  // Open / Close timeline
  useEffect(() => {
    if (!containerRef.current) return;

    const ctx = gsap.context(() => {
      const root = containerRef.current;
      if (!root) return;

      const navWrap = root.querySelector('.nav-overlay-wrapper');
      const menu = root.querySelector('.menu-content');
      const overlay = root.querySelector('.overlay');
      const bgPanels = root.querySelectorAll('.backdrop-layer');
      const menuLinks = root.querySelectorAll('.nav-link');
      const fadeTargets = root.querySelectorAll('[data-menu-fade]');
      const menuButton = root.querySelector('.nav-close-btn');
      const menuButtonTexts = menuButton?.querySelectorAll('p');
      const menuButtonIcon = menuButton?.querySelector('.menu-button-icon');

      const tl = gsap.timeline();

      if (isMenuOpen) {
        if (navWrap) navWrap.setAttribute('data-nav', 'open');

        tl.set(navWrap, { display: 'block' })
          .set(menu, { xPercent: 0 }, '<');

        if (menuButtonTexts) {
          tl.fromTo(
            menuButtonTexts,
            { yPercent: 0 },
            { yPercent: -100, stagger: 0.15 },
            '<'
          );
        }
        if (menuButtonIcon) {
          tl.fromTo(menuButtonIcon, { rotate: 0 }, { rotate: 315 }, '<');
        }

        tl.fromTo(overlay, { autoAlpha: 0 }, { autoAlpha: 1 }, '<')
          .fromTo(
            bgPanels,
            { xPercent: 101 },
            { xPercent: 0, stagger: 0.1, duration: 0.55 },
            '<'
          )
          .fromTo(
            menuLinks,
            { yPercent: 140, rotate: 6 },
            { yPercent: 0, rotate: 0, stagger: 0.05 },
            '<+=0.3'
          );

        if (fadeTargets.length) {
          tl.fromTo(
            fadeTargets,
            { autoAlpha: 0, yPercent: 40 },
            {
              autoAlpha: 1,
              yPercent: 0,
              stagger: 0.04,
              clearProps: 'all',
            },
            '<+=0.15'
          );
        }
      } else {
        if (navWrap) navWrap.setAttribute('data-nav', 'closed');

        tl.to(overlay, { autoAlpha: 0 })
          .to(menu, { xPercent: 120 }, '<');

        if (menuButtonTexts) {
          tl.to(menuButtonTexts, { yPercent: 0 }, '<');
        }
        if (menuButtonIcon) {
          tl.to(menuButtonIcon, { rotate: 0 }, '<');
        }

        tl.set(navWrap, { display: 'none' });
      }
    }, containerRef);

    return () => ctx.revert();
  }, [isMenuOpen]);

  // Escape key close
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isMenuOpen]);

  const toggleMenu = () => setIsMenuOpen((prev) => !prev);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <div ref={containerRef}>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-border/60 bg-background/92 backdrop-blur-md'
            : 'bg-gradient-to-b from-background/80 to-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 md:px-10">
          <a href="#top" className="group flex min-w-0 items-center gap-3">
            <img
              src={MEDIA.logo}
              alt="Aura Ritual logo"
              className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-primary/35 transition-transform duration-300 group-hover:scale-105"
            />
            <span className="truncate font-display text-lg tracking-[0.3em] text-foreground">
              AURA RITUAL
            </span>
          </a>

          <div className="flex items-center gap-3">
            {selectedCount > 0 && onOpenRitual && (
              <button
                type="button"
                onClick={onOpenRitual}
                className="inline-flex items-center gap-2 border border-primary/50 bg-primary/10 px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
                aria-label={`View your selected ritual (${selectedCount} treatments)`}
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Ritual</span>
                <span>({selectedCount})</span>
              </button>
            )}

            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              className="hidden shrink-0 border border-primary bg-transparent px-5 py-2 text-[11px] uppercase tracking-[0.25em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
            >
              Book
            </a>

            <button
              type="button"
              onClick={toggleMenu}
              className="nav-close-btn relative z-[70]"
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
            >
              <div className="menu-button-text">
                <p className="p-large">Menu</p>
                <p className="p-large">Close</p>
              </div>
              <div className="icon-wrap">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="100%"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="menu-button-icon"
                >
                  <path
                    d="M7.33333 16L7.33333 0L8.66667 0L8.66667 16L7.33333 16Z"
                    fill="currentColor"
                  />
                  <path
                    d="M16 8.66667L0 8.66667L0 7.33333L16 7.33333L16 8.66667Z"
                    fill="currentColor"
                  />
                </svg>
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* GSAP Kinetic Fullscreen Navigation Overlay */}
      <div data-nav="closed" className="nav-overlay-wrapper">
        <div className="overlay" onClick={closeMenu} />
        <nav className="menu-content" aria-label="Kinetic navigation menu">
          <div className="menu-bg">
            <div className="backdrop-layer first" />
            <div className="backdrop-layer second" />
            <div className="backdrop-layer" />

            {/* Ambient Gold & Emerald Botanical Shapes */}
            <div className="ambient-background-shapes">
              <svg className="bg-shape bg-shape-1" viewBox="0 0 400 400" fill="none">
                <circle className="shape-element" cx="90" cy="110" r="45" fill="oklch(76% 0.11 78 / 0.14)" />
                <circle className="shape-element" cx="310" cy="90" r="65" fill="oklch(55% 0.09 55 / 0.14)" />
                <circle className="shape-element" cx="220" cy="300" r="85" fill="oklch(76% 0.11 78 / 0.09)" />
              </svg>

              <svg className="bg-shape bg-shape-2" viewBox="0 0 400 400" fill="none">
                <path
                  className="shape-element"
                  d="M0 180 Q100 90, 200 180 T 400 180"
                  stroke="oklch(76% 0.11 78 / 0.16)"
                  strokeWidth="48"
                  fill="none"
                />
                <path
                  className="shape-element"
                  d="M0 270 Q100 180, 200 270 T 400 270"
                  stroke="oklch(55% 0.09 55 / 0.14)"
                  strokeWidth="32"
                  fill="none"
                />
              </svg>

              <svg className="bg-shape bg-shape-3" viewBox="0 0 400 400" fill="none">
                <circle className="shape-element" cx="80" cy="80" r="8" fill="oklch(76% 0.11 78 / 0.28)" />
                <circle className="shape-element" cx="180" cy="80" r="8" fill="oklch(76% 0.11 78 / 0.22)" />
                <circle className="shape-element" cx="280" cy="80" r="8" fill="oklch(76% 0.11 78 / 0.28)" />
                <circle className="shape-element" cx="130" cy="180" r="12" fill="oklch(55% 0.09 55 / 0.25)" />
                <circle className="shape-element" cx="230" cy="180" r="12" fill="oklch(76% 0.11 78 / 0.22)" />
                <circle className="shape-element" cx="330" cy="180" r="12" fill="oklch(55% 0.09 55 / 0.25)" />
                <circle className="shape-element" cx="180" cy="290" r="10" fill="oklch(76% 0.11 78 / 0.22)" />
                <circle className="shape-element" cx="280" cy="290" r="10" fill="oklch(55% 0.09 55 / 0.22)" />
              </svg>

              <svg className="bg-shape bg-shape-4" viewBox="0 0 400 400" fill="none">
                <path
                  className="shape-element"
                  d="M100 100 Q150 50, 200 100 Q250 150, 200 200 Q150 250, 100 200 Q50 150, 100 100"
                  fill="oklch(76% 0.11 78 / 0.12)"
                />
                <path
                  className="shape-element"
                  d="M240 200 Q290 150, 340 200 Q390 250, 340 300 Q290 350, 240 300 Q190 250, 240 200"
                  fill="oklch(55% 0.09 55 / 0.12)"
                />
              </svg>

              <svg className="bg-shape bg-shape-5" viewBox="0 0 400 400" fill="none">
                <line className="shape-element" x1="0" y1="100" x2="300" y2="400" stroke="oklch(76% 0.11 78 / 0.14)" strokeWidth="26" />
                <line className="shape-element" x1="110" y1="0" x2="400" y2="290" stroke="oklch(55% 0.09 55 / 0.12)" strokeWidth="20" />
              </svg>
            </div>
          </div>

          <div className="menu-content-wrapper my-auto">
            <p
              data-menu-fade
              className="mb-6 text-[11px] uppercase tracking-[0.45em] text-primary"
            >
              Presence | Perfected
            </p>
            <ul className="menu-list">
              {links.map((link, idx) => (
                <li
                  key={link.href}
                  className="menu-list-item"
                  data-shape={link.shape}
                >
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="nav-link group"
                  >
                    <span className="font-display text-sm text-primary/70">
                      0{idx + 1}
                    </span>
                    <span className="nav-link-text">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div
            data-menu-fade
            className="relative z-[2] flex flex-wrap items-center justify-between gap-4 border-t border-border/50 pt-6"
          >
            <span className="text-[11px] uppercase tracking-[0.3em] text-muted-foreground">
              Colombo &middot; Mumbai
            </span>
            <a
              href={BOOKING_URL}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="bg-gold px-6 py-3 text-[11px] uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
            >
              Book a ritual
            </a>
          </div>
        </nav>
      </div>
    </div>
  );
}

export default Component;
