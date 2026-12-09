import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BatteryCharging,
  Bike,
  Bookmark,
  Camera,
  Car,
  Check,
  Ear,
  Eye,
  Flame,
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
  Send,
  Smartphone,
  Speaker,
  SwitchCamera,
  Tablet,
  Tv,
  Utensils,
  Watch,
  Wind,
  X,
} from 'lucide-react';
import {
  ALL_DEVICES,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  LayerPartId,
  queryHardwareAssistant,
} from '../data/hardwareData';
import {
  askGeminiAssistant,
  ExplorerActionIntent,
} from '../utils/geminiClient';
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
}

interface InlineMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  source?: 'gemini' | 'offline';
  relatedPartIds?: HardwareComponentId[];
  explorerAction?: ExplorerActionIntent | null;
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
}: ExplorerViewProps) {
  const [autoRotate, setAutoRotate] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [resetSeq, setResetSeq] = useState(0);

  // Camera-overlay preview AR state
  const [arActive, setArActive] = useState(false);
  const [arStarting, setArStarting] = useState(false);
  const [arError, setArError] = useState<string | null>(null);
  const [arFacingMode, setArFacingMode] = useState<'environment' | 'user'>('environment');
  const [arHasMultiCam, setArHasMultiCam] = useState(false);
  const arVideoRef = useRef<HTMLVideoElement | null>(null);
  const arStreamRef = useRef<MediaStream | null>(null);
  const isMountedRef = useRef(true);

  // Compact inline Ask AI drawer
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiMessages, setAiMessages] = useState<InlineMessage[]>([]);
  const aiMessagesRef = useRef<InlineMessage[]>(aiMessages);
  aiMessagesRef.current = aiMessages;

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
        setArError('Camera access is needed for the AR preview — keep exploring in 3D.');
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
        setArError('Camera access was blocked — you can keep exploring the 3D model here.');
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

  const isRealDevice = activeDevice.verified === 'real';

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

  const sendInlineQuestion = useCallback(
    async (questionText: string) => {
      const trimmed = questionText.trim();
      if (!trimmed || aiLoading) return;

      const userMsg: InlineMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
      };
      const history = aiMessagesRef.current.slice(-4).map((m) => ({
        role: m.role === 'user' ? ('user' as const) : ('model' as const),
        text: m.text,
      }));

      setAiMessages((prev) => [...prev, userMsg]);
      setAiInput('');
      setAiLoading(true);

      const outcome = await askGeminiAssistant({
        question: trimmed,
        history,
        explorerContext: {
          deviceId: activeDeviceId,
          selectedComponentId,
          explodePercent,
        },
      });

      if (!isMountedRef.current) return;
      setAiLoading(false);

      if (outcome.source === 'gemini') {
        setAiMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            source: 'gemini',
            text: outcome.answer,
            relatedPartIds: outcome.relatedPartIds,
            explorerAction: outcome.explorerAction,
          },
        ]);
      } else {
        const offline = queryHardwareAssistant(trimmed);
        setAiMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            source: 'offline',
            text: offline.answer,
            relatedPartIds: offline.relatedPartIds,
          },
        ]);
      }
    },
    [activeDeviceId, aiLoading, explodePercent, selectedComponentId]
  );

  const openAiWithPrompt = (promptText?: string) => {
    setAiOpen(true);
    if (promptText) {
      void sendInlineQuestion(promptText);
    }
  };

  const handleAiSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendInlineQuestion(aiInput);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-6 pb-28 sm:px-6 md:pb-14 space-y-6">
      {/* Device Selector + Main Action Row */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {activeDevice.name}
            </h1>
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${
                isRealDevice
                  ? 'border border-violet-500/40 bg-violet-500/20 text-violet-300'
                  : 'bg-white/10 text-slate-300'
              }`}
            >
              {isRealDevice ? 'Real device' : 'Concept — example device'}
            </span>
          </div>
          <p className="text-sm text-slate-400">
            {isRealDevice
              ? `Source: ${activeDevice.source}`
              : 'Example device — specs are illustrative, not a real model.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => onToggleSaveDevice(activeDeviceId)}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
              isDeviceSaved
                ? 'border-violet-400 bg-violet-500/20 text-white'
                : 'border-white/15 bg-[#11131A] text-white hover:border-violet-400/50'
            }`}
          >
            {isDeviceSaved ? <Check className="h-4 w-4 text-violet-300" /> : <Bookmark className="h-4 w-4 text-violet-300" />}
            <span>{isDeviceSaved ? 'Saved to Collection' : 'Save to Collection'}</span>
          </button>

          <button
            type="button"
            disabled={arStarting}
            onClick={() => (arActive ? exitArMode() : void startArMode(arFacingMode))}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap disabled:opacity-60 ${
              arActive
                ? 'border-rose-400/50 bg-rose-500/20 text-rose-100'
                : 'border-white/15 bg-[#11131A] text-white hover:border-violet-400/50'
            }`}
          >
            {arActive ? <X className="h-4 w-4" /> : <Scan className="h-4 w-4 text-violet-400" />}
            <span>{arStarting ? 'Opening...' : arActive ? 'Exit AR' : 'View in AR'}</span>
          </button>

          <button
            type="button"
            onClick={() => openAiWithPrompt()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#11131A] px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/60 hover:text-white whitespace-nowrap"
          >
            <MessageSquare className="h-3.5 w-3.5 text-violet-400" />
            <span>Ask AI</span>
          </button>
        </div>
      </div>

      {/* Horizontal Device Switcher */}
      <div
        role="tablist"
        aria-label="Switch device"
        className="flex items-center gap-2 overflow-x-auto pb-1"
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
              className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-violet-500 text-white font-semibold'
                  : 'border border-white/10 bg-[#11131A] text-slate-300 hover:border-white/25 hover:text-white'
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span>{device.name}</span>
            </button>
          );
        })}
      </div>

      {arError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-amber-400/35 bg-amber-500/10 px-4 py-3 text-sm text-amber-200"
        >
          <span>{arError}</span>
          <button
            type="button"
            onClick={() => setArError(null)}
            className="rounded-lg border border-amber-300/30 px-3 py-1.5 text-xs font-medium text-amber-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* 3D Stage */}
      <div
        className={`relative h-[52vh] min-h-[380px] w-full overflow-hidden rounded-2xl border lg:h-[58vh] ${
          arActive ? 'border-violet-400/60 bg-black' : 'border-white/10 bg-[#090B0F]'
        }`}
      >
        {arActive && (
          <video
            ref={arVideoRef}
            playsInline
            muted
            autoPlay
            aria-label="Live camera feed for AR preview"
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

        {/* Clear Top Prompt */}
        <div className="pointer-events-none absolute left-4 top-4 rounded-xl border border-white/12 bg-[#090B0F]/90 px-4 py-2">
          <p className="text-sm font-semibold text-white">
            {arActive
              ? 'Camera-overlay preview only'
              : selectedComponent
                ? selectedComponent.name
                : 'Tap a part'}
          </p>
        </div>

        {arActive && (
          <div className="absolute right-4 top-4 flex items-center gap-2">
            {arHasMultiCam && (
              <button
                type="button"
                onClick={() =>
                  void startArMode(arFacingMode === 'environment' ? 'user' : 'environment')
                }
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/15 bg-[#090B0F]/90 px-4 py-2 text-sm font-medium text-white"
              >
                <SwitchCamera className="h-4 w-4" />
                <span className="hidden sm:inline">Flip Camera</span>
              </button>
            )}
            <button
              type="button"
              onClick={exitArMode}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-rose-400/50 bg-[#090B0F]/95 px-4 py-2 text-sm font-semibold text-rose-200"
            >
              <X className="h-4 w-4" />
              <span>Exit AR</span>
            </button>
          </div>
        )}
      </div>

      {/* Big Explode + View Controls Bar */}
      <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#11131A] p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 items-center gap-4">
          <button
            type="button"
            onClick={() => onChangeExplode(explodePercent > 0 ? 0 : 80)}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-400 whitespace-nowrap shrink-0"
          >
            <Layers className="h-4 w-4" />
            <span>{explodePercent > 0 ? 'Reassemble' : 'Explode'}</span>
          </button>

          <input
            id="explode-slider"
            type="range"
            min={0}
            max={100}
            step={1}
            value={explodePercent}
            aria-label="Explode percentage"
            onChange={(e) => onChangeExplode(Number(e.target.value))}
            className="vision-slider w-full"
          />

          <span className="font-mono-tech w-12 text-right text-base font-semibold text-violet-300 shrink-0">
            {explodePercent}%
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-pressed={autoRotate}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              autoRotate
                ? 'border-violet-400 bg-violet-500/20 text-white'
                : 'border-white/12 bg-[#090B0F] text-slate-300 hover:text-white'
            }`}
          >
            <RotateCw className="h-4 w-4" />
            <span>Auto-Rotate</span>
          </button>

          <button
            type="button"
            onClick={() => setXrayMode((v) => !v)}
            aria-pressed={xrayMode}
            className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-colors whitespace-nowrap ${
              xrayMode
                ? 'border-violet-400 bg-violet-500/20 text-white'
                : 'border-white/12 bg-[#090B0F] text-slate-300 hover:text-white'
            }`}
          >
            <Eye className="h-4 w-4" />
            <span>X-Ray</span>
          </button>

          <button
            type="button"
            onClick={() => setResetSeq((s) => s + 1)}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-white/12 bg-[#090B0F] px-4 py-2 text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Big Part Selector Buttons */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-base font-semibold text-white">
            Parts ({deviceLayers.length})
          </h2>
          {selectedComponent && (
            <button
              type="button"
              onClick={() => onSelectComponent(null)}
              className="text-sm font-medium text-violet-400 hover:text-violet-300"
            >
              Clear selection
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2.5">
          {deviceLayers.map((part, index) => {
            const isSelected = active3DPartId === part.id;
            return (
              <button
                key={part.id}
                type="button"
                onClick={() =>
                  onSelectComponent(selectedComponent?.id === part.id ? null : part.id)
                }
                className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                  isSelected
                    ? 'border-violet-400 bg-violet-500 text-white font-semibold'
                    : 'border-white/10 bg-[#11131A] text-slate-200 hover:border-violet-400/40 hover:text-white'
                }`}
              >
                <span className="font-mono-tech text-xs opacity-75">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span>{part.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Part Card or Tap-a-Part Hint */}
      {selectedComponent ? (
        <section
          aria-live="polite"
          className="rounded-2xl border border-white/10 bg-[#11131A] p-6 space-y-6"
        >
          <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-medium text-slate-400">
                  {activeDevice.name} · {selectedComponent.category}
                </span>
                {selectedComponent.isAccessory && (
                  <span className="rounded-lg bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-slate-200">
                    Included accessory
                  </span>
                )}
              </div>
              <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                {selectedComponent.name}
              </h3>
              <p className="text-base font-medium text-violet-300">
                {selectedComponent.shortRole}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onToggleSaveComponent(selectedComponent.id)}
                className={`inline-flex min-h-[48px] items-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isComponentSaved
                    ? 'border-violet-400 bg-violet-500/20 text-white'
                    : 'border-white/15 bg-[#090B0F] text-white hover:border-violet-400/50'
                }`}
              >
                {isComponentSaved ? (
                  <Check className="h-4 w-4 text-violet-300" />
                ) : (
                  <Bookmark className="h-4 w-4 text-violet-300" />
                )}
                <span>{isComponentSaved ? 'Saved to Collection' : 'Save to Collection'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  openAiWithPrompt(
                    `Explain ${selectedComponent.name} in ${activeDevice.name} simply.`
                  )
                }
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#090B0F] px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:border-violet-400/50 hover:text-white whitespace-nowrap"
              >
                <MessageSquare className="h-3.5 w-3.5 text-violet-400" />
                <span>Ask AI</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  What it does
                </h4>
                <p className="mt-1.5 text-base leading-relaxed text-slate-200">
                  {selectedComponent.functionDesc}
                </p>
              </div>
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Key note
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  {selectedComponent.funFact}
                </p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Specifications
              </h4>
              <dl className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#090B0F]">
                {selectedComponent.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-baseline justify-between gap-4 px-4 py-3"
                  >
                    <dt className="text-sm text-slate-400 shrink-0">{spec.label}</dt>
                    <dd className="font-mono-tech text-sm font-medium text-white text-right">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      ) : (
        <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#11131A] p-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-white">Tap a part</h3>
            <p className="mt-1 text-base text-slate-300">
              Select any part in the 3D model or tap a button above to see what it does.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChangeExplode(80)}
            className="min-h-[48px] rounded-xl bg-violet-500 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-violet-400 whitespace-nowrap shrink-0"
          >
            Explode view
          </button>
        </section>
      )}

      {/* Compact Ask AI Slide-Over Drawer */}
      {aiOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ask AI about this device"
          className="fixed inset-0 z-50 flex items-end justify-end bg-black/70 sm:items-center sm:p-6"
        >
          <div className="flex h-[78vh] w-full flex-col rounded-t-2xl border border-white/15 bg-[#11131A] sm:h-[600px] sm:max-w-lg sm:rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h2 className="font-display text-lg font-bold text-white">Ask AI</h2>
                <p className="text-xs text-slate-400">
                  {activeDevice.name}
                  {selectedComponent ? ` · ${selectedComponent.name}` : ''}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setAiOpen(false)}
                aria-label="Close Ask AI"
                className="flex min-h-[48px] min-w-[48px] items-center justify-center rounded-xl border border-white/10 text-slate-300 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {aiMessages.length === 0 && (
                <div className="space-y-3">
                  <p className="text-sm text-slate-300">
                    Ask a question about {activeDevice.name} or jump straight to a part:
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {[
                      `What does the ${deviceLayers[2]?.name ?? 'battery'} do?`,
                      'Separate the battery',
                      `Summarize ${activeDevice.name} specs`,
                    ].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => void sendInlineQuestion(preset)}
                        className="min-h-[48px] rounded-xl border border-white/10 bg-[#090B0F] px-3.5 py-2 text-left text-xs font-medium text-slate-200 hover:border-violet-400"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {aiMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-violet-500 text-white font-medium'
                        : 'border border-white/10 bg-[#090B0F] text-slate-200'
                    }`}
                  >
                    <p>{msg.text}</p>

                    {msg.explorerAction && (
                      <button
                        type="button"
                        onClick={() => {
                          if (msg.explorerAction?.deviceId) {
                            onSelectDevice(msg.explorerAction.deviceId);
                          }
                          if (msg.explorerAction?.explode !== undefined) {
                            onChangeExplode(msg.explorerAction.explode);
                          }
                          if (msg.explorerAction?.partId) {
                            onSelectComponent(msg.explorerAction.partId);
                          }
                          setAiOpen(false);
                        }}
                        className="mt-3 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet-500 px-4 py-2 text-xs font-semibold text-white hover:bg-violet-400"
                      >
                        <span>{msg.explorerAction.label}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    )}

                    {msg.relatedPartIds && msg.relatedPartIds.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-2 border-t border-white/10 pt-2.5">
                        {msg.relatedPartIds.map((pid) => {
                          const found = HARDWARE_COMPONENTS.find((c) => c.id === pid);
                          if (!found) return null;
                          return (
                            <button
                              key={pid}
                              type="button"
                              onClick={() => {
                                if (found.deviceId !== activeDeviceId) {
                                  onSelectDevice(found.deviceId);
                                }
                                onSelectComponent(found.id);
                                onChangeExplode(75);
                                setAiOpen(false);
                              }}
                              className="rounded-lg bg-violet-500/20 px-2.5 py-1.5 text-xs font-medium text-violet-300 hover:bg-violet-500/30"
                            >
                              {found.name}
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {aiLoading && (
                <div className="rounded-xl border border-white/10 bg-[#090B0F] px-4 py-3 text-sm text-violet-300">
                  Thinking...
                </div>
              )}
            </div>

            <form
              onSubmit={handleAiSubmit}
              className="flex items-center gap-2 border-t border-white/10 p-4"
            >
              <input
                type="text"
                value={aiInput}
                onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask a question..."
                aria-label="Ask AI question"
                className="min-h-[48px] flex-1 rounded-xl border border-white/10 bg-[#090B0F] px-4 text-sm text-white placeholder:text-slate-500 focus:border-violet-400 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!aiInput.trim() || aiLoading}
                className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-violet-500 px-5 text-sm font-semibold text-white hover:bg-violet-400 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
