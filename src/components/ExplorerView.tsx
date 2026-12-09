import { useCallback, useEffect, useRef, useState } from 'react';
import {
  BatteryCharging,
  Bike,
  Bookmark,
  Camera,
  Car,
  Check,
  ChevronDown,
  ChevronUp,
  Ear,
  Eye,
  Gamepad2,
  Headphones,
  Keyboard,
  LampDesk,
  Laptop,
  Layers,
  MessageSquare,
  Monitor,
  Mouse,
  Plane,
  RotateCcw,
  RotateCw,
  Router,
  Scan,
  Smartphone,
  Speaker,
  SwitchCamera,
  Tablet,
  Tv,
  Watch,
  X,
} from 'lucide-react';
import {
  ALL_DEVICES,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  LayerPartId,
} from '../data/hardwareData';
import { SmartphoneCanvas } from './SmartphoneCanvas';

interface ExplorerViewProps {
  activeDeviceId: DeviceId;
  explodePercent: number;
  selectedComponentId: HardwareComponentId | null;
  savedDeviceIds: DeviceId[];
  savedComponentIds: HardwareComponentId[];
  focusPartTrigger: { partId: LayerPartId; seq: number } | null;
  onSelectDevice: (deviceId: DeviceId) => void;
  onChangeExplode: (val: number) => void;
  onSelectComponent: (id: HardwareComponentId | null) => void;
  onToggleSaveDevice: (deviceId: DeviceId) => void;
  onToggleSaveComponent: (id: HardwareComponentId) => void;
  onAskAssistant: (question: string) => void;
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
    case 'vision-one':
    default:
      return Smartphone;
  }
}

