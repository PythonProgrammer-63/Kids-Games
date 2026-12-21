import React, { useCallback, useEffect, useState } from 'react';
import { Home, Play, Settings, Star, Volume2, VolumeX } from 'lucide-react';
import { ChildProgress, ParentSettings, ScreenMode, SectionId } from './types';
import { APP_TITLE, UI_TEXT, WELCOME_SPEECH, t } from './data/translations';
import { ANIMALS_DATA, COLOURS_DATA, FRUITS_VEGGIES_DATA, LEARN_WORDS_DATA, SHAPES_DATA } from './data/worldData';
import { AudioManager } from './services/audioManager';
import { loadProgress, loadSettings, resetProgressStorage, saveProgress, saveSettings } from './services/storageManager';
import { HomeScreen } from './components/HomeScreen';
import { AlphabetModule } from './components/AlphabetModule';
import { NumbersModule } from './components/NumbersModule';
import { CategoryLearningModule } from './components/CategoryLearningModule';
import { RhymesModule } from './components/RhymesModule';
import { BedtimeModule } from './components/BedtimeModule';
import { StoriesModule } from './components/StoriesModule';
import { MiniGamesModule } from './components/MiniGamesModule';
import { RewardsModal } from './components/RewardsModal';
import { ParentSection } from './components/ParentSection';
import { CelebrationOverlay } from './components/CelebrationOverlay';
import { MascotCat } from './components/CartoonArtwork';

