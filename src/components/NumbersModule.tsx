import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Music, Repeat, Search, Volume2 } from 'lucide-react';
import {
  NUMBER_GROUPS,
  getCountingTheme,
  getLocalizedNumberLabel,
  getNumberWordTokens,
  numberToEnglishWords,
  toDevanagariDigits,
} from '../services/numberToWords';
import { UI_TEXT, t } from '../data/translations';
import { Language } from '../types';
import { AudioManager } from '../services/audioManager';
import { CartoonArtwork } from './CartoonArtwork';

interface NumbersModuleProps {
  lang: Language;
  numbersLearned: number[];
  onLearnNumber: (n: number) => void;
}

export const NumbersModule: React.FC<NumbersModuleProps> = ({
  lang,
  numbersLearned,
  onLearnNumber,
}) => {
  const [activeGroupId, setActiveGroupId] = useState<string>('1-10');
  const [selectedNum, setSelectedNum] = useState<number>(1);
  const [searchValue, setSearchValue] = useState<string>('');
  const [activeWordIdx, setActiveWordIdx] = useState<number>(-1);
  const [activeSpellIdx, setActiveSpellIdx] = useState<number>(-1);
  const [isSpelling, setIsSpelling] = useState<boolean>(false);
  const [bounceKey, setBounceKey] = useState<number>(0);

  const activeGroup = NUMBER_GROUPS.find((g) => g.id === activeGroupId) || NUMBER_GROUPS[0];
  const wordTokens = useMemo(() => getNumberWordTokens(selectedNum), [selectedNum]);
  const fullSpelling = useMemo(() => numberToEnglishWords(selectedNum), [selectedNum]);
  const theme = useMemo(() => getCountingTheme(selectedNum), [selectedNum]);
  const localizedLabel = getLocalizedNumberLabel(selectedNum, lang);

  useEffect(() => {
    return () => {
      AudioManager.stopSpelling();
    };
  }, []);

  const numbersInGroup = useMemo(() => {
    const arr: number[] = [];
    for (let i = activeGroup.min; i <= activeGroup.max; i++) arr.push(i);
    return arr;
  }, [activeGroup]);

  const speakNumber = (n: number) => {
    AudioManager.stopSpelling();
    setActiveSpellIdx(-1);
    setIsSpelling(false);
    setBounceKey((k) => k + 1);
    setActiveWordIdx(0);
    AudioManager.playPop();
    const spelling = numberToEnglishWords(n);
    const tokens = getNumberWordTokens(n);
    AudioManager.speak(spelling, {
      lang: 'en',
      rate: 0.88,
      wordCount: tokens.length,
      onWordIndex: (idx) => setActiveWordIdx(idx),
      onEnd: () => window.setTimeout(() => setActiveWordIdx(-1), 350),
    });
    onLearnNumber(n);
  };

  const spellNumberRhythm = (n: number) => {
    const spelling = numberToEnglishWords(n);
    setBounceKey((k) => k + 1);
    setActiveWordIdx(-1);
    setIsSpelling(true);
    onLearnNumber(n);
    AudioManager.spellRhythmically(spelling, {
      spokenWord: `${spelling}!`,
      beatMs: spelling.replace(/[^a-z]/gi, '').length > 10 ? 390 : 520,
      onLetterIndex: (idx) => setActiveSpellIdx(idx),
      onWordDone: () => {
        setIsSpelling(false);
        setActiveSpellIdx(-1);
      },
    });
  };

  const selectNumber = (n: number) => {
    const clamped = Math.max(1, Math.min(1000, n));
    setSelectedNum(clamped);
    const grp = NUMBER_GROUPS.find((g) => clamped >= g.min && clamped <= g.max);
    if (grp && grp.id !== activeGroupId) setActiveGroupId(grp.id);
    if (clamped <= 20) {
      spellNumberRhythm(clamped);
    } else {
      speakNumber(clamped);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseInt(searchValue.trim(), 10);
    if (!Number.isNaN(parsed) && parsed >= 1 && parsed <= 1000) {
      selectNumber(parsed);
    }
  };

  const hundredsCount = Math.floor(selectedNum / 100);
  const tensCount = Math.floor((selectedNum % 100) / 10);
  const onesCount = selectedNum % 10;

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-12 pt-2 md:px-6">
      {/* Main Big Number Stage */}
      <section className="sticker-card flex flex-col items-center gap-6 rounded-[36px] bg-[#FFFDF9] p-5 md:flex-row md:justify-between md:p-8">
        <div className="flex flex-col items-center text-center md:w-1/2">
          <button
            type="button"
            key={`num-${selectedNum}-${bounceKey}`}
            onClick={() => spellNumberRhythm(selectedNum)}
            className="anim-pop font-display text-sticker font-bold leading-none tabular-nums transition-transform hover:scale-105 active:scale-95"
            style={{
              color: activeGroup.color,
              fontSize: selectedNum >= 100 ? 'clamp(4.4rem, 11vw, 7.6rem)' : 'clamp(5.6rem, 14vw, 9.5rem)',
            }}
          >
            {selectedNum}
          </button>

          {/* Word-by-word or letter-by-letter rhythmic highlighted English spelling */}
          {isSpelling || activeSpellIdx >= 0 ? (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1">
              {fullSpelling.toUpperCase().split('').map((ch, idx) => {
                if (ch === ' ' || ch === '-') {
                  return <span key={idx} className="w-2.5 text-center font-display text-lg font-bold text-[#6E4A32]">{ch}</span>;
                }
                const active = activeSpellIdx === idx;
                return (
                  <span
                    key={idx}
                    className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 font-display text-lg font-bold transition-all duration-150 ${
                      active ? 'scale-125 -translate-y-1 border-[#4A2B18] text-white shadow-md' : 'border-white bg-white text-[#4A2B18]'
                    }`}
                    style={{ backgroundColor: active ? activeGroup.color : undefined }}
                  >
                    {ch}
                  </span>
                );
              })}
            </div>
          ) : (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              {wordTokens.map((word, idx) => (
                <span
                  key={`${word}-${idx}`}
                  className={`rounded-2xl px-3 py-1 font-display text-2xl font-bold tracking-wide transition-all duration-150 md:text-3xl ${
                    activeWordIdx === idx
                      ? 'scale-110 text-white shadow-md'
                      : 'text-[#4A2B18]'
                  }`}
                  style={{
                    backgroundColor: activeWordIdx === idx ? activeGroup.color : 'transparent',
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
          )}

          {(lang === 'hi' || lang === 'mr') && (
            <p className="mt-1 text-lg font-extrabold text-[#6E4A32]">
              {toDevanagariDigits(selectedNum)} {localizedLabel ? `· ${localizedLabel}` : ''}
            </p>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => spellNumberRhythm(selectedNum)}
              className="tactile-btn flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-base font-bold text-white"
              style={{ backgroundColor: activeGroup.color }}
            >
              <Music className="h-5 w-5" />
              <span>{isSpelling ? 'Spelling...' : 'Spell in Rhythm'}</span>
            </button>
            <button
              type="button"
              onClick={() => speakNumber(selectedNum)}
              className="tactile-btn flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-base font-bold text-[#4A2B18]"
            >
              <Volume2 className="h-5 w-5" style={{ color: activeGroup.color }} />
              <span>{t(UI_TEXT.replay, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => selectNumber(Math.max(1, selectedNum - 1))}
              className="tactile-btn flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#4A2B18]"
              aria-label="Previous number"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={() => selectNumber(Math.min(1000, selectedNum + 1))}
              className="tactile-btn flex h-11 w-11 items-center justify-center rounded-full bg-[#1995EC] text-white"
              aria-label="Next number"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Right: Visual Counting Illustration */}
        <div className="flex w-full flex-col items-center justify-center rounded-[28px] bg-[#F2FAFD] p-4 md:w-1/2 md:min-h-[240px]">
          {selectedNum <= 20 ? (
            <>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {Array.from({ length: selectedNum }).map((_, i) => (
                  <div
                    key={`${selectedNum}-${i}-${bounceKey}`}
                    className="anim-pop"
                    style={{ animationDelay: `${Math.min(i * 45, 500)}ms` }}
                  >
                    <CartoonArtwork artKey={theme.artKey} size={selectedNum <= 5 ? 64 : selectedNum <= 10 ? 52 : 42} />
                  </div>
                ))}
              </div>
              <p className="mt-3 font-display text-lg font-bold text-[#4A2B18]">
                {selectedNum} {theme.label} ({fullSpelling})
              </p>
            </>
          ) : (
            <div className="flex w-full flex-col items-center gap-3 text-center">
              <div className="flex flex-wrap items-center justify-center gap-4">
                {hundredsCount > 0 && (
                  <div className="flex flex-col items-center">
                    <div className="flex max-w-[180px] flex-wrap justify-center gap-1.5">
                      {Array.from({ length: Math.min(hundredsCount, 10) }).map((_, i) => (
                        <div
                          key={i}
                          className="flex h-11 w-11 items-center justify-center rounded-xl border-2 border-white bg-[#9B5DE5] font-display text-xs font-bold text-white shadow"
                        >
                          100
                        </div>
                      ))}
                    </div>
                    <span className="mt-1 text-xs font-extrabold text-[#6E4A32]">
                      {hundredsCount} hundred{hundredsCount > 1 ? 's' : ''}
                    </span>
                  </div>
                )}
                {tensCount > 0 && (
                  <div className="flex flex-col items-center">
                    <div className="flex max-w-[160px] flex-wrap justify-center gap-1.5">
                      {Array.from({ length: tensCount }).map((_, i) => (
                        <div
                          key={i}
                          className="flex h-10 w-7 items-center justify-center rounded-lg border-2 border-white bg-[#1995EC] font-display text-[11px] font-bold text-white shadow"
                        >
                          10
                        </div>
                      ))}
                    </div>
                    <span className="mt-1 text-xs font-extrabold text-[#6E4A32]">
                      {tensCount} ten{tensCount > 1 ? 's' : ''}
                    </span>
                  </div>
                )}
                {onesCount > 0 && (
                  <div className="flex flex-col items-center">
                    <div className="flex max-w-[130px] flex-wrap justify-center gap-1">
                      {Array.from({ length: onesCount }).map((_, i) => (
                        <div key={i} className="h-5 w-5 rounded-full border-2 border-white bg-[#F27B35] shadow" />
                      ))}
                    </div>
                    <span className="mt-1 text-xs font-extrabold text-[#6E4A32]">
                      {onesCount} one{onesCount > 1 ? 's' : ''}
                    </span>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => speakNumber(selectedNum)}
                className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#4A2B18] shadow-sm"
              >
                <Repeat className="h-4 w-4" />
                <span>
                  {hundredsCount > 0 ? `${hundredsCount * 100} + ` : ''}
                  {tensCount > 0 ? `${tensCount * 10}` : ''}
                  {tensCount > 0 && onesCount > 0 ? ' + ' : ''}
                  {onesCount > 0 ? `${onesCount}` : ''} = {selectedNum}
                </span>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Group Tabs + Search Bar */}
      <section className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="custom-scroll flex items-center gap-2 overflow-x-auto pb-1">
          {NUMBER_GROUPS.map((grp) => {
            const active = grp.id === activeGroupId;
            return (
              <button
                key={grp.id}
                type="button"
                onClick={() => {
                  AudioManager.playPop();
                  setActiveGroupId(grp.id);
                  setSelectedNum(grp.min);
                }}
                className={`whitespace-nowrap shrink-0 rounded-2xl border-3 px-4 py-2 font-display text-sm font-bold tabular-nums transition-transform hover:scale-105 ${
                  active ? 'border-[#4A2B18] text-white shadow-md' : 'border-white bg-white/95 text-[#4A2B18]'
                }`}
                style={{ backgroundColor: active ? grp.color : undefined }}
              >
                {grp.label}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSearchSubmit} className="flex shrink-0 items-center gap-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E4A32]" />
            <input
              type="number"
              min={1}
              max={1000}
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              placeholder="Find 1–1000"
              className="w-36 rounded-2xl border-3 border-white bg-white py-2 pl-9 pr-3 font-display text-base font-bold text-[#4A2B18] shadow-sm focus:border-[#1995EC] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="tactile-btn rounded-2xl bg-[#1995EC] px-4 py-2 font-display text-sm font-bold text-white"
          >
            Go
          </button>
        </form>
      </section>

      {/* Number Grid for Current Group */}
      <section
        aria-label={`Numbers ${activeGroup.label}`}
        className="custom-scroll grid max-h-[340px] grid-cols-5 gap-2 overflow-y-auto rounded-[28px] bg-white/60 p-3 sm:grid-cols-8 md:grid-cols-10"
      >
        {numbersInGroup.map((num) => {
          const isActive = num === selectedNum;
          const isLearned = numbersLearned.includes(num);
          return (
            <button
              key={num}
              type="button"
              onClick={() => selectNumber(num)}
              className={`relative flex min-h-[52px] items-center justify-center rounded-2xl border-3 font-display text-xl font-bold tabular-nums transition-transform duration-150 hover:scale-105 active:scale-95 ${
                isActive ? 'scale-105 border-[#4A2B18] text-white shadow-md' : 'border-white bg-[#FFFDF9] text-[#4A2B18]'
              }`}
              style={{
                backgroundColor: isActive ? activeGroup.color : undefined,
              }}
            >
              {num}
              {isLearned && !isActive && (
                <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#FFC107]" />
              )}
            </button>
          );
        })}
      </section>
    </div>
  );
};
