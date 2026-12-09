import 'dotenv/config';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';
import {
  ALL_DEVICES,
  HARDWARE_COMPONENTS,
  type DeviceId,
  type HardwareComponentId,
} from './src/data/hardwareData.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const GEMINI_MODEL = 'gemini-4-hydrogen';
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);
const VALID_DEVICE_IDS = new Set<string>(ALL_DEVICES.map((d) => d.id));
const VALID_COMPONENT_IDS = new Set<string>(HARDWARE_COMPONENTS.map((c) => c.id));
const VALID_CONFIDENCE = new Set(['High', 'Medium', 'Low', 'Uncertain']);

function buildDeviceCatalogSummary(): string {
  return ALL_DEVICES.map(
    (d) =>
      `- ${d.id}: "${d.name}" (${d.deviceType}) — ${d.summary} Highlights: ${d.highlights
        .map((h) => `${h.label}: ${h.value}`)
        .join('; ')}`
  ).join('\n');
}

function buildComponentCatalogSummary(): string {
  return HARDWARE_COMPONENTS.map((c) => {
    const specs = c.specs.map((s) => `${s.label}: ${s.value}`).join(', ');
    return `- ${c.id} [device=${c.deviceId}, cat=${c.category}, 3d=${c.is3DLayer ? 'yes' : 'no'}]: ${c.name} — ${c.shortRole}. ${specs}`;
  }).join('\n');
}

const DEVICE_CATALOG_TEXT = buildDeviceCatalogSummary();
const COMPONENT_CATALOG_TEXT = buildComponentCatalogSummary();

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

async function generateWithRetry<T>(fn: () => Promise<T>): Promise<T> {
  try {
    return await fn();
  } catch (err: unknown) {
    const status = extractHttpStatus(err);
    const shouldRetry = status === null || status >= 500;
    if (!shouldRetry) throw err;
    await new Promise((resolve) => setTimeout(resolve, 650));
    return await fn();
  }
}

function extractHttpStatus(err: unknown): number | null {
  if (!err || typeof err !== 'object') return null;
  const maybeStatus = (err as { status?: unknown; code?: unknown }).status;
  if (typeof maybeStatus === 'number') return maybeStatus;
  const maybeCode = (err as { code?: unknown }).code;
  if (typeof maybeCode === 'number') return maybeCode;
  return null;
}

