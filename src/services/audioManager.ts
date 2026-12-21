import { Language, LullabyTrack, ParentSettings, VoiceGender } from '../types';
import { getVoiceClip } from './realVoiceStore';

export type InstrumentStyle = 'flute' | 'harmonium' | 'musicbox' | 'xylophone';

// Bilawal / Major Sargam scale rooted at C4 (Sa Re Ga Ma Pa Dha Ni Sa')
const SARGAM_SCALE = [261.63, 293.66, 329.63, 349.23, 392.0, 440.0, 493.88, 523.25, 587.33, 659.25];

class AudioManagerClass {
  private ctx: AudioContext | null = null;
  private musicTimer: number | null = null;
  private ambientNode: AudioNode | null = null;
  private ambientGain: GainNode | null = null;
  private musicMasterGain: GainNode | null = null;
  private activeAudioEl: HTMLAudioElement | null = null;
  private activeObjectUrl: string | null = null;
  private activeUtterance: SpeechSynthesisUtterance | null = null;
  private wordTimers: number[] = [];
  private spellingTimers: number[] = [];
  private spellingCancelled = false;
  private instrument: InstrumentStyle = 'harmonium';
  private rhythmEnabled = true;

  private settings: ParentSettings = {
    language: 'en',
    voiceGender: 'female',
    voiceVolume: 0.9,
    musicVolume: 0.38,
    muted: false,
    screenTimeMinutes: 0,
    defaultBedtimeMinutes: 15,
    dimMode: false,
    offlinePackEnabled: true,
  };
  private voices: SpeechSynthesisVoice[] = [];
  private fadeMultiplier = 1;