export default function App() {
  const [screen, setScreen] = useState<ScreenMode>('SPLASH');
  const [activeSection, setActiveSection] = useState<SectionId>('abc');
  const [settings, setSettings] = useState<ParentSettings>(() => loadSettings());
  const [progress, setProgress] = useState<ChildProgress>(() => loadProgress());
  const [showRewards, setShowRewards] = useState(false);
  const [showParents, setShowParents] = useState(false);
  const [celebrationMsg, setCelebrationMsg] = useState<string | null>(null);
  const [screenBreakReached, setScreenBreakReached] = useState(false);
  const [colourShapeTab, setColourShapeTab] = useState<'colours' | 'shapes'>('colours');

  useEffect(() => {
    AudioManager.updateSettings(settings);
    saveSettings(settings);
  }, [settings]);

  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Gentle screen-time break timer
  useEffect(() => {
    if (screen === 'SPLASH' || settings.screenTimeMinutes <= 0) {
      setScreenBreakReached(false);
      return;
    }
    const ms = settings.screenTimeMinutes * 60 * 1000;
    const timer = window.setTimeout(() => {
      AudioManager.stopMusic();
      AudioManager.stopSpeech();
      setScreenBreakReached(true);
    }, ms);
    return () => window.clearTimeout(timer);
  }, [screen, settings.screenTimeMinutes]);

  const triggerCelebration = useCallback((msg: string) => {
    setCelebrationMsg(msg);
    window.setTimeout(() => setCelebrationMsg(null), 1900);
  }, []);

  const enterPlayground = useCallback(() => {
    AudioManager.playCelebrate();
    AudioManager.speak(t(WELCOME_SPEECH, settings.language), {
      lang: settings.language,
      rate: 0.92,
    });
    setScreen('HOME');
  }, [settings.language]);

  // Keyboard shortcut: Enter/Space on title screen, Esc returns Home
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (screen === 'SPLASH' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        enterPlayground();
      } else if (screen === 'MODULE' && e.key === 'Escape' && !showParents && !showRewards) {
        AudioManager.stopMusic();
        AudioManager.stopSpeech();
        setScreen('HOME');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [screen, enterPlayground, showParents, showRewards]);

  const handleLearnLetter = (letter: string) => {
    setProgress((prev) => {
      if (prev.lettersLearned.includes(letter)) return prev;
      const nextLetters = [...prev.lettersLearned, letter];
      if (nextLetters.length % 5 === 0) {
        triggerCelebration(`Wonderful! You learned ${nextLetters.length} letters!`);
      }
      return {
        ...prev,
        lettersLearned: nextLetters,
        stars: prev.stars + 1,
        smiles: prev.smiles + 1,
      };
    });
  };

  const handleLearnNumber = (n: number) => {
    setProgress((prev) => {
      if (prev.numbersLearned.includes(n)) return prev;
      const nextNums = [...prev.numbersLearned, n];
      if (nextNums.length === 5 || nextNums.length === 10) {
        triggerCelebration(`Awesome counting! ${nextNums.length} numbers explored!`);
      }
      return {
        ...prev,
        numbersLearned: nextNums,
        smiles: prev.smiles + 1,
      };
    });
  };

  const handleLearnItem = (id: string) => {
    setProgress((prev) => {
      if (prev.itemsLearned.includes(id)) return prev;
      return {
        ...prev,
        itemsLearned: [...prev.itemsLearned, id],
        smiles: prev.smiles + 1,
      };
    });
  };

  const handlePlayedRhyme = (id: string) => {
    setProgress((prev) => {
      const next = prev.rhymesPlayed.includes(id) ? prev.rhymesPlayed : [...prev.rhymesPlayed, id];
      return { ...prev, rhymesPlayed: next, stars: prev.stars + (prev.rhymesPlayed.includes(id) ? 0 : 1) };
    });
  };

  const handleFinishStory = (id: string) => {
    setProgress((prev) => {
      const isNew = !prev.storiesRead.includes(id);
      if (isNew) triggerCelebration('Yay! You finished a story!');
      return {
        ...prev,
        storiesRead: isNew ? [...prev.storiesRead, id] : prev.storiesRead,
        stars: prev.stars + (isNew ? 2 : 0),
        smiles: prev.smiles + 1,
      };
    });
  };

  const handleWinGame = (msg: string) => {
    triggerCelebration(msg);
    setProgress((prev) => ({
      ...prev,
      gamesWon: prev.gamesWon + 1,
      stars: prev.stars + 1,
      smiles: prev.smiles + 2,
    }));
  };

  const isBedtime = screen === 'MODULE' && activeSection === 'bedtime';

  // Full-Viewport Title / Splash Screen featuring the attached visual design artwork directly!
  if (screen === 'SPLASH') {
    return (
      <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
        {/* Attached Key Art Backdrop */}
        <img
          src="/assets/aistudio/image_4e5fe180.png"
          alt="Sunny cartoon playground with A for Apple, B for Ball, and C for Cat"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        {/* Gentle sunlight vignette for crisp lockup readability while keeping artwork luminous */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(110, 198, 232, 0.2) 0%, rgba(255, 250, 230, 0.08) 55%, rgba(74, 43, 24, 0.28) 100%)',
          }}
        />

        {/* Floating Start Panel positioned cleanly over calm lower-center area */}
        <div className="relative z-10 flex w-full max-w-2xl flex-col items-center justify-center px-6 py-8 text-center">
          {/* Bespoke SVG Title Lockup matching the attached image typography & palette */}
          <div className="anim-float rounded-[36px] border-4 border-white/95 bg-[#FFFDF9]/90 px-7 py-6 shadow-2xl md:px-10 md:py-7">
            <h1 className="font-display text-sticker font-bold leading-tight text-[#E82E3B] text-4xl sm:text-5xl md:text-6xl">
              Kids Learning
              <span className="block text-[#1995EC]">
                &amp; <span className="text-[#F27B35]">Fun World</span>
              </span>
            </h1>

            <p className="mt-2 font-body text-base font-extrabold text-[#5C3D28] md:text-lg">
              ABC · Numbers 1–1000 · Animals · Rhymes · Lullabies · Stories
            </p>

            <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={enterPlayground}
                className="tactile-btn flex items-center gap-3 rounded-full bg-[#F27B35] px-9 py-4 font-display text-2xl font-bold text-white"
              >
                <Play className="h-7 w-7 fill-white" />
                <span>{t(UI_TEXT.startPlaying, settings.language)}</span>
              </button>
            </div>
          </div>

          <p className="mt-5 rounded-full bg-[#4A2B18]/75 px-5 py-1.5 text-sm font-bold text-white backdrop-blur-xs">
            Tap any picture to hear &amp; play · Safe &amp; offline for ages 2–5
          </p>
        </div>
      </main>
    );
  }

  return (
    <div
      className={`relative min-h-screen w-full transition-colors duration-500 ${
        isBedtime ? 'bedtime-sky text-white' : 'playground-sky text-[#4A2B18]'
      }`}
    >
      {/* Gentle drifting sunny clouds on daytime screens */}
      {!isBedtime && (
        <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
          <div className="anim-cloud absolute left-6 top-16 h-16 w-40 rounded-full bg-white/65 blur-[1px]" />
          <div className="anim-cloud absolute right-14 top-24 h-20 w-48 rounded-full bg-white/60 blur-[1px]" style={{ animationDelay: '-5s' }} />
        </div>
      )}

      {/* Optional Bedtime Dim Veil */}
      {isBedtime && settings.dimMode && (
        <div className="pointer-events-none fixed inset-0 z-30 bg-black/45 transition-opacity duration-500" />
      )}

      {/* Clean Perimeter Game HUD Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 py-3 md:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              AudioManager.stopMusic();
              AudioManager.stopSpeech();
              AudioManager.playPop();
              if (screen === 'MODULE') {
                setScreen('HOME');
              } else {
                setScreen('SPLASH');
              }
            }}
            className={`tactile-btn flex items-center gap-2 whitespace-nowrap rounded-full px-4 py-2 font-display text-base font-bold ${
              isBedtime ? 'bg-[#213A73] text-[#FFF8D6]' : 'bg-white text-[#4A2B18]'
            }`}
          >
            <Home className="h-5 w-5" />
            <span className="hidden sm:inline">{t(UI_TEXT.home, settings.language)}</span>
          </button>

          {screen === 'HOME' && (
            <span className="hidden font-display text-xl font-bold text-[#4A2B18] md:inline">
              {t(APP_TITLE, settings.language)}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Star Rewards Button */}
          <button
            type="button"
            onClick={() => {
              AudioManager.playChime();
              setShowRewards(true);
            }}
            className={`tactile-btn flex items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 font-display text-base font-bold tabular-nums ${
              isBedtime ? 'bg-[#213A73] text-[#FFE58F]' : 'bg-[#FFF6D6] text-[#4A2B18]'
            }`}
            aria-label="Open Sticker Book"
          >
            <Star className="h-5 w-5 fill-[#FFC107] text-[#E69B00]" />
            <span>{progress.stars}</span>
          </button>

          {/* Language Cycle Button */}
          <button
            type="button"
            onClick={() => {
              const order: Array<'en' | 'hi' | 'mr'> = ['en', 'hi', 'mr'];
              const next = order[(order.indexOf(settings.language) + 1) % order.length];
              setSettings((s) => ({ ...s, language: next }));
              AudioManager.playPop();
            }}
            className={`tactile-btn whitespace-nowrap rounded-full px-3.5 py-2 font-display text-sm font-bold ${
              isBedtime ? 'bg-[#213A73] text-white' : 'bg-white text-[#1995EC]'
            }`}
            aria-label="Change Language"
          >
            {settings.language === 'en' ? 'EN' : settings.language === 'hi' ? 'हि' : 'म'}
          </button>

          {/* Mute Toggle */}
          <button
            type="button"
            onClick={() => setSettings((s) => ({ ...s, muted: !s.muted }))}
            className={`tactile-btn flex h-11 w-11 items-center justify-center rounded-full ${
              isBedtime ? 'bg-[#213A73] text-white' : 'bg-white text-[#4A2B18]'
            }`}
            aria-label={settings.muted ? 'Unmute audio' : 'Mute audio'}
          >
            {settings.muted ? <VolumeX className="h-5 w-5 text-[#E82E3B]" /> : <Volume2 className="h-5 w-5 text-[#64B238]" />}
          </button>

          {/* Adult-Gated Parent Settings */}
          <button
            type="button"
            onClick={() => setShowParents(true)}
            className={`tactile-btn flex h-11 w-11 items-center justify-center rounded-full ${
              isBedtime ? 'bg-[#213A73] text-white' : 'bg-white text-[#4A2B18]'
            }`}
            aria-label={t(UI_TEXT.parents, settings.language)}
          >
            <Settings className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main Active Screen */}
      <main className="relative z-10">
        {screen === 'HOME' && (
          <HomeScreen
            lang={settings.language}
            progress={progress}
            onSelectSection={(id) => {
              setActiveSection(id);
              setScreen('MODULE');
            }}
          />
        )}

        {screen === 'MODULE' && activeSection === 'abc' && (
          <AlphabetModule
            lang={settings.language}
            learnedLetters={progress.lettersLearned}
            onLearnLetter={handleLearnLetter}
          />
        )}

        {screen === 'MODULE' && activeSection === 'numbers' && (
          <NumbersModule
            lang={settings.language}
            numbersLearned={progress.numbersLearned}
            onLearnNumber={handleLearnNumber}
          />
        )}

        {screen === 'MODULE' && activeSection === 'words' && (
          <CategoryLearningModule
            title="Learn First Words"
            items={LEARN_WORDS_DATA}
            lang={settings.language}
            onLearnItem={handleLearnItem}
          />
        )}

        {screen === 'MODULE' && activeSection === 'fruits' && (
          <CategoryLearningModule
            title="Fruits & Vegetables"
            items={FRUITS_VEGGIES_DATA}
            lang={settings.language}
            onLearnItem={handleLearnItem}
          />
        )}

        {screen === 'MODULE' && activeSection === 'animals' && (
          <CategoryLearningModule
            title="Animals & Birds"
            items={ANIMALS_DATA}
            lang={settings.language}
            onLearnItem={handleLearnItem}
            showSoundButton
          />
        )}

        {screen === 'MODULE' && activeSection === 'colours' && (
          <div className="flex flex-col gap-2">
            <div className="mx-auto flex items-center gap-2">
              <button
                type="button"
                onClick={() => setColourShapeTab('colours')}
                className={`tactile-btn rounded-full px-6 py-2 font-display text-base font-bold ${
                  colourShapeTab === 'colours' ? 'bg-[#9B5DE5] text-white' : 'bg-white text-[#4A2B18]'
                }`}
              >
                Colours
              </button>
              <button
                type="button"
                onClick={() => setColourShapeTab('shapes')}
                className={`tactile-btn rounded-full px-6 py-2 font-display text-base font-bold ${
                  colourShapeTab === 'shapes' ? 'bg-[#00A6A6] text-white' : 'bg-white text-[#4A2B18]'
                }`}
              >
                Shapes
              </button>
            </div>
            <CategoryLearningModule
              key={colourShapeTab}
              title={colourShapeTab === 'colours' ? 'Bright Colours' : 'Fun Shapes'}
              items={colourShapeTab === 'colours' ? COLOURS_DATA : SHAPES_DATA}
              lang={settings.language}
              onLearnItem={handleLearnItem}
            />
          </div>
        )}

        {screen === 'MODULE' && (activeSection === 'rhymes' || activeSection === 'poems') && (
          <RhymesModule
            lang={settings.language}
            mode={activeSection}
            onPlayedRhyme={handlePlayedRhyme}
          />
        )}

        {screen === 'MODULE' && activeSection === 'bedtime' && (
          <BedtimeModule
            lang={settings.language}
            defaultMinutes={settings.defaultBedtimeMinutes}
            dimMode={settings.dimMode}
            onToggleDimMode={() => setSettings((s) => ({ ...s, dimMode: !s.dimMode }))}
          />
        )}

        {screen === 'MODULE' && activeSection === 'games' && (
          <MiniGamesModule lang={settings.language} onWinStar={handleWinGame} />
        )}

        {screen === 'MODULE' && activeSection === 'stories' && (
          <StoriesModule lang={settings.language} onFinishStory={handleFinishStory} />
        )}
      </main>

      {/* Modals & Gentle Feedback */}
      <CelebrationOverlay message={celebrationMsg} />
      <RewardsModal open={showRewards} progress={progress} onClose={() => setShowRewards(false)} />
      <ParentSection
        open={showParents}
        settings={settings}
        progress={progress}
        onUpdateSettings={setSettings}
        onResetProgress={() => setProgress(resetProgressStorage())}
        onClose={() => setShowParents(false)}
      />

      {/* Screen-Time Break Modal */}
      {screenBreakReached && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#14224A]/70 p-4 backdrop-blur-xs">
          <div className="sticker-card flex max-w-md flex-col items-center gap-4 rounded-[36px] bg-[#FFFDF9] p-8 text-center">
            <MascotCat size={110} sleeping />
            <h2 className="font-display text-3xl font-bold text-[#4A2B18]">
              {t(UI_TEXT.screenTimeTitle, settings.language)}
            </h2>
            <p className="text-base font-bold text-[#6E4A32]">
              {t(UI_TEXT.screenTimeBody, settings.language)}
            </p>
            <button
              type="button"
              onClick={() => setShowParents(true)}
              className="tactile-btn rounded-full bg-[#1995EC] px-6 py-2.5 font-display text-base font-bold text-white"
            >
              Ask a Parent
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
