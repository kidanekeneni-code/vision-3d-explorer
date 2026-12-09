import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Bike,
  Bookmark,
  Camera,
  Car,
  Check,
  Cpu,
  Ear,
  Flame,
  Gamepad2,
  HardDrive,
  Headphones,
  Keyboard,
  LampDesk,
  Laptop,
  Layers,
  Monitor,
  Mouse,
  Plane,
  Plug,
  Radio,
  Router,
  Scan,
  Search,
  Shield,
  Sliders,
  Smartphone,
  Speaker,
  Tablet,
  Tv,
  Utensils,
  Watch,
  Wind,
  X,
} from 'lucide-react';
import {
  ALL_DEVICES,
  ComponentCategory,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponent,
  HardwareComponentId,
  PhoneModel,
} from '../data/hardwareData';
import {
  DEVICE_STUDIO_VISUALS,
  EXPLODED_ILLUSTRATIONS,
} from '../data/visualAssets';
import { StudioVisualImage } from './StudioVisualImage';

interface LibraryViewProps {
  savedDeviceIds: DeviceId[];
  savedComponentIds: HardwareComponentId[];
  initialDetailId: HardwareComponentId | null;
  onClearInitialDetail: () => void;
  onToggleSaveDevice: (id: DeviceId) => void;
  onToggleSaveComponent: (id: HardwareComponentId) => void;
  onViewIn3D: (deviceId: DeviceId, partId?: HardwareComponentId) => void;
}

const CATEGORIES: ('All' | ComponentCategory)[] = [
  'All',
  'Display',
  'Power',
  'Camera',
  'Board',
  'Body',
  'Audio',
  'Storage',
  'Controls',
];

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

