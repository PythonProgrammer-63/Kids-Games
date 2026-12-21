import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Drum, Music, Pause, Play, RotateCcw, Volume2 } from 'lucide-react';
import { RHYMES_DATA } from '../data/mediaData';
import { Language, RhymeItem } from '../types';
import { AudioManager, InstrumentStyle } from '../services/audioManager';
import { CartoonArtwork } from './CartoonArtwork';

interface RhymesModuleProps {
  lang: Language;
  mode: 'rhymes' | 'poems';
  onPlayedRhyme: (id: string) => void;
}

const THEME_BG: Record<RhymeItem['theme'], string> = {
  night: 'linear-gradient(180deg, #162958 0%, #2C4A8C 100%)',
  meadow: 'linear-gradient(180deg, #98DCF4 0%, #C8E38E 100%)',
  sky: 'linear-gradient(180deg, #88D0EC 0%, #E0F5FB 100%)',
  rainbow: 'linear-gradient(180deg, #FFE8A3 0%, #C5ECFF 100%)',
  water: 'linear-gradient(180deg, #74C8E8 0%, #28A7B8 100%)',
  sunny: 'linear-gradient(180deg, #FFE38A 0%, #BFE7F5 100%)',
};

const INSTRUMENTS: { id: InstrumentStyle; label: string }[] = [
  { id: 'harmonium', label: 'Harmonium' },
  { id: 'flute', label: 'Flute' },
  { id: 'musicbox', label: 'Music Box' },
  { id: 'xylophone', label: 'Xylophone' },
];

