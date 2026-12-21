export type Language = 'en' | 'hi' | 'mr';

export type VoiceGender = 'female' | 'male';

export type ScreenMode = 'SPLASH' | 'HOME' | 'MODULE';

export type SectionId =
  | 'abc'
  | 'numbers'
  | 'words'
  | 'fruits'
  | 'animals'
  | 'colours'
  | 'rhymes'
  | 'poems'
  | 'bedtime'
  | 'games'
  | 'stories';

export interface LocalizedText {
  en: string;
  hi: string;
  mr: string;
}

export interface AlphabetItem {
  letter: string;
  lower: string;
  word: string;
  phonics: string;
  phonicsDisplay: string;
  sentence: string;
  encouragement: string;
  color: string;
  accent: string;
  artKey: string;
  animation: 'bounce' | 'float' | 'wag' | 'swim' | 'sun' | 'pop';
  hi: string;
  mr: string;
}

export interface LearningItem {
  id: string;
  name: string;
  hi: string;
  mr: string;
  category: string;
  color: string;
  accent?: string;
  artKey: string;
  sentence: string;
  fact?: string;
  soundLabel?: string;
  soundType?: string;
  shapeType?: string;
  hex?: string;
}

export interface RhymeItem {
  id: string;
  title: string;
  hiTitle: string;
  mrTitle: string;
  category: 'classic' | 'alphabet' | 'counting' | 'animal' | 'nature' | 'morning' | 'colour' | 'shape' | 'habits' | 'friendship';
  isPoem?: boolean;
  theme: 'sky' | 'night' | 'meadow' | 'rainbow' | 'water' | 'sunny';
  artKey: string;
  tempoMs: number;
  melody: number[]; // MIDI-like frequencies in Hz
  lines: string[];
}

export interface LullabyTrack {
  id: string;
  title: string;
  subtitle: string;
  hiTitle: string;
  mrTitle: string;
  kind: 'musicbox' | 'piano' | 'rain' | 'ocean' | 'hum' | 'meadow';
  accent: string;
  notes: number[];
  tempoMs: number;
}

export interface StoryPage {
  text: string;
  artKey: string;
  bg: string;
  caption: string;
}

export interface StoryItem {
  id: string;
  title: string;
  hiTitle: string;
  mrTitle: string;
  coverArt: string;
  coverColor: string;
  pages: StoryPage[];
}

export interface ParentSettings {
  language: Language;
  voiceGender: VoiceGender;
  voiceVolume: number; // 0..1
  musicVolume: number; // 0..1
  muted: boolean;
  screenTimeMinutes: number; // 0 = unlimited
  defaultBedtimeMinutes: number;
  dimMode: boolean;
  offlinePackEnabled: boolean;
}

export interface ChildProgress {
  stars: number;
  smiles: number;
  lettersLearned: string[];
  numbersLearned: number[];
  itemsLearned: string[];
  rhymesPlayed: string[];
  storiesRead: string[];
  gamesWon: number;
  stickers: string[];
  badges: string[];
}