function getComponentIcon(comp: HardwareComponent) {
  if (comp.category === 'Storage') return HardDrive;
  if (comp.category === 'Audio') return Speaker;
  if (comp.category === 'Controls') return Sliders;
  switch (comp.id) {
    case 'front-display':
    case 'book-display-panel':
    case 'tab-display-panel':
    case 'watch-display':
    case 'view-display-panel':
    case 'cam-display-screen':
    case 'home-led-ring':
    case 'air-led-indicators':
    case 'keys-rgb-strip':
    case 'mon-display-panel':
    case 'pwr-led-display':
    case 'car-touchscreen':
    case 'lamp-led-panel':
    case 'ip17-display':
    case 'fold7-main-display':
    case 'fold7-cover-display':
    case 'sw2-display':
    case 'q3s-left-lens':
    case 'q3s-right-lens':
    case 'gp13-front-display':
    case 'gp13-rear-touchscreen':
    case 'v15-lcd':
    case 'nb2-handlebar-display':
    case 'nb2-front-light':
    case 'nb2-rear-light':
    case 'ipd-control-panel':
      return Monitor;
    case 'battery':
    case 'book-battery':
    case 'sound-battery':
    case 'play-psu':
    case 'tab-battery':
    case 'watch-battery':
    case 'watch-charging-contacts':
    case 'view-power-supply':
    case 'cam-battery':
    case 'home-power-cable':
    case 'buds-case-battery':
    case 'drone-battery':
    case 'air-psu':
    case 'keys-battery':
    case 'mouse-battery':
    case 'mon-psu':
    case 'pwr-battery-cells':
    case 'pwr-temp-sensor':
    case 'car-battery-pack':
    case 'lamp-driver-board':
    case 'lamp-power-contacts':
    case 'ip17-battery':
    case 'fold7-battery':
    case 'sw2-battery':
    case 'q3s-battery':
    case 'gp13-battery':
    case 'v15-battery':
    case 'v15-charging-dock':
    case 'nb2-battery':
    case 'ka-power-cord':
    case 'sup-heating-element':
    case 'sup-power-cord':
    case 'ipd-heating-element':
    case 'ipd-power-cord':
      return BatteryCharging;
    case 'camera-module':
    case 'phone-front-camera':
    case 'book-webcam':
    case 'tab-front-camera':
    case 'tab-rear-camera':
    case 'cam-lens':
    case 'cam-sensor':
    case 'cam-viewfinder':
    case 'drone-gimbal':
    case 'drone-obstacle-sensors':
    case 'mouse-optical-sensor':
    case 'ip17-rear-camera':
    case 'ip17-front-camera':
    case 'fold7-rear-camera':
    case 'fold7-front-camera':
    case 'q3s-tracking-cameras':
    case 'gp13-sensor':
    case 'gp13-lens':
    case 'v15-laser':
      return Camera;
    case 'logic-board':
    case 'book-motherboard':
    case 'sound-bluetooth':
    case 'play-motherboard':
    case 'play-cooling-fan':
    case 'play-heatsink':
    case 'tab-motherboard':
    case 'watch-motherboard':
    case 'view-motherboard':
    case 'view-wifi-bt':
    case 'cam-processor':
    case 'home-motherboard':
    case 'home-wifi-bt':
    case 'buds-h3-board':
    case 'drone-motor-fl':
    case 'drone-motor-fr':
    case 'drone-motor-rl':
    case 'drone-motor-rr':
    case 'air-motherboard':
    case 'air-wifi-radio':
    case 'keys-bluetooth':
    case 'mouse-dongle':
    case 'mon-scaler-board':
    case 'pwr-pcb':
    case 'car-front-motor':
    case 'car-electric-motor':
    case 'cycle-drivetrain':
    case 'lamp-color-chip':
    case 'lamp-wireless-module':
    case 'ip17-a19-board':
    case 'fold7-board':
    case 'sw2-main-board':
    case 'q3s-board':
    case 'gp13-processor':
    case 'v15-motor':
    case 'nb2-motor':
    case 'ka-motor-head':
    case 'sup-v9-motor':
    case 'sup-heat-board':
    case 'ipd-pressure-sensor':
      return Cpu;
    case 'speaker':
    case 'home-tweeter':
    case 'home-woofer':
    case 'buds-drivers':
    case 'ip17-speaker':
    case 'fold7-speaker':
    case 'sw2-speakers':
    case 'q3s-speaker':
      return Speaker;
    case 'charging-port':
    case 'book-magsafe':
    case 'play-usb-ports':
    case 'play-hdmi-port':
    case 'tab-usbc-port':
    case 'tab-smart-connector':
    case 'view-hdmi-usb':
    case 'buds-usbc-port':
    case 'air-ethernet-ports':
    case 'keys-usbc-cable':
    case 'mouse-usbc-port':
    case 'mon-ports':
    case 'mon-displayport':
    case 'mon-hdmi-port':
    case 'pwr-usbc-port':
    case 'pwr-usbc-port-2':
    case 'pwr-usba-port':
    case 'pwr-cable':
    case 'car-charging-port':
    case 'ip17-usbc-port':
    case 'fold7-usbc-port':
    case 'sw2-usbc-port':
    case 'q3s-usbc-port':
    case 'gp13-usbc-port':
      return Plug;
    case 'phone-s-pen':
    case 'watch-crown':
    case 'watch-side-button':
    case 'cam-hot-shoe':
    case 'drone-remote-controller':
      return Sliders;
    case 'sim-tray':
    case 'sound-carrying-case':
    case 'lamp-hue-bridge':
    case 'ip17-sim-esim':
      return Shield;
    case 'watch-hr-sensor':
    case 'buds-hr-sensor':
    case 'air-antennas':
      return Radio;
    default:
      return Layers;
  }
}

