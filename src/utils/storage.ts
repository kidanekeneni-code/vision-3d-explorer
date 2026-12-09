import { HardwareComponentId } from '../data/hardwareData';

export interface SavedCollection {
  phoneSaved: boolean;
  componentIds: HardwareComponentId[];
}

const STORAGE_KEY = 'vision_v1_collection';

export function loadCollection(): SavedCollection {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { phoneSaved: false, componentIds: [] };
    }
    const parsed = JSON.parse(raw) as Partial<SavedCollection>;
    return {
      phoneSaved: Boolean(parsed.phoneSaved),
      componentIds: Array.isArray(parsed.componentIds) ? parsed.componentIds : [],
    };
  } catch {
    return { phoneSaved: false, componentIds: [] };
  }
}

export function saveCollection(data: SavedCollection): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors cleanly
  }
}
