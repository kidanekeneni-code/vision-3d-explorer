import { useMemo, useState } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import {
  ALL_DEVICES,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
} from '../data/hardwareData';
import { DEVICE_STUDIO_VISUALS } from '../data/visualAssets';
import { StudioVisualImage } from './StudioVisualImage';

interface HomeViewProps {
  onStartExploring: (deviceId?: DeviceId) => void;
  onOpenPartInExplorer: (partId: HardwareComponentId) => void;
}

export function HomeView({ onStartExploring, onOpenPartInExplorer }: HomeViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const filteredDevices = useMemo(() => {
    if (!trimmedQuery) return ALL_DEVICES;
    return ALL_DEVICES.filter((device) => {
      if (
        device.name.toLowerCase().includes(trimmedQuery) ||
        device.deviceType.toLowerCase().includes(trimmedQuery)
      ) {
        return true;
      }
      return HARDWARE_COMPONENTS.some(
        (c) => c.deviceId === device.id && c.name.toLowerCase().includes(trimmedQuery)
      );
    });
  }, [trimmedQuery]);

  const matchingParts = useMemo(() => {
    if (trimmedQuery.length < 2) return [];
    return HARDWARE_COMPONENTS.filter((c) =>
      c.name.toLowerCase().includes(trimmedQuery)
    ).slice(0, 6);
  }, [trimmedQuery]);

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-10 pb-28 sm:px-6 md:pb-16">
      <section className="max-w-3xl space-y-6">
        <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          Explore what&apos;s inside real devices.
        </h1>
        <p className="text-lg text-slate-300">
          Pull apart 3D hardware models, tap any component, and check verified manufacturer specs.
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={() => onStartExploring('vision-one')}
            className="inline-flex min-h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-violet-500 px-7 py-3 text-base font-semibold text-white transition-colors hover:bg-violet-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-300"
          >
            <span>Start exploring</span>
            <ArrowRight className="h-5 w-5" />
          </button>

          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search devices or parts..."
              aria-label="Search devices or parts"
              className="min-h-[52px] w-full rounded-2xl border border-white/15 bg-[#11131A] pl-12 pr-4 text-base text-white placeholder-slate-400 focus:border-violet-400 focus:outline-none"
            />
          </div>
        </div>

        {matchingParts.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {matchingParts.map((part) => {
              const parentDevice = ALL_DEVICES.find((d) => d.id === part.deviceId);
              return (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => onOpenPartInExplorer(part.id)}
                  className="min-h-[48px] rounded-xl border border-violet-500/35 bg-[#141320] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-violet-400 hover:bg-violet-500/15"
                >
                  {part.name} · {parentDevice?.name}
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section aria-label="Devices" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDevices.map((device) => {
          const visual = DEVICE_STUDIO_VISUALS[device.id];
          const isReal = device.verified === 'real';

          return (
            <button
              key={device.id}
              type="button"
              onClick={() => onStartExploring(device.id)}
              className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#11131A] p-4 text-left transition-colors hover:border-violet-400/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <StudioVisualImage
                src={visual.url}
                alt={visual.alt}
                aspectClass="aspect-[16/10]"
                objectClass={
                  visual.sourceKind === 'nano-banana-render'
                    ? 'object-cover'
                    : 'object-contain p-3 bg-[#090B0F]'
                }
              />

              <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                        isReal
                          ? 'bg-violet-500/20 text-violet-300 border border-violet-500/35'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {isReal ? 'Real device' : 'Concept — example device'}
                    </span>
                    <span className="text-xs font-medium text-slate-400">
                      {device.deviceType}
                    </span>
                  </div>

                  <h2 className="mt-2.5 font-display text-lg font-semibold text-white">
                    {device.name}
                  </h2>

                  {!isReal && (
                    <p className="mt-1 text-xs text-slate-400">
                      Example device — specs are illustrative, not a real model.
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/10 text-sm font-medium text-violet-400">
                  <span>Open 3D model</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