export function ExplorerView({
  activeDeviceId,
  explodePercent,
  selectedComponentId,
  savedDeviceIds,
  savedComponentIds,
  focusPartTrigger,
  onSelectDevice,
  onChangeExplode,
  onSelectComponent,
  onToggleSaveDevice,
  onToggleSaveComponent,
  onAskAssistant,
}: ExplorerViewProps) {
  const [autoRotate, setAutoRotate] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [resetSeq, setResetSeq] = useState(0);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  // Camera-overlay AR state
  const [arActive, setArActive] = useState(false);
  const [arStarting, setArStarting] = useState(false);
  const [arError, setArError] = useState<string | null>(null);
  const [arFacingMode, setArFacingMode] = useState<'environment' | 'user'>('environment');
  const [arHasMultiCam, setArHasMultiCam] = useState(false);
  const arVideoRef = useRef<HTMLVideoElement | null>(null);
  const arStreamRef = useRef<MediaStream | null>(null);
  const isMountedRef = useRef(true);

  const stopArTracks = useCallback(() => {
    if (arStreamRef.current) {
      arStreamRef.current.getTracks().forEach((track) => track.stop());
      arStreamRef.current = null;
    }
    if (arVideoRef.current) {
      arVideoRef.current.srcObject = null;
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      stopArTracks();
    };
  }, [stopArTracks]);

  useEffect(() => {
    if (arActive && arVideoRef.current && arStreamRef.current) {
      arVideoRef.current.srcObject = arStreamRef.current;
      void arVideoRef.current.play().catch(() => {});
    }
  }, [arActive]);

  const startArMode = useCallback(
    async (requestedFacing: 'environment' | 'user' = arFacingMode) => {
      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setArActive(false);
        setArError('AR needs camera access — allow the camera, or keep exploring in 3D.');
        return;
      }

      stopArTracks();
      setArStarting(true);
      setArError(null);

      try {
        let stream: MediaStream;
        try {
          stream = await navigator.mediaDevices.getUserMedia({
            video: {
              facingMode: { ideal: requestedFacing },
              width: { ideal: 1280 },
              height: { ideal: 720 },
            },
            audio: false,
          });
        } catch {
          stream = await navigator.mediaDevices.getUserMedia({
            video: true,
            audio: false,
          });
        }

        if (!isMountedRef.current) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        arStreamRef.current = stream;
        setArFacingMode(requestedFacing);
        setArActive(true);
        setArStarting(false);

        if (navigator.mediaDevices.enumerateDevices) {
          void navigator.mediaDevices
            .enumerateDevices()
            .then((devices) => {
              if (!isMountedRef.current) return;
              const cams = devices.filter((d) => d.kind === 'videoinput');
              setArHasMultiCam(cams.length > 1);
            })
            .catch(() => {});
        }
      } catch {
        stopArTracks();
        if (!isMountedRef.current) return;
        setArActive(false);
        setArStarting(false);
        setArError('AR needs camera access — allow the camera, or keep exploring in 3D.');
      }
    },
    [arFacingMode, stopArTracks]
  );

  const exitArMode = useCallback(() => {
    stopArTracks();
    setArActive(false);
    setArStarting(false);
  }, [stopArTracks]);

  const activeDevice =
    ALL_DEVICES.find((d) => d.id === activeDeviceId) ?? ALL_DEVICES[0];

  const deviceLayers = HARDWARE_COMPONENTS.filter(
    (c) => c.deviceId === activeDeviceId && c.is3DLayer
  ).sort((a, b) => (a.layerOrder ?? 0) - (b.layerOrder ?? 0));

  const selectedComponent =
    HARDWARE_COMPONENTS.find(
      (c) => c.id === selectedComponentId && c.deviceId === activeDeviceId
    ) ?? null;

  const active3DPartId: LayerPartId | null = selectedComponent
    ? selectedComponent.linked3DPartId
    : null;

  const isComponentSaved = selectedComponent
    ? savedComponentIds.includes(selectedComponent.id)
    : false;
  const isDeviceSaved = savedDeviceIds.includes(activeDeviceId);

  const handleReassemble = () => {
    onChangeExplode(0);
  };

  const handleResetView = () => {
    setResetSeq((s) => s + 1);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-5 pb-24 sm:px-6 md:py-6 md:pb-12 space-y-5">
      {/* Device Switcher & Save Device Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="tablist"
          aria-label="Select 3D device"
          className="flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-[#11151C] p-1"
        >
          {ALL_DEVICES.map((device) => {
            const Icon = getDeviceIcon(device.id);
            const active = device.id === activeDeviceId;
            return (
              <button
                key={device.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectDevice(device.id)}
                className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-sky-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:bg-white/[0.04] hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{device.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start shrink-0 sm:self-auto">
          <button
            type="button"
            disabled={arStarting}
            onClick={() => (arActive ? exitArMode() : void startArMode(arFacingMode))}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 disabled:opacity-60 ${
              arActive
                ? 'border-rose-400/50 bg-rose-500/15 text-rose-200 hover:border-rose-400'
                : 'border-sky-400/50 bg-sky-500/15 text-sky-300 hover:bg-sky-500/25'
            }`}
          >
            {arActive ? <X className="h-3.5 w-3.5" /> : <Scan className="h-3.5 w-3.5" />}
            <span>
              {arStarting ? 'Opening Camera…' : arActive ? 'Exit AR' : 'View in AR'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onToggleSaveDevice(activeDeviceId)}
            className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
              isDeviceSaved
                ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                : 'border-white/12 bg-[#11151C] text-slate-200 hover:border-white/25'
            }`}
          >
            {isDeviceSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
            <span>{isDeviceSaved ? `${activeDevice.name} Saved` : `Save ${activeDevice.name}`}</span>
          </button>
        </div>
      </div>

      {/* AR Fallback Notice (camera blocked/unavailable) */}
      {arError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-200"
        >
          <span>{arError}</span>
          <button
            type="button"
            onClick={() => setArError(null)}
            aria-label="Dismiss AR camera notice"
            className="rounded-lg border border-amber-300/30 px-2.5 py-1 text-[11px] font-medium text-amber-100 hover:bg-amber-500/20 whitespace-nowrap"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Unobstructed 3D / AR Camera-Overlay Stage */}
      <div
        className={`relative h-[50vh] min-h-[360px] w-full overflow-hidden rounded-2xl border lg:h-[58vh] ${
          arActive ? 'border-sky-400/60 bg-black' : 'border-white/10 bg-[#0B0E14]'
        }`}
      >
        {arActive && (
          <video
            ref={arVideoRef}
            playsInline
            muted
            autoPlay
            aria-label="Live camera feed for AR overlay"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}

        <SmartphoneCanvas
          deviceId={activeDeviceId}
          explodePercent={explodePercent}
          selectedPartId={active3DPartId}
          autoRotate={autoRotate}
          xrayMode={xrayMode}
          arMode={arActive}
          cameraResetTrigger={resetSeq}
          focusPartTrigger={focusPartTrigger}
          onSelectPart={(partId) => onSelectComponent(partId)}
        />

        {/* Minimal Top-Left Model Badge */}
        <div className="pointer-events-none absolute left-4 top-4 max-w-[calc(100%-9.5rem)] rounded-lg border border-white/10 bg-[#090B0F]/90 px-3 py-1.5">
          <p className="font-display text-xs font-semibold text-white">
            {activeDevice.name} · {arActive ? 'Camera-Overlay AR' : activeDevice.deviceType}
          </p>
          <p className="text-[11px] text-slate-300">
            {arActive
              ? 'Live camera overlay (no room tracking or WebXR spatial anchoring) · Drag, zoom & tap parts'
              : 'Drag to rotate · Scroll to zoom · Click part to inspect'}
          </p>
        </div>

        {/* Top-Right AR Controls when active */}
        {arActive && (
          <div className="absolute right-4 top-4 flex items-center gap-2">
            {arHasMultiCam && (
              <button
                type="button"
                onClick={() =>
                  void startArMode(arFacingMode === 'environment' ? 'user' : 'environment')
                }
                aria-label="Switch AR camera"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#090B0F]/90 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-white whitespace-nowrap"
              >
                <SwitchCamera className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Flip Camera</span>
              </button>
            )}
            <button
              type="button"
              onClick={exitArMode}
              className="inline-flex items-center gap-1.5 rounded-lg border border-rose-400/50 bg-[#090B0F]/95 px-3 py-1.5 text-xs font-semibold text-rose-200 hover:border-rose-400 hover:text-white whitespace-nowrap"
            >
              <X className="h-3.5 w-3.5" />
              <span>Exit AR</span>
            </button>
          </div>
        )}

        {/* Collapsible Bottom Control Dock (solid dark rgba, zero backdrop-blur over WebGL) */}
        <div className="pointer-events-none absolute inset-x-0 bottom-3 flex flex-col items-center px-3">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            className="pointer-events-auto mb-1.5 inline-flex items-center gap-1 rounded-t-lg border border-b-0 border-white/12 bg-[#11151C] px-3 py-1 text-[11px] font-medium text-slate-300 hover:text-white"
          >
            {dockCollapsed ? (
              <>
                <ChevronUp className="h-3.5 w-3.5" />
                <span>Show Controls</span>
              </>
            ) : (
              <>
                <ChevronDown className="h-3.5 w-3.5" />
                <span>Hide Controls</span>
              </>
            )}
          </button>

          {!dockCollapsed && (
            <div className="pointer-events-auto flex w-full max-w-[900px] flex-col gap-3 rounded-xl border border-white/12 bg-[#11151C]/95 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
              {/* Explode Slider 0-100% */}
              <div className="flex flex-1 items-center gap-3 min-w-[200px]">
                <Layers className="h-4 w-4 shrink-0 text-sky-400" />
                <label
                  htmlFor="explode-slider"
                  className="text-xs font-medium text-slate-300 whitespace-nowrap"
                >
                  Explode
                </label>
                <input
                  id="explode-slider"
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={explodePercent}
                  onChange={(e) => onChangeExplode(Number(e.target.value))}
                  className="vision-slider w-full"
                />
                <span className="font-mono-tech w-10 text-right text-xs font-medium text-sky-300">
                  {explodePercent}%
                </span>
              </div>

              {/* Action Toggles */}
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleReassemble}
                  disabled={explodePercent === 0}
                  className="rounded-lg border border-white/12 bg-[#090B0F] px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-white/25 disabled:opacity-40 whitespace-nowrap"
                >
                  Reassemble
                </button>

                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  aria-pressed={autoRotate}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    autoRotate
                      ? 'border-sky-400/60 bg-sky-500/20 text-sky-300'
                      : 'border-white/12 bg-[#090B0F] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <RotateCw className="h-3.5 w-3.5" />
                  <span>Auto-Rotate</span>
                </button>

                <button
                  type="button"
                  onClick={() => setXrayMode((v) => !v)}
                  aria-pressed={xrayMode}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                    xrayMode
                      ? 'border-sky-400/60 bg-sky-500/20 text-sky-300'
                      : 'border-white/12 bg-[#090B0F] text-slate-300 hover:border-white/25'
                  }`}
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>X-Ray</span>
                </button>

                <button
                  type="button"
                  onClick={handleResetView}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-[#090B0F] px-3 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/25 hover:text-white whitespace-nowrap"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset View</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Parts listed as buttons directly below the 3D view */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xs font-medium text-slate-400">
            {activeDevice.name} Parts ({deviceLayers.length})
          </h2>
          {selectedComponent && (
            <button
              type="button"
              onClick={() => onSelectComponent(null)}
              className="text-xs font-medium text-slate-400 hover:text-white"
            >
              Clear Selection
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {deviceLayers.map((part, index) => {
            const isSelected = active3DPartId === part.id;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() =>
                  onSelectComponent(selectedComponent?.id === part.id ? null : part.id)
                }
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'border-sky-400 bg-sky-500/20 text-white'
                    : 'border-white/10 bg-[#11151C] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                <span className="font-mono-tech text-[11px] text-slate-400">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{part.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Component Info Panel */}
      {selectedComponent ? (
        <section
          aria-live="polite"
          className="rounded-2xl border border-white/10 bg-[#11151C] p-6"
        >
          <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                <span>{activeDevice.name}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedComponent.category}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {selectedComponent.is3DLayer
                    ? `Part ${(selectedComponent.layerOrder ?? 0) + 1} of ${deviceLayers.length}`
                    : `Integrated inside ${
                        HARDWARE_COMPONENTS.find(
                          (c) => c.id === selectedComponent.linked3DPartId
                        )?.name ?? 'Assembly'
                      }`}
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-white">
                {selectedComponent.name}
              </h3>
              <p className="text-sm text-sky-300">{selectedComponent.shortRole}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => onToggleSaveComponent(selectedComponent.id)}
                className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isComponentSaved
                    ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                    : 'border-white/15 bg-[#090B0F] text-slate-200 hover:border-white/30'
                }`}
              >
                {isComponentSaved ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  <Bookmark className="h-3.5 w-3.5" />
                )}
                <span>{isComponentSaved ? 'Saved' : 'Save Component'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onAskAssistant(
                    `Tell me about the ${selectedComponent.name} in ${activeDevice.name}`
                  )
                }
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-[#090B0F] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-white/30 whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5 text-sky-400" />
                <span>Ask AI</span>
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-5">
              <div>
                <h4 className="text-xs font-semibold text-slate-400">Function</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-200">
                  {selectedComponent.functionDesc}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-slate-400">Materials</h4>
                <p className="mt-1.5 text-sm text-slate-300">{selectedComponent.materials}</p>
              </div>

              <div className="rounded-xl border border-white/8 bg-[#090B0F] p-4">
                <h4 className="text-xs font-semibold text-sky-400">Engineering Fun Fact</h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {selectedComponent.funFact}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <h4 className="text-xs font-semibold text-slate-400 mb-3">
                Component Specifications
              </h4>
              <dl className="divide-y divide-white/8 rounded-xl border border-white/8 bg-[#090B0F]">
                {selectedComponent.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 px-4 py-3"
                  >
                    <dt className="text-xs text-slate-400 shrink-0">{spec.label}</dt>
                    <dd className="font-mono-tech text-xs font-medium text-white text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      ) : (
        <section className="rounded-2xl border border-white/10 bg-[#11151C] p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1">
              <h3 className="font-display text-base font-semibold text-white">
                Select any 3D part of {activeDevice.name} to inspect its hardware details
              </h3>
              <p className="text-sm text-slate-400">
                Slide Explode above to separate all {deviceLayers.length} parts or toggle X-Ray to
                inspect internal architecture.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onChangeExplode(75)}
              className="rounded-xl bg-sky-500/15 px-4 py-2.5 text-xs font-semibold text-sky-300 hover:bg-sky-500/25 whitespace-nowrap shrink-0"
            >
              Explode to 75%
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
