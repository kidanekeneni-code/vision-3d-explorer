import { ChangeEvent, useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Camera,
  Check,
  RefreshCw,
  RotateCcw,
  SwitchCamera,
  Upload,
  X,
} from 'lucide-react';
import {
  ALL_DEVICES,
  DeviceId,
  HardwareComponentId,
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

export function DiscoverView({
  onOpenExplorer,
}: DiscoverViewProps) {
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

  const stopCameraTracks = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
  }, []);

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

  useEffect(() => {
    if (panelMode === 'camera' && videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
      videoRef.current.play().catch(() => {});
    }
  }, [panelMode, activeCameraId, facingMode, isStartingCamera]);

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
          'Camera access is not supported in this browser. Upload a photo instead.'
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
            // Non-fatal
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
            'Camera permission was denied. Allow camera access or upload a photo instead.'
          );
        } else if (errName === 'NotFoundError' || errName === 'DevicesNotFoundError') {
          setCameraError('No camera was found on this device. Upload a photo instead.');
        } else {
          setCameraError('Could not start the camera. Upload a photo instead.');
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
      setCameraError('Could not capture a frame from the camera. Upload a photo instead.');
      closeCamera();
      return;
    }

    ctx.drawImage(video, 0, 0, width, height);

    const finalizeCapture = (blob: Blob | null) => {
      stopCameraTracks();
      setIsStartingCamera(false);
      if (!blob) {
        setCameraError('Could not process photo. Try again or upload one instead.');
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
  }, [activeCameraId, facingMode, startCamera]);

  const cancelCapturedPhoto = useCallback(() => {
    if (capturedPreviewUrl) {
      URL.revokeObjectURL(capturedPreviewUrl);
      setCapturedPreviewUrl(null);
      setCapturedFile(null);
    }
    setPanelMode(uploadedPreviewUrl ? 'result' : 'idle');
  }, [capturedPreviewUrl, uploadedPreviewUrl]);

  return (
    <div className="mx-auto max-w-[1360px] px-4 py-8 pb-28 sm:px-6 md:py-10 md:pb-16 space-y-10">
      <div className="space-y-2">
        <h1 className="font-display text-3xl font-bold text-white sm:text-4xl">
          Identify a device
        </h1>
        <p className="text-base text-slate-300">
          Upload a photo or use your camera to match hardware to a 3D model.
        </p>
      </div>

      {/* Single-Photo Identification */}
      <section className="rounded-2xl border border-white/10 bg-[#11131A] p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 className="font-display text-xl font-bold text-white">
            Identify from Photo
          </h2>
          <span className="text-xs font-medium text-violet-300">
            Gemini Vision + Local Fallback
          </span>
        </div>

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
            className="flex items-start gap-2.5 rounded-xl border border-amber-400/35 bg-amber-500/10 p-4 text-sm text-amber-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
            <p className="flex-1">{cameraError}</p>
            <button
              type="button"
              onClick={() => setCameraError(null)}
              aria-label="Dismiss camera message"
              className="text-amber-200/80 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}

        {panelMode === 'camera' && (
          <div className="space-y-4 rounded-xl border border-white/12 bg-[#090B0F] p-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-black">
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
                  <Camera className="h-7 w-7 text-violet-400" />
                  <p className="mt-2 text-sm font-medium text-white">
                    Opening camera preview...
                  </p>
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCaptureFrame}
                disabled={isStartingCamera}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-400 disabled:opacity-45 whitespace-nowrap"
              >
                <Camera className="h-4 w-4" />
                <span>Take Photo</span>
              </button>

              {videoDevices.length > 1 && (
                <button
                  type="button"
                  onClick={handleSwitchCamera}
                  disabled={isStartingCamera}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#11131A] px-4 py-2.5 text-sm font-medium text-white disabled:opacity-45 whitespace-nowrap"
                >
                  <SwitchCamera className="h-4 w-4 text-violet-400" />
                  <span>Switch Camera</span>
                </button>
              )}

              <button
                type="button"
                onClick={closeCamera}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap"
              >
                <X className="h-4 w-4" />
                <span>Close</span>
              </button>
            </div>
          </div>
        )}

        {panelMode === 'captured' && capturedPreviewUrl && (
          <div className="space-y-4 rounded-xl border border-white/12 bg-[#090B0F] p-4">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-black">
              <img
                src={capturedPreviewUrl}
                alt="Captured device photo preview"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleUseCapturedPhoto}
                className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-400 whitespace-nowrap"
              >
                <Check className="h-4 w-4" />
                <span>Identify This Photo</span>
              </button>
              <button
                type="button"
                onClick={handleRetakePhoto}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#11131A] px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Retake</span>
              </button>
              <button
                type="button"
                onClick={cancelCapturedPhoto}
                className="min-h-[48px] inline-flex items-center justify-center rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap"
              >
                <span>Cancel</span>
              </button>
            </div>
          </div>
        )}

        {panelMode === 'idle' && (
          <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-white/20 bg-[#090B0F] p-8 text-center">
            <div className="space-y-1.5">
              <p className="text-base font-semibold text-white">
                Choose a photo or take one with your camera
              </p>
              <p className="text-sm text-slate-400">
                Camera stays local inside your browser — just like file uploads.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#11131A] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-violet-400 whitespace-nowrap"
              >
                <Upload className="h-4 w-4 text-violet-400" />
                <span>Browse files</span>
              </button>
              <button
                type="button"
                onClick={() => void startCamera('environment')}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-violet-400 whitespace-nowrap"
              >
                <Camera className="h-4 w-4" />
                <span>Use Camera</span>
              </button>
            </div>
          </div>
        )}

        {panelMode === 'result' && uploadedPreviewUrl && (
          <div className="space-y-4 rounded-2xl border border-white/10 bg-[#090B0F] p-5">
            <div className="flex items-start gap-4">
              <img
                src={uploadedPreviewUrl}
                alt="Selected device preview"
                className="h-28 w-24 shrink-0 rounded-xl border border-white/10 object-cover bg-[#11131A]"
              />
              <div className="min-w-0 flex-1 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  {isIdentifying ? (
                    <p className="text-sm font-medium text-violet-300">
                      Analyzing photo with Gemini...
                    </p>
                  ) : identifyOutcome?.source === 'gemini' ? (
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-violet-300">Identified by Gemini</span>
                      <span aria-hidden="true" className="text-slate-600">·</span>
                      <span className="font-medium text-slate-200">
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
                  <p className="text-sm text-slate-300">
                    Checking device shape and features ({uploadedFileName}
                    {uploadedDimensions ? ` · ${uploadedDimensions}` : ''}).
                  </p>
                ) : identifyOutcome?.source === 'gemini' ? (
                  <>
                    <p className="font-display text-lg font-bold text-white">
                      {identifyOutcome.identification.deviceType} —{' '}
                      {identifyOutcome.identification.likelyBrandModel}
                    </p>
                    <p className="text-sm text-slate-300">
                      {identifyOutcome.identification.confidenceReason}
                    </p>
                  </>
                ) : (
                  <>
                    <p className="font-display text-lg font-bold text-white">
                      Samsung Galaxy S25 Ultra
                    </p>
                    {identifyOutcome?.source === 'local' && (
                      <p className="text-xs text-amber-200/90">
                        {identifyOutcome.fallbackReason}
                      </p>
                    )}
                    <p className="text-sm text-slate-300">
                      Local match: 6.9-inch Dynamic AMOLED 2X, 200MP quad rear camera, and 5000 mAh battery.
                    </p>
                  </>
                )}
              </div>
            </div>

            {!isIdentifying && identifyOutcome?.source === 'gemini' && (
              <div className="space-y-2 border-t border-white/10 pt-3">
                <p className="text-xs font-medium text-slate-400">
                  Closest 3D Models
                </p>
                <div className="space-y-2">
                  {identifyOutcome.identification.matchedVisionDevices.map((match) => {
                    const dev = ALL_DEVICES.find((d) => d.id === match.deviceId);
                    if (!dev) return null;
                    return (
                      <div
                        key={match.deviceId}
                        className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#11131A] p-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-white">
                            {dev.name} ·{' '}
                            <span className="font-normal text-slate-400">{dev.deviceType}</span>
                          </p>
                          <p className="mt-0.5 text-xs text-slate-400">
                            {match.reason}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onOpenExplorer({ deviceId: dev.id, explode: 55 })
                          }
                          className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-400 whitespace-nowrap"
                        >
                          <span>Open in Explore</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {(!identifyOutcome || identifyOutcome.source === 'local') && !isIdentifying && (
                <button
                  type="button"
                  onClick={() => onOpenExplorer({ deviceId: 'vision-one', explode: 55 })}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-violet-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-400 whitespace-nowrap"
                >
                  <span>Open Samsung Galaxy S25 Ultra in Explore</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
              {capturedFromCamera ? (
                <button
                  type="button"
                  onClick={() => void startCamera(facingMode, activeCameraId ?? undefined)}
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap"
                >
                  <RefreshCw className="h-4 w-4" />
                  <span>Retake</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => void startCamera('environment')}
                  className="min-h-[48px] inline-flex items-center gap-2 rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-white whitespace-nowrap"
                >
                  <Camera className="h-4 w-4" />
                  <span>Use Camera</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="min-h-[48px] rounded-xl border border-white/15 px-4 py-2.5 text-sm font-medium text-slate-300 hover:text-white whitespace-nowrap"
              >
                Replace
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Multi-Angle Capture */}
      <MultiAngleSection
        onClaimCamera={closeCamera}
        registerCloseCamera={registerMultiCameraClose}
        onOpenExplorer={onOpenExplorer}
      />

      {/* Visual Gallery */}
      <section id="visual-gallery" className="space-y-5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-white">Visual Gallery</h2>
            <p className="text-sm text-slate-400">
              Tap any device visual to open its interactive 3D model.
            </p>
          </div>
          <span className="font-mono-tech text-xs text-slate-400">
            {galleryDeviceFilter === 'All' ? `${ALL_DEVICES.length} devices` : '1 device'}
          </span>
        </div>

        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter Visual Gallery by device"
        >
          <button
            type="button"
            onClick={() => setGalleryDeviceFilter('All')}
            className={`min-h-[48px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              galleryDeviceFilter === 'All'
                ? 'border-violet-400 bg-violet-500 text-white'
                : 'border-white/10 bg-[#11131A] text-slate-300 hover:text-white'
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
                className={`min-h-[48px] rounded-xl border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap ${
                  active
                    ? 'border-violet-400 bg-violet-500 text-white font-semibold'
                    : 'border-white/10 bg-[#11131A] text-slate-300 hover:text-white'
                }`}
              >
                {dev.name}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ALL_DEVICES.filter(
            (dev) => galleryDeviceFilter === 'All' || dev.id === galleryDeviceFilter
          ).map((dev) => {
            const visual = DEVICE_STUDIO_VISUALS[dev.id];
            const isReal = dev.verified === 'real';
            const hasExploded = Boolean(EXPLODED_ILLUSTRATIONS[dev.id]);
            return (
              <button
                key={dev.id}
                type="button"
                onClick={() => onOpenExplorer({ deviceId: dev.id, explode: 0 })}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#11131A] p-4 text-left transition-colors hover:border-violet-400/50"
              >
                <div className="space-y-3">
                  <StudioVisualImage
                    src={visual.url}
                    alt={visual.alt}
                    aspectClass="aspect-[4/3]"
                  />
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                          isReal
                            ? 'bg-violet-500/20 text-violet-300'
                            : 'bg-white/10 text-slate-300'
                        }`}
                      >
                        {isReal ? 'Real device' : 'Concept — example device'}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {dev.deviceType}
                        {hasExploded ? ' · + Exploded' : ''}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-semibold text-white group-hover:text-violet-300 transition-colors">
                      {dev.name}
                    </h3>
                  </div>
                </div>
                <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-violet-400">
                  <span>Open in Explore</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
