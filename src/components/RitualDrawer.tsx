import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Trash2, X } from 'lucide-react';
import { BOOKING_URL } from '../data/salonData';

interface RitualDrawerProps {
  open: boolean;
  selectedServices: string[];
  onClose: () => void;
  onRemoveService: (serviceKey: string) => void;
  onClearAll: () => void;
}

export function RitualDrawer({
  open,
  selectedServices,
  onClose,
  onRemoveService,
  onClearAll,
}: RitualDrawerProps) {
  const [preferredTime, setPreferredTime] = useState('');
  const [notes, setNotes] = useState('');
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const summaryText = [
    'Aura Ritual — Selected Treatments:',
    ...selectedServices.map((s) => `• ${s}`),
    preferredTime ? `Preferred timing: ${preferredTime}` : '',
    notes ? `Notes: ${notes}` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <aside
        role="dialog"
        aria-label="Your Ritual"
        className="flex h-full w-full max-w-md flex-col justify-between border-l border-border bg-background p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-h-0 flex-1 overflow-y-auto pr-1">
          <div className="flex items-center justify-between border-b border-border pb-5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.35em] text-primary">
                Curated Visit
              </p>
              <h2 className="mt-1 font-display text-3xl font-light">
                Your Ritual
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close ritual drawer"
              className="p-1.5 text-muted-foreground transition-colors hover:text-foreground cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {selectedServices.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-2xl italic text-muted-foreground">
                No treatments selected yet.
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                Tap any treatment in the treatment guide to build your visit.
              </p>
            </div>
          ) : (
            <>
              <div className="mt-6 flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  {selectedServices.length}{' '}
                  {selectedServices.length === 1 ? 'Treatment' : 'Treatments'}
                </span>
                <button
                  type="button"
                  onClick={onClearAll}
                  className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-primary cursor-pointer"
                >
                  Clear all
                </button>
              </div>

              <ul className="mt-4 divide-y divide-border/50 border-y border-border/50">
                {selectedServices.map((service) => (
                  <li
                    key={service}
                    className="flex items-center justify-between gap-3 py-3 text-sm"
                  >
                    <span className="text-foreground">{service}</span>
                    <button
                      type="button"
                      onClick={() => onRemoveService(service)}
                      aria-label={`Remove ${service}`}
                      className="text-muted-foreground transition-colors hover:text-primary cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="ritual-time"
                    className="block text-[11px] uppercase tracking-[0.25em] text-primary"
                  >
                    Preferred Day / Time (Optional)
                  </label>
                  <input
                    id="ritual-time"
                    type="text"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    placeholder="e.g. Saturday afternoon"
                    className="mt-2 w-full border border-border bg-card/50 px-3 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ritual-notes"
                    className="block text-[11px] uppercase tracking-[0.25em] text-primary"
                  >
                    Stylist or Consultation Note (Optional)
                  </label>
                  <textarea
                    id="ritual-notes"
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Any preferences or questions..."
                    className="mt-2 w-full resize-none border border-border bg-card/50 px-3 py-2.5 text-xs text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
                  />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="mt-6 space-y-3 border-t border-border pt-5">
          {selectedServices.length > 0 && (
            <button
              type="button"
              onClick={handleCopy}
              className="flex w-full items-center justify-center gap-2 border border-border py-3 text-xs uppercase tracking-[0.22em] text-foreground transition-colors hover:border-primary hover:text-primary cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-primary" />
                  <span>Copied Ritual List</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Ritual Summary</span>
                </>
              )}
            </button>
          )}

          <a
            href={BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="flex w-full items-center justify-center gap-2 bg-gold py-4 text-xs uppercase tracking-[0.25em] text-primary-foreground transition-opacity hover:opacity-90"
          >
            <span>Proceed to Booking</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </aside>
    </div>
  );
}
