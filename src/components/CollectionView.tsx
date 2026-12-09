import { ArrowRight, Bookmark, Smartphone, Trash2 } from 'lucide-react';
import {
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  VISION_ONE_PHONE,
} from '../data/hardwareData';

interface CollectionViewProps {
  phoneSaved: boolean;
  savedComponentIds: HardwareComponentId[];
  onRemovePhone: () => void;
  onRemoveComponent: (id: HardwareComponentId) => void;
  onClearAll: () => void;
  onOpenPhoneIn3D: () => void;
  onOpenComponentIn3D: (id: HardwareComponentId) => void;
  onOpenLibrary: () => void;
  onOpenDiscover: () => void;
}

export function CollectionView({
  phoneSaved,
  savedComponentIds,
  onRemovePhone,
  onRemoveComponent,
  onClearAll,
  onOpenPhoneIn3D,
  onOpenComponentIn3D,
  onOpenLibrary,
  onOpenDiscover,
}: CollectionViewProps) {
  const savedComponents = HARDWARE_COMPONENTS.filter((c) =>
    savedComponentIds.includes(c.id)
  );
  const totalCount = (phoneSaved ? 1 : 0) + savedComponents.length;

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 pb-24 sm:px-6 md:py-10 md:pb-16 space-y-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Stored Locally in Browser</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech">{totalCount} saved</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
            My Collection
          </h1>
          <p className="text-sm text-slate-400">
            Your saved smartphone models and individual hardware components for quick 3D reference.
          </p>
        </div>

        {totalCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-white/12 bg-[#11151C] px-4 py-2 text-xs font-medium text-slate-300 hover:border-red-400/50 hover:text-red-300 whitespace-nowrap sm:self-auto"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear Collection</span>
          </button>
        )}
      </div>

      {totalCount === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#11151C] p-12 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#090B0F] text-sky-400">
            <Bookmark className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold text-white">
              Your collection is empty
            </h2>
            <p className="mx-auto max-w-md text-sm text-slate-400">
              Save the Vision One flagship phone from Discover or bookmark individual components
              from the 3D Explorer and Object Library.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenDiscover}
              className="rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
            >
              Explore Vision One
            </button>
            <button
              type="button"
              onClick={onOpenLibrary}
              className="rounded-xl border border-white/15 bg-[#090B0F] px-4 py-2.5 text-xs font-medium text-slate-200 hover:border-white/30"
            >
              Browse Object Library
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {phoneSaved && (
            <div className="flex flex-col justify-between rounded-2xl border border-sky-400/35 bg-[#11151C] p-6">
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/15 text-sky-300">
                    <Smartphone className="h-5 w-5" />
                  </div>
                  <button
                    type="button"
                    onClick={onRemovePhone}
                    aria-label="Remove Vision One from collection"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-400 hover:border-red-400/40 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <p className="mt-4 text-xs text-sky-400">
                  Flagship Smartphone · {VISION_ONE_PHONE.releaseYear}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-white">
                  {VISION_ONE_PHONE.name}
                </h2>
                <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                  6.7-inch LTPO OLED · 5000 mAh · 50MP Triple Camera · 8-Core Chip · 12GB RAM ·
                  256GB Storage
                </p>
              </div>

              <div className="mt-6 border-t border-white/8 pt-4">
                <button
                  type="button"
                  onClick={onOpenPhoneIn3D}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400"
                >
                  <span>Open in 3D Explorer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          )}

          {savedComponents.map((comp) => (
            <div
              key={comp.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C] p-6"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="text-xs text-slate-400">
                    {comp.category} · {comp.is3DLayer ? '3D Layer' : 'Sub-Assembly'}
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveComponent(comp.id)}
                    aria-label={`Remove ${comp.name} from collection`}
                    className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-400 hover:border-red-400/40 hover:text-red-300"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                </div>

                <h2 className="mt-3 font-display text-lg font-semibold text-white">
                  {comp.name}
                </h2>
                <p className="mt-1.5 text-sm text-slate-400 leading-relaxed">
                  {comp.shortRole}
                </p>

                {comp.specs[0] && (
                  <div className="mt-4 flex items-baseline justify-between gap-3 rounded-xl border border-white/8 bg-[#090B0F] px-3 py-2 text-xs">
                    <span className="text-slate-400">{comp.specs[0].label}</span>
                    <span className="font-mono-tech text-slate-200">{comp.specs[0].value}</span>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-white/8 pt-4">
                <button
                  type="button"
                  onClick={() => onOpenComponentIn3D(comp.id)}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#090B0F] px-4 py-2.5 text-xs font-semibold text-sky-300 hover:border-sky-400/50 hover:bg-sky-500/10"
                >
                  <span>View in 3D Explorer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
