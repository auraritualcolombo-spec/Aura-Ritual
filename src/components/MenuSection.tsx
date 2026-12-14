import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { BOOKING_URL, SERVICE_MENU } from '../data/salonData';
import { useReveal } from '../hooks/useReveal';

interface MenuSectionProps {
  selectedServices: string[];
  onToggleService: (serviceKey: string) => void;
  onOpenRitual: () => void;
}

type AudienceFilter = 'All' | 'Women' | 'Men';

export function MenuSection({
  selectedServices,
  onToggleService,
  onOpenRitual,
}: MenuSectionProps) {
  const { ref, visible } = useReveal();
  const [audience, setAudience] = useState<AudienceFilter>('All');
  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [query, setQuery] = useState('');

  const availableCategories = useMemo(() => {
    return SERVICE_MENU.filter(
      (cat) => audience === 'All' || cat.group === audience
    );
  }, [audience]);

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return availableCategories
      .filter((cat) => activeCategoryId === 'all' || cat.id === activeCategoryId)
      .map((cat) => {
        if (!q) return cat;
        const matchingSections = cat.sections
          .map((sec) => ({
            ...sec,
            items: sec.items.filter(
              (item) =>
                item.toLowerCase().includes(q) ||
                sec.name.toLowerCase().includes(q) ||
                cat.title.toLowerCase().includes(q)
            ),
          }))
          .filter((sec) => sec.items.length > 0);
        return { ...cat, sections: matchingSections };
      })
      .filter((cat) => cat.sections.length > 0);
  }, [availableCategories, activeCategoryId, query]);

  const handleAudienceChange = (next: AudienceFilter) => {
    setAudience(next);
    setActiveCategoryId('all');
  };

  return (
    <section
      id="menu"
      ref={ref}
      className={`mx-auto max-w-7xl px-5 py-20 md:px-10 md:py-28 reveal ${
        visible ? 'reveal-visible' : ''
      }`}
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] uppercase tracking-[0.45em] text-primary">
            Services
          </p>
          <h2 className="mt-4 font-display text-4xl font-light md:text-6xl">
            The treatment <span className="italic">guide</span>
          </h2>
        </div>

        <p className="max-w-xs text-xs leading-relaxed text-muted-foreground">
          Select treatments below to curate your ritual list before booking your
          appointment.
        </p>
      </div>

      {/* Filter & Search Bar */}
      <div className="mt-10 flex flex-col gap-4 border-y border-border/60 py-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          {(['All', 'Women', 'Men'] as AudienceFilter[]).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => handleAudienceChange(tab)}
              className={`px-4 py-2 text-[11px] uppercase tracking-[0.25em] transition-colors cursor-pointer ${
                audience === tab
                  ? 'bg-primary text-primary-foreground'
                  : 'border border-border text-muted-foreground hover:border-primary/60 hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}

          <span className="mx-1 hidden h-4 w-px bg-border sm:inline-block" />

          <button
            type="button"
            onClick={() => setActiveCategoryId('all')}
            className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
              activeCategoryId === 'all'
                ? 'border border-primary text-primary'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            All Rituals
          </button>

          {availableCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategoryId(cat.id)}
              className={`px-3.5 py-2 text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer ${
                activeCategoryId === cat.id
                  ? 'border border-primary text-primary'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search a treatment..."
            aria-label="Search treatments"
            className="w-full border border-border bg-card/50 py-2 pr-8 pl-9 text-xs text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-2.5 -translate-y-1/2 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Menu Grid */}
      {filteredCategories.length === 0 ? (
        <div className="py-16 text-center">
          <p className="font-display text-2xl italic text-muted-foreground">
            No treatments match &ldquo;{query}&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setAudience('All');
              setActiveCategoryId('all');
            }}
            className="mt-4 border border-border px-5 py-2 text-xs uppercase tracking-[0.2em] text-primary hover:border-primary cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="mt-12 space-y-14">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="grid gap-8 border-t border-border pt-10 first:border-t-0 first:pt-2 md:grid-cols-12 md:gap-10"
            >
              <div className="md:col-span-4">
                <p className="text-[11px] uppercase tracking-[0.45em] text-gold">
                  {category.group}
                </p>
                <h3 className="mt-3 font-display text-3xl font-light md:text-5xl">
                  {category.title}
                </h3>
                {category.note && (
                  <p className="mt-5 max-w-xs text-sm italic leading-relaxed text-muted-foreground">
                    {category.note}
                  </p>
                )}
              </div>

              <div className="space-y-9 md:col-span-7 md:col-start-6">
                {category.sections.map((section) => (
                  <div key={section.name}>
                    <p className="text-[11px] uppercase tracking-[0.3em] text-primary">
                      {section.name}
                    </p>
                    <ul className="mt-4 grid gap-x-8 gap-y-0 text-sm sm:grid-cols-2">
                      {section.items.map((item) => {
                        const key = `${category.group} · ${item}`;
                        const isSelected = selectedServices.includes(key);

                        return (
                          <li key={key} className="border-b border-border/40">
                            <button
                              type="button"
                              onClick={() => onToggleService(key)}
                              className="group flex w-full items-center justify-between gap-3 py-2.5 text-left transition-colors hover:text-foreground cursor-pointer"
                            >
                              <span
                                className={
                                  isSelected
                                    ? 'text-primary'
                                    : 'text-muted-foreground group-hover:text-foreground'
                                }
                              >
                                {item}
                              </span>
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                                  isSelected
                                    ? 'border-primary bg-primary text-primary-foreground'
                                    : 'border-border/70 text-muted-foreground/60 group-hover:border-primary/70 group-hover:text-primary'
                                }`}
                                aria-hidden="true"
                              >
                                {isSelected ? (
                                  <Check className="h-3 w-3" />
                                ) : (
                                  <Plus className="h-3 w-3" />
                                )}
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    {section.note && (
                      <p className="mt-3 text-xs uppercase tracking-[0.2em] text-gold">
                        {section.note}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Menu Footer CTA */}
      <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
        {selectedServices.length > 0 && (
          <button
            type="button"
            onClick={onOpenRitual}
            className="border border-primary px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary transition-colors hover:bg-primary hover:text-primary-foreground cursor-pointer"
          >
            Review Your Ritual ({selectedServices.length})
          </button>
        )}
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noreferrer"
          className="bg-gold px-8 py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
        >
          Book a ritual
        </a>
      </div>
    </section>
  );
}
