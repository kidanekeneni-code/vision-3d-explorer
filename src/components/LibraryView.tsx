import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Bookmark,
  Camera,
  Check,
  Cpu,
  Layers,
  Monitor,
  Plug,
  Radio,
  Search,
  Shield,
  Sliders,
  Speaker,
  X,
} from 'lucide-react';
import {
  ComponentCategory,
  HARDWARE_COMPONENTS,
  HardwareComponent,
  HardwareComponentId,
} from '../data/hardwareData';

interface LibraryViewProps {
  savedComponentIds: HardwareComponentId[];
  initialDetailId: HardwareComponentId | null;
  onClearInitialDetail: () => void;
  onToggleSaveComponent: (id: HardwareComponentId) => void;
  onViewIn3D: (id: HardwareComponentId) => void;
}

const CATEGORIES: ('All' | ComponentCategory)[] = [
  'All',
  'Display',
  'Power',
  'Camera',
  'Board',
  'Body',
];

function getComponentIcon(id: HardwareComponentId) {
  switch (id) {
    case 'front-display':
      return Monitor;
    case 'battery':
      return BatteryCharging;
    case 'camera-module':
      return Camera;
    case 'logic-board':
      return Cpu;
    case 'speaker':
      return Speaker;
    case 'charging-port':
      return Plug;
    case 'buttons':
      return Sliders;
    case 'sim-tray':
      return Shield;
    case 'sensors':
      return Radio;
    default:
      return Layers;
  }
}

export function LibraryView({
  savedComponentIds,
  initialDetailId,
  onClearInitialDetail,
  onToggleSaveComponent,
  onViewIn3D,
}: LibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ComponentCategory>('All');
  const [activeDetailId, setActiveDetailId] = useState<HardwareComponentId | null>(
    initialDetailId
  );

  // Sync if navigated from Discover search
  const resolvedDetailId = initialDetailId ?? activeDetailId;
  const detailComponent: HardwareComponent | null =
    HARDWARE_COMPONENTS.find((c) => c.id === resolvedDetailId) ?? null;

  const filteredComponents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HARDWARE_COMPONENTS.filter((comp) => {
      const matchesCat =
        selectedCategory === 'All' || comp.category === selectedCategory;
      const matchesQuery =
        !q ||
        comp.name.toLowerCase().includes(q) ||
        comp.shortRole.toLowerCase().includes(q) ||
        comp.category.toLowerCase().includes(q) ||
        comp.specs.some((s) => s.value.toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const closeDetail = () => {
    setActiveDetailId(null);
    onClearInitialDetail();
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 pb-24 sm:px-6 md:py-10 md:pb-16 space-y-8">
      {/* Header & Controls */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-2">
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            Object Library
          </h1>
          <p className="text-sm text-slate-400">
            Browse all 11 smartphone hardware modules across Vision One, inspect specifications, or
            jump directly into 3D.
          </p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <label htmlFor="library-search" className="sr-only">
            Search hardware components
          </label>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="library-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Filter by component or spec..."
            className="w-full rounded-xl border border-white/12 bg-[#11151C] py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear filter"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#11151C] p-1 border border-white/8">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <p className="font-mono-tech text-xs text-slate-400">
          {filteredComponents.length} of {HARDWARE_COMPONENTS.length} components
        </p>
      </div>

      {/* Component Grid */}
      {filteredComponents.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#11151C] p-12 text-center space-y-3">
          <p className="text-base font-medium text-white">No matching components found</p>
          <p className="text-sm text-slate-400">
            Clear your search or switch back to All categories to view all 11 components.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="mt-2 rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-slate-200 hover:border-white/30"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredComponents.map((comp) => {
            const Icon = getComponentIcon(comp.id);
            const saved = savedComponentIds.includes(comp.id);
            const primarySpec = comp.specs[0];

            return (
              <div
                key={comp.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C] p-6 transition-colors hover:border-white/25"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#090B0F] text-sky-400">
                      <Icon className="h-5 w-5" />
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSaveComponent(comp.id)}
                      aria-label={saved ? `Remove ${comp.name} from collection` : `Save ${comp.name}`}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                        saved
                          ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                          : 'border-white/10 bg-[#090B0F] text-slate-400 hover:text-white'
                      }`}
                    >
                      {saved ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5" />
                      )}
                      <span>{saved ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                    <span>{comp.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{comp.is3DLayer ? '3D Teardown Layer' : 'Sub-Assembly'}</span>
                  </div>

                  <h2 className="mt-1 font-display text-lg font-semibold text-white">
                    {comp.name}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {comp.shortRole}
                  </p>
                </div>

                <div className="mt-6 space-y-4 border-t border-white/8 pt-4">
                  {primarySpec && (
                    <div className="flex items-baseline justify-between gap-3 text-xs">
                      <span className="text-slate-400">{primarySpec.label}</span>
                      <span className="font-mono-tech text-slate-200 text-right truncate">
                        {primarySpec.value}
                      </span>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveDetailId(comp.id)}
                      className="flex-1 rounded-xl border border-white/12 bg-[#090B0F] px-3 py-2 text-xs font-medium text-slate-200 hover:border-white/25 hover:text-white whitespace-nowrap"
                    >
                      Inspect Details
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewIn3D(comp.id)}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500/15 px-3 py-2 text-xs font-semibold text-sky-300 hover:bg-sky-500/25 whitespace-nowrap"
                    >
                      <span>View in 3D</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Component Detail Modal */}
      {detailComponent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="component-detail-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={closeDetail}
        >
          <div
            className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/15 bg-[#11151C] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="space-y-1">
                <p className="text-xs text-slate-400">
                  {detailComponent.category} ·{' '}
                  {detailComponent.is3DLayer ? 'Core 3D Layer' : 'Integrated Hardware Module'}
                </p>
                <h2
                  id="component-detail-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  {detailComponent.name}
                </h2>
                <p className="text-sm text-sky-300">{detailComponent.shortRole}</p>
              </div>
              <button
                type="button"
                onClick={closeDetail}
                aria-label="Close details"
                className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-xs font-semibold text-slate-400">Engineering Function</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {detailComponent.functionDesc}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-400">Specifications</h3>
                <dl className="mt-2 divide-y divide-white/8 rounded-xl border border-white/8 bg-[#090B0F]">
                  {detailComponent.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="flex items-baseline justify-between gap-4 px-4 py-2.5"
                    >
                      <dt className="text-xs text-slate-400">{spec.label}</dt>
                      <dd className="font-mono-tech text-xs text-white text-right">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h3 className="text-xs font-semibold text-slate-400">Materials</h3>
                <p className="mt-1 text-sm text-slate-300">{detailComponent.materials}</p>
              </div>

              <div className="rounded-xl border border-white/8 bg-[#090B0F] p-4">
                <h3 className="text-xs font-semibold text-sky-400">Fun Fact</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {detailComponent.funFact}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => onToggleSaveComponent(detailComponent.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  savedComponentIds.includes(detailComponent.id)
                    ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                    : 'border-white/15 bg-[#090B0F] text-slate-200 hover:border-white/30'
                }`}
              >
                {savedComponentIds.includes(detailComponent.id) ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
                <span>
                  {savedComponentIds.includes(detailComponent.id)
                    ? 'Saved in Collection'
                    : 'Save to Collection'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  const id = detailComponent.id;
                  closeDetail();
                  onViewIn3D(id);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
              >
                <span>View in 3D</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
