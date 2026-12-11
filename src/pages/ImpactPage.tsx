import React from 'react';
import { CO2_FACTORS, TYPE_LABELS } from '../data/seedData';
import { MaterialType, PageRoute, PickupItem } from '../types';

interface ImpactPageProps {
  pickups: PickupItem[];
  metrics: {
    totalDivertedKg: number;
    totalCo2AvoidedKg: number;
    activePickupsCount: number;
    verifiedPickupsCount: number;
    breakdown: Record<MaterialType, number>;
  };
  onNavigate: (page: PageRoute) => void;
}

export const ImpactPage: React.FC<ImpactPageProps> = ({
  pickups,
  metrics,
  onNavigate,
}) => {
  const categories = (Object.keys(TYPE_LABELS) as MaterialType[]).map((type) => {
    const kg = metrics.breakdown[type] || 0;
    const co2 = Math.round(kg * CO2_FACTORS[type]);
    const pct = metrics.totalDivertedKg > 0
      ? Math.round((kg / metrics.totalDivertedKg) * 100)
      : 0;
    return { type, label: TYPE_LABELS[type], kg, co2, pct };
  }).sort((a, b) => b.kg - a.kg);

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Impact Dashboard
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            Measured material diversion and avoided emissions across local collection loops.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('rewards')}
          className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
        >
          View Circular Rewards →
        </button>
      </div>

      {/* KPI Grid */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-md">
        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg">
          <span className="text-label-md text-on-surface-variant block mb-1">
            Total Diverted
          </span>
          <span className="font-mono text-mono-lg text-primary tabular-nums block">
            {metrics.totalDivertedKg} kg
          </span>
          <span className="text-label-sm text-on-surface-variant">
            Kept out of municipal landfill
          </span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg">
          <span className="text-label-md text-on-surface-variant block mb-1">
            CO₂e Avoided
          </span>
          <span className="font-mono text-mono-lg text-primary tabular-nums block">
            {metrics.totalCo2AvoidedKg} kg
          </span>
          <span className="text-label-sm text-on-surface-variant">
            Lifecycle displacement factor
          </span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg">
          <span className="text-label-md text-on-surface-variant block mb-1">
            Verified Pickups
          </span>
          <span className="font-mono text-mono-lg text-primary tabular-nums block">
            {18 + metrics.verifiedPickupsCount}
          </span>
          <span className="text-label-sm text-on-surface-variant">
            Weight-checked collections
          </span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg">
          <span className="text-label-md text-on-surface-variant block mb-1">
            Active Loops
          </span>
          <span className="font-mono text-mono-lg text-primary tabular-nums block">
            {metrics.activePickupsCount}
          </span>
          <span className="text-label-sm text-on-surface-variant">
            Currently in transit or staged
          </span>
        </div>
      </section>

      {/* Two-Column Breakdown & Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-start">
        <section className="lg:col-span-7 bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-lg">
          <div>
            <h2 className="font-headline text-title-lg text-on-surface">
              Diversion by Material Stream
            </h2>
            <p className="text-body-md text-on-surface-variant">
              Cumulative weight and estimated emissions savings per material category.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-md">
            {categories.map((cat) => (
              <div key={cat.type} className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-body-md">
                  <span className="font-medium text-on-surface">{cat.label}</span>
                  <span className="font-mono text-label-md text-on-surface-variant tabular-nums">
                    {cat.kg} kg ({cat.pct}%) · {cat.co2} kg CO₂e
                  </span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all duration-surface-enter"
                    style={{ width: `${Math.max(4, cat.pct)}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 bg-surface-container-low border border-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-title-lg text-on-surface">
              Recent Collection Ledger
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('tracking')}
              className="text-label-md text-primary hover:underline cursor-pointer"
            >
              Manage →
            </button>
          </div>

          <div className="flex flex-col divide-y divide-outline-variant">
            {pickups.slice(0, 5).map((pk) => (
              <div key={pk.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-gutter-md">
                <div className="min-w-0">
                  <p className="text-body-md font-medium text-on-surface truncate">
                    {pk.title}
                  </p>
                  <p className="text-label-sm text-on-surface-variant truncate">
                    {pk.location} · {pk.stage === 3 ? 'Verified' : 'In Progress'}
                  </p>
                </div>
                <span className="font-mono text-mono-md text-primary tabular-nums shrink-0">
                  +{pk.qty} kg
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
