import React from 'react';
import { PageRoute, UserRole } from '../types';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'list-waste', label: 'List Waste' },
  { id: 'marketplace', label: 'Marketplace' },
  { id: 'tracking', label: 'Tracking' },
  { id: 'innovation', label: 'Innovation' },
  { id: 'impact', label: 'Impact' },
  { id: 'rewards', label: 'Rewards' },
];

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  role,
  onRoleChange,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-[1200px] mx-auto px-gutter-md md:px-gutter-lg h-16 flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-gutter-sm shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full pr-2 cursor-pointer"
        >
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
              <path d="M3 3v5h5" />
              <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
              <path d="M16 16h5v5" />
            </svg>
          </span>
          <span className="font-headline text-title-lg text-on-surface whitespace-nowrap">
            ReCircle
          </span>
        </button>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = currentPage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'px-3 py-1.5 rounded-full bg-primary text-on-primary text-label-md whitespace-nowrap shrink-0 cursor-pointer'
                    : 'px-3 py-1.5 rounded-full text-on-surface-variant hover:bg-surface-container-low hover:text-on-surface text-label-md whitespace-nowrap shrink-0 transition-colors duration-state-change cursor-pointer'
                }
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="relative flex items-center gap-gutter-sm shrink-0">
          <label htmlFor="role-switcher" className="sr-only">
            Active role
          </label>
          <div className="inline-flex items-center gap-1.5 pl-3 pr-2 py-1.5 rounded-full bg-secondary-container text-on-secondary-container border border-outline-variant">
            <span className="material-symbols-outlined text-label-lg" aria-hidden="true">
              person
            </span>
            <select
              id="role-switcher"
              value={role}
              onChange={(e) => onRoleChange(e.target.value as UserRole)}
              className="bg-transparent border-0 py-0 pl-0 pr-2 text-label-md font-body text-on-secondary-container focus:outline-none focus:ring-0 cursor-pointer"
            >
              <option value="generator">Waste Generator</option>
              <option value="collector">Collector / Recycler</option>
              <option value="innovator">Innovator / Upcycler</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tablet secondary nav strip (visible on md to lg when primary nav hides) */}
      <nav
        aria-label="Tablet navigation"
        className="hidden md:flex lg:hidden items-center gap-1 px-gutter-lg py-2 border-t border-outline-variant bg-surface-container-low overflow-x-auto"
      >
        {NAV_ITEMS.map((item) => {
          const active = currentPage === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              aria-current={active ? 'page' : undefined}
              className={
                active
                  ? 'px-3 py-1 rounded-full bg-primary text-on-primary text-label-sm whitespace-nowrap shrink-0 cursor-pointer'
                  : 'px-3 py-1 rounded-full text-on-surface-variant hover:bg-surface-container hover:text-on-surface text-label-sm whitespace-nowrap shrink-0 cursor-pointer'
              }
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};
