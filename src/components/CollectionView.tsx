import {
  ArrowRight,
  BatteryCharging,
  Bike,
  Bookmark,
  Camera,
  Car,
  Ear,
  Flame,
  Gamepad2,
  Headphones,
  Keyboard,
  LampDesk,
  Laptop,
  Monitor,
  Mouse,
  Plane,
  Router,
  Scan,
  Smartphone,
  Speaker,
  Tablet,
  Trash2,
  Tv,
  Utensils,
  Watch,
  Wind,
} from 'lucide-react';
import {
  ALL_DEVICES,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
} from '../data/hardwareData';

interface CollectionViewProps {
  savedDeviceIds: DeviceId[];
  savedComponentIds: HardwareComponentId[];
  onRemoveDevice: (id: DeviceId) => void;
  onRemoveComponent: (id: HardwareComponentId) => void;
  onClearAll: () => void;
  onOpenDeviceIn3D: (id: DeviceId) => void;
  onOpenComponentIn3D: (deviceId: DeviceId, id: HardwareComponentId) => void;
  onOpenLibrary: () => void;
  onOpenDiscover: () => void;
}

function getDeviceIcon(id: DeviceId) {
  switch (id) {
    case 'vision-book-14':
      return Laptop;
    case 'vision-sound-pro':
      return Headphones;
    case 'vision-play-one':
      return Gamepad2;
    case 'vision-tab-11':
      return Tablet;
    case 'vision-watch-one':
      return Watch;
    case 'vision-view-65':
      return Tv;
    case 'vision-cam-one':
      return Camera;
    case 'vision-home-one':
      return Speaker;
    case 'vision-buds-one':
      return Ear;
    case 'vision-drone-one':
      return Plane;
    case 'vision-air-one':
      return Router;
    case 'vision-keys-one':
      return Keyboard;
    case 'vision-mouse-one':
      return Mouse;
    case 'vision-display-27':
      return Monitor;
    case 'vision-power-20k':
      return BatteryCharging;
    case 'vision-car-one':
      return Car;
    case 'vision-cycle-one':
      return Bike;
    case 'vision-lamp-one':
      return LampDesk;
    case 'iphone-17-pro':
    case 'galaxy-z-fold7':
      return Smartphone;
    case 'switch-2':
      return Gamepad2;
    case 'quest-3s':
      return Scan;
    case 'gopro-hero13':
      return Camera;
    case 'dyson-v15':
    case 'dyson-supersonic':
      return Wind;
    case 'ninebot-max-g2':
      return Bike;
    case 'kitchenaid-artisan':
      return Utensils;
    case 'instant-pot-duo':
      return Flame;
    case 'vision-one':
    default:
      return Smartphone;
  }
}

export function CollectionView({
  savedDeviceIds,
  savedComponentIds,
  onRemoveDevice,
  onRemoveComponent,
  onClearAll,
  onOpenDeviceIn3D,
  onOpenComponentIn3D,
  onOpenLibrary,
  onOpenDiscover,
}: CollectionViewProps) {
  const savedDevices = ALL_DEVICES.filter((d) => savedDeviceIds.includes(d.id));
  const savedComponents = HARDWARE_COMPONENTS.filter((c) =>
    savedComponentIds.includes(c.id)
  );
  const totalCount = savedDevices.length + savedComponents.length;

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 pb-24 sm:px-6 md:py-10 md:pb-16 space-y-8">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Saved locally</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tech">{totalCount} saved</span>
          </div>
          <h1 className="font-display text-3xl font-bold text-white">
            Collection
          </h1>
          <p className="text-base text-slate-300">
            Your saved devices and parts for quick 3D access.
          </p>
        </div>

        {totalCount > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="inline-flex min-h-[48px] items-center gap-2 self-start rounded-xl border border-white/12 bg-[#11131A] px-4 py-2 text-sm font-medium text-slate-300 hover:border-red-400/50 hover:text-red-300 whitespace-nowrap sm:self-auto"
          >
            <Trash2 className="h-4 w-4" />
            <span>Clear Collection</span>
          </button>
        )}
      </div>

      {totalCount === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-[#11131A] p-12 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-[#090B0F] text-violet-400">
            <Bookmark className="h-5 w-5" />
          </div>
          <div className="space-y-1.5">
            <h2 className="font-display text-lg font-semibold text-white">
              Your collection is empty
            </h2>
            <p className="mx-auto max-w-md text-sm text-slate-400">
              Save any device or hardware part from Explore or Library.
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onOpenDiscover}
              className="min-h-[48px] rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-400"
            >
              Identify a Device
            </button>
            <button
              type="button"
              onClick={onOpenLibrary}
              className="min-h-[48px] rounded-xl border border-white/15 bg-[#090B0F] px-5 py-2.5 text-sm font-medium text-white hover:border-violet-400/50"
            >
              Browse Library
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {savedDevices.map((dev) => {
            const Icon = getDeviceIcon(dev.id);
            const isReal = dev.verified === 'real';
            return (
              <div
                key={dev.id}
                className="flex flex-col justify-between rounded-2xl border border-violet-400/35 bg-[#11131A] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15 text-violet-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveDevice(dev.id)}
                      aria-label={`Remove ${dev.name} from collection`}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-slate-400 hover:border-red-400/40 hover:text-red-300"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>Remove</span>
                    </button>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span
                      className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                        isReal
                          ? 'bg-violet-500/20 text-violet-300'
                          : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {isReal ? 'Real device' : 'Concept — example device'}
                    </span>
                    <span className="text-xs text-slate-400">
                      {dev.deviceType} · {dev.releaseYear}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-bold text-white">{dev.name}</h2>
                  <p className="mt-2 text-sm text-slate-400 leading-relaxed">
                    {dev.highlights
                      .slice(0, 4)
                      .map((h) => h.value)
                      .join(' · ')}
                  </p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenDeviceIn3D(dev.id)}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-400"
                  >
                    <span>Open in Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}

          {savedComponents.map((comp) => {
            const dev = ALL_DEVICES.find((d) => d.id === comp.deviceId);
            return (
              <div
                key={comp.id}
                className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11131A] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="text-xs text-slate-400">
                      {dev?.name} · {comp.category}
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

                <div className="mt-6 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenComponentIn3D(comp.deviceId, comp.id)}
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#090B0F] px-4 py-2.5 text-sm font-semibold text-violet-300 hover:border-violet-400/50 hover:bg-violet-500/10"
                  >
                    <span>Open in Explore</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
