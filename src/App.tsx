import { useState } from 'react';
import { Header } from './components/Header';
import { MobileNav } from './components/MobileNav';
import { useReCircleStore } from './hooks/useReCircleStore';
import { HomePage } from './pages/HomePage';
import { ImpactPage } from './pages/ImpactPage';
import { InnovationPage } from './pages/InnovationPage';
import { ListWastePage } from './pages/ListWastePage';
import { MarketplacePage } from './pages/MarketplacePage';
import { RewardsPage } from './pages/RewardsPage';
import { TrackingPage } from './pages/TrackingPage';
import { PageRoute } from './types';

export default function App() {
  // Default to Marketplace to match the primary Stitch screen while supporting all 7 ReCircle views
  const [currentPage, setCurrentPage] = useState<PageRoute>('marketplace');

  const {
    role,
    setRole,
    listings,
    pickups,
    innovations,
    rewards,
    metrics,
    requestMaterial,
    addListing,
    advancePickupStage,
    cancelPickup,
    toggleLikeInnovation,
    addInnovation,
    redeemReward,
  } = useReCircleStore();

  const handleNavigate = (page: PageRoute) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col pb-20 md:pb-0 bg-surface text-on-surface font-body">
      <Header
        currentPage={currentPage}
        onNavigate={handleNavigate}
        role={role}
        onRoleChange={setRole}
      />

      <main className="flex-1 max-w-[1200px] w-full mx-auto px-gutter-md md:px-gutter-lg py-gutter-xl">
        {currentPage === 'home' && (
          <HomePage
            role={role}
            listings={listings}
            metrics={metrics}
            onRequestMaterial={requestMaterial}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'list-waste' && (
          <ListWastePage
            onAddListing={addListing}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'marketplace' && (
          <MarketplacePage
            listings={listings}
            onRequestMaterial={requestMaterial}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'tracking' && (
          <TrackingPage
            pickups={pickups}
            onAdvanceStage={advancePickupStage}
            onCancelPickup={cancelPickup}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'innovation' && (
          <InnovationPage
            innovations={innovations}
            onToggleLike={toggleLikeInnovation}
            onAddInnovation={addInnovation}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'impact' && (
          <ImpactPage
            pickups={pickups}
            metrics={metrics}
            onNavigate={handleNavigate}
          />
        )}

        {currentPage === 'rewards' && (
          <RewardsPage
            rewards={rewards}
            pointsBalance={metrics.pointsBalance}
            earnedPoints={metrics.earnedPoints}
            spentPoints={metrics.spentPoints}
            onRedeem={redeemReward}
            onNavigate={handleNavigate}
          />
        )}
      </main>

      <MobileNav currentPage={currentPage} onNavigate={handleNavigate} />
    </div>
  );
}
