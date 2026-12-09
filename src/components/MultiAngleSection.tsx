import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Camera,
  Check,
  Layers,
  RefreshCw,
  RotateCcw,
  Sun,
  SwitchCamera,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ALL_DEVICES, DeviceId, HardwareComponentId } from '../data/hardwareData';
import {
  AngleKey,
  identifyMultiAngleWithGemini,
  IdentifyMultiAngleOutcome,
} from '../utils/geminiClient';

interface AngleSlotData {
  file: File;
  previewUrl: string;
  fromCamera: boolean;
  dimensions: string;
}

const ANGLE_META: { key: AngleKey; label: string; hint: string }[] = [
  {
    key: 'front',
    label: 'Front',
    hint: 'Screen, display face, or front panel',
  },
  {
    key: 'side',
    label: 'Side',
    hint: 'Edge profile, buttons, hinges, or ports',
  },
  {
    key: 'back',
    label: 'Back',
    hint: 'Rear cameras, vents, casing, or markings',
  },
];

const CAPTURE_GUIDANCE = [
  'Good light — shoot near soft daylight or bright room light without harsh glare',
  'Fill the frame — move close enough so the device fills most of the shot',
  'Plain background — place the object on a clean desk or neutral surface',
  'Keep the whole object in view — avoid cropping corners, antennas, or edges',
  'One angle at a time — capture Front, Side, and Back as separate steady shots',
];

interface MultiAngleSectionProps {
  onClaimCamera: () => void;
  registerCloseCamera: (closeFn: () => void) => void;
  onOpenExplorer: (options?: {
    deviceId?: DeviceId;
    partId?: HardwareComponentId;
    explode?: number;
  }) => void;
}

