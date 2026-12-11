import React, { useMemo, useState } from 'react';
import { SafeImage } from '../components/SafeImage';
import { CO2_FACTORS, TYPE_ICONS, TYPE_LABELS } from '../data/seedData';
import { MaterialListing, MaterialType, PageRoute } from '../types';

interface MarketplacePageProps {
  listings: MaterialListing[];
  onRequestMaterial: (id: string) => MaterialListing | undefined;
  onNavigate: (page: PageRoute) => void;
}

const FILTER_TYPES: { id: 'all' | MaterialType; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'plastic', label: 'Plastic' },
  { id: 'paper', label: 'Paper' },
  { id: 'ewaste', label: 'E-waste' },
  { id: 'metal', label: 'Metal' },
  { id: 'organic', label: 'Organic' },
  { id: 'textile', label: 'Textile' },
];

export const MarketplacePage: React.FC<MarketplacePageProps> = ({
  listings,
  onRequestMaterial,
  onNavigate,
}) => {
  const [activeType, setActiveType] = useState<'all' | MaterialType>('all');
  const [activeQty, setActiveQty] = useState<'all' | 'small' | 'medium' | 'large'>('all');
  const [activeDist, setActiveDist] = useState<'all' | '3' | '5' | '10'>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [selectedListing, setSelectedListing] = useState<MaterialListing | null>(null);

  const filtered = useMemo(() => {
    return listings.filter((item) => {
      if (activeType !== 'all' && item.type !== activeType) return false;
      if (activeQty === 'small' && item.qty >= 25) return false;
      if (activeQty === 'medium' && (item.qty < 25 || item.qty > 50)) return false;
      if (activeQty === 'large' && item.qty <= 50) return false;
      if (activeDist !== 'all' && item.distance > parseFloat(activeDist)) return false;
      return true;
    });
  }, [listings, activeType, activeQty, activeDist]);

  const handleRequest = (item: MaterialListing) => {
    const requested = onRequestMaterial(item.id);
    if (!requested) return;
    setToastMessage(
      `Requested "${requested.title}" (${requested.qty} kg). Pickup status updated to Accepted.`
    );
    if (selectedListing?.id === item.id) {
      setSelectedListing({ ...item, requested: true });
    }
  };

  const resetFilters = () => {
    setActiveType('all');
    setActiveQty('all');
    setActiveDist('all');
  };

  return (
    <div className="flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Material Marketplace
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            Claim sorted local materials for recycling or upcycling.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('list-waste')}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors duration-state-change self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>List waste</span>
        </button>
      </div>

      {/* Filter Bar */}
      <section
        aria-label="Material filters"
        className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-md md:p-gutter-lg mb-gutter-xl flex flex-col gap-gutter-md"
      >
        <div className="flex flex-wrap items-center gap-gutter-sm">
          {FILTER_TYPES.map((t) => {
            const isActive = activeType === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveType(t.id)}
                className={
                  isActive
                    ? 'px-4 py-2 rounded-full bg-primary text-on-primary text-label-md transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                    : 'px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface text-label-md hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer'
                }
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-center pt-gutter-xs border-t border-outline-variant">
          <label className="flex items-center justify-between gap-gutter-sm bg-surface-container-lowest border border-outline-variant rounded-md px-3 py-2">
            <span className="text-label-sm text-on-surface-variant whitespace-nowrap">
              Quantity
            </span>
            <select
              aria-label="Filter by quantity"
              value={activeQty}
              onChange={(e) =>
                setActiveQty(e.target.value as 'all' | 'small' | 'medium' | 'large')
              }
              className="bg-transparent border-0 py-0 text-label-md text-on-surface focus:outline-none focus:ring-0 cursor-pointer"
            >
              <option value="all">Any weight</option>
              <option value="small">Under 25 kg</option>
              <option value="medium">25 – 50 kg</option>
              <option value="large">50+ kg</option>
            </select>
          </label>

          <label className="flex items-center justify-between gap-gutter-sm bg-surface-container-lowest border border-outline-variant rounded-md px-3 py-2">
            <span className="text-label-sm text-on-surface-variant whitespace-nowrap">
              Distance
            </span>
            <select
              aria-label="Filter by distance"
              value={activeDist}
              onChange={(e) =>
                setActiveDist(e.target.value as 'all' | '3' | '5' | '10')
              }
              className="bg-transparent border-0 py-0 text-label-md text-on-surface focus:outline-none focus:ring-0 cursor-pointer"
            >
              <option value="all">Any distance</option>
              <option value="3">Within 3 km</option>
              <option value="5">Within 5 km</option>
              <option value="10">Within 10 km</option>
            </select>
          </label>

          <p className="text-label-md text-on-surface-variant sm:text-right font-mono tabular-nums">
            Showing {filtered.length} material{filtered.length === 1 ? '' : 's'}
          </p>
        </div>
      </section>

      {/* Toast Feedback */}
      {toastMessage && (
        <div
          role="status"
          className="mb-gutter-lg rounded-lg bg-primary-container text-on-primary-container border border-outline-variant px-gutter-lg py-3 flex items-center justify-between gap-gutter-md"
        >
          <span className="text-body-md font-medium">{toastMessage}</span>
          <button
            type="button"
            onClick={() => onNavigate('tracking')}
            className="text-label-md underline whitespace-nowrap shrink-0 cursor-pointer"
          >
            Track pickup →
          </button>
        </div>
      )}

      {/* Listings Grid */}
      {filtered.length === 0 ? (
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-headline-lg text-on-surface-variant"
            aria-hidden="true"
          >
            search_off
          </span>
          <p className="font-headline text-title-lg text-on-surface">
            No materials match these filters
          </p>
          <p className="text-body-md text-on-surface-variant">
            Try widening your distance or selecting All categories.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-2 px-gutter-lg py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-success transition-colors duration-state-change cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full transition-transform duration-state-change hover:-translate-y-0.5"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setSelectedListing(item)}
                  className="relative w-full text-left block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    fallbackIcon={TYPE_ICONS[item.type]}
                    fallbackLabel={item.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute top-3 left-3 flex items-center gap-1.5">
                    {item.isNew ? (
                      <span className="px-2.5 py-1 rounded-full bg-tertiary-container text-on-tertiary-container text-label-sm">
                        Just listed
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">
                        {TYPE_LABELS[item.type]}
                      </span>
                    )}
                  </div>
                </button>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <button
                    type="button"
                    onClick={() => setSelectedListing(item)}
                    className="text-left cursor-pointer"
                  >
                    <h2 className="font-headline text-title-lg text-on-surface hover:text-primary transition-colors">
                      {item.title}
                    </h2>
                  </button>
                  <p className="text-label-md text-on-surface-variant flex items-center gap-1.5">
                    <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
                      location_on
                    </span>
                    <span>
                      {item.location} · {item.distance} km
                    </span>
                  </p>
                  <p className="text-body-md text-on-surface-variant">{item.notes}</p>
                </div>
              </div>

              <footer className="px-gutter-lg py-gutter-md bg-surface-container-low border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                <div>
                  <span className="font-mono text-mono-md text-primary tabular-nums block">
                    {item.qty} kg
                  </span>
                  <span className="text-label-sm text-on-surface-variant">
                    {item.pickupTime}
                  </span>
                </div>
                {item.requested ? (
                  <button
                    type="button"
                    disabled
                    className="px-gutter-lg py-2.5 rounded-full bg-success-container text-on-success-container text-label-lg cursor-default whitespace-nowrap shrink-0"
                  >
                    Requested ✓
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleRequest(item)}
                    className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors duration-state-change whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Request
                  </button>
                )}
              </footer>
            </article>
          ))}
        </section>
      )}

      {/* Material Detail Modal */}
      {selectedListing && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="listing-modal-title"
          className="fixed inset-0 z-50 bg-on-surface/45 flex items-center justify-center p-gutter-md"
          onClick={() => setSelectedListing(null)}
        >
          <div
            className="bg-surface-container-lowest border border-outline-variant rounded-xl max-w-lg w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative">
              <SafeImage
                src={selectedListing.image}
                alt={selectedListing.title}
                fallbackIcon={TYPE_ICONS[selectedListing.type]}
                fallbackLabel={selectedListing.title}
                className="w-full h-56 object-cover"
              />
              <button
                type="button"
                aria-label="Close material details"
                onClick={() => setSelectedListing(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-surface-container-lowest/95 border border-outline-variant text-on-surface flex items-center justify-center hover:bg-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
            <div className="p-gutter-lg flex flex-col gap-gutter-md">
              <div>
                <p className="text-label-sm text-secondary mb-1">
                  {TYPE_LABELS[selectedListing.type]} · {selectedListing.distance} km away
                </p>
                <h2
                  id="listing-modal-title"
                  className="font-headline text-headline-md text-on-surface"
                >
                  {selectedListing.title}
                </h2>
              </div>

              <p className="text-body-md text-on-surface-variant">{selectedListing.notes}</p>

              <div className="grid grid-cols-2 gap-gutter-md bg-surface-container-low border border-outline-variant rounded-md p-gutter-md">
                <div>
                  <span className="text-label-sm text-on-surface-variant block">
                    Batch Weight
                  </span>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {selectedListing.qty} kg
                  </span>
                </div>
                <div>
                  <span className="text-label-sm text-on-surface-variant block">
                    Est. CO₂e Avoided
                  </span>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {Math.round(selectedListing.qty * CO2_FACTORS[selectedListing.type])} kg
                  </span>
                </div>
                <div className="col-span-2 pt-2 border-t border-outline-variant">
                  <span className="text-label-sm text-on-surface-variant block">
                    Pickup Location & Window
                  </span>
                  <span className="text-body-md text-on-surface font-medium">
                    {selectedListing.location} · {selectedListing.pickupTime}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-end gap-gutter-sm pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedListing(null)}
                  className="px-gutter-lg py-2.5 rounded-full border border-outline-variant text-on-surface text-label-md hover:bg-surface-container cursor-pointer"
                >
                  Close
                </button>
                {selectedListing.requested ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedListing(null);
                      onNavigate('tracking');
                    }}
                    className="px-gutter-lg py-2.5 rounded-full bg-success-container text-on-success-container text-label-lg cursor-pointer"
                  >
                    View in Tracking →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleRequest(selectedListing)}
                    className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors cursor-pointer"
                  >
                    Claim Batch
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
