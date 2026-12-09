import { ChangeEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Camera,
  Check,
  ChevronDown,
  ChevronUp,
  Layers,
  RefreshCw,
  RotateCcw,
  Search,
  SwitchCamera,
  Upload,
  X,
} from 'lucide-react';
import {
  ALL_DEVICES,
  DeviceId,
  HARDWARE_COMPONENTS,
  HardwareComponentId,
  PhoneModel,
  VISION_ONE_PHONE,
} from '../data/hardwareData';
import {
  IdentifyPhotoOutcome,
  identifyPhotoWithGemini,
} from '../utils/geminiClient';
import {
  DEVICE_STUDIO_VISUALS,
  EXPLODED_ILLUSTRATIONS,
} from '../data/visualAssets';
import { StudioVisualImage } from './StudioVisualImage';
import { MultiAngleSection } from './MultiAngleSection';

interface DiscoverViewProps {
  savedDeviceIds: DeviceId[];
  onToggleSaveDevice: (deviceId: DeviceId) => void;
  onOpenExplorer: (options?: {
    deviceId?: DeviceId;
    partId?: HardwareComponentId;
    explode?: number;
  }) => void;
  onOpenLibraryComponent: (componentId: HardwareComponentId) => void;
}

function DeviceSpecCard({
  device,
  saved,
  onToggleSave,
  onOpenExplorer,
  onOpenExploded,
  featuredLabel,
}: {
  device: PhoneModel;
  saved: boolean;
  onToggleSave: () => void;
  onOpenExplorer: () => void;
  onOpenExploded?: () => void;
  featuredLabel: string;
}) {
  const [showFullSpecs, setShowFullSpecs] = useState(false);
  const studioVisual = DEVICE_STUDIO_VISUALS[device.id];
  const explodedIllustration = EXPLODED_ILLUSTRATIONS[device.id];

  return (
    <section className="rounded-2xl border border-white/10 bg-[#11151C] p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5 space-y-2">
          <StudioVisualImage
            src={studioVisual.url}
            alt={studioVisual.alt}
            aspectClass="aspect-[4/3]"
            eager={device.id === 'vision-one'}
          />
          <p className="text-[11px] text-slate-400">
            {studioVisual.sourceKind === 'nano-banana-render'
              ? 'AI-generated visual (Nano Banana)'
              : 'Dark-studio visual (Nano Banana palette)'}{' '}
            · {studioVisual.caption}
          </p>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between gap-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <span>{featuredLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{device.deviceType}</span>
              <span aria-hidden="true">·</span>
              <span>{device.releaseYear}</span>
              <span aria-hidden="true">·</span>
              <span>{device.subtitle}</span>
            </div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              {device.name}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-300">
              {device.summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onToggleSave}
              className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-medium transition-colors whitespace-nowrap ${
                saved
                  ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                  : 'border-white/15 bg-white/[0.03] text-slate-200 hover:border-white/30'
              }`}
            >
              {saved ? <Check className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
              <span>{saved ? 'Saved to Collection' : `Save ${device.deviceType}`}</span>
            </button>
            <button
              type="button"
              onClick={onOpenExplorer}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
            >
              <span>Open in 3D Explorer</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Exploded Technical Illustration when available */}
      {explodedIllustration && (
        <div className="mt-7 rounded-xl border border-white/10 bg-[#090B0F] p-4 sm:p-5">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <StudioVisualImage
                src={explodedIllustration.url}
                alt={explodedIllustration.alt}
                aspectClass="aspect-video"
              />
            </div>
            <div className="lg:col-span-6 space-y-3">
              <div className="space-y-1">
                <p className="text-xs font-medium text-sky-400">
                  AI-generated illustration (Nano Banana) · Exploded Technical View
                </p>
                <h3 className="font-display text-lg font-semibold text-white">
                  {explodedIllustration.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-300">
                  {explodedIllustration.caption}
                </p>
              </div>
              <p className="font-mono-tech text-xs leading-relaxed text-slate-400">
                <span className="text-slate-300">Illustrated layers: </span>
                {explodedIllustration.labels.join(' · ')}
              </p>
              {onOpenExploded && (
                <button
                  type="button"
                  onClick={onOpenExploded}
                  className="inline-flex items-center gap-2 rounded-lg border border-sky-400/35 bg-sky-500/10 px-3.5 py-2 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500/20 whitespace-nowrap"
                >
                  <Layers className="h-3.5 w-3.5" />
                  <span>Open Exploded 3D Model</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Key Specs Grid */}
      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {device.highlights.map((spec) => (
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
            {device.fullSpecs.map((section) => (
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
  );
}

export function DiscoverView({
  savedDeviceIds,
  onToggleSaveDevice,
  onOpenExplorer,
  onOpenLibraryComponent,
}: DiscoverViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [galleryDeviceFilter, setGalleryDeviceFilter] = useState<'All' | DeviceId>('All');

  // Photo Upload & Camera State
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const isMountedRef = useRef(true);
  const cameraRequestSeqRef = useRef(0);
  const identifySeqRef = useRef(0);
  const multiCameraCloseRef = useRef<(() => void) | null>(null);

  const [panelMode, setPanelMode] = useState<'idle' | 'camera' | 'captured' | 'result'>('idle');
  const [isStartingCamera, setIsStartingCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
  const [activeCameraId, setActiveCameraId] = useState<string | null>(null);

  const [capturedPreviewUrl, setCapturedPreviewUrl] = useState<string | null>(null);
  const [capturedFile, setCapturedFile] = useState<File | null>(null);
  const [capturedFromCamera, setCapturedFromCamera] = useState(false);

  const [uploadedPreviewUrl, setUploadedPreviewUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string>('');
  const [uploadedDimensions, setUploadedDimensions] = useState<string>('');
  const [isIdentifying, setIsIdentifying] = useState(false);
  const [identifyOutcome, setIdentifyOutcome] = useState<IdentifyPhotoOutcome | null>(null);

  const previewUrlsRef = useRef<{ captured: string | null; uploaded: string | null }>({
    captured: null,
    uploaded: null,
  });
  previewUrlsRef.current = { captured: capturedPreviewUrl, uploaded: uploadedPreviewUrl };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return HARDWARE_COMPONENTS.filter((item) => {
      const device = ALL_DEVICES.find((d) => d.id === item.deviceId);
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.shortRole.toLowerCase().includes(q) ||
        (device && device.name.toLowerCase().includes(q)) ||
        item.specs.some((s) => s.value.toLowerCase().includes(q))
      );
    });
  }, [searchQuery]);

  const stopCameraTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  // Cleanup camera stream, pending requests, and object URLs whenever user leaves Discover
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      cameraRequestSeqRef.current += 1;
      identifySeqRef.current += 1;
      stopCameraTracks();
      if (previewUrlsRef.current.captured) {
        URL.revokeObjectURL(previewUrlsRef.current.captured);
      }
      if (previewUrlsRef.current.uploaded) {
        URL.revokeObjectURL(previewUrlsRef.current.uploaded);
      }
    };
  }, [stopCameraTracks]);

  // Attach active MediaStream whenever live video element mounts or switches
  useEffect(() => {
    if (panelMode === 'camera' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [panelMode, activeCameraId, facingMode, isStartingCamera]);

  // Unified image identification handler used by both file upload and camera capture
  const identifyImage = useCallback(
    (file: File, fromCamera = false, existingPreviewUrl?: string | null) => {
      setCameraError(null);
      if (uploadedPreviewUrl && uploadedPreviewUrl !== existingPreviewUrl) {
        URL.revokeObjectURL(uploadedPreviewUrl);
      }
      const url = existingPreviewUrl || URL.createObjectURL(file);
      setUploadedPreviewUrl(url);
      setUploadedFileName(file.name);
      setUploadedDimensions('');
      setCapturedFromCamera(fromCamera);
      setCapturedFile(null);
      setCapturedPreviewUrl(null);
      setPanelMode('result');

      const img = new Image();
      img.onload = () => {
        if (isMountedRef.current) {
          setUploadedDimensions(`${img.naturalWidth} × ${img.naturalHeight} px`);
        }
      };
      img.src = url;

      const reqSeq = ++identifySeqRef.current;
      setIsIdentifying(true);
      setIdentifyOutcome(null);

      void identifyPhotoWithGemini(file).then((outcome) => {
        if (!isMountedRef.current || identifySeqRef.current !== reqSeq) return;
        setIdentifyOutcome(outcome);
        setIsIdentifying(false);
      });
    },
    [uploadedPreviewUrl]
  );

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    stopCameraTracks();
    cameraRequestSeqRef.current += 1;
    setIsStartingCamera(false);
    if (capturedPreviewUrl) {
      URL.revokeObjectURL(capturedPreviewUrl);
      setCapturedPreviewUrl(null);
      setCapturedFile(null);
    }
    identifyImage(file, false);
  };

  const clearUploadedPhoto = () => {
    identifySeqRef.current += 1;
    setIsIdentifying(false);
    setIdentifyOutcome(null);
    if (uploadedPreviewUrl) {
      URL.revokeObjectURL(uploadedPreviewUrl);
    }
    setUploadedPreviewUrl(null);
    setUploadedFileName('');
    setUploadedDimensions('');
    setCapturedFromCamera(false);
    setPanelMode('idle');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const startCamera = useCallback(
    async (preferredFacing: 'environment' | 'user' = 'environment', specificDeviceId?: string) => {
      multiCameraCloseRef.current?.();
      setCameraError(null);

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== 'function'
      ) {
        setCameraError(
          'Camera access is not supported in this browser. You can upload a photo from your device instead.'
        );
        setIsStartingCamera(false);
        setPanelMode(uploadedPreviewUrl ? 'result' : 'idle');
        return;
      }

      const seq = ++cameraRequestSeqRef.current;
      stopCameraTracks();
      if (capturedPreviewUrl) {
        URL.revokeObjectURL(capturedPreviewUrl);
        setCapturedPreviewUrl(null);
        setCapturedFile(null);
      }
      setIsStartingCamera(true);
      setPanelMode('camera');

      const requestStream = async () => {
        const primaryConstraints: MediaStreamConstraints = {
          video: specificDeviceId
            ? {
                deviceId: { exact: specificDeviceId },
                width: { ideal: 1280 },
                height: { ideal: 720 },
              }
            : {
                facingMode: { ideal: preferredFacing },
                width: { ideal: 1280 },
                height: { ideal: 720 },
              },
          audio: false,
        };

        try {
          return await navigator.mediaDevices.getUserMedia(primaryConstraints);
        } catch (err) {
          const name = err instanceof DOMException ? err.name : '';
          if (
            name === 'OverconstrainedError' ||
            name === 'ConstraintNotSatisfiedError'
          ) {
            return await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
          }
          throw err;
        }
      };

      try {
        const stream = await requestStream();
        if (!isMountedRef.current || cameraRequestSeqRef.current !== seq) {
          stream.getTracks().forEach((track) => track.stop());
          return;
        }

        streamRef.current = stream;
        const videoTrack = stream.getVideoTracks()[0];
        const settings = videoTrack?.getSettings?.();
        if (settings?.deviceId) {
          setActiveCameraId(settings.deviceId);
        }
        if (settings?.facingMode === 'user' || settings?.facingMode === 'environment') {
          setFacingMode(settings.facingMode);
        } else {
          setFacingMode(preferredFacing);
        }

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }

        if (typeof navigator.mediaDevices.enumerateDevices === 'function') {
          try {
            const devices = await navigator.mediaDevices.enumerateDevices();
            if (isMountedRef.current && cameraRequestSeqRef.current === seq) {
              setVideoDevices(devices.filter((d) => d.kind === 'videoinput'));
            }
          } catch {
            // Non-fatal if enumerateDevices is blocked
          }
        }

        setIsStartingCamera(false);
      } catch (err) {
        if (!isMountedRef.current || cameraRequestSeqRef.current !== seq) return;
        stopCameraTracks();
        setIsStartingCamera(false);
        setPanelMode(uploadedPreviewUrl ? 'result' : 'idle');

        const errName = err instanceof DOMException ? err.name : '';
        if (
          errName === 'NotAllowedError' ||
          errName === 'PermissionDeniedError' ||
          errName === 'SecurityError'
        ) {
          setCameraError(
            'Camera access was denied. You can allow camera access in your browser settings, or upload a photo instead.'
          );
        } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
          setCameraError(
            'No camera was found on this device. You can upload a photo from your files instead.'
          );
        } else if (errName === 'NotReadableError' || errName === 'TrackStartError') {
          setCameraError(
            'The camera is busy in another app or tab. Close it or upload a photo instead.'
          );
        } else {
          setCameraError(
            'Unable to start the camera. You can upload a photo from your device instead.'
          );
        }
      }
    },
    [capturedPreviewUrl, stopCameraTracks, uploadedPreviewUrl]
  );

  const closeCamera = useCallback(() => {
    cameraRequestSeqRef.current += 1;
    stopCameraTracks();
    setIsStartingCamera(false);
    setPanelMode(uploadedPreviewUrl ? 'result' : 'idle');
  }, [stopCameraTracks, uploadedPreviewUrl]);

  const registerMultiCameraClose = useCallback((closeFn: () => void) => {
    multiCameraCloseRef.current = closeFn;
  }, []);

  const handleSwitchCamera = useCallback(() => {
    if (videoDevices.length > 1) {
      const currentIdx = videoDevices.findIndex((d) => d.deviceId === activeCameraId);
      const nextDevice = videoDevices[(currentIdx + 1) % videoDevices.length];
      const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
      void startCamera(nextFacing, nextDevice.deviceId);
      return;
    }
    const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
    void startCamera(nextFacing);
  }, [activeCameraId, facingMode, startCamera, videoDevices]);

  const handleCaptureFrame = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;

    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setCameraError(
        'Could not capture a frame from the camera. You can upload a photo instead.'
      );
      closeCamera();
      return;
    }

    ctx.drawImage(video, 0, 0, width, height);

    const finalizeCapture = (blob: Blob | null) => {
      stopCameraTracks();
      setIsStartingCamera(false);
      if (!blob) {
        setCameraError(
          'Could not process the captured image. Please try again or upload a photo instead.'
        );
        setPanelMode('idle');
        return;
      }

      const file = new File([blob], `vision-camera-${Date.now()}.jpg`, {
        type: 'image/jpeg',
      });
      if (capturedPreviewUrl) {
        URL.revokeObjectURL(capturedPreviewUrl);
      }
      const previewUrl = URL.createObjectURL(file);
      setCapturedFile(file);
      setCapturedPreviewUrl(previewUrl);
      setPanelMode('captured');
    };

    if (typeof canvas.toBlob === 'function') {
      canvas.toBlob(finalizeCapture, 'image/jpeg', 0.92);
    } else {
      const dataUrl = canvas.toDataURL('image/jpeg', 0.92);
      const parts = dataUrl.split(',');
      const bin = atob(parts[1] || '');
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) {
        bytes[i] = bin.charCodeAt(i);
      }
      finalizeCapture(new Blob([bytes], { type: 'image/jpeg' }));
    }
  }, [capturedPreviewUrl, closeCamera, stopCameraTracks]);

  const handleUseCapturedPhoto = useCallback(() => {
    if (!capturedFile || !capturedPreviewUrl) return;
    identifyImage(capturedFile, true, capturedPreviewUrl);
  }, [capturedFile, capturedPreviewUrl, identifyImage]);

  const handleRetakePhoto = useCallback(() => {
    if (capturedPreviewUrl) {
      URL.revokeObjectURL(capturedPreviewUrl);
      setCapturedPreviewUrl(null);
      setCapturedFile(null);
    }
    void startCamera(facingMode, activeCameraId ?? undefined);
  }, [activeCameraId, capturedPreviewUrl, facingMode, startCamera]);

  const cancelCapturedPhoto = useCallback(() => {
    if (capturedPreviewUrl) {
      URL.revokeObjectURL(capturedPreviewUrl);
      setCapturedPreviewUrl(null);
      setCapturedFile(null);
    }
    setPanelMode(uploadedPreviewUrl ? 'result' : 'idle');
  }, [capturedPreviewUrl, uploadedPreviewUrl]);

  const extraDevices = ALL_DEVICES.filter((d) => d.id !== 'vision-one');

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
              <span>19 Procedural 3D Devices</span>
            </div>

            <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12] [text-wrap:balance]">
              Inspect every internal layer of Vision hardware in interactive 3D.
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300">
              Rotate, explode, and X-ray smartphones, laptops, headphones, consoles, tablets,
              smartwatches, 4K TVs, cameras, smart speakers, earbuds, drones, routers, mechanical
              keyboards, wireless mice, 5K monitors, GaN power banks, electric cars, bicycles, and
              precision desk lamps in real-time 3D.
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
                placeholder="Search components across all 19 devices, e.g. Keycaps, Skateboard Battery, Derailleur, LED Array..."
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
                    No components matched "{searchQuery}". Try searching "Battery", "Cooling Fan",
                    "Driver", or "Joysticks".
                  </p>
                ) : (
                  <ul className="divide-y divide-white/8">
                    {searchResults.slice(0, 6).map((comp) => {
                      const dev = ALL_DEVICES.find((d) => d.id === comp.deviceId);
                      return (
                        <li
                          key={comp.id}
                          className="flex items-center justify-between gap-3 py-2.5 px-2"
                        >
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {comp.name}
                            </p>
                            <p className="text-xs text-slate-400 truncate">
                              {dev?.name} · {comp.category} · {comp.shortRole}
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
                              onClick={() =>
                                onOpenExplorer({
                                  deviceId: comp.deviceId,
                                  partId: comp.id,
                                  explode: 65,
                                })
                              }
                              className="rounded-lg bg-sky-500/15 px-2.5 py-1.5 text-xs font-medium text-sky-300 hover:bg-sky-500/25 whitespace-nowrap"
                            >
                              View in 3D
                            </button>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4 pt-4 border-t border-white/8">
            <button
              type="button"
              onClick={() => onOpenExplorer({ deviceId: 'vision-one', explode: 0 })}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-500 px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap shrink-0"
            >
              <span>Launch 3D Explorer</span>
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenExplorer({ deviceId: 'vision-one', explode: 75 })}
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap shrink-0"
            >
              <Layers className="h-4 w-4 text-sky-400" />
              <span>View Exploded Stack</span>
            </button>
          </div>
        </div>

        {/* Photo Upload & Live Camera Identification Card */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C] p-6 sm:p-8">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="font-display text-lg font-semibold text-white">
                Identify from Photo
              </h2>
              <span className="text-xs text-slate-400">Gemini Vision + Local Fallback</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Upload a photo or take one with your camera to identify the hardware with Gemini and
              open the closest matching 3D assembly in the Explorer.
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
              id="phone-photo-upload"
            />

            {cameraError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-3 text-xs leading-relaxed text-amber-200"
              >
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <p className="flex-1">{cameraError}</p>
                <button
                  type="button"
                  onClick={() => setCameraError(null)}
                  aria-label="Dismiss camera message"
                  className="text-amber-200/80 hover:text-white"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            )}

            {panelMode === 'camera' && (
              <div className="space-y-3 rounded-xl border border-white/12 bg-[#090B0F] p-3">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-[#05070B]">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    autoPlay
                    className={`h-full w-full object-cover ${
                      facingMode === 'user' ? 'scale-x-[-1]' : ''
                    }`}
                  />
                  {isStartingCamera && (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#090B0F]/90 p-4 text-center">
                      <Camera className="h-6 w-6 text-sky-400" />
                      <p className="mt-2 text-xs font-medium text-slate-200">
                        Opening camera preview...
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-400">
                        Allow camera permission in your browser prompt if asked.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCaptureFrame}
                    disabled={isStartingCamera}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-45 whitespace-nowrap"
                  >
                    <Camera className="h-4 w-4" />
                    <span>Take Photo</span>
                  </button>

                  {videoDevices.length > 1 && (
                    <button
                      type="button"
                      onClick={handleSwitchCamera}
                      disabled={isStartingCamera}
                      className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#11151C] px-3 py-2.5 text-xs font-medium text-slate-200 hover:border-white/25 hover:text-white disabled:opacity-45 whitespace-nowrap"
                    >
                      <SwitchCamera className="h-4 w-4 text-sky-400" />
                      <span>Switch Camera</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={closeCamera}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 px-3 py-2.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap"
                  >
                    <X className="h-4 w-4" />
                    <span>Close Camera</span>
                  </button>
                </div>
              </div>
            )}

            {panelMode === 'captured' && capturedPreviewUrl && (
              <div className="space-y-3 rounded-xl border border-white/12 bg-[#090B0F] p-3">
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#05070B]">
                  <img
                    src={capturedPreviewUrl}
                    alt="Captured device photo preview"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleUseCapturedPhoto}
                    className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
                  >
                    <Check className="h-4 w-4" />
                    <span>Identify This Photo</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleRetakePhoto}
                    className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#11151C] px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-white/25 hover:text-white whitespace-nowrap"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Retake</span>
                  </button>
                  <button
                    type="button"
                    onClick={cancelCapturedPhoto}
                    aria-label="Discard captured photo"
                    className="min-h-[44px] inline-flex items-center justify-center rounded-lg border border-white/12 px-3 py-2.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap"
                  >
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            )}

            {panelMode === 'idle' && (
              <div className="space-y-3">
                <div className="flex min-h-[195px] flex-col items-center justify-center gap-4 rounded-xl border border-dashed border-white/20 bg-[#090B0F] p-6 text-center">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-[#151A23] text-sky-400">
                    <Upload className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-white">
                      Choose a photo or take one now
                    </p>
                    <p className="text-xs text-slate-400">
                      JPG, PNG, or WebP · Processed entirely in your browser
                    </p>
                  </div>

                  <div className="flex w-full flex-wrap items-center justify-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="min-h-[40px] inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#11151C] px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white whitespace-nowrap"
                    >
                      <Upload className="h-3.5 w-3.5 text-sky-400" />
                      <span>Browse files</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void startCamera('environment')}
                      className="min-h-[40px] inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      <span>Use Camera</span>
                    </button>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-slate-400">
                  Camera privacy: Your camera opens only inside this browser to capture a photo for
                  identification. Photos stay local on your device—just like uploads.
                </p>
              </div>
            )}

            {panelMode === 'result' && uploadedPreviewUrl && (
              <div className="space-y-4 rounded-xl border border-white/10 bg-[#090B0F] p-4">
                <div className="flex items-start gap-4">
                  <img
                    src={uploadedPreviewUrl}
                    alt="Selected smartphone preview"
                    className="h-28 w-24 shrink-0 rounded-lg border border-white/10 object-cover bg-[#141820]"
                  />
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                      {isIdentifying ? (
                        <p className="text-xs font-medium text-sky-400">
                          Analyzing photo with Gemini...
                        </p>
                      ) : identifyOutcome?.source === 'gemini' ? (
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="font-medium text-sky-400">Identified by Gemini</span>
                          <span aria-hidden="true" className="text-slate-600">
                            ·
                          </span>
                          <span
                            className={`font-medium ${
                              identifyOutcome.identification.confidence === 'High'
                                ? 'text-emerald-400'
                                : identifyOutcome.identification.confidence === 'Medium'
                                  ? 'text-sky-300'
                                  : 'text-amber-300'
                            }`}
                          >
                            Confidence: {identifyOutcome.identification.confidence}
                          </span>
                        </div>
                      ) : (
                        <p className="text-xs font-medium text-amber-300">
                          Local match (Gemini unavailable)
                        </p>
                      )}

                      <button
                        type="button"
                        onClick={clearUploadedPhoto}
                        aria-label="Remove photo"
                        className="text-slate-400 hover:text-white"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {isIdentifying ? (
                      <>
                        <p className="font-display text-base font-semibold text-white">
                          Checking device features
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {uploadedFileName}
                          {uploadedDimensions ? ` · ${uploadedDimensions}` : ''}
                        </p>
                        <p className="text-xs text-slate-300 leading-relaxed pt-1">
                          Detecting device type, visible markings, and matching Vision 3D models.
                        </p>
                      </>
                    ) : identifyOutcome?.source === 'gemini' ? (
                      <>
                        <p className="font-display text-base font-semibold text-white">
                          {identifyOutcome.identification.deviceType}
                        </p>
                        <p className="text-xs text-slate-300">
                          <span className="text-slate-400">Model: </span>
                          {identifyOutcome.identification.likelyBrandModel}
                        </p>
                        <p className="text-xs text-slate-400 leading-relaxed">
                          {identifyOutcome.identification.confidenceReason}
                        </p>
                        {identifyOutcome.identification.visibleFeatures.length > 0 && (
                          <p className="text-xs text-slate-300 leading-relaxed pt-0.5">
                            <span className="text-slate-400">Visible features: </span>
                            {identifyOutcome.identification.visibleFeatures.join(' · ')}
                          </p>
                        )}
                      </>
                    ) : (
                      <>
                        <p className="font-display text-base font-semibold text-white">
                          Vision One Flagship
                        </p>
                        <p className="text-xs text-slate-400 truncate">
                          {uploadedFileName}
                          {uploadedDimensions ? ` · ${uploadedDimensions}` : ''}
                        </p>
                        {identifyOutcome?.source === 'local' && (
                          <p className="text-xs text-amber-200/90 leading-relaxed pt-0.5">
                            {identifyOutcome.fallbackReason}
                          </p>
                        )}
                        <p className="text-xs text-slate-300 leading-relaxed pt-0.5">
                          Matched slate chassis profile: 6.7-inch LTPO OLED, 50MP triple camera
                          array, and 5000 mAh battery architecture.
                        </p>
                      </>
                    )}
                  </div>
                </div>

                {/* Closest Vision 3D Matches when identified by Gemini */}
                {!isIdentifying && identifyOutcome?.source === 'gemini' && (
                  <div className="space-y-2 border-t border-white/8 pt-3">
                    <p className="text-xs font-medium text-slate-400">
                      Closest Vision 3D Matches
                    </p>
                    <div className="space-y-2">
                      {identifyOutcome.identification.matchedVisionDevices.map((match) => {
                        const dev = ALL_DEVICES.find((d) => d.id === match.deviceId);
                        if (!dev) return null;
                        return (
                          <div
                            key={match.deviceId}
                            className="flex flex-col gap-2 rounded-lg border border-white/8 bg-[#11151C] p-3 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-semibold text-white">
                                {dev.name} ·{' '}
                                <span className="font-normal text-slate-400">{dev.deviceType}</span>
                              </p>
                              <p className="mt-0.5 text-xs text-slate-400 leading-snug">
                                {match.reason}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() =>
                                onOpenExplorer({ deviceId: dev.id, explode: 55 })
                              }
                              className="shrink-0 min-h-[36px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap"
                            >
                              <span>Open in 3D Explorer</span>
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  {(!identifyOutcome || identifyOutcome.source === 'local') && !isIdentifying && (
                    <button
                      type="button"
                      onClick={() => onOpenExplorer({ deviceId: 'vision-one', explode: 55 })}
                      className="flex-1 min-h-[40px] inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap"
                    >
                      <span>Open Vision One in 3D Explorer</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                  {capturedFromCamera ? (
                    <button
                      type="button"
                      onClick={() => void startCamera(facingMode, activeCameraId ?? undefined)}
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap"
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                      <span>Retake</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => void startCamera('environment')}
                      className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-white/12 px-3 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      <span>Use Camera</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="min-h-[40px] rounded-lg border border-white/12 px-3 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap"
                  >
                    Replace
                  </button>
                </div>
              </div>
            )}
          </div>

          {panelMode === 'idle' && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4 text-xs text-slate-400">
              <span>No account or upload server required</span>
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => void startCamera('environment')}
                  className="font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap"
                >
                  Take a Photo
                </button>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="font-medium text-sky-400 hover:text-sky-300 whitespace-nowrap"
                >
                  Browse files
                </button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Phase 5: Multi-Angle Capture (Front / Side / Back) + Honest Reconstruction Panel */}
      <MultiAngleSection
        onClaimCamera={closeCamera}
        registerCloseCamera={registerMultiCameraClose}
        onOpenExplorer={onOpenExplorer}
      />

      {/* Featured Vision One Flagship Card (unchanged hardware specs + Nano Banana studio visual & exploded diagram) */}
      <DeviceSpecCard
        device={VISION_ONE_PHONE}
        featuredLabel="Featured Reference Model"
        saved={savedDeviceIds.includes('vision-one')}
        onToggleSave={() => onToggleSaveDevice('vision-one')}
        onOpenExplorer={() => onOpenExplorer({ deviceId: 'vision-one', explode: 0 })}
        onOpenExploded={() => onOpenExplorer({ deviceId: 'vision-one', explode: 75 })}
      />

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
            onClick={() =>
              onOpenExplorer({ deviceId: 'vision-one', partId: 'front-display', explode: 80 })
            }
            className="group text-left rounded-2xl border border-white/10 bg-[#11151C] p-6 transition-colors hover:border-sky-400/50"
          >
            <p className="text-xs text-slate-400">01 · Display &amp; Teardown</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
              6.7-inch LTPO OLED Stack
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">
              Separate all 7 smartphone hardware layers back to front or toggle X-Ray mode to
              trace the copper vapor chamber and OLED backing foil.
            </p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-sky-400">
              <span>Inspect Display Layer</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              onOpenExplorer({ deviceId: 'vision-one', partId: 'camera-module', explode: 60 })
            }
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
            onClick={() =>
              onOpenExplorer({ deviceId: 'vision-one', partId: 'logic-board', explode: 70 })
            }
            className="group text-left rounded-2xl border border-white/10 bg-[#11151C] p-6 transition-colors hover:border-sky-400/50"
          >
            <p className="text-xs text-slate-400">03 · Silicon &amp; Power</p>
            <h3 className="mt-2 font-display text-lg font-semibold text-white group-hover:text-sky-300 transition-colors">
              8-Core SoC &amp; 5000 mAh Cell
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

      {/* Visual Gallery + Visual Pipeline Note */}
      <section id="visual-gallery" className="space-y-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-medium text-sky-400">
              AI-generated visuals (Nano Banana)
            </p>
            <h2 className="mt-1 font-display text-xl font-semibold text-white">
              Visual Gallery
            </h2>
            <p className="mt-1 text-sm text-slate-400">
              Dark-studio product visuals for all {ALL_DEVICES.length} Vision devices. Tap any
              visual to launch its interactive procedural 3D model.
            </p>
          </div>
          <span className="font-mono-tech text-xs text-slate-400 shrink-0">
            {galleryDeviceFilter === 'All' ? `${ALL_DEVICES.length} devices` : '1 device selected'}
          </span>
        </div>

        {/* Device Filter Buttons */}
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter Visual Gallery by device"
        >
          <button
            type="button"
            onClick={() => setGalleryDeviceFilter('All')}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              galleryDeviceFilter === 'All'
                ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                : 'border-white/10 bg-[#11151C] text-slate-300 hover:border-white/25 hover:text-white'
            }`}
          >
            All ({ALL_DEVICES.length})
          </button>
          {ALL_DEVICES.map((dev) => {
            const active = galleryDeviceFilter === dev.id;
            return (
              <button
                key={dev.id}
                type="button"
                onClick={() => setGalleryDeviceFilter(dev.id)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-sky-400/50 bg-sky-500/15 text-sky-300'
                    : 'border-white/10 bg-[#11151C] text-slate-300 hover:border-white/25 hover:text-white'
                }`}
              >
                {dev.name}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_DEVICES.filter(
            (dev) => galleryDeviceFilter === 'All' || dev.id === galleryDeviceFilter
          ).map((dev) => {
            const visual = DEVICE_STUDIO_VISUALS[dev.id];
            const hasExploded = Boolean(EXPLODED_ILLUSTRATIONS[dev.id]);
            return (
              <button
                key={dev.id}
                type="button"
                onClick={() => onOpenExplorer({ deviceId: dev.id, explode: 0 })}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11151C] p-4 text-left transition-colors hover:border-sky-400/50"
              >
                <div className="space-y-3">
                  <StudioVisualImage
                    src={visual.url}
                    alt={visual.alt}
                    aspectClass="aspect-[4/3]"
                  />
                  <div>
                    <p className="text-[11px] text-slate-400">
                      {dev.deviceType}
                      {hasExploded ? ' · + Exploded Diagram' : ''}
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-semibold text-white group-hover:text-sky-300 transition-colors">
                      {dev.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 line-clamp-1">{visual.caption}</p>
                  </div>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-medium text-sky-400">
                  <span>Open in 3D Explorer</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Plain-language Visual Pipeline Note */}
        <div className="rounded-2xl border border-white/10 bg-[#11151C] p-5 sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="space-y-1.5 max-w-3xl">
              <h3 className="font-display text-base font-semibold text-white">
                Visual Pipeline
              </h3>
              <p className="text-sm leading-relaxed text-slate-300">
                Nano Banana creates the studio product visuals, surface textures, and exploded
                technical illustrations shown across Discover and Object Library. Every interactive
                3D model in the 3D Explorer is built procedurally in Three.js code from real
                geometry and materials—never from generated images—so you can rotate, zoom,
                explode, and inspect every internal part freely.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenExplorer({ deviceId: 'vision-one', explode: 65 })}
              className="shrink-0 self-start rounded-xl border border-white/15 bg-[#090B0F] px-4 py-2 text-xs font-semibold text-sky-300 transition-colors hover:border-sky-400/50 whitespace-nowrap"
            >
              Try Procedural 3D Model
            </button>
          </div>
        </div>
      </section>

      {/* New Devices Lineup Cards with Full Spec Sheets */}
      <section className="space-y-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <h2 className="font-display text-xl font-semibold text-white">
            More Vision Devices
          </h2>
          <span className="text-xs text-slate-400">
            Laptop, Headphones, Console, Tablet, Watch, TV, Camera, Speaker, Earbuds, Drone, Router,
            Keyboard, Mouse, Monitor, Power Bank, Electric Car, Bicycle &amp; Desk Lamp
          </span>
        </div>

        <div className="space-y-6">
          {extraDevices.map((device) => (
            <DeviceSpecCard
              key={device.id}
              device={device}
              featuredLabel="Interactive 3D Teardown"
              saved={savedDeviceIds.includes(device.id)}
              onToggleSave={() => onToggleSaveDevice(device.id)}
              onOpenExplorer={() => onOpenExplorer({ deviceId: device.id, explode: 0 })}
              onOpenExploded={
                EXPLODED_ILLUSTRATIONS[device.id]
                  ? () => onOpenExplorer({ deviceId: device.id, explode: 75 })
                  : undefined
              }
            />
          ))}
        </div>
      </section>
    </div>
  );
}
