import { useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronUp,
  Eye,
  Layers,
  MessageSquare,
  RotateCcw,
  RotateCw,
} from 'lucide-react';
import {
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  LayerPartId,
  VISION_ONE_PHONE,
} from '../data/hardwareData';
import { SmartphoneCanvas } from './SmartphoneCanvas';

interface ExplorerViewProps {
  explodePercent: number;
  selectedComponentId: HardwareComponentId | null;
  savedComponentIds: HardwareComponentId[];
  focusPartTrigger: { partId: LayerPartId; seq: number } | null;
  onChangeExplode: (val: number) => void;
  onSelectComponent: (id: HardwareComponentId | null) => void;
  onToggleSaveComponent: (id: HardwareComponentId) => void;
  onAskAssistant: (question: string) => void;
}

const LAYER_PARTS = HARDWARE_COMPONENTS.filter((c) => c.is3DLayer).sort(
  (a, b) => (a.layerOrder ?? 0) - (b.layerOrder ?? 0)
);

export function ExplorerView({
  explodePercent,
  selectedComponentId,
  savedComponentIds,
  focusPartTrigger,
  onChangeExplode,
  onSelectComponent,
  onToggleSaveComponent,
  onAskAssistant,
}: ExplorerViewProps) {
  const [autoRotate, setAutoRotate] = useState(false);
  const [xrayMode, setXrayMode] = useState(false);
  const [resetSeq, setResetSeq] = useState(0);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  const selectedComponent =
    HARDWARE_COMPONENTS.find((c) => c.id === selectedComponentId) ?? null;

  const active3DPartId: LayerPartId | null = selectedComponent
    ? selectedComponent.linked3DPartId
    : null;

  const isSaved = selectedComponent ? savedComponentIds.includes(selectedComponent.id) : false;

  const handleReassemble = () => {
    onChangeExplode(0);
  };

  const handleResetView = () => {
    setResetSeq((s) => s + 1);
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-5 pb-24 sm:px-6 md:py-6 md:pb-12 space-y-5">
      {/* Unobstructed 3D Stage */}
      <div className="relative h-[50vh] min-h-[360px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0B0E14] lg:h-[58vh]">
        <SmartphoneCanvas
          explodePercent={explodePercent}
          selectedPartId={active3DPartId}
          autoRotate={autoRotate}
          xrayMode={xrayMode}
          cameraResetTrigger={resetSeq}
          focusPartTrigger={focusPartTrigger}
          onSelectPart={(partId) => onSelectComponent(partId)}
        />

        {/* Minimal Top-Left Model Badge */}
        <div className="pointer-events-none absolute left-4 top-4 rounded-lg border border-white/10 bg-[#090B0F]/90 px-3 py-1.5">
          <p className="font-display text-xs font-semibold text-white">
            {VISION_ONE_PHONE.name}
          </p>
          <p className="text-[11px] text-slate-400">
            Drag to rotate · Scroll to zoom · Click layer to inspect
          </p>
        </div>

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

      {/* Parts listed as buttons directly below the 3D view (back to front) */}
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xs font-medium text-slate-400">
            Layers (Back to Front)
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
          {LAYER_PARTS.map((part, index) => {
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
                  0{index + 1}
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
                <span>{selectedComponent.category}</span>
                <span aria-hidden="true">·</span>
                <span>
                  {selectedComponent.is3DLayer
                    ? `Layer ${(selectedComponent.layerOrder ?? 0) + 1} of 7`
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
                  isSaved
                    ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                    : 'border-white/15 bg-[#090B0F] text-slate-200 hover:border-white/30'
                }`}
              >
                {isSaved ? <Check className="h-3.5 w-3.5" /> : <Bookmark className="h-3.5 w-3.5" />}
                <span>{isSaved ? 'Saved' : 'Save Component'}</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  onAskAssistant(`Tell me more about the ${selectedComponent.name}`)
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
                Select any 3D layer to inspect its hardware details
              </h3>
              <p className="text-sm text-slate-400">
                Slide Explode above to separate all 7 layers or toggle X-Ray to see inside the
                titanium chassis.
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
