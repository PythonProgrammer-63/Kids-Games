import React, { useEffect, useMemo, useState } from 'react';
import { Music, Volume2 } from 'lucide-react';
import { Language, LearningItem } from '../types';
import { AudioManager } from '../services/audioManager';
import { CartoonArtwork } from './CartoonArtwork';

interface CategoryLearningModuleProps {
  title: string;
  items: LearningItem[];
  lang: Language;
  onLearnItem: (id: string) => void;
  showSoundButton?: boolean;
  defaultFilter?: string;
}

export const CategoryLearningModule: React.FC<CategoryLearningModuleProps> = ({
  title,
  items,
  lang,
  onLearnItem,
  showSoundButton = false,
  defaultFilter = 'All',
}) => {
  const categories = useMemo(() => {
    const unique = Array.from(new Set(items.map((it) => it.category)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [items]);

  const [filter, setFilter] = useState(defaultFilter);
  const filtered = useMemo(
    () => (filter === 'All' ? items : items.filter((it) => it.category === filter)),
    [items, filter]
  );

  const [selected, setSelected] = useState<LearningItem>(items[0]);
  const [animKey, setAnimKey] = useState(0);
  const [activeSpellIdx, setActiveSpellIdx] = useState(-1);
  const [isSpelling, setIsSpelling] = useState(false);

  useEffect(() => {
    return () => AudioManager.stopSpelling();
  }, []);

  const triggerItem = (item: LearningItem) => {
    AudioManager.stopSpelling();
    setActiveSpellIdx(-1);
    setIsSpelling(false);
    setSelected(item);
    setAnimKey((k) => k + 1);
    AudioManager.playPop();
    if (showSoundButton && item.soundType) {
      AudioManager.playAnimalSound(item.soundType);
      window.setTimeout(() => {
        AudioManager.speak(`${item.sentence} ${item.fact ?? ''}`, { lang: 'en', rate: 0.9 });
      }, 360);
    } else {
      AudioManager.speak(item.sentence, { lang: 'en', rate: 0.92 });
    }
    onLearnItem(item.id);
  };

  const spellItemRhythm = (item: LearningItem) => {
    setAnimKey((k) => k + 1);
    setIsSpelling(true);
    onLearnItem(item.id);
    AudioManager.spellRhythmically(item.name, {
      spokenWord: `${item.name}!`,
      beatMs: 520,
      onLetterIndex: (idx) => setActiveSpellIdx(idx),
      onWordDone: () => {
        setIsSpelling(false);
        setActiveSpellIdx(-1);
      },
    });
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-12 pt-2 md:px-6">
      {/* Header & Category Tabs */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="font-display text-3xl font-bold text-[#4A2B18]">{title}</h2>
        {categories.length > 0 && (
          <div className="custom-scroll flex items-center gap-2 overflow-x-auto pb-1">
            {categories.map((cat) => {
              const active = cat === filter;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    AudioManager.playPop();
                    setFilter(cat);
                    const first = cat === 'All' ? items[0] : items.find((i) => i.category === cat);
                    if (first) setSelected(first);
                  }}
                  className={`whitespace-nowrap shrink-0 rounded-2xl border-3 px-4 py-2 font-display text-sm font-bold transition-transform hover:scale-105 ${
                    active ? 'border-[#4A2B18] bg-[#1995EC] text-white shadow-md' : 'border-white bg-white text-[#4A2B18]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Focused Spotlight Stage */}
      <section className="sticker-card flex flex-col items-center gap-5 rounded-[34px] p-6 md:flex-row md:gap-8 md:p-8">
        <button
          type="button"
          key={`${selected.id}-${animKey}`}
          onClick={() => triggerItem(selected)}
          className="anim-bounce flex h-48 w-48 shrink-0 items-center justify-center rounded-full border-4 border-white shadow-lg transition-transform hover:scale-105"
          style={{ backgroundColor: selected.hex ? selected.hex : '#FFF6DC' }}
          aria-label={`Tap ${selected.name}`}
        >
          {selected.hex ? (
            <div className="rounded-full bg-white/85 p-3 shadow-inner">
              <CartoonArtwork artKey={selected.artKey} size={110} />
            </div>
          ) : (
            <CartoonArtwork artKey={selected.artKey} size={156} shapeColor={selected.color} />
          )}
        </button>

        <div className="flex flex-1 flex-col items-center text-center md:items-start md:text-left">
          <p className="text-sm font-extrabold text-[#6E4A32]/80">
            {selected.category}
            {selected.soundLabel ? ` · ${selected.soundLabel}` : ''}
          </p>
          <h3 className="font-display text-4xl font-bold md:text-5xl" style={{ color: selected.color }}>
            {selected.name}
          </h3>
          {(lang === 'hi' || lang === 'mr') && (
            <p className="mt-1 text-xl font-extrabold text-[#6E4A32]">
              {lang === 'hi' ? selected.hi : selected.mr}
            </p>
          )}

          {/* Rhythmic spelling letter strip */}
          <div className="mt-2 flex flex-wrap items-center justify-center gap-1 md:justify-start">
            {selected.name.toUpperCase().split('').map((ch, idx) => {
              if (ch === ' ' || ch === '-') {
                return <span key={idx} className="w-2 text-center font-display text-lg font-bold text-[#6E4A32]">{ch}</span>;
              }
              const active = activeSpellIdx === idx;
              return (
                <span
                  key={idx}
                  className={`flex h-9 w-9 items-center justify-center rounded-xl border-2 font-display text-lg font-bold transition-all duration-150 ${
                    active ? 'scale-125 -translate-y-1 border-[#4A2B18] text-white shadow-md' : 'border-white bg-[#F4F9FC] text-[#4A2B18]'
                  }`}
                  style={{ backgroundColor: active ? selected.color : undefined }}
                >
                  {ch}
                </span>
              );
            })}
          </div>

          <p className="mt-2 max-w-xl text-lg font-bold text-[#4A2B18]">{selected.sentence}</p>
          {selected.fact && (
            <p className="mt-1 max-w-xl text-base font-semibold text-[#6E4A32]">{selected.fact}</p>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={() => spellItemRhythm(selected)}
              className="tactile-btn flex items-center gap-2 rounded-full px-6 py-2.5 font-display text-base font-bold text-white"
              style={{ backgroundColor: selected.color }}
            >
              <Music className="h-5 w-5" />
              <span>{isSpelling ? 'Spelling...' : 'Spell in Rhythm'}</span>
            </button>
            <button
              type="button"
              onClick={() => triggerItem(selected)}
              className="tactile-btn flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-display text-base font-bold text-[#4A2B18]"
            >
              <Volume2 className="h-5 w-5" style={{ color: selected.color }} />
              <span>{showSoundButton && selected.soundLabel ? `Hear ${selected.soundLabel}` : 'Listen'}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Interactive Learning Cards Grid */}
      <section className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {filtered.map((item) => {
          const active = item.id === selected.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => triggerItem(item)}
              className={`sticker-card flex flex-col items-center gap-2 rounded-[26px] p-4 text-center ${
                active ? 'ring-4 ring-[#1995EC]' : ''
              }`}
              style={{ backgroundColor: '#FFFDF9' }}
            >
              <div
                className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-white shadow-inner"
                style={{ backgroundColor: item.hex ? item.hex : '#F4F9FC' }}
              >
                {item.hex ? (
                  <div className="h-8 w-8 rounded-full border-2 border-white/80 bg-white/30" />
                ) : (
                  <CartoonArtwork artKey={item.artKey} size={68} shapeColor={item.color} />
                )}
              </div>
              <span className="font-display text-lg font-bold" style={{ color: item.color }}>
                {item.name}
              </span>
              {(lang === 'hi' || lang === 'mr') && (
                <span className="text-xs font-extrabold text-[#6E4A32]">
                  {lang === 'hi' ? item.hi : item.mr}
                </span>
              )}
              {item.soundLabel && (
                <span className="text-xs font-bold text-[#6E4A32]/75">{item.soundLabel}</span>
              )}
            </button>
          );
        })}
      </section>
    </div>
  );
};
