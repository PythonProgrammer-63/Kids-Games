import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Music, Repeat, Sparkles, Volume2 } from 'lucide-react';
import { ALPHABET_DATA } from '../data/alphabetData';
import { UI_TEXT, t } from '../data/translations';
import { Language } from '../types';
import { AudioManager } from '../services/audioManager';
import { CartoonArtwork } from './CartoonArtwork';

interface AlphabetModuleProps {
  lang: Language;
  learnedLetters: string[];
  onLearnLetter: (letter: string) => void;
}

export const AlphabetModule: React.FC<AlphabetModuleProps> = ({
  lang,
  learnedLetters,
  onLearnLetter,
}) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [showLower, setShowLower] = useState(false);
  const [bounceKey, setBounceKey] = useState(0);
  const [activeSpellIdx, setActiveSpellIdx] = useState(-1);
  const [isSpelling, setIsSpelling] = useState(false);
  const current = ALPHABET_DATA[selectedIndex];

  const speakLetterSequence = (idx: number, mode: 'name' | 'phonics' | 'spell' = 'name') => {
    const item = ALPHABET_DATA[idx];
    AudioManager.stopSpelling();
    setActiveSpellIdx(-1);
    setIsSpelling(false);
    setBounceKey((k) => k + 1);
    onLearnLetter(item.letter);

    if (mode === 'phonics') {
      AudioManager.playPop();
      AudioManager.speak(`${item.phonics}`, { lang: 'en', rate: 0.88 });
    } else if (mode === 'spell') {
      setIsSpelling(true);
      AudioManager.spellRhythmically(item.word, {
        clipKey: `letter-${item.letter}`,
        spokenWord: `${item.word}! ${item.encouragement}`,
        beatMs: 560,
        onLetterIndex: (letterIdx) => setActiveSpellIdx(letterIdx),
        onWordDone: () => {
          setIsSpelling(false);
          setActiveSpellIdx(-1);
        },
      });
    } else {
      AudioManager.playPop();
      AudioManager.speak(`${item.sentence} ${item.encouragement}`, {
        clipKey: `letter-${item.letter}`,
        lang: 'en',
        rate: 0.9,
      });
    }
  };

  useEffect(() => {
    return () => {
      AudioManager.stopSpelling();
    };
  }, []);

  const handleSelect = (idx: number) => {
    setSelectedIndex(idx);
    speakLetterSequence(idx, 'spell');
  };

  const handleNext = () => {
    const nextIdx = (selectedIndex + 1) % ALPHABET_DATA.length;
    handleSelect(nextIdx);
  };

  const handlePrev = () => {
    const prevIdx = (selectedIndex - 1 + ALPHABET_DATA.length) % ALPHABET_DATA.length;
    handleSelect(prevIdx);
  };

  const animClass =
    current.animation === 'bounce'
      ? 'anim-bounce'
      : current.animation === 'wag'
      ? 'anim-wag'
      : current.animation === 'swim'
      ? 'anim-swim'
      : current.animation === 'sun'
      ? 'anim-sun'
      : current.animation === 'float'
      ? 'anim-float'
      : 'anim-pop';

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-12 pt-2 md:px-6">
      {/* Main Interactive Big Letter Stage */}
      <section
        className="sticker-card relative flex flex-col items-center gap-6 rounded-[36px] p-5 md:flex-row md:justify-between md:p-8"
        style={{ backgroundColor: current.accent }}
      >
        {/* Top Controls inside stage */}
        <div className="absolute right-4 top-4 flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowLower((s) => !s)}
            className="tactile-btn rounded-full bg-white px-4 py-1.5 font-display text-sm font-bold text-[#4A2B18]"
          >
            {showLower ? UI_TEXT.uppercase.en : UI_TEXT.lowercase.en}
          </button>
        </div>

        {/* Left: Giant Chunky Letter */}
        <div className="flex flex-col items-center text-center md:w-1/2">
          <button
            type="button"
            key={`letter-${current.letter}-${bounceKey}`}
            onClick={() => speakLetterSequence(selectedIndex, 'name')}
            className="anim-pop font-display text-sticker leading-none font-bold transition-transform hover:scale-105 active:scale-95"
            style={{
              color: current.color,
              fontSize: 'clamp(6rem, 16vw, 10.5rem)',
            }}
            aria-label={`Letter ${current.letter}`}
          >
            {showLower ? current.lower : current.letter}
            <span className="ml-2 text-5xl opacity-80 md:text-6xl">
              {showLower ? current.letter : current.lower}
            </span>
          </button>

          <p className="mt-1 font-display text-3xl font-bold text-[#4A2B18] md:text-4xl">
            <span style={{ color: current.color }}>{current.letter}</span> for{' '}
            <span className="underline decoration-4 underline-offset-4" style={{ textDecorationColor: current.color }}>
              {current.word}
            </span>
          </p>

          {(lang === 'hi' || lang === 'mr') && (
            <p className="mt-1 text-lg font-extrabold text-[#6E4A32]">
              {lang === 'hi' ? current.hi : current.mr}
            </p>
          )}

          <p className="mt-2 max-w-sm text-base font-bold text-[#5C3D28]">
            {current.sentence}
          </p>

          {/* Rhythmic Letter-by-Letter Spelling Strip */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5" aria-label="Rhythmic spelling">
            {current.word.toUpperCase().split('').map((ch, idx) => {
              if (ch === ' ' || ch === '-') {
                return <span key={idx} className="w-2.5 text-center font-display text-xl font-bold text-[#6E4A32]">{ch}</span>;
              }
              const active = activeSpellIdx === idx;
              return (
                <span
                  key={idx}
                  className={`flex h-10 w-10 items-center justify-center rounded-xl border-2 font-display text-xl font-bold transition-all duration-150 ${
                    active
                      ? 'scale-125 -translate-y-1.5 border-[#4A2B18] text-white shadow-lg'
                      : 'border-white bg-white/90 text-[#4A2B18] shadow-sm'
                  }`}
                  style={{ backgroundColor: active ? current.color : undefined }}
                >
                  {ch}
                </span>
              );
            })}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => speakLetterSequence(selectedIndex, 'spell')}
              className="tactile-btn flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-base font-bold text-white"
              style={{ backgroundColor: current.color }}
            >
              <Music className="h-5 w-5" />
              <span>{isSpelling ? 'Spelling...' : 'Spell in Rhythm'}</span>
            </button>
            <button
              type="button"
              onClick={() => speakLetterSequence(selectedIndex, 'name')}
              className="tactile-btn flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-base font-bold text-[#4A2B18]"
            >
              <Volume2 className="h-5 w-5" style={{ color: current.color }} />
              <span>{t(UI_TEXT.letterName, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => speakLetterSequence(selectedIndex, 'phonics')}
              className="tactile-btn flex items-center gap-2 rounded-full bg-white px-4 py-2.5 font-display text-sm font-bold text-[#4A2B18]"
            >
              <Sparkles className="h-4 w-4 text-[#F59F1A]" />
              <span>{current.phonicsDisplay}</span>
            </button>
            <button
              type="button"
              onClick={() => speakLetterSequence(selectedIndex, 'spell')}
              className="tactile-btn flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#4A2B18]"
              aria-label={t(UI_TEXT.replay, lang)}
            >
              <Repeat className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Right: Animated Cartoon Object */}
        <div className="flex flex-col items-center justify-center gap-4 md:w-1/2">
          <button
            type="button"
            key={`art-${current.letter}-${bounceKey}`}
            onClick={() => {
              AudioManager.playChime();
              speakLetterSequence(selectedIndex, 'name');
            }}
            className={`${animClass} flex h-52 w-52 items-center justify-center rounded-full border-4 border-white bg-white/85 shadow-lg transition-transform hover:scale-105 md:h-64 md:w-64`}
            aria-label={`Tap ${current.word}`}
          >
            <CartoonArtwork artKey={current.artKey} size={180} />
          </button>

          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              className="tactile-btn flex items-center gap-1.5 rounded-full bg-white px-5 py-2.5 font-display text-base font-bold text-[#4A2B18]"
            >
              <ChevronLeft className="h-5 w-5" />
              <span>{t(UI_TEXT.prev, lang)}</span>
            </button>
            <span className="font-display text-base font-bold tabular-nums text-[#6E4A32]">
              {selectedIndex + 1} / 26
            </span>
            <button
              type="button"
              onClick={handleNext}
              className="tactile-btn flex items-center gap-1.5 rounded-full bg-[#1995EC] px-5 py-2.5 font-display text-base font-bold text-white"
            >
              <span>{t(UI_TEXT.next, lang)}</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Complete A-Z Interactive Touch Grid */}
      <section aria-label="All 26 English Letters" className="grid grid-cols-5 gap-2.5 sm:grid-cols-7 md:grid-cols-9 lg:grid-cols-13">
        {ALPHABET_DATA.map((item, idx) => {
          const isActive = idx === selectedIndex;
          const isLearned = learnedLetters.includes(item.letter);
          return (
            <button
              key={item.letter}
              type="button"
              onClick={() => handleSelect(idx)}
              className={`relative flex min-h-[64px] flex-col items-center justify-center rounded-2xl border-4 transition-transform duration-150 hover:scale-105 active:scale-95 ${
                isActive ? 'scale-105 border-[#4A2B18] shadow-lg' : 'border-white shadow-sm'
              }`}
              style={{
                backgroundColor: isActive ? item.color : '#FFFDF9',
                color: isActive ? '#FFFFFF' : item.color,
              }}
              aria-label={`${item.letter} for ${item.word}`}
            >
              <span className="font-display text-2xl font-bold leading-none">
                {showLower ? item.lower : item.letter}
              </span>
              <span
                className={`mt-0.5 text-[11px] font-bold ${
                  isActive ? 'text-white/90' : 'text-[#6E4A32]/75'
                }`}
              >
                {showLower ? item.letter : item.lower}
              </span>
              {isLearned && !isActive && (
                <span
                  className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-[#FFC107]"
                  aria-label="Learned"
                />
              )}
            </button>
          );
        })}
      </section>
    </div>
  );
};