  constructor() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.refreshVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => this.refreshVoices());
    }
  }

  public setInstrument(style: InstrumentStyle): void {
    this.instrument = style;
  }

  public getInstrument(): InstrumentStyle {
    return this.instrument;
  }

  public setRhythmEnabled(enabled: boolean): void {
    this.rhythmEnabled = enabled;
  }

  public updateSettings(next: ParentSettings): void {
    this.settings = next;
    if (this.musicMasterGain && this.ctx) {
      const target = next.muted ? 0 : next.musicVolume * this.fadeMultiplier;
      this.musicMasterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.08);
    }
    if (next.muted) {
      this.stopSpeech();
      this.stopSpelling();
    }
  }

  public setFadeMultiplier(mult: number): void {
    this.fadeMultiplier = Math.max(0, Math.min(1, mult));
    if (this.musicMasterGain && this.ctx) {
      const target = this.settings.muted ? 0 : this.settings.musicVolume * this.fadeMultiplier;
      this.musicMasterGain.gain.setTargetAtTime(target, this.ctx.currentTime, 0.15);
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.musicMasterGain = this.ctx.createGain();
      this.musicMasterGain.gain.value = this.settings.muted ? 0 : this.settings.musicVolume;
      this.musicMasterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private refreshVoices(): void {
    try {
      this.voices = window.speechSynthesis.getVoices() || [];
    } catch {
      this.voices = [];
    }
  }

  /**
   * Selects the most natural, warm human-like voice installed on the device
   * while actively skipping robotic fallback voices like eSpeak.
   */
  private pickNaturalVoice(lang: Language, gender: VoiceGender): SpeechSynthesisVoice | null {
    if (this.voices.length === 0) this.refreshVoices();
    const langPrefix = lang === 'hi' ? 'hi' : lang === 'mr' ? 'mr' : 'en';
    const rawPool = this.voices.filter((v) => v.lang.toLowerCase().startsWith(langPrefix));
    const nonRobotic = (list: SpeechSynthesisVoice[]) =>
      list.filter((v) => !/espeak|festival|mbrola|flite|pico/i.test(v.name));

    let pool = nonRobotic(rawPool);
    if (pool.length === 0) {
      pool = nonRobotic(this.voices.filter((v) => v.lang.toLowerCase().startsWith('en')));
    }
    if (pool.length === 0) pool = rawPool.length > 0 ? rawPool : this.voices;
    if (pool.length === 0) return null;

    // Prefer enhanced / natural / neural / warm human-sounding OS voices
    const qualityScore = (v: SpeechSynthesisVoice): number => {
      const n = v.name.toLowerCase();
      let score = 0;
      if (/(natural|enhanced|premium|neural|siri|google|wavenet|online)/.test(n)) score += 30;
      if (/(samantha|ava|zoe|allison|aria|jenny|sonia|libby|neerja|swara|heera|kalpana|aarohi|aditi|raveena|moira|karen|tessa|fiona)/.test(n)) {
        score += gender === 'female' ? 20 : -2;
      }
      if (/(daniel|oliver|rishi|madhur|prabhat|manohar|guy|andrew|ryan|thomas|george)/.test(n)) {
        score += gender === 'male' ? 20 : -2;
      }
      if (n.includes('female') || n.includes('woman')) score += gender === 'female' ? 12 : -4;
      if (n.includes('male') || n.includes('man')) score += gender === 'male' ? 12 : -4;
      if (v.lang.toLowerCase().includes('en-in') || v.lang.toLowerCase().includes('hi-in') || v.lang.toLowerCase().includes('mr-in')) {
        score += 4;
      }
      return score;
    };

    return [...pool].sort((a, b) => qualityScore(b) - qualityScore(a))[0];
  }

  public stopRecordedAudio(): void {
    if (this.activeAudioEl) {
      try {
        this.activeAudioEl.pause();
        this.activeAudioEl.currentTime = 0;
      } catch {
        // ignore
      }
      this.activeAudioEl = null;
    }
    if (this.activeObjectUrl) {
      URL.revokeObjectURL(this.activeObjectUrl);
      this.activeObjectUrl = null;
    }
  }

  /**
   * Plays a parent-recorded real human voice clip if available in IndexedDB.
   * Returns true if a real recording was found and started playing.
   */
  public async tryPlayRealRecording(
    clipKey: string,
    onEnd?: () => void
  ): Promise<boolean> {
    if (this.settings.muted || this.settings.voiceVolume <= 0.01) return false;
    try {
      const blob = await getVoiceClip(clipKey);
      if (!blob) return false;
      this.stopRecordedAudio();
      this.stopSpeech();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.volume = Math.max(0.05, Math.min(1, this.settings.voiceVolume));
      this.activeAudioEl = audio;
      this.activeObjectUrl = url;
      audio.onended = () => {
        this.stopRecordedAudio();
        onEnd?.();
      };
      audio.onerror = () => {
        this.stopRecordedAudio();
        onEnd?.();
      };
      await audio.play();
      return true;
    } catch {
      this.stopRecordedAudio();
      return false;
    }
  }

  public stopSpeech(): void {
    this.stopRecordedAudio();
    this.wordTimers.forEach((t) => window.clearTimeout(t));
    this.wordTimers = [];
    this.activeUtterance = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch {
        // ignore
      }
    }
  }

  public stopSpelling(): void {
    this.spellingCancelled = true;
    this.spellingTimers.forEach((t) => window.clearTimeout(t));
    this.spellingTimers = [];
    this.stopSpeech();
  }

  /**
   * Speaks text naturally (prefers parent's real recording if clipKey is provided,
   * otherwise selects the warmest natural human-like device voice with gentle pitch/sur).
   */
  public speak(
    text: string,
    options?: {
      clipKey?: string;
      lang?: Language;
      rate?: number;
      pitch?: number;
      onEnd?: () => void;
      onWordIndex?: (index: number) => void;
      wordCount?: number;
    }
  ): void {
    if (this.settings.muted || this.settings.voiceVolume <= 0.01) {
      if (options?.onEnd) window.setTimeout(options.onEnd, 180);
      return;
    }

    const doSpeech = () => {
      this.stopSpeech();
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        options?.onEnd?.();
        return;
      }
      try {
        const lang = options?.lang ?? 'en';
        const utterance = new SpeechSynthesisUtterance(text);
        const voice = this.pickNaturalVoice(lang, this.settings.voiceGender);
        if (voice) utterance.voice = voice;
        utterance.lang = lang === 'hi' ? 'hi-IN' : lang === 'mr' ? 'mr-IN' : 'en-US';
        utterance.volume = Math.max(0.05, Math.min(1, this.settings.voiceVolume));
        utterance.rate = options?.rate ?? 0.9;
        utterance.pitch =
          options?.pitch ?? (this.settings.voiceGender === 'female' ? 1.12 : 0.96);

        let boundaryFired = false;
        let wordIdx = 0;

        if (options?.onWordIndex) {
          utterance.onboundary = () => {
            boundaryFired = true;
            options.onWordIndex?.(wordIdx);
            wordIdx += 1;
          };

          const totalWords = options.wordCount ?? text.split(/\s+/).filter(Boolean).length;
          if (totalWords > 1) {
            for (let i = 0; i < totalWords; i++) {
              const t = window.setTimeout(() => {
                if (!boundaryFired) options.onWordIndex?.(i);
              }, i * 420 + 70);
              this.wordTimers.push(t);
            }
          } else {
            options.onWordIndex(0);
          }
        }

        this.activeUtterance = utterance;
        utterance.onend = () => {
          this.activeUtterance = null;
          this.wordTimers.forEach((t) => window.clearTimeout(t));
          this.wordTimers = [];
          options?.onEnd?.();
        };
        utterance.onerror = () => {
          this.activeUtterance = null;
          this.wordTimers.forEach((t) => window.clearTimeout(t));
          this.wordTimers = [];
          options?.onEnd?.();
        };

        if (window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
        window.speechSynthesis.speak(utterance);
      } catch {
        options?.onEnd?.();
      }
    };

    if (options?.clipKey) {
      this.tryPlayRealRecording(options.clipKey, options.onEnd).then((played) => {
        if (!played) doSpeech();
      });
    } else {
      doSpeech();
    }
  }

  /**
   * Warm acoustic "Sur" synthesizer supporting Flute, Harmonium, Music Box & Xylophone
   * with rich natural harmonics and gentle breath/vibrato envelope.
   */
  public playSurNote(
    freq: number,
    duration = 0.45,
    style: InstrumentStyle = this.instrument,
    volume = 0.24,
    destination?: AudioNode
  ): void {
    if (this.settings.muted || freq <= 0) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const out = destination ?? ctx.destination;
    const noteGain = ctx.createGain();
    const safeVol = Math.max(0.001, volume * Math.max(0.25, this.settings.voiceVolume));

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.connect(noteGain);
    noteGain.connect(out);

    const osc1 = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const osc2Gain = ctx.createGain();

    if (style === 'flute') {
      // Soft bansuri-like flute with gentle vibrato
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq * 0.992, now);
      osc1.frequency.exponentialRampToValueAtTime(freq, now + 0.05);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 2, now);
      osc2Gain.gain.value = 0.08;
      filter.frequency.value = 1800;

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = 5.2;
      lfoGain.gain.value = freq * 0.007;
      lfo.connect(lfoGain);
      lfoGain.connect(osc1.frequency);
      lfo.start(now);
      lfo.stop(now + duration + 0.1);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(safeVol, now + 0.07);
      noteGain.gain.exponentialRampToValueAtTime(safeVol * 0.72, now + duration * 0.7);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.08);
    } else if (style === 'harmonium') {
      // Warm reed harmonium chord feel
      osc1.type = 'sawtooth';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(freq * 1.003, now);
      osc2Gain.gain.value = 0.55;
      filter.frequency.value = 1250;

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(safeVol * 0.6, now + 0.045);
      noteGain.gain.exponentialRampToValueAtTime(safeVol * 0.52, now + duration * 0.75);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.09);
    } else if (style === 'xylophone') {
      osc1.type = 'triangle';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 3, now);
      osc2Gain.gain.value = 0.18;
      filter.frequency.value = 3200;

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(safeVol, now + 0.01);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + Math.max(0.28, duration * 0.9));
    } else {
      // Music box bell shimmer
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(freq, now);
      osc2.type = 'sine';
      osc2.frequency.setValueAtTime(freq * 2, now);
      osc2Gain.gain.value = 0.25;
      filter.frequency.value = 3800;

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(safeVol * 0.9, now + 0.015);
      noteGain.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.25);
    }

    osc1.connect(filter);
    osc2.connect(osc2Gain);
    osc2Gain.connect(filter);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + duration + 0.3);
    osc2.stop(now + duration + 0.3);
  }

  /**
   * Soft rhythmic tabla/clap taal beat pulse so kids feel the rhythm!
   */
  public playTaalBeat(accent = false): void {
    if (this.settings.muted || !this.rhythmEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(accent ? 165 : 220, now);
    osc.frequency.exponentialRampToValueAtTime(accent ? 75 : 130, now + 0.11);

    const vol = (accent ? 0.15 : 0.08) * Math.max(0.25, this.settings.musicVolume + 0.2);
    g.gain.setValueAtTime(0.001, now);
    g.gain.exponentialRampToValueAtTime(vol, now + 0.008);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);

    osc.connect(g);
    g.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.15);
  }

  private spellingRunId = 0;

  /**
   * Rhythmic Singing-Spell Engine!
   * Chains each letter sequentially using utterance.onend with a generous
   * fallback timeout and waits for speechSynthesis.speaking to finish before
   * speaking the full word, so the last letter (e.g. double "L" in BALL) is
   * never cut off or skipped.
   */
  public spellRhythmically(
    word: string,
    options?: {
      spokenWord?: string;
      clipKey?: string;
      onLetterIndex?: (idx: number) => void;
      onWordDone?: () => void;
      beatMs?: number;
      speakFullAtEnd?: boolean;
    }
  ): void {
    this.stopSpelling();
    this.spellingCancelled = false;
    const runId = ++this.spellingRunId;

    const chars = word.toUpperCase().split('');
    const lettersOnly = chars
      .map((ch, idx) => ({ ch, idx }))
      .filter((item) => /[A-Z]/.test(item.ch));

    if (lettersOnly.length === 0) {
      options?.onWordDone?.();
      return;
    }

    const SPOKEN_LETTER: Record<string, string> = {
      A: 'A', B: 'B', C: 'C', D: 'D', E: 'E', F: 'F', G: 'G',
      H: 'aitch', I: 'I', J: 'J', K: 'K', L: 'L', M: 'M',
      N: 'N', O: 'O', P: 'P', Q: 'Q', R: 'R', S: 'S',
      T: 'T', U: 'U', V: 'V', W: 'double you', X: 'X',
      Y: 'Y', Z: 'Z',
    };

    const synth =
      typeof window !== 'undefined' && 'speechSynthesis' in window
        ? window.speechSynthesis
        : null;

    if (synth) {
      try {
        if (synth.paused) synth.resume();
      } catch {
        // ignore
      }
    }

    const isStale = () => this.spellingCancelled || runId !== this.spellingRunId;

    const speakFinalWord = () => {
      if (isStale()) return;

      // Never cut off the last letter if the device voice is still finishing it!
      if (synth && (synth.speaking || synth.pending)) {
        const waitTimer = window.setTimeout(speakFinalWord, 120);
        this.spellingTimers.push(waitTimer);
        return;
      }

      options?.onLetterIndex?.(-1);
      // Warm celebratory chord right before the full word
      this.playTaalBeat(true);
      this.playSurNote(261.63, 0.55, this.instrument, 0.08);
      this.playSurNote(329.63, 0.55, this.instrument, 0.07);
      this.playSurNote(392.0, 0.6, this.instrument, 0.08);

      if (options?.speakFullAtEnd !== false) {
        const finalWord = options?.spokenWord ?? word;
        const pauseBeforeWord = window.setTimeout(() => {
          if (isStale()) return;
          this.speak(finalWord, {
            clipKey: options?.clipKey,
            lang: 'en',
            rate: 0.88,
            pitch: this.settings.voiceGender === 'female' ? 1.14 : 0.98,
            onEnd: () => {
              if (!isStale()) options?.onWordDone?.();
            },
          });
        }, 260);
        this.spellingTimers.push(pauseBeforeWord);
      } else {
        options?.onWordDone?.();
      }
    };

    const runStep = (step: number) => {
      if (isStale()) return;

      if (step >= lettersOnly.length) {
        speakFinalWord();
        return;
      }

      const entry = lettersOnly[step];
      const nextEntry = lettersOnly[step + 1];
      const isDoubleLetter = nextEntry && nextEntry.ch === entry.ch;
      const scaleIdx = step % SARGAM_SCALE.length;
      const noteFreq = SARGAM_SCALE[scaleIdx];
      const pitchLift = (scaleIdx % 5) * 0.04;

      // Highlight jumping letter tile & play soft background sur + beat
      options?.onLetterIndex?.(entry.idx);
      this.playTaalBeat(step % 2 === 0);
      this.playSurNote(noteFreq, 0.34, this.instrument, 0.085);

      let advanced = false;
      // Give a slightly crisper breath pause between double letters (like L - L in BALL)
      const gapMs = isDoubleLetter ? 320 : 230;

      const advance = (delay = gapMs) => {
        if (advanced || isStale()) return;
        advanced = true;
        const nextTimer = window.setTimeout(() => runStep(step + 1), delay);
        this.spellingTimers.push(nextTimer);
      };

      if (this.settings.muted || this.settings.voiceVolume <= 0.01 || !synth) {
        advance(options?.beatMs ?? 560);
        return;
      }

      // Generous fallback so slow/long letters (like "double you" or final "L") never get cut off
      const fallbackMs = entry.ch === 'W' ? 2800 : 2200;
      const fallbackTimer = window.setTimeout(() => advance(120), fallbackMs);
      this.spellingTimers.push(fallbackTimer);

      try {
        const spokenName = `${SPOKEN_LETTER[entry.ch] || entry.ch}.`;
        const u = new SpeechSynthesisUtterance(spokenName);
        const v = this.pickNaturalVoice('en', this.settings.voiceGender);
        if (v) u.voice = v;
        u.lang = 'en-US';
        u.rate = 0.86;
        const basePitch = this.settings.voiceGender === 'female' ? 1.06 : 0.92;
        u.pitch = Math.min(1.42, Math.max(0.82, basePitch + pitchLift));
        u.volume = Math.max(0.25, Math.min(1, this.settings.voiceVolume));

        this.activeUtterance = u;
        u.onend = () => {
          if (this.activeUtterance === u) this.activeUtterance = null;
          window.clearTimeout(fallbackTimer);
          advance(gapMs);
        };
        u.onerror = () => {
          if (this.activeUtterance === u) this.activeUtterance = null;
          window.clearTimeout(fallbackTimer);
          advance(240);
        };

        if (synth.paused) synth.resume();
        synth.speak(u);
      } catch {
        window.clearTimeout(fallbackTimer);
        advance(options?.beatMs ?? 560);
      }
    };

    // Start immediately inside the user click gesture so browsers always allow speech!
    runStep(0);
  }

  public playTone(
    freq: number,
    duration = 0.28,
    type: OscillatorType = 'sine',
    volume = 0.22,
    destination?: AudioNode
  ): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    const safeVol = Math.max(0.001, volume * Math.max(0.2, this.settings.voiceVolume));
    gain.gain.setValueAtTime(0.001, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(safeVol, ctx.currentTime + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(destination ?? ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration + 0.04);
  }

  public playPop(): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(640, ctx.currentTime + 0.09);
    gain.gain.setValueAtTime(0.14 * this.settings.voiceVolume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.13);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + 0.15);
  }

  public playChime(): void {
    if (this.settings.muted) return;
    const notes = [523.25, 659.25, 783.99];
    notes.forEach((freq, i) => {
      window.setTimeout(() => this.playSurNote(freq, 0.4, 'musicbox', 0.18), i * 85);
    });
  }

  public playCelebrate(): void {
    if (this.settings.muted) return;
    const notes = [261.63, 329.63, 392.0, 523.25];
    notes.forEach((freq, i) => {
      window.setTimeout(() => this.playSurNote(freq, 0.45, 'xylophone', 0.2), i * 90);
    });
  }

  public playGentleRetry(): void {
    if (this.settings.muted) return;
    this.playSurNote(330, 0.22, 'flute', 0.13);
    window.setTimeout(() => this.playSurNote(293.66, 0.28, 'flute', 0.11), 115);
  }

  public playXylophone(index: number): void {
    this.playSurNote(SARGAM_SCALE[index % SARGAM_SCALE.length], 0.55, 'xylophone', 0.22);
  }

  public playAnimalSound(soundType?: string): void {
    if (this.settings.muted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const makeGlide = (f1: number, f2: number, dur: number, wave: OscillatorType = 'triangle', vol = 0.15) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(f1, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, f2), ctx.currentTime + dur);
      g.gain.setValueAtTime(0.001, ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(vol * this.settings.voiceVolume, ctx.currentTime + 0.04);
      g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(g);
      g.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + dur + 0.04);
    };

    switch (soundType) {
      case 'moo':
        makeGlide(170, 145, 0.65, 'sawtooth', 0.08);
        break;
      case 'meow':
        makeGlide(640, 820, 0.2, 'sine', 0.14);
        window.setTimeout(() => makeGlide(820, 520, 0.28, 'sine', 0.13), 180);
        break;
      case 'woof':
        makeGlide(320, 190, 0.13, 'triangle', 0.17);
        window.setTimeout(() => makeGlide(340, 200, 0.15, 'triangle', 0.16), 190);
        break;
      case 'roar':
        makeGlide(195, 110, 0.55, 'sawtooth', 0.08);
        break;
      case 'trumpet':
        makeGlide(440, 660, 0.25, 'triangle', 0.14);
        window.setTimeout(() => makeGlide(660, 520, 0.35, 'triangle', 0.12), 210);
        break;
      case 'quack':
        makeGlide(440, 320, 0.14, 'square', 0.06);
        window.setTimeout(() => makeGlide(430, 300, 0.14, 'square', 0.06), 190);
        break;
      case 'chirp':
        makeGlide(1100, 1650, 0.12, 'sine', 0.11);
        window.setTimeout(() => makeGlide(1350, 1850, 0.12, 'sine', 0.11), 160);
        break;
      case 'baa':
        makeGlide(310, 290, 0.36, 'triangle', 0.13);
        break;
      default:
        this.playChime();
    }
  }

  /**
   * Starts a warm musical rhyme melody in true Sur & Taal using the chosen instrument.
   */
  public startMelodyLoop(
    notes: number[],
    tempoMs: number,
    onStep?: (step: number, freq: number) => void,
    style: InstrumentStyle = this.instrument,
    loop = true
  ): void {
    this.stopMusic();
    const ctx = this.ensureContext();
    if (!ctx || !this.musicMasterGain) return;
    this.setFadeMultiplier(1);

    let step = 0;
    const playStep = () => {
      const idx = step % notes.length;
      const freq = notes[idx];
      if (!this.settings.muted) {
        if (this.rhythmEnabled) {
          this.playTaalBeat(idx % 4 === 0);
        }
        if (freq > 0) {
          this.playSurNote(freq, (tempoMs / 1000) * 1.15, style, 0.3, this.musicMasterGain!);
        }
      }
      onStep?.(idx, freq);
      step += 1;
      if (!loop && step >= notes.length) {
        this.stopMusic();
      }
    };

    playStep();
    this.musicTimer = window.setInterval(playStep, tempoMs);
  }

  public startLullaby(track: LullabyTrack): void {
    this.stopMusic();
    const ctx = this.ensureContext();
    if (!ctx || !this.musicMasterGain) return;
    this.setFadeMultiplier(1);

    if (track.kind === 'rain' || track.kind === 'ocean') {
      const bufferSize = ctx.sampleRate * 3;
      const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const output = noiseBuffer.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.997 * b0 + white * 0.029;
        b1 = 0.985 * b1 + white * 0.032;
        b2 = 0.950 * b2 + white * 0.048;
        output[i] = (b0 + b1 + b2 + white * 0.02) * 0.45;
      }
      const source = ctx.createBufferSource();
      source.buffer = noiseBuffer;
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = track.kind === 'rain' ? 1100 : 520;

      const gain = ctx.createGain();
      gain.gain.value = track.kind === 'rain' ? 0.35 : 0.45;

      source.connect(filter);
      filter.connect(gain);
      gain.connect(this.musicMasterGain);
      source.start();

      this.ambientNode = source;
      this.ambientGain = gain;

      let idx = 0;
      this.musicTimer = window.setInterval(() => {
        if (!this.settings.muted && track.notes.length > 0) {
          const f = track.notes[idx % track.notes.length];
          if (f > 0) this.playSurNote(f, 1.4, 'musicbox', 0.14, this.musicMasterGain!);
        }
        idx += 1;
      }, track.tempoMs);
    } else {
      const style: InstrumentStyle = track.kind === 'musicbox' ? 'musicbox' : 'flute';
      let idx = 0;
      const playNote = () => {
        if (!this.settings.muted) {
          const f = track.notes[idx % track.notes.length];
          if (f > 0) {
            this.playSurNote(f, (track.tempoMs / 1000) * 1.7, style, 0.25, this.musicMasterGain!);
            if (track.kind === 'piano' && idx % 4 === 0) {
              this.playSurNote(f / 2, (track.tempoMs / 1000) * 2.8, 'harmonium', 0.12, this.musicMasterGain!);
            }
          }
        }
        idx += 1;
      };
      playNote();
      this.musicTimer = window.setInterval(playNote, track.tempoMs);
    }
  }

  public stopMusic(): void {
    if (this.musicTimer !== null) {
      window.clearInterval(this.musicTimer);
      this.musicTimer = null;
    }
    if (this.ambientNode) {
      try {
        (this.ambientNode as AudioBufferSourceNode).stop();
        this.ambientNode.disconnect();
      } catch {
        // ignore
      }
      this.ambientNode = null;
    }
    if (this.ambientGain) {
      try {
        this.ambientGain.disconnect();
      } catch {
        // ignore
      }
      this.ambientGain = null;
    }
    this.setFadeMultiplier(1);
  }
}

export const AudioManager = new AudioManagerClass();
