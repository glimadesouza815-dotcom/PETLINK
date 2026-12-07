import { ReactNode } from 'react';
import { AppScreen } from '../types';

interface AppShellProps {
  activeScreen: AppScreen;
  onNavigate: (screen: AppScreen) => void;
  children: ReactNode;
}

const DESKTOP_LINKS: { id: AppScreen; label: string }[] = [
  { id: 'feed', label: 'Alertas' },
  { id: 'map', label: 'Mapa' },
  { id: 'reunions', label: 'Reencontros' },
  { id: 'pets', label: 'Meus Pets' },
  { id: 'account', label: 'Conta' },
];

const MOBILE_TABS: { id: AppScreen; label: string; icon: string }[] = [
  { id: 'feed', label: 'Alertas', icon: 'notifications_active' },
  { id: 'map', label: 'Mapa', icon: 'map' },
  { id: 'report', label: 'Reportar', icon: 'add_circle' },
  { id: 'reunions', label: 'Reencontros', icon: 'volunteer_activism' },
  { id: 'pets', label: 'Meus Pets', icon: 'pets' },
];

export function AppShell({ activeScreen, onNavigate, children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-surface-container text-on-surface flex flex-col">
      {/* Desktop Top Bar — Strict 3-zone contract */}
      <header className="hidden md:block sticky top-0 z-30 bg-surface/95 backdrop-blur-md border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onNavigate('feed')}
            className="font-display text-[19px] font-extrabold tracking-widest text-primary whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
          >
            PETLINK
          </button>

          <nav
            aria-label="Navegação principal"
            className="flex items-center gap-7"
          >
            {DESKTOP_LINKS.map((item) => {
              const isActive = activeScreen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`py-1.5 font-label text-[14px] font-bold whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-primary border-secondary'
                      : 'text-on-surface-variant border-transparent hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('report')}
              className="min-h-[40px] px-4 py-2 rounded-[10px] bg-secondary text-on-secondary font-label text-[13px] font-bold whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 hover:brightness-95 active:scale-[0.98] transition-transform cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                add
              </span>
              <span>Reportar Pet</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Top Bar (48px) */}
      <header className="md:hidden sticky top-0 z-30 h-12 bg-surface/95 backdrop-blur-md border-b border-outline-variant px-4 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onNavigate('feed')}
          className="font-display text-[17px] font-extrabold tracking-widest text-primary whitespace-nowrap shrink-0 cursor-pointer"
        >
          PETLINK
        </button>

        <button
          type="button"
          onClick={() => onNavigate('account')}
          aria-label="Minha conta"
          className="min-h-[44px] min-w-[44px] -mr-2 flex items-center justify-center text-primary cursor-pointer"
        >
          <span className="material-symbols-outlined text-[22px]" aria-hidden="true">
            person
          </span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 pt-5 pb-24 md:py-8">
        {children}
      </main>

      {/* Mobile Bottom Tab Bar (56px, combined sticky <= 104px) */}
      <nav
        aria-label="Navegação inferior"
        className="md:hidden fixed bottom-0 left-0 right-0 z-30 h-14 bg-surface/95 backdrop-blur-md border-t border-outline-variant grid grid-cols-5 items-center"
      >
        {MOBILE_TABS.map((tab) => {
          const isActive = activeScreen === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onNavigate(tab.id)}
              className={`h-full min-h-[44px] flex flex-col items-center justify-center gap-0.5 cursor-pointer transition-colors ${
                isActive ? 'text-secondary-deep' : 'text-on-surface-variant'
              }`}
            >
              <span
                className={`material-symbols-outlined text-[21px] ${
                  isActive ? 'material-symbols-filled' : ''
                }`}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="font-label text-[10px] font-bold tracking-tight whitespace-nowrap">
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
