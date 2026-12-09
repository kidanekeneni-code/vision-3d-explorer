import { DeviceId, HardwareComponentId } from '../data/hardwareData';

export type ConfidenceLevel = 'High' | 'Medium' | 'Low' | 'Uncertain';

export interface MatchedVisionDevice {
  deviceId: DeviceId;
  reason: string;
}

export type AngleKey = 'front' | 'side' | 'back';

export interface GeminiPhotoIdentification {
  deviceType: string;
  likelyBrandModel: string;
  confidence: ConfidenceLevel;
  confidenceReason: string;
  visibleFeatures: string[];
  matchedVisionDevices: MatchedVisionDevice[];
}

export interface GeminiMultiAngleIdentification extends GeminiPhotoIdentification {
  anglesAgreeOn: string;
  anglesDifferOn: string;
  matchExplanation: string;
  matchedParts: string[];
}

export type IdentifyPhotoOutcome =
  | {
      source: 'gemini';
      identification: GeminiPhotoIdentification;
    }
  | {
      source: 'local';
      fallbackReason: string;
    };

export type IdentifyMultiAngleOutcome =
  | {
      source: 'gemini';
      identification: GeminiMultiAngleIdentification;
    }
  | {
      source: 'local';
      fallbackReason: string;
    };

export interface ExplorerActionIntent {
  label: string;
  deviceId?: DeviceId;
  partId?: HardwareComponentId;
  explode?: number;
}

export type AssistantQueryOutcome =
  | {
      source: 'gemini';
      answer: string;
      relatedPartIds: HardwareComponentId[];
      explorerAction: ExplorerActionIntent | null;
    }
  | {
      source: 'offline';
      fallbackReason: string;
    };

async function encodeImageForGemini(
  file: File,
  maxDim = 1280
): Promise<{ base64: string; mimeType: string }> {
  // Attempt canvas downscale for fast, crisp mobile/desktop uploads
  try {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Image load failed'));
        image.src = objectUrl;
      });

      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const targetW = Math.max(1, Math.round((img.naturalWidth || 640) * scale));
      const targetH = Math.max(1, Math.round((img.naturalHeight || 480) * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        const commaIdx = dataUrl.indexOf(',');
        if (commaIdx !== -1) {
          return {
            base64: dataUrl.slice(commaIdx + 1),
            mimeType: 'image/jpeg',
          };
        }
      }
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  } catch {
    // Fall back to direct FileReader encoding
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });

  const commaIdx = dataUrl.indexOf(',');
  return {
    base64: commaIdx !== -1 ? dataUrl.slice(commaIdx + 1) : dataUrl,
    mimeType: file.type && file.type.startsWith('image/') ? file.type : 'image/jpeg',
  };
}

export async function identifyPhotoWithGemini(file: File): Promise<IdentifyPhotoOutcome> {
  try {
    const { base64, mimeType } = await encodeImageForGemini(file, 1280);
    if (!base64) {
      return {
        source: 'local',
        fallbackReason: 'Could not prepare image for Gemini — showing local match instead.',
      };
    }

    const res = await fetch('/api/gemini/identify-photo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageBase64: base64, mimeType }),
    });

    const data = (await res.json().catch(() => null)) as
      | {
          source?: string;
          identification?: GeminiPhotoIdentification;
          fallback?: boolean;
          error?: string;
        }
      | null;

    if (!res.ok || !data || data.fallback || data.source !== 'gemini' || !data.identification) {
      return {
        source: 'local',
        fallbackReason:
          data?.error ||
          'Gemini photo identification is currently unavailable. Showing local match instead.',
      };
    }

    return {
      source: 'gemini',
      identification: data.identification,
    };
  } catch {
    return {
      source: 'local',
      fallbackReason:
        'Could not reach Gemini photo service right now. Showing local match instead.',
    };
  }
}

export async function identifyMultiAngleWithGemini(
  photos: { angle: AngleKey; file: File }[]
): Promise<IdentifyMultiAngleOutcome> {
  try {
    const encoded = await Promise.all(
      photos.slice(0, 3).map(async ({ angle, file }) => {
        const { base64, mimeType } = await encodeImageForGemini(file, 1024);
        return { angle, imageBase64: base64, mimeType };
      })
    );

    const validImages = encoded.filter((img) => Boolean(img.imageBase64));
    if (validImages.length === 0) {
      return {
        source: 'local',
        fallbackReason:
          'Could not prepare multi-angle photos for Gemini — showing local match instead.',
      };
    }

    const res = await fetch('/api/gemini/identify-photo', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ images: validImages }),
    });

    const data = (await res.json().catch(() => null)) as
      | {
          source?: string;
          identification?: GeminiMultiAngleIdentification;
          fallback?: boolean;
          error?: string;
        }
      | null;

    if (!res.ok || !data || data.fallback || data.source !== 'gemini' || !data.identification) {
      return {
        source: 'local',
        fallbackReason:
          data?.error ||
          'Gemini multi-angle identification is currently unavailable. Showing local match instead.',
      };
    }

    return {
      source: 'gemini',
      identification: {
        ...data.identification,
        anglesAgreeOn:
          data.identification.anglesAgreeOn ||
          'Captured angles show consistent overall proportions and casing details.',
        anglesDifferOn:
          data.identification.anglesDifferOn ||
          'Each angle shows different faces, ports, or lighting.',
        matchExplanation:
          data.identification.matchExplanation ||
          'Matched visible chassis proportions and hardware details to the closest Vision 3D model.',
        matchedParts: Array.isArray(data.identification.matchedParts)
          ? data.identification.matchedParts
          : [],
      },
    };
  } catch {
    return {
      source: 'local',
      fallbackReason:
        'Could not reach Gemini photo service right now. Showing local match instead.',
    };
  }
}

export async function askGeminiAssistant(payload: {
  question: string;
  history: { role: 'user' | 'model'; text: string }[];
  explorerContext: {
    deviceId: DeviceId;
    selectedComponentId: HardwareComponentId | null;
    explodePercent: number;
  };
}): Promise<AssistantQueryOutcome> {
  try {
    const res = await fetch('/api/gemini/assistant', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = (await res.json().catch(() => null)) as
      | {
          source?: string;
          answer?: string;
          relatedPartIds?: HardwareComponentId[];
          explorerAction?: ExplorerActionIntent | null;
          fallback?: boolean;
          error?: string;
        }
      | null;

    if (!res.ok || !data || data.fallback || data.source !== 'gemini' || !data.answer) {
      return {
        source: 'offline',
        fallbackReason:
          data?.error ||
          'Gemini is currently unavailable — showing an offline knowledge base answer.',
      };
    }

    return {
      source: 'gemini',
      answer: data.answer,
      relatedPartIds: Array.isArray(data.relatedPartIds) ? data.relatedPartIds : [],
      explorerAction: data.explorerAction ?? null,
    };
  } catch {
    return {
      source: 'offline',
      fallbackReason:
        'Could not reach Gemini right now — showing an offline knowledge base answer.',
    };
  }
}
