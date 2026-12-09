import { Box, Compass, Grid3X3, MessageSquare, Bookmark } from 'lucide-react';
import { AppTab } from '../data/hardwareData';

interface TopNavProps {
  activeTab: AppTab;
  collectionCount: number;
  onSelectTab: (tab: AppTab) => void;
}

const NAV_ITEMS: { id: AppTab; label: string; shortLabel: string; icon: typeof Compass }[] = [
  { id: 'discover', label: 'Discover', shortLabel: 'Discover', icon: Compass },
  { id: 'explorer', label: '3D Explorer', shortLabel: '3D View', icon: Box },
  { id: 'library', label: 'Object Library', shortLabel: 'Library', icon: Grid3X3 },
  { id: 'assistant', label: 'AI Assistant', shortLabel: 'Assistant', icon: MessageSquare },
  { id: 'collection', label: 'My Collection', shortLabel: 'Saved', icon: Bookmark },
];

export function TopNav({ activeTab, collectionCount, onSelectTab }: TopNavProps) {
  return (
    <>
      <header className="sticky top-0 z-40 h-14 border-b border-white/10 bg-[#090B0F]/95">
        <div className="mx-auto flex h-full max-w-[1360px] items-center justify-between gap-8 px-4 sm:px-6">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('discover')}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            Vision
          </button>

          {/* Zone 2: Single-line Text Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 h-full"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative h-full flex items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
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
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-sky-400"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('explorer')}
              className="rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
            >
              Open 3D Explorer
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation (compact single row <= 15% viewport height) */}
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
              className={`flex min-h-[52px] flex-col items-center justify-center gap-0.5 px-1 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 ${
                isActive ? 'text-sky-400' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate max-w-full">
                {item.shortLabel}
                {item.id === 'collection' && collectionCount > 0 ? ` (${collectionCount})` : ''}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