function classifyGeminiFailure(err: unknown): {
  httpStatus: number;
  reasonCode: 'rate_limited' | 'invalid_key' | 'unavailable';
  message: string;
} {
  const status = extractHttpStatus(err);
  const rawMsg = err instanceof Error ? err.message : String(err ?? '');
  const upper = rawMsg.toUpperCase();

  if (status === 429 || upper.includes('RESOURCE_EXHAUSTED') || upper.includes('QUOTA')) {
    return {
      httpStatus: 429,
      reasonCode: 'rate_limited',
      message: 'Gemini is temporarily rate-limited. Using local fallback.',
    };
  }
  if (
    status === 401 ||
    status === 403 ||
    upper.includes('API_KEY_INVALID') ||
    upper.includes('PERMISSION_DENIED')
  ) {
    return {
      httpStatus: 503,
      reasonCode: 'invalid_key',
      message: 'Gemini API key could not be verified. Using local fallback.',
    };
  }
  return {
    httpStatus: 503,
    reasonCode: 'unavailable',
    message: 'Gemini is currently unavailable. Using local fallback.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '20mb' }));

  // Photo Identification via Gemini Vision (single photo or multi-angle upload + camera capture)
  app.post('/api/gemini/identify-photo', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        fallback: true,
        reasonCode: 'missing_key',
        error: 'Gemini API key is not configured. Using local match instead.',
      });
      return;
    }

    const body = req.body as {
      imageBase64?: unknown;
      mimeType?: unknown;
      images?: unknown;
    };

    const normalizeBase64 = (raw: unknown): string => {
      let s = typeof raw === 'string' ? raw.trim() : '';
      if (s.includes(',')) {
        s = s.slice(s.indexOf(',') + 1);
      }
      return s;
    };

    const normalizeMime = (raw: unknown): string => {
      const m = typeof raw === 'string' ? raw.trim().toLowerCase() : '';
      return ALLOWED_MIME_TYPES.has(m) ? m : 'image/jpeg';
    };

    const ALLOWED_ANGLES = new Set(['front', 'side', 'back']);
    type NormalizedAngleImage = { angle: 'front' | 'side' | 'back'; mimeType: string; base64: string };

    const isMultiAngle = Array.isArray(body?.images);
    const angleImages: NormalizedAngleImage[] = [];

    if (isMultiAngle) {
      for (const item of (body.images as unknown[]).slice(0, 3)) {
        if (!item || typeof item !== 'object') continue;
        const obj = item as { angle?: unknown; imageBase64?: unknown; mimeType?: unknown };
        const angle =
          typeof obj.angle === 'string' && ALLOWED_ANGLES.has(obj.angle.toLowerCase())
            ? (obj.angle.toLowerCase() as 'front' | 'side' | 'back')
            : 'front';
        const base64 = normalizeBase64(obj.imageBase64);
        if (!base64 || base64.length > 6_500_000) continue;
        angleImages.push({
          angle,
          mimeType: normalizeMime(obj.mimeType),
          base64,
        });
      }

      if (angleImages.length === 0) {
        res.status(400).json({
          fallback: true,
          reasonCode: 'invalid_input',
          error: 'Please provide at least one valid angle photo (up to 3 angles).',
        });
        return;
      }
    } else {
      const imageBase64 = normalizeBase64(body?.imageBase64);
      if (!imageBase64 || imageBase64.length > 9_500_000) {
        res.status(400).json({
          fallback: true,
          reasonCode: 'invalid_input',
          error: 'Invalid or oversized image payload.',
        });
        return;
      }
      angleImages.push({
        angle: 'front',
        mimeType: normalizeMime(body?.mimeType),
        base64: imageBase64,
      });
    }

    try {
      const parts: Array<
        { inlineData: { mimeType: string; data: string } } | { text: string }
      > = [];

      if (isMultiAngle) {
        const angleLabelMap: Record<'front' | 'side' | 'back', string> = {
          front: 'Front view',
          side: 'Side view',
          back: 'Back view',
        };
        angleImages.forEach((img, idx) => {
          parts.push({ text: `Photo ${idx + 1} (${angleLabelMap[img.angle]}):` });
          parts.push({
            inlineData: {
              mimeType: img.mimeType,
              data: img.base64,
            },
          });
        });
        parts.push({
          text: `Inspect these ${angleImages.length} angle photos of the SAME object for Vision's hardware explorer.
Available Vision 16-device 3D library:
${DEVICE_CATALOG_TEXT}

Available Vision hardware parts summary:
${COMPONENT_CATALOG_TEXT}

Instructions:
1. Combine evidence across all provided angles to identify what type of device or object is shown (deviceType).
2. State likelyBrandModel ONLY if clearly visible from markings, industrial design, or logos across the photos. If the brand or exact model cannot be determined reliably, say plainly "Not clearly visible from these photos" or similar honest phrasing. Never guess or fabricate a specific model.
3. Rate overall confidence honestly as one of: "High", "Medium", "Low", "Uncertain", and explain why in confidenceReason.
4. List 2 to 5 concrete visibleFeatures observed across the angles.
5. In anglesAgreeOn, summarize clearly what consistent hardware clues the provided angles agree on (or if only 1 angle was supplied, describe what that angle shows and note only 1 angle was provided).
6. In anglesDifferOn, summarize what differs across angles (different ports, rear camera array vs front display, thickness profile, lighting/framing differences, or whether the photos appear to show different objects or unclear views).
7. Select 1 to 3 closest matching Vision devices (matchedVisionDevices) using ONLY valid deviceId values from the library above, explaining why the top match fits best.
8. In matchExplanation, write a clear 1-2 sentence "How the match was made" note explaining which visible features matched the top Vision 3D device.
9. In matchedParts, list 2 to 5 specific part names/features from the matched Vision device (e.g. "6.7-inch Front Display", "50MP Triple Camera Module", "Titanium Mid-Frame", "USB-C Charging Port") that aligned with what is visible in the photos.`,
        });
      } else {
        parts.push({
          inlineData: {
            mimeType: angleImages[0].mimeType,
            data: angleImages[0].base64,
          },
        });
        parts.push({
          text: `Inspect this image for Vision's hardware explorer.
Available Vision 16-device 3D library:
${DEVICE_CATALOG_TEXT}

Instructions:
1. Identify what type of device or object is actually shown in the image (deviceType).
2. State likelyBrandModel ONLY if clearly visible from markings, industrial design, or logos. If the brand or exact model cannot be determined reliably (blurry, generic silhouette, non-electronics, cropped, or no visible logo), say plainly "Not clearly visible from this photo" or similar honest phrasing.
3. Rate confidence honestly as one of: "High", "Medium", "Low", "Uncertain", and explain why in confidenceReason.
4. List 2 to 4 concrete visibleFeatures actually observed in the photo.
5. Select 1 to 3 closest matching Vision devices (matchedVisionDevices) using ONLY valid deviceId values from the library above, explaining why each is the closest architectural match for 3D exploration.`,
        });
      }

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: { parts },
          config: {
            systemInstruction:
              'You are an honest hardware inspection assistant. Never guess or fabricate a specific brand/model when the image does not show it clearly. Always return strictly valid JSON matching the schema.',
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: isMultiAngle
              ? {
                  type: Type.OBJECT,
                  properties: {
                    deviceType: { type: Type.STRING },
                    likelyBrandModel: { type: Type.STRING },
                    confidence: { type: Type.STRING },
                    confidenceReason: { type: Type.STRING },
                    visibleFeatures: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    anglesAgreeOn: { type: Type.STRING },
                    anglesDifferOn: { type: Type.STRING },
                    matchExplanation: { type: Type.STRING },
                    matchedParts: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    matchedVisionDevices: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          deviceId: { type: Type.STRING },
                          reason: { type: Type.STRING },
                        },
                        required: ['deviceId', 'reason'],
                      },
                    },
                  },
                  required: [
                    'deviceType',
                    'likelyBrandModel',
                    'confidence',
                    'confidenceReason',
                    'visibleFeatures',
                    'anglesAgreeOn',
                    'anglesDifferOn',
                    'matchExplanation',
                    'matchedParts',
                    'matchedVisionDevices',
                  ],
                }
              : {
                  type: Type.OBJECT,
                  properties: {
                    deviceType: { type: Type.STRING },
                    likelyBrandModel: { type: Type.STRING },
                    confidence: { type: Type.STRING },
                    confidenceReason: { type: Type.STRING },
                    visibleFeatures: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING },
                    },
                    matchedVisionDevices: {
                      type: Type.ARRAY,
                      items: {
                        type: Type.OBJECT,
                        properties: {
                          deviceId: { type: Type.STRING },
                          reason: { type: Type.STRING },
                        },
                        required: ['deviceId', 'reason'],
                      },
                    },
                  },
                  required: [
                    'deviceType',
                    'likelyBrandModel',
                    'confidence',
                    'confidenceReason',
                    'visibleFeatures',
                    'matchedVisionDevices',
                  ],
                },
          },
        })
      );

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText) as {
        deviceType?: string;
        likelyBrandModel?: string;
        confidence?: string;
        confidenceReason?: string;
        visibleFeatures?: string[];
        anglesAgreeOn?: string;
        anglesDifferOn?: string;
        matchExplanation?: string;
        matchedParts?: string[];
        matchedVisionDevices?: { deviceId: string; reason: string }[];
      };

      const confidence = VALID_CONFIDENCE.has(parsed.confidence ?? '')
        ? (parsed.confidence as 'High' | 'Medium' | 'Low' | 'Uncertain')
        : 'Uncertain';

      const validMatches = (parsed.matchedVisionDevices ?? [])
        .filter((m) => m && VALID_DEVICE_IDS.has(m.deviceId))
        .slice(0, 3)
        .map((m) => ({
          deviceId: m.deviceId as DeviceId,
          reason: String(m.reason || 'Closest matching hardware architecture in Vision 3D.'),
        }));

      if (validMatches.length === 0) {
        validMatches.push({
          deviceId: 'vision-one',
          reason: 'Flagship smartphone reference architecture in Vision 3D.',
        });
      }

      res.json({
        source: 'gemini',
        identification: {
          deviceType: String(parsed.deviceType || 'Hardware Device').slice(0, 140),
          likelyBrandModel: String(
            parsed.likelyBrandModel ||
              (isMultiAngle
                ? 'Not clearly visible from these photos'
                : 'Not clearly visible from this photo')
          ).slice(0, 180),
          confidence,
          confidenceReason: String(
            parsed.confidenceReason || 'Based on visible shape and surface features.'
          ).slice(0, 360),
          visibleFeatures: (parsed.visibleFeatures ?? [])
            .map((f) => String(f).trim())
            .filter(Boolean)
            .slice(0, 5),
          matchedVisionDevices: validMatches,
          ...(isMultiAngle
            ? {
                anglesAgreeOn: String(
                  parsed.anglesAgreeOn ||
                    'Provided views show a consistent hardware enclosure and finish.'
                ).slice(0, 420),
                anglesDifferOn: String(
                  parsed.anglesDifferOn ||
                    'Each angle reveals different faces, ports, or lighting conditions.'
                ).slice(0, 420),
                matchExplanation: String(
                  parsed.matchExplanation ||
                    'Matched using form factor, surface layout, and visible ports across angles.'
                ).slice(0, 420),
                matchedParts: (parsed.matchedParts ?? [])
                  .map((p) => String(p).trim())
                  .filter(Boolean)
                  .slice(0, 6),
              }
            : {}),
        },
      });
    } catch (err) {
      const classified = classifyGeminiFailure(err);
      res.status(classified.httpStatus).json({
        fallback: true,
        reasonCode: classified.reasonCode,
        error: classified.message,
      });
    }
  });

  // Grounded Hardware AI Assistant + 3D Explorer Action Intent Parser
  app.post('/api/gemini/assistant', async (req, res) => {
    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        fallback: true,
        reasonCode: 'missing_key',
        error: 'Gemini API key is not configured. Using offline knowledge base instead.',
      });
      return;
    }

    const body = req.body as {
      question?: unknown;
      history?: unknown;
      explorerContext?: {
        deviceId?: unknown;
        selectedComponentId?: unknown;
        explodePercent?: unknown;
      };
    };

    const question = typeof body?.question === 'string' ? body.question.trim() : '';
    if (!question || question.length > 2000) {
      res.status(400).json({
        fallback: true,
        reasonCode: 'invalid_input',
        error: 'Please enter a concise hardware question (up to 2000 characters).',
      });
      return;
    }

    const rawCtxDevice =
      typeof body?.explorerContext?.deviceId === 'string' &&
      VALID_DEVICE_IDS.has(body.explorerContext.deviceId)
        ? (body.explorerContext.deviceId as DeviceId)
        : 'vision-one';

    const rawCtxPart =
      typeof body?.explorerContext?.selectedComponentId === 'string' &&
      VALID_COMPONENT_IDS.has(body.explorerContext.selectedComponentId)
        ? (body.explorerContext.selectedComponentId as HardwareComponentId)
        : null;

    const rawCtxExplode =
      typeof body?.explorerContext?.explodePercent === 'number' &&
      Number.isFinite(body.explorerContext.explodePercent)
        ? Math.max(0, Math.min(100, Math.round(body.explorerContext.explodePercent)))
        : 0;

    const historyLines = Array.isArray(body?.history)
      ? body.history
          .slice(-6)
          .map((item) => {
            if (!item || typeof item !== 'object') return null;
            const r = (item as { role?: unknown }).role === 'user' ? 'User' : 'Assistant';
            const t =
              typeof (item as { text?: unknown }).text === 'string'
                ? (item as { text: string }).text.slice(0, 500)
                : '';
            return t ? `${r}: ${t}` : null;
          })
          .filter(Boolean)
          .join('\n')
      : '';

    const activeDeviceObj = ALL_DEVICES.find((d) => d.id === rawCtxDevice);
    const selectedCompObj = rawCtxPart
      ? HARDWARE_COMPONENTS.find((c) => c.id === rawCtxPart)
      : null;

    const systemInstruction = `You are Vision Hardware Assistant, an electronics engineering guide inside a 3D interactive hardware explorer.
You have complete ground-truth specifications for all 16 Vision devices and all 162 hardware components.

CURRENT 3D EXPLORER CONTEXT:
- Active Device: ${activeDeviceObj ? `${activeDeviceObj.name} (${activeDeviceObj.id}, ${activeDeviceObj.deviceType})` : rawCtxDevice}
- Selected Part: ${selectedCompObj ? `${selectedCompObj.name} (${selectedCompObj.id})` : 'None'}
- Explode Level: ${rawCtxExplode}%

VISION 16-DEVICE CATALOG:
${DEVICE_CATALOG_TEXT}

VISION 162-COMPONENT CATALOG:
${COMPONENT_CATALOG_TEXT}

RESPONSE RULES:
1. Answer questions accurately using the Vision hardware catalog above and general electronics engineering knowledge (functions, specs, thermal/power/signal relationships between parts, and common real-world failure modes like battery swelling, solder joint fatigue, flex cable wear, fan bearing dust, or port damage). Keep answers concise (2-5 clear sentences, plain text—no markdown headings or bullet spam).
2. Populate relatedPartIds with up to 4 exact component IDs from the catalog above that directly support your answer.
3. 3D EXPLORER ACTION INTENT:
   When the user asks to view, open, switch to, inspect, separate, explode, or reassemble a device or part (for example: "Separate the battery", "Explode the drone", "Show the camera", "Open the tablet", "Reassemble the laptop", "Inspect the scroll wheel"):
   - Set explorerAction.hasAction = true
   - Set explorerAction.deviceId to the target valid deviceId (if user didn't name a device and refers to a part on the active device, keep ${rawCtxDevice}; if the part belongs clearly to another device like "gimbal" -> "vision-drone-one" or "scroll wheel" -> "vision-mouse-one", use that device!)
   - Set explorerAction.partId to the matching exact component ID if they asked for a specific part, otherwise "".
   - Set explorerAction.explode:
     * 0 if they say reassemble / close / collapse / reset layers
     * 65 to 85 if they say explode / separate / teardown / inspect internal part
     * -1 if keeping default or simply opening a whole device
   - Set explorerAction.label to a short clear button label like "Open Vision Tab 11 in 3D", "Separate Battery (75%)", "Explode Vision Drone One (80%)", or "Reassemble (0%)".
   If the user is only asking a conceptual question with no clear 3D action command, set explorerAction.hasAction = false, deviceId = "", partId = "", explode = -1, label = "".`;

    try {
      const promptText = historyLines
        ? `Recent conversation:\n${historyLines}\n\nCurrent user message: ${question}`
        : `User message: ${question}`;

      const response = await generateWithRetry(() =>
        ai.models.generateContent({
          model: GEMINI_MODEL,
          contents: promptText,
          config: {
            systemInstruction,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            responseMimeType: 'application/json',
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                answer: { type: Type.STRING },
                relatedPartIds: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                explorerAction: {
                  type: Type.OBJECT,
                  properties: {
                    hasAction: { type: Type.BOOLEAN },
                    label: { type: Type.STRING },
                    deviceId: { type: Type.STRING },
                    partId: { type: Type.STRING },
                    explode: { type: Type.INTEGER },
                  },
                  required: ['hasAction', 'label', 'deviceId', 'partId', 'explode'],
                },
              },
              required: ['answer', 'relatedPartIds', 'explorerAction'],
            },
          },
        })
      );

      const rawText = (response.text ?? '').trim();
      const parsed = JSON.parse(rawText) as {
        answer?: string;
        relatedPartIds?: string[];
        explorerAction?: {
          hasAction?: boolean;
          label?: string;
          deviceId?: string;
          partId?: string;
          explode?: number;
        };
      };

      const validParts = (parsed.relatedPartIds ?? [])
        .filter((id) => VALID_COMPONENT_IDS.has(id))
        .slice(0, 4) as HardwareComponentId[];

      let cleanAction: {
        label: string;
        deviceId?: DeviceId;
        partId?: HardwareComponentId;
        explode?: number;
      } | null = null;

      if (parsed.explorerAction?.hasAction) {
        const actDev = VALID_DEVICE_IDS.has(parsed.explorerAction.deviceId ?? '')
          ? (parsed.explorerAction.deviceId as DeviceId)
          : undefined;
        const actPart = VALID_COMPONENT_IDS.has(parsed.explorerAction.partId ?? '')
          ? (parsed.explorerAction.partId as HardwareComponentId)
          : undefined;
        const actExplode =
          typeof parsed.explorerAction.explode === 'number' &&
          parsed.explorerAction.explode >= 0 &&
          parsed.explorerAction.explode <= 100
            ? Math.round(parsed.explorerAction.explode)
            : undefined;

        if (actDev || actPart || actExplode !== undefined) {
          cleanAction = {
            label:
              String(parsed.explorerAction.label || '').trim() ||
              'Apply in 3D Explorer',
            ...(actDev ? { deviceId: actDev } : {}),
            ...(actPart ? { partId: actPart } : {}),
            ...(actExplode !== undefined ? { explode: actExplode } : {}),
          };
        }
      }

      res.json({
        source: 'gemini',
        answer:
          String(parsed.answer || '').trim() ||
          'Here is the matching hardware detail from Vision.',
        relatedPartIds: validParts,
        explorerAction: cleanAction,
      });
    } catch (err) {
      const classified = classifyGeminiFailure(err);
      res.status(classified.httpStatus).json({
        fallback: true,
        reasonCode: classified.reasonCode,
        error: classified.message,
      });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distPath = path.resolve(__dirname, 'dist');

  if (isProd && fs.existsSync(distPath)) {
    app.use(express.static(distPath));
    app.get('*splat', (req, res) => {
      if (req.path.startsWith('/api/')) {
        res.status(404).json({ error: 'API route not found' });
        return;
      }
      res.sendFile(path.join(distPath, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Vision server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start Vision server:', err);
  process.exit(1);
});