export function LibraryView({
  savedDeviceIds,
  savedComponentIds,
  initialDetailId,
  onClearInitialDetail,
  onToggleSaveDevice,
  onToggleSaveComponent,
  onViewIn3D,
}: LibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDevice, setSelectedDevice] = useState<'All' | DeviceId>('All');
  const [selectedCategory, setSelectedCategory] = useState<'All' | ComponentCategory>('All');
  const [activeDetailId, setActiveDetailId] = useState<HardwareComponentId | null>(
    initialDetailId
  );
  const [activeDeviceModal, setActiveDeviceModal] = useState<PhoneModel | null>(null);

  const resolvedDetailId = initialDetailId ?? activeDetailId;
  const detailComponent: HardwareComponent | null =
    HARDWARE_COMPONENTS.find((c) => c.id === resolvedDetailId) ?? null;

  const filteredDevices = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_DEVICES.filter((dev) => {
      const matchesDev = selectedDevice === 'All' || dev.id === selectedDevice;
      const matchesQuery =
        !q ||
        dev.name.toLowerCase().includes(q) ||
        dev.deviceType.toLowerCase().includes(q) ||
        dev.summary.toLowerCase().includes(q);
      return matchesDev && matchesQuery;
    });
  }, [searchQuery, selectedDevice]);

  const filteredComponents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return HARDWARE_COMPONENTS.filter((comp) => {
      const matchesDevice = selectedDevice === 'All' || comp.deviceId === selectedDevice;
      const matchesCat = selectedCategory === 'All' || comp.category === selectedCategory;
      const dev = ALL_DEVICES.find((d) => d.id === comp.deviceId);
      const matchesQuery =
        !q ||
        comp.name.toLowerCase().includes(q) ||
        comp.shortRole.toLowerCase().includes(q) ||
        comp.category.toLowerCase().includes(q) ||
        (dev && dev.name.toLowerCase().includes(q)) ||
        comp.specs.some((s) => s.value.toLowerCase().includes(q));
      return matchesDevice && matchesCat && matchesQuery;
    });
  }, [searchQuery, selectedDevice, selectedCategory]);

  const closeDetail = () => {
    setActiveDetailId(null);
    onClearInitialDetail();
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 pb-24 sm:px-6 md:py-10 md:pb-16 space-y-8">
      {/* Header & Search */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1.5">
          <h1 className="font-display text-3xl font-bold text-white">
            Library
          </h1>
          <p className="text-base text-slate-300">
            Browse all {ALL_DEVICES.length} devices and {HARDWARE_COMPONENTS.length} parts.
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <label htmlFor="library-search" className="sr-only">
            Search devices and components
          </label>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            id="library-search"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search device, part, or spec..."
            className="min-h-[48px] w-full rounded-xl border border-white/15 bg-[#11131A] py-2.5 pl-11 pr-9 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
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

      {/* Device Filter Bar */}
      <div className="space-y-3 border-b border-white/10 pb-5">
        <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#11131A] p-1 border border-white/10 w-fit">
          <button
            type="button"
            onClick={() => setSelectedDevice('All')}
            className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              selectedDevice === 'All'
                ? 'bg-violet-500 text-white font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            All Devices
          </button>
          {ALL_DEVICES.map((dev) => {
            const active = selectedDevice === dev.id;
            return (
              <button
                key={dev.id}
                type="button"
                onClick={() => setSelectedDevice(dev.id)}
                className={`min-h-[44px] rounded-lg px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-violet-500 text-white font-semibold'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {dev.name}
              </button>
            );
          })}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#11131A] p-1 border border-white/10">
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-white/12 text-white font-semibold'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-mono-tech text-xs text-slate-400">
            {filteredComponents.length} of {HARDWARE_COMPONENTS.length} parts
          </p>
        </div>
      </div>

      {/* Complete Devices Shelf */}
      {selectedCategory === 'All' && filteredDevices.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-lg font-semibold text-white">Complete Devices</h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {filteredDevices.map((dev) => {
              const Icon = getDeviceIcon(dev.id);
              const saved = savedDeviceIds.includes(dev.id);
              const visual = DEVICE_STUDIO_VISUALS[dev.id];
              const isReal = dev.verified === 'real';
              return (
                <div
                  key={dev.id}
                  className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11131A] p-5 transition-colors hover:border-violet-400/40"
                >
                  <div>
                    <StudioVisualImage
                      src={visual.url}
                      alt={visual.alt}
                      aspectClass="aspect-[4/3]"
                      FallbackIcon={Icon}
                    />
                    <div className="mt-3.5 flex items-center justify-between gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          isReal
                            ? 'bg-violet-500/20 text-violet-300'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {isReal ? 'Real device' : 'Concept — example device'}
                      </span>
                      <button
                        type="button"
                        onClick={() => onToggleSaveDevice(dev.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                          saved
                            ? 'border-violet-400/50 bg-violet-500/20 text-violet-300'
                            : 'border-white/10 bg-[#090B0F] text-slate-400 hover:text-white'
                        }`}
                      >
                        {saved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                        <span>{saved ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>
                    <p className="mt-2.5 text-xs text-slate-400">
                      {dev.deviceType} · {dev.releaseYear}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {dev.name}
                    </h3>
                    {!isReal && (
                      <p className="mt-1 text-xs text-slate-400">
                        Example device — specs are illustrative, not a real model.
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={() => setActiveDeviceModal(dev)}
                      className="min-h-[48px] flex-1 rounded-xl border border-white/12 bg-[#090B0F] px-3 py-2 text-xs font-medium text-white hover:border-violet-400/40 whitespace-nowrap"
                    >
                      Specs
                    </button>
                    <button
                      type="button"
                      onClick={() => onViewIn3D(dev.id)}
                      className="min-h-[48px] inline-flex items-center gap-1 rounded-xl bg-violet-500 px-3.5 py-2 text-xs font-semibold text-white hover:bg-violet-400 whitespace-nowrap"
                    >
                      <span>Explore</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Hardware Parts Grid */}
      <section className="space-y-4">
        <h2 className="font-display text-lg font-semibold text-white">
          Hardware Parts &amp; Modules
        </h2>

        {filteredComponents.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#11151C] p-12 text-center space-y-3">
            <p className="text-base font-medium text-white">No matching components found</p>
            <p className="text-sm text-slate-400">
              Reset your search or filters to browse all {HARDWARE_COMPONENTS.length} parts.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedDevice('All');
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
              const Icon = getComponentIcon(comp);
              const saved = savedComponentIds.includes(comp.id);
              const primarySpec = comp.specs[0];
              const dev = ALL_DEVICES.find((d) => d.id === comp.deviceId);

              return (
                <div
                  key={comp.id}
                  className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C] p-6 transition-colors hover:border-white/25"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#090B0F] text-violet-400">
                        <Icon className="h-5 w-5" />
                      </div>
                      <button
                        type="button"
                        onClick={() => onToggleSaveComponent(comp.id)}
                        aria-label={
                          saved ? `Remove ${comp.name} from collection` : `Save ${comp.name}`
                        }
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors ${
                          saved
                            ? 'border-violet-400/50 bg-violet-500/15 text-violet-300'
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

                    <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-slate-400">
                      <span>{dev?.name}</span>
                      <span aria-hidden="true">·</span>
                      <span>{comp.category}</span>
                    </div>

                    <h3 className="mt-1 font-display text-lg font-semibold text-white">
                      {comp.name}
                    </h3>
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
                        onClick={() => onViewIn3D(comp.deviceId, comp.id)}
                        className="min-h-[48px] inline-flex items-center gap-1.5 rounded-xl bg-violet-500/15 px-3 py-2 text-xs font-semibold text-violet-300 hover:bg-violet-500/25 whitespace-nowrap"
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
      </section>

      {/* Complete Device Detail Modal */}
      {activeDeviceModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="device-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveDeviceModal(null)}
        >
          <div
            className="max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/15 bg-[#11151C] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-md px-2.5 py-0.5 text-xs font-semibold ${
                      activeDeviceModal.verified === 'real'
                        ? 'bg-violet-500/20 text-violet-300'
                        : 'bg-white/10 text-slate-300'
                    }`}
                  >
                    {activeDeviceModal.verified === 'real'
                      ? 'Real device'
                      : 'Concept — example device'}
                  </span>
                  <span className="text-xs text-slate-400">
                    {activeDeviceModal.deviceType} · {activeDeviceModal.releaseYear} ·{' '}
                    {activeDeviceModal.source}
                  </span>
                </div>
                <h2
                  id="device-modal-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  {activeDeviceModal.name}
                </h2>
                <p className="text-sm text-slate-300 pt-1">
                  {activeDeviceModal.verified === 'real'
                    ? activeDeviceModal.summary
                    : 'Example device — specs are illustrative, not a real model.'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDeviceModal(null)}
                aria-label="Close device details"
                className="rounded-lg border border-white/10 p-2 text-slate-400 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {(() => {
              const modalVisual = DEVICE_STUDIO_VISUALS[activeDeviceModal.id];
              const modalExploded = EXPLODED_ILLUSTRATIONS[activeDeviceModal.id];
              return (
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <StudioVisualImage
                      src={modalVisual.url}
                      alt={modalVisual.alt}
                      aspectClass="aspect-[4/3]"
                      eager
                    />
                    <p className="text-[11px] text-slate-400">
                      {modalVisual.sourceKind === 'nano-banana-render'
                        ? 'AI-generated visual (Nano Banana)'
                        : 'Studio product visual'}{' '}
                      · {modalVisual.caption}
                    </p>
                  </div>
                  {modalExploded && (
                    <div className="space-y-1.5">
                      <StudioVisualImage
                        src={modalExploded.url}
                        alt={modalExploded.alt}
                        aspectClass="aspect-[4/3]"
                        eager
                      />
                      <p className="text-[11px] text-violet-400">
                        AI-generated exploded technical illustration (Nano Banana)
                      </p>
                    </div>
                  )}
                </div>
              );
            })()}

            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              {activeDeviceModal.fullSpecs.map((group) => (
                <div key={group.group} className="space-y-2.5">
                  <h3 className="font-display text-sm font-semibold text-white border-b border-white/10 pb-1.5">
                    {group.group}
                  </h3>
                  <dl className="space-y-2">
                    {group.items.map((item) => (
                      <div key={item.label} className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs text-slate-400 shrink-0">{item.label}</dt>
                        <dd className="font-mono-tech text-xs text-slate-200 text-right">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => onToggleSaveDevice(activeDeviceModal.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors ${
                  savedDeviceIds.includes(activeDeviceModal.id)
                    ? 'border-violet-400/50 bg-violet-500/15 text-violet-300'
                    : 'border-white/15 bg-[#090B0F] text-slate-200 hover:border-white/30'
                }`}
              >
                {savedDeviceIds.includes(activeDeviceModal.id) ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Bookmark className="h-4 w-4" />
                )}
                <span>
                  {savedDeviceIds.includes(activeDeviceModal.id)
                    ? 'Saved in Collection'
                    : 'Save to Collection'}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  const id = activeDeviceModal.id;
                  setActiveDeviceModal(null);
                  onViewIn3D(id);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-400 min-h-[48px]"
              >
                <span>View {activeDeviceModal.name} in 3D</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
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
                  {ALL_DEVICES.find((d) => d.id === detailComponent.deviceId)?.name} ·{' '}
                  {detailComponent.category} ·{' '}
                  {detailComponent.is3DLayer ? 'Core 3D Part' : 'Integrated Module'}
                </p>
                <h2
                  id="component-detail-title"
                  className="font-display text-2xl font-bold text-white"
                >
                  {detailComponent.name}
                </h2>
                <p className="text-sm text-violet-300">{detailComponent.shortRole}</p>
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
                <h3 className="text-xs font-semibold text-violet-400">Fun Fact</h3>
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
                    ? 'border-violet-400/50 bg-violet-500/15 text-violet-300'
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
                  const { deviceId, id } = detailComponent;
                  closeDetail();
                  onViewIn3D(deviceId, id);
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-400 min-h-[48px]"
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
