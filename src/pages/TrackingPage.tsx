import React, { useMemo, useState } from 'react';
import { CO2_FACTORS, TYPE_LABELS } from '../data/seedData';
import { PageRoute, PickupItem, PickupStage } from '../types';

interface TrackingPageProps {
  pickups: PickupItem[];
  onAdvanceStage: (pickupId: string) => void;
  onCancelPickup: (pickupId: string) => void;
  onNavigate: (page: PageRoute) => void;
}

const STAGES: { stage: PickupStage; label: string }[] = [
  { stage: 0, label: 'Requested' },
  { stage: 1, label: 'Accepted' },
  { stage: 2, label: 'In Transit' },
  { stage: 3, label: 'Verified' },
];

export const TrackingPage: React.FC<TrackingPageProps> = ({
  pickups,
  onAdvanceStage,
  onCancelPickup,
  onNavigate,
}) => {
  const [filter, setFilter] = useState<'all' | 'active' | 'verified'>('all');

  const filtered = useMemo(() => {
    if (filter === 'active') return pickups.filter((p) => p.stage < 3);
    if (filter === 'verified') return pickups.filter((p) => p.stage === 3);
    return pickups;
  }, [pickups, filter]);

  return (
    <div className="flex flex-col">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md mb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Pickup Tracking
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            Follow claimed batches from pickup acceptance to verified weight diversion.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('marketplace')}
          className="inline-flex items-center justify-center gap-gutter-xs px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 cursor-pointer"
        >
          <span>Claim more materials</span>
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-gutter-md mb-gutter-lg">
        <div className="flex items-center gap-gutter-sm">
          {(
            [
              { id: 'all', label: `All (${pickups.length})` },
              {
                id: 'active',
                label: `In Progress (${pickups.filter((p) => p.stage < 3).length})`,
              },
              {
                id: 'verified',
                label: `Verified (${pickups.filter((p) => p.stage === 3).length})`,
              },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={
                filter === tab.id
                  ? 'px-4 py-2 rounded-full bg-primary text-on-primary text-label-md whitespace-nowrap cursor-pointer'
                  : 'px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface text-label-md hover:bg-surface-container whitespace-nowrap cursor-pointer'
              }
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-surface-container-low border border-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
          <span
            className="material-symbols-outlined text-headline-lg text-on-surface-variant"
            aria-hidden="true"
          >
            local_shipping
          </span>
          <p className="font-headline text-title-lg text-on-surface">
            No pickups in this view
          </p>
          <p className="text-body-md text-on-surface-variant">
            Claim sorted material batches from the Marketplace to start tracking collections.
          </p>
          <button
            type="button"
            onClick={() => onNavigate('marketplace')}
            className="mt-2 px-gutter-lg py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-success cursor-pointer"
          >
            Browse Marketplace
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-gutter-lg">
          {filtered.map((pk) => {
            const isVerified = pk.stage === 3;
            const nextLabel =
              pk.stage === 0
                ? 'Mark Accepted'
                : pk.stage === 1
                ? 'Start Transit'
                : 'Verify Collection (+50 pts)';

            return (
              <article
                key={pk.id}
                className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-lg"
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-gutter-md">
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2 text-label-sm text-on-surface-variant">
                      <span>{TYPE_LABELS[pk.type]}</span>
                      <span aria-hidden="true">·</span>
                      <span>{pk.collectorName}</span>
                      <span aria-hidden="true">·</span>
                      <span>Updated {pk.updated}</span>
                    </div>
                    <h2 className="font-headline text-title-lg text-on-surface">
                      {pk.title}
                    </h2>
                    <p className="text-body-md text-on-surface-variant">
                      {pk.location} · {pk.pickupTime}
                    </p>
                  </div>

                  <div className="flex items-center gap-gutter-lg shrink-0">
                    <div className="text-left md:text-right">
                      <span className="font-mono text-mono-lg text-primary tabular-nums block">
                        {pk.qty} kg
                      </span>
                      <span className="text-label-sm text-on-surface-variant">
                        {Math.round(pk.qty * CO2_FACTORS[pk.type])} kg CO₂e est.
                      </span>
                    </div>
                  </div>
                </div>

                {/* 4-Stage Stepper */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
                  {STAGES.map((step) => {
                    const completed = pk.stage > step.stage;
                    const current = pk.stage === step.stage;

                    return (
                      <div
                        key={step.stage}
                        className={`rounded-md border px-3 py-2.5 flex items-center gap-2 ${
                          current && isVerified
                            ? 'bg-success-container border-outline-variant text-on-success-container'
                            : current
                            ? 'bg-primary-container border-outline-variant text-on-primary-container'
                            : completed
                            ? 'bg-surface-container-low border-outline-variant text-on-surface'
                            : 'bg-surface-container-lowest border-outline-variant text-on-surface-variant opacity-70'
                        }`}
                      >
                        <span
                          className="material-symbols-outlined text-title-md shrink-0"
                          aria-hidden="true"
                        >
                          {completed || (current && isVerified)
                            ? 'check_circle'
                            : current
                            ? 'radio_button_checked'
                            : 'radio_button_unchecked'}
                        </span>
                        <span className="text-label-md font-medium whitespace-nowrap">
                          {step.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Actions Footer */}
                <footer className="pt-gutter-md border-t border-outline-variant flex flex-wrap items-center justify-between gap-gutter-md">
                  {isVerified ? (
                    <p className="text-label-md text-success font-medium">
                      Collection verified and logged to Community Impact.
                    </p>
                  ) : (
                    <p className="text-label-md text-on-surface-variant">
                      Current status: {STAGES[pk.stage].label}
                    </p>
                  )}

                  <div className="flex items-center gap-gutter-sm">
                    {!isVerified && (
                      <>
                        <button
                          type="button"
                          onClick={() => onCancelPickup(pk.id)}
                          className="px-gutter-md py-2 rounded-full border border-outline-variant text-on-surface-variant text-label-md hover:bg-surface-container cursor-pointer whitespace-nowrap"
                        >
                          Release batch
                        </button>
                        <button
                          type="button"
                          onClick={() => onAdvanceStage(pk.id)}
                          className="px-gutter-lg py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-success transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {nextLabel}
                        </button>
                      </>
                    )}
                    {isVerified && (
                      <button
                        type="button"
                        onClick={() => onNavigate('impact')}
                        className="px-gutter-lg py-2 rounded-full bg-success-container text-on-success-container text-label-md hover:opacity-90 cursor-pointer whitespace-nowrap"
                      >
                        View Impact →
                      </button>
                    )}
                  </div>
                </footer>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
