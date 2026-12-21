import React, { useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Volume2 } from 'lucide-react';
import { STORIES_DATA } from '../data/mediaData';
import { Language, StoryItem } from '../types';
import { AudioManager } from '../services/audioManager';
import { CartoonArtwork } from './CartoonArtwork';

interface StoriesModuleProps {
  lang: Language;
  onFinishStory: (id: string) => void;
}

export const StoriesModule: React.FC<StoriesModuleProps> = ({ lang, onFinishStory }) => {
  const [activeStory, setActiveStory] = useState<StoryItem>(STORIES_DATA[0]);
  const [pageIdx, setPageIdx] = useState(0);

  const page = activeStory.pages[pageIdx];
  const isNight = page.artKey === 'moon' || page.bg.includes('#1');

  const readPage = (story: StoryItem, idx: number) => {
    AudioManager.playPop();
    AudioManager.speak(story.pages[idx].text, { lang: 'en', rate: 0.9, pitch: 1.12 });
  };

  const openStory = (story: StoryItem) => {
    setActiveStory(story);
    setPageIdx(0);
    readPage(story, 0);
  };

  const goNext = () => {
    if (pageIdx < activeStory.pages.length - 1) {
      const next = pageIdx + 1;
      setPageIdx(next);
      readPage(activeStory, next);
      if (next === activeStory.pages.length - 1) {
        onFinishStory(activeStory.id);
      }
    } else {
      onFinishStory(activeStory.id);
      setPageIdx(0);
      readPage(activeStory, 0);
    }
  };

  const goPrev = () => {
    const prev = Math.max(0, pageIdx - 1);
    setPageIdx(prev);
    readPage(activeStory, prev);
  };

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pb-12 pt-2 md:px-6">
      {/* Open Storybook Spread */}
      <section
        className="flex flex-col items-center gap-6 overflow-hidden rounded-[36px] border-4 border-white p-6 shadow-xl md:flex-row md:p-10"
        style={{ background: page.bg }}
      >
        <div className="flex flex-col items-center md:w-1/2">
          <div className="anim-float flex h-56 w-56 items-center justify-center rounded-full border-4 border-white/80 bg-white/30 shadow-lg">
            <CartoonArtwork artKey={page.artKey} size={172} sleeping={page.artKey === 'moon'} />
          </div>
        </div>

        <div className="flex flex-col items-center text-center md:w-1/2 md:items-start md:text-left">
          <p className={`text-sm font-extrabold ${isNight ? 'text-[#FFE59E]' : 'text-[#6E4A32]'}`}>
            {lang === 'hi' ? activeStory.hiTitle : lang === 'mr' ? activeStory.mrTitle : activeStory.title} · {page.caption}
          </p>
          <p className={`mt-3 font-display text-2xl font-bold leading-snug md:text-3xl ${isNight ? 'text-white' : 'text-[#4A2B18]'}`}>
            {page.text}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={() => readPage(activeStory, pageIdx)}
              className="tactile-btn flex items-center gap-2 rounded-full bg-[#F27B35] px-6 py-2.5 font-display text-base font-bold text-white"
            >
              <Volume2 className="h-5 w-5" />
              <span>Read to Me</span>
            </button>
            <button
              type="button"
              onClick={goPrev}
              disabled={pageIdx === 0}
              className="tactile-btn flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#4A2B18] disabled:opacity-40"
              aria-label="Previous page"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={goNext}
              className="tactile-btn flex items-center gap-1.5 rounded-full bg-[#1995EC] px-5 py-2.5 font-display text-base font-bold text-white"
            >
              <span>{pageIdx === activeStory.pages.length - 1 ? 'Read Again' : 'Next Page'}</span>
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Bookshelf Picker */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {STORIES_DATA.map((story) => {
          const active = story.id === activeStory.id;
          return (
            <button
              key={story.id}
              type="button"
              onClick={() => openStory(story)}
              className={`sticker-card flex items-center gap-4 rounded-[28px] p-4 text-left ${
                active ? 'ring-4 ring-[#6C5CE7]' : ''
              }`}
            >
              <div
                className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-white shadow-inner"
                style={{ backgroundColor: `${story.coverColor}22` }}
              >
                <CartoonArtwork artKey={story.coverArt} size={64} />
              </div>
              <div>
                <div className="flex items-center gap-1.5 text-xs font-extrabold text-[#6E4A32]/80">
                  <BookOpen className="h-3.5 w-3.5" />
                  <span>{story.pages.length} pages</span>
                </div>
                <h3 className="font-display text-xl font-bold" style={{ color: story.coverColor }}>
                  {lang === 'hi' ? story.hiTitle : lang === 'mr' ? story.mrTitle : story.title}
                </h3>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};
