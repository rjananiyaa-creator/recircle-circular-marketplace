import React from 'react';
import { SafeImage } from '../components/SafeImage';
import { HERO_IMAGE, ROLE_META, TYPE_ICONS, TYPE_LABELS } from '../data/seedData';
import { MaterialListing, PageRoute, UserRole } from '../types';

interface HomePageProps {
  role: UserRole;
  listings: MaterialListing[];
  metrics: {
    totalDivertedKg: number;
    totalCo2AvoidedKg: number;
    activePickupsCount: number;
    verifiedPickupsCount: number;
    availableBatchKg: number;
  };
  onRequestMaterial: (id: string) => MaterialListing | undefined;
  onNavigate: (page: PageRoute) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  role,
  listings,
  metrics,
  onRequestMaterial,
  onNavigate,
}) => {
  const roleInfo = ROLE_META[role];
  const featured = listings.slice(0, 3);

  return (
    <div className="flex flex-col gap-section">
      {/* Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between gap-gutter-lg bg-surface-container-low border border-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl">
          <div className="flex flex-col gap-gutter-md">
            <p className="text-label-md text-primary font-medium">
              Viewing as {roleInfo.label}
            </p>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-on-surface text-balance">
              Turn sorted local waste into neighborhood materials
            </h1>
            <p className="text-body-lg text-on-surface-variant max-w-2xl">
              {roleInfo.summary} Connect directly with community generators, cargo-bike haulers, and local upcycling studios.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
            <button
              type="button"
              onClick={() => onNavigate(roleInfo.primaryRoute)}
              className="px-gutter-xl py-3 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              {roleInfo.primaryActionLabel}
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate(roleInfo.primaryRoute === 'marketplace' ? 'list-waste' : 'marketplace')
              }
              className="px-gutter-xl py-3 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface text-label-lg hover:bg-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
            >
              {roleInfo.primaryRoute === 'marketplace' ? 'List waste' : 'Open marketplace'}
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl overflow-hidden border border-outline-variant min-h-[260px]">
          <SafeImage
            src={HERO_IMAGE}
            alt="Community circular materials sorting workshop"
            fallbackIcon="recycling"
            fallbackLabel="ReCircle Community Workshop"
            className="w-full h-full lg:h-full object-cover"
          />
        </div>
      </section>

      {/* 4-Column KPI Strip */}
      <section aria-label="Community circular metrics" className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="text-label-md text-on-surface-variant">Material Diverted</span>
          <span className="font-mono text-mono-lg text-primary tabular-nums">
            {metrics.totalDivertedKg} kg
          </span>
          <span className="text-label-sm text-on-surface-variant">Verified & active streams</span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="text-label-md text-on-surface-variant">CO₂e Avoided</span>
          <span className="font-mono text-mono-lg text-primary tabular-nums">
            {metrics.totalCo2AvoidedKg} kg
          </span>
          <span className="text-label-sm text-on-surface-variant">Estimated emissions saved</span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="text-label-md text-on-surface-variant">Available Stock</span>
          <span className="font-mono text-mono-lg text-primary tabular-nums">
            {metrics.availableBatchKg} kg
          </span>
          <span className="text-label-sm text-on-surface-variant">Ready for local pickup</span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-xs">
          <span className="text-label-md text-on-surface-variant">Pickups Tracked</span>
          <span className="font-mono text-mono-lg text-primary tabular-nums">
            {metrics.activePickupsCount + metrics.verifiedPickupsCount}
          </span>
          <span className="text-label-sm text-on-surface-variant">
            {metrics.activePickupsCount} active · {metrics.verifiedPickupsCount} verified
          </span>
        </div>
      </section>

      {/* Featured Local Batches */}
      <section className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
          <div>
            <h2 className="font-headline text-headline-md text-on-surface">
              Ready for Local Collection
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Freshly sorted feedstock batches within 5 km of your neighborhood hub.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="text-label-lg text-primary hover:underline self-start sm:self-auto whitespace-nowrap cursor-pointer"
          >
            View all listings →
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {featured.map((item) => (
            <article
              key={item.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg overflow-hidden flex flex-col justify-between h-full"
            >
              <div>
                <div className="relative">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    fallbackIcon={TYPE_ICONS[item.type]}
                    fallbackLabel={item.title}
                    className="w-full h-44 object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-label-sm">
                      {TYPE_LABELS[item.type]}
                    </span>
                  </div>
                </div>
                <div className="p-gutter-lg flex flex-col gap-gutter-sm">
                  <h3 className="font-headline text-title-lg text-on-surface">
                    {item.title}
                  </h3>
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
                    onClick={() => onNavigate('tracking')}
                    className="px-gutter-lg py-2.5 rounded-full bg-success-container text-on-success-container text-label-md whitespace-nowrap cursor-pointer"
                  >
                    Track →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onRequestMaterial(item.id);
                      onNavigate('tracking');
                    }}
                    className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Request
                  </button>
                )}
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* How ReCircle Works */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-tertiary">01. Sort & List</span>
          <h3 className="font-headline text-title-lg text-on-surface">
            Stage clean, single-stream batches
          </h3>
          <p className="text-body-md text-on-surface-variant">
            Generators weigh and photograph rinsed HDPE, cardboard, textiles, or e-waste with clear pickup windows.
          </p>
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-tertiary">02. Claim & Track</span>
          <h3 className="font-headline text-title-lg text-on-surface">
            Coordinate zero-friction pickups
          </h3>
          <p className="text-body-md text-on-surface-variant">
            Collectors and makers claim batches in one click and log milestones from Accepted through Verified.
          </p>
        </div>

        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-sm">
          <span className="font-mono text-mono-sm text-tertiary">03. Upcycle & Reward</span>
          <h3 className="font-headline text-title-lg text-on-surface">
            Convert diversion into shared value
          </h3>
          <p className="text-body-md text-on-surface-variant">
            Every verified kilogram updates community carbon metrics and unlocks credits for local partner perks.
          </p>
        </div>
      </section>
    </div>
  );
};
