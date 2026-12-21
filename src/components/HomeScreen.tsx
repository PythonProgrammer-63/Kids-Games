import React from 'react';
import { Volume2 } from 'lucide-react';
import { ChildProgress, Language, SectionId } from '../types';
import { SECTIONS, WELCOME_SPEECH, t } from '../data/translations';
import { CartoonArtwork, MascotCat } from './CartoonArtwork';
import { AudioManager } from '../services/audioManager';

interface HomeScreenProps {
  lang: Language;
  progress: ChildProgress;
  onSelectSection: (id: SectionId) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ lang, progress, onSelectSection }) => {
  const speakWelcome = () => {
    AudioManager.playChime();
    AudioManager.speak(t(WELCOME_SPEECH, lang), { clipKey: 'welcome', lang, rate: 0.92 });
  };

  const getProgressLine = (id: SectionId): string => {
    if (id === 'abc') return `${progress.lettersLearned.length} / 26`;
    if (id === 'numbers') return `${progress.numbersLearned.length} explored`;
    if (id === 'rhymes' || id === 'poems') return `${progress.rhymesPlayed.length} sung`;
    if (id === 'stories') return `${progress.storiesRead.length} read`;
    if (id === 'games') return `${progress.gamesWon} stars`;
    return '';
  };

  return (
    <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-12 pt-3 md:px-6">
      {/* Mascot Welcome Hero Strip */}
      <section className="sticker-card flex flex-col items-center gap-4 rounded-[32px] p-5 md:flex-row md:justify-between md:px-8 md:py-5">
        <div className="flex flex-col items-center gap-4 text-center md:flex-row md:text-left">
          <button
            type="button"
            onClick={speakWelcome}
            className="anim-float shrink-0 rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1995EC]"
            aria-label="Tap mascot to hear welcome greeting"
          >
            <MascotCat size={112} />
          </button>
          <div className="max-w-xl">
            <h1 className="font-display text-3xl font-bold leading-tight text-[#4A2B18] md:text-4xl">
              {lang === 'hi'
                ? 'नमस्ते नन्हे दोस्त!'
                : lang === 'mr'
                ? 'नमस्कार छोट्या मित्रा!'
                : 'Hello little friend!'}
            </h1>
            <p className="mt-1 text-base font-bold text-[#6E4A32] md:text-lg">
              {t(WELCOME_SPEECH, lang)}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={speakWelcome}
          className="tactile-btn flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full bg-[#F27B35] px-6 py-3.5 font-display text-lg font-bold text-white"
        >
          <Volume2 className="h-6 w-6" />
          <span>{lang === 'hi' ? 'सुनो' : lang === 'mr' ? 'ऐका' : 'Say Hello'}</span>
        </button>
      </section>

      {/* 11 Large Interactive Cartoon Section Tiles */}
      <section
        aria-label="Learning sections"
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 md:gap-5"
      >
        {SECTIONS.map((sec, idx) => {
          const meta = getProgressLine(sec.id);
          return (
            <button
              key={sec.id}
              type="button"
              onClick={() => {
                AudioManager.playPop();
                AudioManager.speak(sec.intro, { lang: 'en', rate: 0.94 });
                onSelectSection(sec.id);
              }}
              className="sticker-card group flex min-h-[168px] flex-col items-center justify-between rounded-[28px] p-4 text-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1995EC] md:min-h-[188px] md:p-5"
              style={{ backgroundColor: sec.bgTint }}
            >
              <div
                className="flex h-24 w-24 items-center justify-center rounded-full bg-white/80 shadow-inner transition-transform duration-200 group-hover:scale-110"
                style={{ animationDelay: `${idx * 120}ms` }}
              >
                <CartoonArtwork artKey={sec.artKey} size={82} />
              </div>
              <div className="mt-2">
                <h2
                  className="font-display text-xl font-bold leading-snug md:text-[22px]"
                  style={{ color: sec.color }}
                >
                  {t(sec.title, lang)}
                </h2>
                {meta && (
                  <p className="mt-0.5 text-xs font-extrabold tabular-nums text-[#6E4A32]/80">
                    {meta}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};
