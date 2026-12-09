import { DeviceId, HardwareComponentId } from '../data/hardwareData';

export type ConfidenceLevel = 'High' | 'Medium' | 'Low' | 'Uncertain';

export interface MatchedVisionDevice {
  deviceId: DeviceId;
  reason: string;
}

export interface GeminiPhotoIdentification {
  deviceType: string;
  likelyBrandModel: string;
  confidence: ConfidenceLevel;
  confidenceReason: string;
  visibleFeatures: string[];
  matchedVisionDevices: MatchedVisionDevice[];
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

async function encodeImageForGemini(file: File): Promise<{ base64: string; mimeType: string }> {
  // Attempt canvas downscale (max 1280px) for fast, crisp mobile/desktop uploads
  try {
    const objectUrl = URL.createObjectURL(file);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = () => reject(new Error('Image load failed'));
        image.src = objectUrl;
      });

      const maxDim = 1280;
      const scale = Math.min(1, maxDim / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
      const targetW = Math.max(1, Math.round((img.naturalWidth || 640) * scale));
      const targetH = Math.max(1, Math.round((img.naturalHeight || 480) * scale));

      const canvas = document.createElement('canvas');
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(img, 0, 0, targetW, targetH);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.86);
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
    const { base64, mimeType } = await encodeImageForGemini(file);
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