export function MultiAngleSection({
  onClaimCamera,
  registerCloseCamera,
  onOpenExplorer,
}: MultiAngleSectionProps) {
  const [slots, setSlots] = useState<Partial<Record<AngleKey, AngleSlotData>>>({});
  const slotsRef = useRef<Partial<Record<AngleKey, AngleSlotData>>>({});
  slotsRef.current = slots;

  const fileInputRefs = useRef<Record<AngleKey, HTMLInputElement | null>>({
    front: null,
    side: null,
    back: null,
  });

  // Shared Multi-Angle Camera state
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const isMountedRef = useRef(true);
  const cameraRequestSeqRef = useRef(0);
  const identifySeqRef = useRef(0);

  const [cameraAngle, setCameraAngle] = useState<AngleKey | null>(null);
  const [isStartingCamera, setIsStartingCamera] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [videoDevices, setVideoDevices] = useState<MediaDeviceInfo[]>([]);
  const [activeCameraId, setActiveCameraId] = useState<string | null>(null);

  const [pendingCapture, setPendingCapture] = useState<{
    angle: AngleKey;
    file: File;
    previewUrl: string;
  } | null>(null);
  const pendingCaptureRef = useRef<typeof pendingCapture>(null);
  pendingCaptureRef.current = pendingCapture;

  const [isIdentifyingAll, setIsIdentifyingAll] = useState(false);
  const [multiOutcome, setMultiOutcome] = useState<IdentifyMultiAngleOutcome | null>(null);

  const stopCameraTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

  const closeCamera = useCallback(() => {
    cameraRequestSeqRef.current += 1;
    stopCameraTracks();
    setIsStartingCamera(false);
    setCameraAngle(null);
  }, [stopCameraTracks]);

  useEffect(() => {
    registerCloseCamera(closeCamera);
  }, [closeCamera, registerCloseCamera]);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      cameraRequestSeqRef.current += 1;
      identifySeqRef.current += 1;
      stopCameraTracks();
      Object.values(slotsRef.current).forEach((slot) => {
        if (slot?.previewUrl) URL.revokeObjectURL(slot.previewUrl);
      });
      if (pendingCaptureRef.current?.previewUrl) {
        URL.revokeObjectURL(pendingCaptureRef.current.previewUrl);
      }
    };
  }, [stopCameraTracks]);

  useEffect(() => {
    if (cameraAngle && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [cameraAngle, activeCameraId, facingMode, isStartingCamera]);

  const setAnglePhoto = useCallback(
    (angle: AngleKey, file: File, fromCamera: boolean, existingUrl?: string) => {
      const url = existingUrl || URL.createObjectURL(file);
      setSlots((prev) => {
        const previous = prev[angle];
        if (previous?.previewUrl && previous.previewUrl !== url) {
          URL.revokeObjectURL(previous.previewUrl);
        }
        return {
          ...prev,
          [angle]: {
            file,
            previewUrl: url,
            fromCamera,
            dimensions: '',
          },
        };
      });

      setMultiOutcome(null);

      const img = new Image();
      img.onload = () => {
        if (!isMountedRef.current) return;
        setSlots((prev) => {
          const current = prev[angle];
          if (!current || current.previewUrl !== url) return prev;
          return {
            ...prev,
            [angle]: {
              ...current,
              dimensions: `${img.naturalWidth} × ${img.naturalHeight} px`,
            },
          };
        });
      };
      img.src = url;
    },
    []
  );

  const removeAnglePhoto = useCallback((angle: AngleKey) => {
    setSlots((prev) => {
      const existing = prev[angle];
      if (existing?.previewUrl) {
        URL.revokeObjectURL(existing.previewUrl);
      }
      const next = { ...prev };
      delete next[angle];
      return next;
    });
    setMultiOutcome(null);
    const inputEl = fileInputRefs.current[angle];
    if (inputEl) inputEl.value = '';
  }, []);

  const clearAllAngles = useCallback(() => {
    identifySeqRef.current += 1;
    setIsIdentifyingAll(false);
    setMultiOutcome(null);
    Object.values(slotsRef.current).forEach((slot) => {
      if (slot?.previewUrl) URL.revokeObjectURL(slot.previewUrl);
    });
    setSlots({});
    (['front', 'side', 'back'] as AngleKey[]).forEach((angle) => {
      const inputEl = fileInputRefs.current[angle];
      if (inputEl) inputEl.value = '';
    });
  }, []);

  const handleAngleUpload = (angle: AngleKey, e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    closeCamera();
    if (pendingCapture?.previewUrl) {
      URL.revokeObjectURL(pendingCapture.previewUrl);
      setPendingCapture(null);
    }
    setCameraError(null);
    setAnglePhoto(angle, file, false);
  };

  const startCameraForAngle = useCallback(
    async (
      angle: AngleKey,
      preferredFacing: 'environment' | 'user' = 'environment',
      specificDeviceId?: string
    ) => {
      onClaimCamera();
      setCameraError(null);

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        typeof navigator.mediaDevices.getUserMedia !== 'function'
      ) {
        setCameraError(
          'Camera access is not supported in this browser. Use Upload on each angle slot instead.'
        );
        setIsStartingCamera(false);
        setCameraAngle(null);
        return;
      }

      const seq = ++cameraRequestSeqRef.current;
      stopCameraTracks();
      if (pendingCaptureRef.current?.previewUrl) {
        URL.revokeObjectURL(pendingCaptureRef.current.previewUrl);
        setPendingCapture(null);
      }

      setIsStartingCamera(true);
      setCameraAngle(angle);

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
          if (name === 'OverconstrainedError' || name === 'ConstraintNotSatisfiedError') {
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
        if (settings?.deviceId) setActiveCameraId(settings.deviceId);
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
            // Non-fatal
          }
        }

        setIsStartingCamera(false);
      } catch (err) {
        if (!isMountedRef.current || cameraRequestSeqRef.current !== seq) return;
        stopCameraTracks();
        setIsStartingCamera(false);
        setCameraAngle(null);

        const errName = err instanceof DOMException ? err.name : '';
        if (
          errName === 'NotAllowedError' ||
          errName === 'PermissionDeniedError' ||
          errName === 'SecurityError'
        ) {
          setCameraError(
            'Camera permission was denied. You can allow camera access in browser settings or upload Front, Side, and Back photos from your files instead.'
          );
        } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
          setCameraError(
            'No camera was found on this device. Use Upload on the Front, Side, and Back slots instead.'
          );
        } else if (errName === 'NotReadableError' || errName === 'TrackStartError') {
          setCameraError(
            'The camera is currently busy in another app or tab. Close it or upload photos instead.'
          );
        } else {
          setCameraError(
            'Unable to open the camera right now. Use Upload on the Front, Side, and Back slots instead.'
          );
        }
      }
    },
    [onClaimCamera, stopCameraTracks]
  );

  const handleSwitchCamera = useCallback(() => {
    if (!cameraAngle) return;
    if (videoDevices.length > 1) {
      const currentIdx = videoDevices.findIndex((d) => d.deviceId === activeCameraId);
      const nextDevice = videoDevices[(currentIdx + 1) % videoDevices.length];
      const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
      void startCameraForAngle(cameraAngle, nextFacing, nextDevice.deviceId);
      return;
    }
    const nextFacing = facingMode === 'environment' ? 'user' : 'environment';
    void startCameraForAngle(cameraAngle, nextFacing);
  }, [activeCameraId, cameraAngle, facingMode, startCameraForAngle, videoDevices]);

  const handleCaptureAngleFrame = useCallback(() => {
    const video = videoRef.current;
    const targetAngle = cameraAngle;
    if (!video || !targetAngle) return;

    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      setCameraError('Could not capture a frame from the camera. Try Upload instead.');
      closeCamera();
      return;
    }

    ctx.drawImage(video, 0, 0, width, height);

    const finalizeCapture = (blob: Blob | null) => {
      stopCameraTracks();
      setIsStartingCamera(false);
      setCameraAngle(null);
      if (!blob) {
        setCameraError('Could not process the captured photo. Please try again or upload instead.');
        return;
      }

      const file = new File([blob], `vision-${targetAngle}-${Date.now()}.jpg`, {
        type: 'image/jpeg',
      });
      const previewUrl = URL.createObjectURL(file);
      if (pendingCaptureRef.current?.previewUrl) {
        URL.revokeObjectURL(pendingCaptureRef.current.previewUrl);
      }
      setPendingCapture({ angle: targetAngle, file, previewUrl });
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
  }, [cameraAngle, closeCamera, stopCameraTracks]);

  const confirmPendingCapture = useCallback(() => {
    if (!pendingCapture) return;
    const { angle, file, previewUrl } = pendingCapture;
    setPendingCapture(null);
    setAnglePhoto(angle, file, true, previewUrl);
  }, [pendingCapture, setAnglePhoto]);

  const retakePendingCapture = useCallback(() => {
    if (!pendingCapture) return;
    const targetAngle = pendingCapture.angle;
    URL.revokeObjectURL(pendingCapture.previewUrl);
    setPendingCapture(null);
    void startCameraForAngle(targetAngle, facingMode, activeCameraId ?? undefined);
  }, [activeCameraId, facingMode, pendingCapture, startCameraForAngle]);

  const cancelPendingCapture = useCallback(() => {
    if (!pendingCapture) return;
    URL.revokeObjectURL(pendingCapture.previewUrl);
    setPendingCapture(null);
  }, [pendingCapture]);

  const collectedPhotos = ANGLE_META.map((meta) => ({
    angle: meta.key,
    label: meta.label,
    slot: slots[meta.key],
  })).filter((entry): entry is { angle: AngleKey; label: string; slot: AngleSlotData } =>
    Boolean(entry.slot)
  );

  const handleIdentifyAllAngles = useCallback(() => {
    if (collectedPhotos.length === 0) return;
    closeCamera();
    const seq = ++identifySeqRef.current;
    setIsIdentifyingAll(true);
    setMultiOutcome(null);

    void identifyMultiAngleWithGemini(
      collectedPhotos.map((entry) => ({
        angle: entry.angle,
        file: entry.slot.file,
      }))
    ).then((outcome) => {
      if (!isMountedRef.current || identifySeqRef.current !== seq) return;
      setMultiOutcome(outcome);
      setIsIdentifyingAll(false);
    });
  }, [closeCamera, collectedPhotos]);

  const activeAngleLabel =
    ANGLE_META.find((a) => a.key === cameraAngle)?.label ??
    ANGLE_META.find((a) => a.key === pendingCapture?.angle)?.label ??
    'Angle';

  const collectedLabels = collectedPhotos.map((p) => p.label).join(', ');

  return (
    <section
      id="multi-angle-capture"
      className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start"
    >
      {/* Left: Multi-Angle Capture (Front, Side, Back) + Combined Identification */}
      <div className="lg:col-span-8 rounded-2xl border border-white/10 bg-[#11151C] p-6 sm:p-8 space-y-6">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-sky-400 font-medium">
              <span>Multi-Angle Identification</span>
              <span aria-hidden="true" className="text-slate-600">
                ·
              </span>
              <span className="text-slate-400">Up to 3 angles · Same Gemini Vision route</span>
            </div>
            <h2 className="font-display text-xl font-semibold text-white sm:text-2xl">
              Capture Front, Side &amp; Back Angles
            </h2>
            <p className="text-sm text-slate-400 leading-relaxed">
              Collect up to three photos of the same hardware object using your camera or file
              upload, then analyze all views together for a combined match.
            </p>
          </div>
          <span className="font-mono-tech text-xs text-slate-300 shrink-0">
            {collectedPhotos.length}/3 angles ready
          </span>
        </div>

        {/* Plain-word Capture Guidance */}
        <div className="rounded-xl border border-white/8 bg-[#090B0F] p-4 space-y-2">
          <div className="flex items-center gap-2 text-xs font-semibold text-white">
            <Sun className="h-4 w-4 text-sky-400" />
            <span>Capture Guidance</span>
          </div>
          <ul className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 text-xs text-slate-300">
            {CAPTURE_GUIDANCE.map((tip) => (
              <li key={tip} className="flex items-start gap-2">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-sky-400" />
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Camera Fallback / Error Banner */}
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

        {/* Live Multi-Angle Camera Preview */}
        {cameraAngle && (
          <div className="space-y-3 rounded-xl border border-sky-400/35 bg-[#090B0F] p-4">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-semibold text-sky-300">
                Capturing {activeAngleLabel} Angle
              </p>
              <span className="text-[11px] text-slate-400">
                Camera stops automatically after capture or close
              </span>
            </div>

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
                    Opening camera for {activeAngleLabel} angle...
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    Allow browser camera permission if prompted, or upload a file instead.
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCaptureAngleFrame}
                disabled={isStartingCamera}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-45 whitespace-nowrap"
              >
                <Camera className="h-4 w-4" />
                <span>Take {activeAngleLabel} Photo</span>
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

        {/* Pending Captured Angle Review */}
        {!cameraAngle && pendingCapture && (
          <div className="space-y-3 rounded-xl border border-sky-400/35 bg-[#090B0F] p-4">
            <p className="text-xs font-semibold text-sky-300">
              Review {activeAngleLabel} Photo
            </p>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-white/10 bg-[#05070B]">
              <img
                src={pendingCapture.previewUrl}
                alt={`Captured ${activeAngleLabel} angle preview`}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={confirmPendingCapture}
                className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-sky-500 px-4 py-2.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400 whitespace-nowrap"
              >
                <Check className="h-4 w-4" />
                <span>Use for {activeAngleLabel} Angle</span>
              </button>
              <button
                type="button"
                onClick={retakePendingCapture}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/12 bg-[#11151C] px-3.5 py-2.5 text-xs font-medium text-slate-200 hover:border-white/25 hover:text-white whitespace-nowrap"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Retake</span>
              </button>
              <button
                type="button"
                onClick={cancelPendingCapture}
                className="min-h-[44px] inline-flex items-center justify-center rounded-lg border border-white/12 px-3 py-2.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap"
              >
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {/* 3 Angle Capture Slots: Front, Side, Back */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {ANGLE_META.map((meta) => {
            const slot = slots[meta.key];
            return (
              <div
                key={meta.key}
                className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#090B0F] p-4 space-y-3"
              >
                <input
                  ref={(el) => {
                    fileInputRefs.current[meta.key] = el;
                  }}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleAngleUpload(meta.key, e)}
                  className="hidden"
                  id={`multi-angle-upload-${meta.key}`}
                />

                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-white">
                      {meta.label}
                    </h3>
                    <span
                      className={`text-[11px] font-medium ${
                        slot ? 'text-emerald-400' : 'text-slate-500'
                      }`}
                    >
                      {slot ? 'Captured' : 'Empty'}
                    </span>
                  </div>

                  {slot ? (
                    <div className="space-y-2">
                      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border border-white/10 bg-[#05070B]">
                        <img
                          src={slot.previewUrl}
                          alt={`${meta.label} angle photo`}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <p className="text-[11px] text-slate-400 truncate">
                        {slot.fromCamera ? 'Camera capture' : slot.file.name}
                        {slot.dimensions ? ` · ${slot.dimensions}` : ''}
                      </p>
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border border-dashed border-white/15 bg-[#0B0E14] p-3 text-center">
                      <Camera className="h-5 w-5 text-slate-500" />
                      <p className="mt-2 text-xs font-medium text-slate-300">
                        {meta.label} view
                      </p>
                      <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                        {meta.hint}
                      </p>
                    </div>
                  )}
                </div>

                {slot ? (
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    <button
                      type="button"
                      onClick={() => void startCameraForAngle(meta.key, facingMode)}
                      className="flex-1 min-h-[36px] inline-flex items-center justify-center gap-1 rounded-lg border border-white/12 bg-[#11151C] px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:border-sky-400/50 hover:text-white whitespace-nowrap"
                    >
                      <RefreshCw className="h-3 w-3 text-sky-400" />
                      <span>Retake</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRefs.current[meta.key]?.click()}
                      className="min-h-[36px] inline-flex items-center justify-center gap-1 rounded-lg border border-white/12 bg-[#11151C] px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white whitespace-nowrap"
                    >
                      <Upload className="h-3 w-3" />
                      <span>Replace</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeAnglePhoto(meta.key)}
                      aria-label={`Remove ${meta.label} photo`}
                      className="min-h-[36px] inline-flex items-center justify-center gap-1 rounded-lg border border-white/12 px-2.5 py-1.5 text-xs font-medium text-slate-400 hover:border-rose-400/40 hover:text-rose-300 whitespace-nowrap"
                    >
                      <Trash2 className="h-3 w-3" />
                      <span>Remove</span>
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => fileInputRefs.current[meta.key]?.click()}
                      className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-[#11151C] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-sky-400/50 hover:text-white whitespace-nowrap"
                    >
                      <Upload className="h-3.5 w-3.5 text-sky-400" />
                      <span>Upload</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => void startCameraForAngle(meta.key, 'environment')}
                      className="flex-1 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-500/15 border border-sky-400/35 px-3 py-2 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-500/25 whitespace-nowrap"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      <span>Use Camera</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Action Row: Identify From All Angles */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
          <p className="text-xs text-slate-400">
            {collectedPhotos.length === 0
              ? 'Add at least 1 angle photo (or up to all 3) to run multi-angle identification.'
              : `Ready to analyze ${collectedPhotos.length} angle${
                  collectedPhotos.length > 1 ? 's' : ''
                }: ${collectedLabels}`}
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {collectedPhotos.length > 0 && (
              <button
                type="button"
                onClick={clearAllAngles}
                disabled={isIdentifyingAll}
                className="min-h-[40px] rounded-xl border border-white/12 px-3.5 py-2 text-xs font-medium text-slate-300 hover:border-white/25 hover:text-white disabled:opacity-45 whitespace-nowrap"
              >
                Clear All
              </button>
            )}
            <button
              type="button"
              onClick={handleIdentifyAllAngles}
              disabled={collectedPhotos.length === 0 || isIdentifyingAll}
              className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-sky-500 px-5 py-2.5 text-xs sm:text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 disabled:opacity-40 whitespace-nowrap"
            >
              <Layers className="h-4 w-4" />
              <span>
                {isIdentifyingAll
                  ? 'Analyzing All Angles...'
                  : 'Identify From All Angles'}
              </span>
            </button>
          </div>
        </div>

        {/* Loading or Combined Multi-Angle Result */}
        {isIdentifyingAll && (
          <div className="rounded-xl border border-sky-400/30 bg-[#090B0F] p-5 space-y-2">
            <p className="text-xs font-medium text-sky-400">
              Analyzing {collectedPhotos.length} angle photo
              {collectedPhotos.length > 1 ? 's' : ''} together with Gemini...
            </p>
            <p className="text-sm font-semibold text-white">
              Cross-checking device silhouette, visible features, and differences across{' '}
              {collectedLabels}
            </p>
            <p className="text-xs text-slate-400">
              Matching observed parts to the closest prepared Vision 3D hardware model.
            </p>
          </div>
        )}

        {!isIdentifyingAll && multiOutcome && (
          <div className="rounded-xl border border-white/12 bg-[#090B0F] p-5 space-y-4">
            {multiOutcome.source === 'gemini' ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/8 pb-4">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-medium text-sky-400">
                        Combined Multi-Angle Result ({collectedPhotos.length} view
                        {collectedPhotos.length > 1 ? 's' : ''})
                      </span>
                      <span aria-hidden="true" className="text-slate-600">
                        ·
                      </span>
                      <span
                        className={`font-medium ${
                          multiOutcome.identification.confidence === 'High'
                            ? 'text-emerald-400'
                            : multiOutcome.identification.confidence === 'Medium'
                              ? 'text-sky-300'
                              : 'text-amber-300'
                        }`}
                      >
                        Confidence: {multiOutcome.identification.confidence}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white">
                      {multiOutcome.identification.deviceType}
                    </h3>
                    <p className="text-xs text-slate-300">
                      <span className="text-slate-400">Likely brand / model: </span>
                      {multiOutcome.identification.likelyBrandModel}
                    </p>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      {multiOutcome.identification.confidenceReason}
                    </p>
                  </div>
                </div>

                {/* Cross-angle Agreement & Differences */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-white/8 bg-[#11151C] p-3.5 space-y-1">
                    <p className="text-xs font-semibold text-emerald-300">
                      What the angles agree on
                    </p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {multiOutcome.identification.anglesAgreeOn}
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-[#11151C] p-3.5 space-y-1">
                    <p className="text-xs font-semibold text-amber-300">What differs</p>
                    <p className="text-xs leading-relaxed text-slate-300">
                      {multiOutcome.identification.anglesDifferOn}
                    </p>
                  </div>
                </div>

                {/* How the match was made */}
                <div className="rounded-lg border border-white/8 bg-[#11151C] p-3.5 space-y-2">
                  <p className="text-xs font-semibold text-white">How the match was made</p>
                  <p className="text-xs leading-relaxed text-slate-300">
                    {multiOutcome.identification.matchExplanation}
                  </p>
                  {multiOutcome.identification.matchedParts.length > 0 && (
                    <p className="font-mono-tech text-xs text-sky-300">
                      <span className="text-slate-400 font-sans">Matched parts &amp; features: </span>
                      {multiOutcome.identification.matchedParts.join(' · ')}
                    </p>
                  )}
                </div>

                {/* Closest Matching Vision 3D Device */}
                <div className="space-y-2 pt-1">
                  <p className="text-xs font-medium text-slate-400">
                    Closest Matching Vision 3D Model
                  </p>
                  <div className="space-y-2">
                    {multiOutcome.identification.matchedVisionDevices.map((match, idx) => {
                      const dev = ALL_DEVICES.find((d) => d.id === match.deviceId);
                      if (!dev) return null;
                      return (
                        <div
                          key={match.deviceId}
                          className="flex flex-col gap-2.5 rounded-lg border border-white/10 bg-[#11151C] p-3.5 sm:flex-row sm:items-center sm:justify-between"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-white">
                              {idx === 0 ? 'Top Match · ' : ''}
                              {dev.name} ·{' '}
                              <span className="font-normal text-slate-400">{dev.deviceType}</span>
                            </p>
                            <p className="mt-0.5 text-xs text-slate-400 leading-snug">
                              {match.reason}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onOpenExplorer({ deviceId: dev.id, explode: 55 })}
                            className="shrink-0 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap"
                          >
                            <span>Open in 3D Explorer</span>
                            <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              /* Offline Local-Match Fallback when Gemini is unavailable */
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-medium text-amber-300">
                    Local match (Gemini unavailable)
                  </span>
                  <span aria-hidden="true" className="text-slate-600">
                    ·
                  </span>
                  <span className="text-slate-400">Confidence: Low (offline fallback)</span>
                </div>

                <h3 className="font-display text-lg font-bold text-white">
                  Vision One Flagship (Reference Profile)
                </h3>
                <p className="text-xs text-amber-200/90 leading-relaxed">
                  {multiOutcome.fallbackReason}
                </p>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-lg border border-white/8 bg-[#11151C] p-3.5 space-y-1">
                    <p className="text-xs font-semibold text-slate-200">
                      What the angles agree on
                    </p>
                    <p className="text-xs leading-relaxed text-slate-400">
                      Captured {collectedPhotos.length} local angle
                      {collectedPhotos.length > 1 ? 's' : ''} ({collectedLabels}). Cloud visual
                      cross-checking requires Gemini connectivity.
                    </p>
                  </div>
                  <div className="rounded-lg border border-white/8 bg-[#11151C] p-3.5 space-y-1">
                    <p className="text-xs font-semibold text-slate-200">What differs</p>
                    <p className="text-xs leading-relaxed text-slate-400">
                      Separate {collectedLabels} views stored locally; surface differences could not
                      be compared without Gemini.
                    </p>
                  </div>
                </div>

                <div className="rounded-lg border border-white/8 bg-[#11151C] p-3.5 space-y-1.5">
                  <p className="text-xs font-semibold text-white">How the match was made</p>
                  <p className="text-xs leading-relaxed text-slate-300">
                    Because Gemini was unavailable, Vision defaulted to its reference flagship
                    hardware profile so you can still inspect a full procedural assembly locally.
                  </p>
                  <p className="font-mono-tech text-xs text-sky-300">
                    <span className="text-slate-400 font-sans">Reference parts: </span>
                    Front Display · Frame &amp; Chassis · Camera Module · Back Glass
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 rounded-lg border border-white/10 bg-[#11151C] p-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Vision One Flagship · Smartphone
                    </p>
                    <p className="text-xs text-slate-400">
                      Offline fallback reference model ready to explore
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenExplorer({ deviceId: 'vision-one', explode: 55 })}
                    className="shrink-0 min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-2 text-xs font-semibold text-slate-950 hover:bg-sky-400 whitespace-nowrap"
                  >
                    <span>Open in 3D Explorer</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Right: Honest Reconstruction Status Panel + Research Roadmap */}
      <aside
        id="reconstruction-panel"
        className="lg:col-span-4 rounded-2xl border border-white/10 bg-[#11151C] p-6 sm:p-8 space-y-5"
      >
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-amber-300">Honest System Status</p>
          <h2 className="font-display text-xl font-semibold text-white">Reconstruction</h2>
          <p className="text-sm leading-relaxed text-slate-300">
            Vision does <strong className="font-semibold text-white">not</strong> yet rebuild a full
            3D mesh from your photos. True photogrammetry and multi-view 3D mesh generation are heavy
            and remain research work—not a built-in feature here.
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#090B0F] p-4 space-y-1.5">
          <p className="text-xs font-semibold text-sky-400">What Vision Does Today</p>
          <p className="text-xs leading-relaxed text-slate-300">
            Multi-angle Gemini identification examines your Front, Side, and Back photos together
            and matches them to a prepared procedural Three.js 3D hardware model from Vision&apos;s
            16-device catalog.
          </p>
        </div>

        <div className="space-y-3 border-t border-white/8 pt-4">
          <div>
            <h3 className="text-xs font-semibold text-white">
              Research Roadmap (Not Yet Built)
            </h3>
            <p className="mt-0.5 text-[11px] text-slate-400">
              Planned areas under exploration for future versions:
            </p>
          </div>
          <ol className="space-y-2.5 text-xs text-slate-300">
            <li className="rounded-lg border border-white/8 bg-[#090B0F] p-3">
              <p className="font-medium text-white">1. More angles</p>
              <p className="mt-0.5 text-slate-400 leading-relaxed">
                Expanding beyond Front, Side, and Back to top, bottom, and diagonal views.
              </p>
            </li>
            <li className="rounded-lg border border-white/8 bg-[#090B0F] p-3">
              <p className="font-medium text-white">2. Better lighting guidance</p>
              <p className="mt-0.5 text-slate-400 leading-relaxed">
                Live framing, shadow, and glare warnings before taking each shot.
              </p>
            </li>
            <li className="rounded-lg border border-white/8 bg-[#090B0F] p-3">
              <p className="font-medium text-white">3. Future reconstruction step</p>
              <p className="mt-0.5 text-slate-400 leading-relaxed">
                Investigating lightweight depth and mesh reconstruction from multi-angle captures.
              </p>
            </li>
          </ol>
        </div>
      </aside>
    </section>
  );
}
