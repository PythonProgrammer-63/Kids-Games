import { ChildProgress, ParentSettings } from '../types';

const SETTINGS_KEY = 'klfw_parent_settings_v1';
const PROGRESS_KEY = 'klfw_child_progress_v1';

export const DEFAULT_SETTINGS: ParentSettings = {
  language: 'en',
  voiceGender: 'female',
  voiceVolume: 0.9,
  musicVolume: 0.35,
  muted: false,
  screenTimeMinutes: 0,
  defaultBedtimeMinutes: 15,
  dimMode: false,
  offlinePackEnabled: true,
};

export const DEFAULT_PROGRESS: ChildProgress = {
  stars: 0,
  smiles: 0,
  lettersLearned: [],
  numbersLearned: [],
  itemsLearned: [],
  rhymesPlayed: [],
  storiesRead: [],
  gamesWon: 0,
  stickers: [],
  badges: [],
};

export function loadSettings(): ParentSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: ParentSettings): void {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // ignore quota errors
  }
}

export function loadProgress(): ChildProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_PROGRESS,
      ...parsed,
      lettersLearned: Array.isArray(parsed.lettersLearned) ? parsed.lettersLearned : [],
      numbersLearned: Array.isArray(parsed.numbersLearned) ? parsed.numbersLearned : [],
      itemsLearned: Array.isArray(parsed.itemsLearned) ? parsed.itemsLearned : [],
      rhymesPlayed: Array.isArray(parsed.rhymesPlayed) ? parsed.rhymesPlayed : [],
      storiesRead: Array.isArray(parsed.storiesRead) ? parsed.storiesRead : [],
      stickers: Array.isArray(parsed.stickers) ? parsed.stickers : [],
      badges: Array.isArray(parsed.badges) ? parsed.badges : [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: ChildProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function resetProgressStorage(): ChildProgress {
  try {
    localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // ignore
  }
  return { ...DEFAULT_PROGRESS };
}
