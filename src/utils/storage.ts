import { DeviceId, HardwareComponentId } from '../data/hardwareData';

export interface SavedCollection {
  deviceIds: DeviceId[];
  componentIds: HardwareComponentId[];
}

const STORAGE_KEY = 'vision_v1_collection';

export function loadCollection(): SavedCollection {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { deviceIds: [], componentIds: [] };
    }
    const parsed = JSON.parse(raw) as Partial<SavedCollection> & {
      phoneSaved?: boolean;
    };
    const deviceIds: DeviceId[] = Array.isArray(parsed.deviceIds)
      ? [...parsed.deviceIds]
      : [];
    // Backward compatibility with initial single-phone key
    if (parsed.phoneSaved && !deviceIds.includes('vision-one')) {
      deviceIds.push('vision-one');
    }
    return {
      deviceIds,
      componentIds: Array.isArray(parsed.componentIds) ? parsed.componentIds : [],
    };
  } catch {
    return { deviceIds: [], componentIds: [] };
  }
}

export function saveCollection(data: SavedCollection): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
