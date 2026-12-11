import React from 'react';
import { PageRoute } from '../types';

interface MobileNavProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const MOBILE_ITEMS: { id: PageRoute; label: string; icon: string }[] = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'list-waste', label: 'List', icon: 'add_circle' },
  { id: 'marketplace', label: 'Market', icon: 'storefront' },
  { id: 'tracking', label: 'Track', icon: 'local_shipping' },
  { id: 'innovation', label: 'Hub', icon: 'lightbulb' },
  { id: 'impact', label: 'Impact', icon: 'insights' },
  { id: 'rewards', label: 'Perks', icon: 'redeem' },
];

export const MobileNav: React.FC<MobileNavProps> = ({ currentPage, onNavigate }) => {
  return (
    <nav
      aria-label="Mobile navigation"
      className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-surface-container-lowest border-t border-outline-variant px-1 py-1 flex items-center justify-around"
    >
      {MOBILE_ITEMS.map((item) => {
        const active = currentPage === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            aria-current={active ? 'page' : undefined}
            className={`flex flex-col items-center gap-0.5 px-1.5 py-1 min-w-[44px] cursor-pointer ${
              active ? 'text-primary' : 'text-on-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              {item.icon}
            </span>
            <span className="text-[11px] leading-tight font-medium whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
};
