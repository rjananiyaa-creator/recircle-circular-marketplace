import React, { useState } from 'react';
import { PageRoute, RewardItem } from '../types';

interface RewardsPageProps {
  rewards: RewardItem[];
  pointsBalance: number;
  earnedPoints: number;
  spentPoints: number;
  onRedeem: (id: string) => boolean;
  onNavigate: (page: PageRoute) => void;
}

export const RewardsPage: React.FC<RewardsPageProps> = ({
  rewards,
  pointsBalance,
  earnedPoints,
  spentPoints,
  onRedeem,
  onNavigate,
}) => {
  const [recentCode, setRecentCode] = useState<string | null>(null);

  const handleRedeem = (rw: RewardItem) => {
    if (pointsBalance < rw.pointsCost || rw.redeemed) return;
    const ok = onRedeem(rw.id);
    if (ok) {
      setRecentCode(`${rw.title} unlocked — Partner code: ${rw.code}`);
    }
  };

  return (
    <div className="flex flex-col gap-gutter-xl">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
            Circular Rewards
          </h1>
          <p className="text-body-lg text-on-surface-variant">
            Redeem Circular Points earned from listing, claiming, and verifying local waste.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('list-waste')}
          className="px-gutter-lg py-2.5 rounded-full bg-primary text-on-primary text-label-lg hover:bg-success transition-colors self-start sm:self-auto whitespace-nowrap cursor-pointer"
        >
          Earn more points (+40)
        </button>
      </div>

      {/* Points Summary Banner */}
      <section className="bg-primary-container text-on-primary-container border border-outline-variant rounded-xl p-gutter-lg md:p-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-lg items-center">
        <div className="md:col-span-5 flex flex-col gap-1">
          <span className="text-label-md font-medium">Available Balance</span>
          <span className="font-mono text-display-lg-mobile md:text-display-lg tabular-nums">
            {pointsBalance} pts
          </span>
          <span className="text-body-md">
            Lifetime earned: <strong className="font-mono tabular-nums">{earnedPoints}</strong> · Redeemed:{' '}
            <strong className="font-mono tabular-nums">{spentPoints}</strong>
          </span>
        </div>

        <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-gutter-sm">
          <div className="bg-surface-container-lowest/85 border border-outline-variant rounded-md p-3">
            <span className="font-mono text-mono-md text-primary block tabular-nums">+40</span>
            <span className="text-label-sm text-on-surface-variant">List a batch</span>
          </div>
          <div className="bg-surface-container-lowest/85 border border-outline-variant rounded-md p-3">
            <span className="font-mono text-mono-md text-primary block tabular-nums">+30</span>
            <span className="text-label-sm text-on-surface-variant">Claim pickup</span>
          </div>
          <div className="bg-surface-container-lowest/85 border border-outline-variant rounded-md p-3">
            <span className="font-mono text-mono-md text-primary block tabular-nums">+50</span>
            <span className="text-label-sm text-on-surface-variant">Verify dropoff</span>
          </div>
          <div className="bg-surface-container-lowest/85 border border-outline-variant rounded-md p-3">
            <span className="font-mono text-mono-md text-primary block tabular-nums">+25</span>
            <span className="text-label-sm text-on-surface-variant">Post blueprint</span>
          </div>
        </div>
      </section>

      {recentCode && (
        <div
          role="status"
          className="rounded-lg bg-success-container text-on-success-container border border-outline-variant px-gutter-lg py-3 text-body-md font-medium"
        >
          {recentCode}
        </div>
      )}

      {/* Partner Rewards Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
        {rewards.map((rw) => {
          const canAfford = pointsBalance >= rw.pointsCost;

          return (
            <article
              key={rw.id}
              className="bg-surface-container-lowest border border-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-lg"
            >
              <div className="flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="text-label-sm text-secondary font-medium">
                    {rw.partner} · {rw.category}
                  </span>
                  <span className="font-mono text-mono-md text-primary tabular-nums">
                    {rw.pointsCost} pts
                  </span>
                </div>
                <h2 className="font-headline text-title-lg text-on-surface">
                  {rw.title}
                </h2>
                <p className="text-body-md text-on-surface-variant">{rw.description}</p>
              </div>

              <footer className="pt-gutter-md border-t border-outline-variant flex items-center justify-between gap-gutter-md">
                {rw.redeemed ? (
                  <div className="w-full flex items-center justify-between gap-gutter-sm bg-success-container text-on-success-container rounded-md px-3.5 py-2">
                    <span className="text-label-md font-medium">Redeemed</span>
                    <span className="font-mono text-mono-sm font-bold">{rw.code}</span>
                  </div>
                ) : (
                  <>
                    <span className="text-label-sm text-on-surface-variant">
                      {canAfford
                        ? 'Ready to redeem'
                        : `Need ${rw.pointsCost - pointsBalance} more pts`}
                    </span>
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => handleRedeem(rw)}
                      className={
                        canAfford
                          ? 'px-gutter-lg py-2 rounded-full bg-primary text-on-primary text-label-md hover:bg-success transition-colors whitespace-nowrap cursor-pointer'
                          : 'px-gutter-lg py-2 rounded-full bg-surface-container text-on-surface-variant text-label-md cursor-not-allowed whitespace-nowrap'
                      }
                    >
                      Redeem
                    </button>
                  </>
                )}
              </footer>
            </article>
          );
        })}
      </section>
    </div>
  );
};
