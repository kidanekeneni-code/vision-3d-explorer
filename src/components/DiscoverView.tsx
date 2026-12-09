import { ChangeEvent, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  Search,
  Upload,
  X,
} from 'lucide-react';
import {
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  VISION_ONE_PHONE,
} from '../data/hardwareData';

interface DiscoverViewProps {
  phoneSaved: boolean;
  onToggleSavePhone: () => void;
  onOpenExplorer: (options?: { partId?: HardwareComponentId; explode?: number }) => void;
  onOpenLibraryComponent: (componentId: HardwareComponentId) => void;
}

export function DiscoverView({
  phoneSaved,
  onToggleSavePhone,
  onOpenExplorer,
  onOpenLibraryComponent,
}: DiscoverViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFullSpecs, setShowFullSpecs] = useState(false);

  // Photo Upload State
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [uploadedDimensions, setUploadedDimensions] = useState<string>('');

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return HARDWARE_COMPONENTS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortRole.toLowerCase().includes(q) ||
        item.specs.some((s) => s.value.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }
    const url = URL.createObjectURL(file);
    setUploadedPreviewUrl(url);
    setUploadedFileName(file.name);

    const img = new Image();
    img.onload = () => {
      setUploadedDimensions(`${img.naturalWidth} × ${img.naturalHeight} px`);
    };
    img.src = url;
  };

  const clearUploadedPhoto = () => {
    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }
    setUploadedPreviewUrl(null);
    setUploadedFileName('');
    setUploadedDimensions('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 pb-24 sm:px-6 md:py-12 md:pb-16 space-y-12">
      {/* Hero + Search + Photo Upload Split */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
        <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C] p-6 sm:p-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
              <span>Vision Version 1</span>
              <span aria-hidden="true">·</span>
              <span>Interactive Hardware Explorer</span>
              <span aria-hidden="true">·</span>
              <span>7-Layer Procedural CAD</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] [text-wrap:balance]">
              Inspect every internal layer of a modern flagship smartphone.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300">
              Rotate, explode, and X-ray the Vision One architecture in real-time 3D. Select
              any internal module from the back glass to the 6.7-inch LTPO OLED panel to inspect
              its engineering specs and materials.
            </p>

            {/* Search Box */}
            <div className="relative max-w-xl pt-1">
              <label htmlFor="discover-search" className="sr-only">
                Search hardware components or specifications
              </label>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                id="discover-search"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search components, e.g. 5000 mAh, OLED, 50MP, Logic Board..."
                className="w-full rounded-xl border border-white/12 bg-[#090B0F] py-3 pl-10 pr-10 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Live Search Results */}
            {searchQuery.trim().length > 0 && (
              <div className="rounded-xl border border-white/10 bg-[#0B0E14] p-3">
                {searchResults.length === 0 ? (
                  <p className="px-2 py-2 text-sm text-slate-400">
                    No components matched "{searchQuery}". Try searching "Battery", "Camera", or "USB-C".
                  </p>
                ) : (
                  <ul className="divide-y divide-white/8">
                    {searchResults.slice(0, 5).map((comp) => (
                      <li key={comp.id} className="flex items-center justify-between gap-3 py-2.5 px-2">
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-white truncate">{comp.name}</p>
                          <p className="text-xs text-slate-400 truncate">
                            {comp.category} · {comp.shortRole}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => onOpenLibraryComponent(comp.id)}
                            className="rounded-lg border border-white/12 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-white/25 hover:text-white whitespace-nowrap"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() => onOpenExplorer({ partId: comp.id, explode: 65 })}
                            className="rounded-lg bg-sky-500/15 px-2.5 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/25 whitespace-nowrap"
                          >
                            View in 3D
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-4 border-t border-white/8">
            <button
              type="button"
              onClick={() => onOpenExplorer({ explode: 0 })}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              <span>Launch 3D Explorer</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenExplorer({ explode: 75 })}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
            >
              <Layers className="h-4 w-4 text-sky-400" />
              <span>View Exploded Stack</span>
            </button>
          </div>
        </div>

        {/* Photo Upload & Phone Suggestion Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C] p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-semibold text-white">
                Identify from Photo
              </h2>
              <span className="text-xs text-slate-400">Local Visual Match</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Upload any smartphone photo from your device to preview it locally and launch its
              closest flagship architecture match in the 3D Explorer.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              id="phone-photo-upload"
            />

            {!uploadedPreviewUrl ? (
              <label
                htmlFor="phone-photo-upload"
                className="flex min-h-[210px] cursor-pointer flex-col items-center justify-center gap-3 rounded-xl border border-dashed border-white/20 bg-[#090B0F] p-6 text-center transition-colors hover:border-sky-400/60 hover:bg-[#0D1219]"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#151A23] text-sky-400">
                  <Upload className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <p className="text-sm font-medium text-white">
                    Choose a smartphone photo
                  </p>
                  <p className="text-xs text-slate-400">
                    JPG, PNG, or WebP · Processed entirely in your browser
                  </p>
                </div>
              </label>
            ) : (
              <div className="space-y-4 rounded-xl border border-white/10 bg-[#090B0F] p-4">
                <div className="flex items-start gap-4">
                  <img
                    src={uploadedPreviewUrl}
                    alt="Uploaded smartphone preview"
                    className="h-28 w-24 shrink-0 rounded-lg border border-white/10 object-cover bg-[#141820]"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-xs font-medium text-sky-400">Suggested Hardware Match</p>
                      <button
                        type="button"
                        onClick={clearUploadedPhoto}
                        aria-label="Remove uploaded photo"
                        className="text-slate-400 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="font-display text-base font-semibold text-white">
                      Vision One Flagship
                    </p>
                    <p className="text-xs text-slate-400 truncate">
                      {uploadedFileName}
                      {uploadedDimensions ? ` · ${uploadedDimensions}` : ''}
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed pt-1">
                      Matched slate chassis profile: 6.7-inch LTPO OLED, 50MP triple camera array,
                      and 5000 mAh battery architecture.
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenExplorer({ explode: 55 })}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap"
                  >
                    <span>Open Vision One in 3D Explorer</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-lg border border-white/12 px-3 py-2.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap"
                  >
                    Replace
                  </button>
                </div>
              </div>
            )}
          </div>

          {!uploadedPreviewUrl && (
            <div className="mt-4 flex items-center justify-between gap-4 border-t border-white/8 pt-4 text-xs text-slate-400">
              <span>No account or upload server required</span>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap"
              >
                Browse files
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Featured Vision One Flagship Card + Spec Sheet */}
      <section className="rounded-2xl border border-white/10 bg-[#11151C] p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span>Featured Reference Model</span>
              <span aria-hidden="true">·</span>
              <span>{VISION_ONE_PHONE.releaseYear}</span>
              <span aria-hidden="true">·</span>
              <span>{VISION_ONE_PHONE.subtitle}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {VISION_ONE_PHONE.name}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              {VISION_ONE_PHONE.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onToggleSavePhone}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                phoneSaved
                  ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                  : 'border-white/15 bg-white/[0.03] text-slate-200 hover:border-white/30'
              }`}
            >
              {phoneSaved ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
              <span>{phoneSaved ? 'Saved to Collection' : 'Save Phone'}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenExplorer({ explode: 0 })}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
            >
              <span>Open in 3D Explorer</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Key Flagship Specs Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {VISION_ONE_PHONE.highlights.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl border border-white/8 bg-[#0B0E14] px-4 py-3.5"
            >
              <p className="text-xs text-slate-400">{spec.label}</p>
              <p className="mt-1 font-mono-tech text-sm font-medium text-white">{spec.value}</p>
            </div>
          ))}
        </div>

        {/* Expandable Full Spec Sheet */}
        <div className="mt-6 border-t border-white/8 pt-5">
          <button
            type="button"
            onClick={() => setShowFullSpecs((prev) => !prev)}
            className="inline-flex items-center gap-2 text-sm font-medium text-sky-400 hover:text-sky-300"
          >
            <span>{showFullSpecs ? 'Hide Full Spec Sheet' : 'View Full Spec Sheet'}</span>
            {showFullSpecs ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>

          {showFullSpecs && (
            <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {VISION_ONE_PHONE.fullSpecs.map((section) => (
                <div key={section.group} className="space-y-3">
                  <h3 className="font-display text-sm font-semibold text-white border-b border-white/10 pb-2">
                    {section.group}
                  </h3>
                  <dl className="space-y-2.5">
                    {section.items.map((row) => (
                      <div key={row.label} className="flex items-baseline justify-between gap-4">
                        <dt className="text-xs text-slate-400 shrink-0">{row.label}</dt>
                        <dd className="font-mono-tech text-xs text-slate-200 text-right">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3 Highlight Cards */}
      <section className="space-y-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 className="font-display text-xl font-semibold text-white">
            Architecture Highlights
          </h2>
          <span className="text-xs text-slate-400">Select a focus area to inspect</span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <button
            type="button"
            onClick={() => onOpenExplorer({ partId: 'front-display', explode: 80 })}
            className="group text-left rounded-2xl border border-white/10 bg-[#11151C] p-6 transition-colors hover:border-sky-400/50"
          >
            <p className="text-xs text-slate-400">01 · Display & Teardown</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
              6.7-inch LTPO OLED Stack
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Separate all 7 hardware layers back to front or toggle X-Ray mode to trace the copper
              vapor chamber and OLED backing foil.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-sky-400">
              <span>Inspect Display Layer</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenExplorer({ partId: 'camera-module', explode: 60 })}
            className="group text-left rounded-2xl border border-white/10 bg-[#11151C] p-6 transition-colors hover:border-sky-400/50"
          >
            <p className="text-xs text-slate-400">02 · Optical Engineering</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
              50MP Triple-Lens OIS Array
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Explore the stabilized 50MP main sensor, 48MP ultrawide, 3.5× telephoto barrel, and
              dToF laser rangefinder bracket.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-sky-400">
              <Camera className="h-3.5 w-3.5" />
              <span>Inspect Camera Module</span>
            </span>
          </button>

          <button
            type="button"
            onClick={() => onOpenExplorer({ partId: 'logic-board', explode: 70 })}
            className="group text-left rounded-2xl border border-white/10 bg-[#11151C] p-6 transition-colors hover:border-sky-400/50"
          >
            <p className="text-xs text-slate-400">03 · Silicon & Power</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
              8-Core SoC & 5000 mAh Cell
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Examine the 12-layer L-shaped PCB with 12GB LPDDR5X PoP silicon beside the
              silicon-carbon 5000 mAh battery pouch.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-sky-400">
              <span>Inspect Logic Board</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>
      </section>
    </div>
  );
}