export const RhymesModule: React.FC<RhymesModuleProps> = ({ lang, mode, onPlayedRhyme }) => {
  const list = useMemo(
    () =>
      mode === 'poems'
        ? RHYMES_DATA.filter((r) => r.isPoem)
        : RHYMES_DATA.filter((r) => !r.isPoem),
    [mode]
  );

  const [selected, setSelected] = useState<RhymeItem>(list[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLine, setActiveLine] = useState(0);
  const [activeWordIdx, setActiveWordIdx] = useState(-1);
  const [singVoice, setSingVoice] = useState(true);
  const [instrument, setInstrument] = useState<InstrumentStyle>('harmonium');
  const [taalOn, setTaalOn] = useState(true);
  const lineTimerRef = useRef<number | null>(null);
  const activeWordTimerRef = useRef<number[]>([]);
  const playbackRunIdRef = useRef<number>(0);

  useEffect(() => {
    setSelected(list[0]);
    stopPlayback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  useEffect(() => {
    return () => {
      stopPlayback();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const clearWordTimers = () => {
    activeWordTimerRef.current.forEach((t) => window.clearTimeout(t));
    activeWordTimerRef.current = [];
  };

  const stopPlayback = () => {
    playbackRunIdRef.current += 1;
    setIsPlaying(false);
    setActiveWordIdx(-1);
    clearWordTimers();
    if (lineTimerRef.current !== null) {
      window.clearTimeout(lineTimerRef.current);
      lineTimerRef.current = null;
    }
    AudioManager.stopMusic();
    AudioManager.stopSpeech();
  };

  const toSpokenLine = (raw: string): string =>
    raw
      .replace(/\s*-\s*/g, ', ')
      .replace(/’/g, "'")
      .replace(/\s+/g, ' ')
      .trim();

  const changeInstrument = (next: InstrumentStyle) => {
    setInstrument(next);
    AudioManager.setInstrument(next);
    AudioManager.playSurNote(392, 0.35, next, 0.24);
    if (isPlaying) {
      startPlayback(selected, next, taalOn);
    }
  };

  const toggleTaal = () => {
    const next = !taalOn;
    setTaalOn(next);
    AudioManager.setRhythmEnabled(next);
  };

  /**
   * Computes a musical pitch lift from the melody's active frequency so the
   * narrator gently follows the rhyme's real "sur" contour!
   */
  const getSurPitchForLine = (rhyme: RhymeItem, lineIdx: number): number => {
    const note = rhyme.melody[(lineIdx * 2) % rhyme.melody.length] || 330;
    const clamped = Math.max(240, Math.min(540, note));
    const ratio = (clamped - 240) / 300; // 0..1
    return 0.98 + ratio * 0.26;
  };

  const startPlayback = async (
    rhyme: RhymeItem,
    inst: InstrumentStyle = instrument,
    useTaal: boolean = taalOn
  ) => {
    stopPlayback();
    const runId = playbackRunIdRef.current;
    const isStale = () => runId !== playbackRunIdRef.current;

    setSelected(rhyme);
    setIsPlaying(true);
    setActiveLine(0);
    setActiveWordIdx(0);
    onPlayedRhyme(rhyme.id);

    AudioManager.setInstrument(inst);
    AudioManager.setRhythmEnabled(useTaal);

    // If a parent recorded their own real voice singing this rhyme, play it directly!
    const playedReal = await AudioManager.tryPlayRealRecording(`rhyme-${rhyme.id}`, () => {
      if (!isStale()) {
        stopPlayback();
        setActiveLine(0);
      }
    });
    if (isStale()) return;
    if (playedReal) {
      AudioManager.startMelodyLoop(rhyme.melody, rhyme.tempoMs, undefined, inst, true);
      return;
    }

    // Play warm Sur melody + Taal rhythm loop gently underneath the voice
    AudioManager.startMelodyLoop(rhyme.melody, rhyme.tempoMs, undefined, inst, true);

    const playLineSequentially = (idx: number) => {
      if (isStale()) return;
      if (idx >= rhyme.lines.length) {
        stopPlayback();
        setActiveLine(0);
        return;
      }

      setActiveLine(idx);
      setActiveWordIdx(0);
      const rawLine = rhyme.lines[idx];
      const displayWords = rawLine.split(/\s+/).filter(Boolean);
      const spokenLine = toSpokenLine(rawLine);
      const spokenWordsCount = spokenLine.split(/\s+/).filter(Boolean).length;

      // Map spoken word indices back onto non-dash display tokens so highlights stay aligned
      const speakableDisplayIndices = displayWords
        .map((w, i) => ({ w, i }))
        .filter(({ w }) => w !== '-' && w !== '–')
        .map(({ i }) => i);

      clearWordTimers();

      if (!singVoice) {
        const musicOnlyDurationMs = Math.max(2600, spokenWordsCount * 480 + 500);
        speakableDisplayIndices.forEach((dispIdx, stepIdx) => {
          const wt = window.setTimeout(() => {
            if (!isStale()) setActiveWordIdx(dispIdx);
          }, Math.round((stepIdx / Math.max(1, speakableDisplayIndices.length)) * (musicOnlyDurationMs - 350)));
          activeWordTimerRef.current.push(wt);
        });
        lineTimerRef.current = window.setTimeout(() => {
          playLineSequentially(idx + 1);
        }, musicOnlyDurationMs);
        return;
      }

      let advanced = false;
      const advanceToNext = (delayMs = 260) => {
        if (advanced || isStale()) return;
        advanced = true;
        if (lineTimerRef.current !== null) {
          window.clearTimeout(lineTimerRef.current);
          lineTimerRef.current = null;
        }
        lineTimerRef.current = window.setTimeout(() => {
          playLineSequentially(idx + 1);
        }, delayMs);
      };

      // Generous fallback ONLY in case a browser fails to emit onend — never cuts off real speech!
      const fallbackMs = Math.max(4500, spokenWordsCount * 900 + 1800);
      lineTimerRef.current = window.setTimeout(() => {
        if (!isStale() && typeof window !== 'undefined' && 'speechSynthesis' in window) {
          const synth = window.speechSynthesis;
          if (synth.speaking || synth.pending) {
            // Still speaking — wait briefly instead of cutting off words!
            lineTimerRef.current = window.setTimeout(() => advanceToNext(220), 1200);
            return;
          }
        }
        advanceToNext(150);
      }, fallbackMs);

      AudioManager.speak(spokenLine, {
        lang: 'en',
        rate: 0.86,
        pitch: getSurPitchForLine(rhyme, idx),
        wordCount: speakableDisplayIndices.length,
        onWordIndex: (wIdx) => {
          if (isStale()) return;
          const mapped = speakableDisplayIndices[Math.min(wIdx, speakableDisplayIndices.length - 1)];
          if (mapped !== undefined) setActiveWordIdx(mapped);
        },
        onEnd: () => {
          if (isStale()) return;
          advanceToNext(280);
        },
      });
    };

    playLineSequentially(0);
  };

  const isDarkTheme = selected.theme === 'night';

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-12 pt-2 md:px-6">
      {/* Animated Sur & Taal Stage Card */}
      <section
        className="relative flex flex-col items-center gap-6 overflow-hidden rounded-[36px] border-4 border-white p-6 shadow-xl md:flex-row md:p-8"
        style={{ background: THEME_BG[selected.theme] }}
      >
        {/* Left: Animated Character Scene + Instrument & Taal Controls */}
        <div className="flex flex-col items-center gap-4 md:w-2/5">
          <div className={`${isPlaying ? 'anim-bounce-loop' : 'anim-float'} flex h-44 w-44 items-center justify-center rounded-full border-4 border-white/80 bg-white/30 shadow-lg`}>
            <CartoonArtwork artKey={selected.artKey} size={146} />
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => (isPlaying ? stopPlayback() : startPlayback(selected))}
              className="tactile-btn flex items-center gap-2 rounded-full bg-[#E84A7F] px-7 py-3 font-display text-lg font-bold text-white"
            >
              {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
              <span>{isPlaying ? 'Pause' : 'Sing in Sur'}</span>
            </button>
            <button
              type="button"
              onClick={() => startPlayback(selected)}
              className="tactile-btn flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#4A2B18]"
              aria-label="Replay rhyme"
            >
              <RotateCcw className="h-5 w-5" />
            </button>
          </div>

          {/* Instrument Sur Picker */}
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            {INSTRUMENTS.map((inst) => (
              <button
                key={inst.id}
                type="button"
                onClick={() => changeInstrument(inst.id)}
                className={`rounded-full px-3.5 py-1 text-xs font-extrabold transition-colors ${
                  instrument === inst.id
                    ? 'bg-[#FFE066] text-[#4A2B18] shadow'
                    : 'bg-white/75 text-[#4A2B18]/80 hover:bg-white'
                }`}
              >
                {inst.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={toggleTaal}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold shadow ${
                taalOn ? 'bg-[#7EB83E] text-white' : 'bg-white/90 text-[#4A2B18]'
              }`}
            >
              <Drum className="h-3.5 w-3.5" />
              <span>{taalOn ? 'Taal Beat: On' : 'Taal Beat: Off'}</span>
            </button>
            <button
              type="button"
              onClick={() => setSingVoice((v) => !v)}
              className="flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-xs font-bold text-[#4A2B18] shadow"
            >
              <Volume2 className="h-3.5 w-3.5 text-[#1995EC]" />
              <span>{singVoice ? 'Voice: On' : 'Sur Music Only'}</span>
            </button>
          </div>
        </div>

        {/* Right: Synced Karaoke Word-by-Word Lyrics */}
        <div className="flex w-full flex-col gap-2 text-center md:w-3/5 md:text-left">
          <div className="flex items-center justify-center gap-2 md:justify-start">
            <Music className={`h-5 w-5 ${isDarkTheme ? 'text-[#FFE066]' : 'text-[#E84A7F]'}`} />
            <span className={`text-sm font-extrabold uppercase tracking-wide ${isDarkTheme ? 'text-[#FFE59E]' : 'text-[#6E4A32]'}`}>
              {selected.category} · {instrument}
            </span>
          </div>
          <h2 className={`font-display text-3xl font-bold md:text-4xl ${isDarkTheme ? 'text-white' : 'text-[#4A2B18]'}`}>
            {lang === 'hi' ? selected.hiTitle : lang === 'mr' ? selected.mrTitle : selected.title}
          </h2>
          <div className="mt-3 flex flex-col gap-2.5">
            {selected.lines.map((line, i) => {
              const isActiveLine = isPlaying && activeLine === i;
              const words = line.split(/\s+/).filter(Boolean);
              return (
                <div
                  key={i}
                  onClick={() => {
                    setActiveLine(i);
                    AudioManager.speak(toSpokenLine(line), {
                      lang: 'en',
                      rate: 0.86,
                      pitch: getSurPitchForLine(selected, i),
                    });
                  }}
                  className={`flex cursor-pointer flex-wrap justify-center gap-x-2 gap-y-1 rounded-2xl px-4 py-2 font-display text-xl font-bold transition-all duration-200 md:justify-start md:text-2xl ${
                    isActiveLine
                      ? 'bg-[#FFFDF9]/95 text-[#4A2B18] shadow-md'
                      : isDarkTheme
                      ? 'text-white/85 hover:bg-white/10'
                      : 'text-[#4A2B18]/85 hover:bg-white/50'
                  }`}
                >
                  {words.map((word, wIdx) => (
                    <span
                      key={wIdx}
                      className={`rounded-xl px-1.5 transition-all duration-150 ${
                        isActiveLine && activeWordIdx === wIdx
                          ? 'scale-110 bg-[#FFE066] text-[#4A2B18] shadow-sm'
                          : ''
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Rhyme Picker Grid */}
      <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
        {list.map((item) => {
          const active = item.id === selected.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => startPlayback(item)}
              className={`sticker-card flex flex-col items-center gap-2 rounded-[26px] p-4 text-center ${
                active ? 'ring-4 ring-[#E84A7F]' : ''
              }`}
            >
              <CartoonArtwork artKey={item.artKey} size={72} />
              <span className="font-display text-lg font-bold text-[#4A2B18]">
                {lang === 'hi' ? item.hiTitle : lang === 'mr' ? item.mrTitle : item.title}
              </span>
            </button>
          );
        })}
      </section>
    </div>
  );
};
