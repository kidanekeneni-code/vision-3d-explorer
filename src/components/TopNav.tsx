import { Bookmark, Box, Camera, Grid3X3, Home } from 'lucide-react';
import { AppTab } from '../data/hardwareData';

interface TopNavProps {
  activeTab: AppTab;
  collectionCount: number;
  onSelectTab: (tab: AppTab) => void;
}

const NAV_ITEMS: { id: AppTab; label: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'explorer', label: 'Explore', icon: Box },
  { id: 'discover', label: 'Discover', icon: Camera },
  { id: 'library', label: 'Library', icon: Grid3X3 },
  { id: 'collection', label: 'Collection', icon: Bookmark },
];

export function TopNav({ activeTab, collectionCount, onSelectTab }: TopNavProps) {
  return (
    <>
      <header className="sticky top-0 z-40 h-16 border-b border-white/10 bg-[#090B0F]/95 backdrop-blur">
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="flex min-h-[48px] items-center font-display text-xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 rounded-lg px-1"
          >
            Vision
          </button>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 h-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative flex min-h-[48px] h-full items-center text-base font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <span>
                    {item.label}
                    {item.id === 'collection' && collectionCount > 0
                      ? ` (${collectionCount})`
                      : ''}
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-violet-500"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('explorer')}
              className="min-h-[48px] rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
            >
              Start exploring
            </button>
          </div>
        </div>
      </header>

      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 grid grid-cols-5 border-t border-white/10 bg-[#090B0F] md:hidden"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`flex min-h-[54px] flex-col items-center justify-center gap-1 px-1 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive ? 'text-violet-400' : 'text-slate-400 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5 shrink-0" />
              <span className="truncate max-w-full">
                {item.label}
                {item.id === 'collection' && collectionCount > 0 ? ` (${collectionCount})` : ''}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
