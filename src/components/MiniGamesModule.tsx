import React, { useMemo, useState } from 'react';
import { ArrowLeft, Check, Puzzle, RefreshCw, Star, Volume2 } from 'lucide-react';
import { ALPHABET_DATA } from '../data/alphabetData';
import { ANIMALS_DATA, COLOURS_DATA, SHAPES_DATA } from '../data/worldData';
import { UI_TEXT, t } from '../data/translations';
import { Language } from '../types';
import { AudioManager } from '../services/audioManager';
import { CartoonArtwork } from './CartoonArtwork';

type GameId =
  | 'find-letter'
  | 'find-number'
  | 'match-object'
  | 'count-fruits'
  | 'identify-animal'
  | 'colour-match'
  | 'shape-match'
  | 'puzzle-play';

interface MiniGamesModuleProps {
  lang: Language;
  onWinStar: (label: string) => void;
}

const GAME_LIST: { id: GameId; title: string; color: string; artKey: string }[] = [
  { id: 'find-letter', title: 'Find the Letter', color: '#E82E3B', artKey: 'apple' },
  { id: 'find-number', title: 'Find the Number', color: '#1995EC', artKey: 'ball' },
  { id: 'match-object', title: 'Match the Object', color: '#F27B35', artKey: 'cat' },
  { id: 'count-fruits', title: 'Count the Fruits', color: '#7EB83E', artKey: 'mango' },
  { id: 'identify-animal', title: 'Identify Animal', color: '#E69B1E', artKey: 'lion' },
  { id: 'colour-match', title: 'Colour Matching', color: '#9B5DE5', artKey: 'rainbow' },
  { id: 'shape-match', title: 'Shape Matching', color: '#00A6A6', artKey: 'shape-star' },
  { id: 'puzzle-play', title: 'Picture Puzzle', color: '#E84A7F', artKey: 'kite' },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export const MiniGamesModule: React.FC<MiniGamesModuleProps> = ({ lang, onWinStar }) => {
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [round, setRound] = useState(0);
  const [shakeId, setShakeId] = useState<string | null>(null);
  const [wonRound, setWonRound] = useState(false);

  // Shape match state
  const [selectedShape, setSelectedShape] = useState<string | null>(null);
  const [matchedShapes, setMatchedShapes] = useState<string[]>([]);

  // 2x2 Puzzle state (tile indices placed in slots 0..3; solved when [0,1,2,3])
  const [puzzleOrder, setPuzzleOrder] = useState<number[]>([2, 0, 3, 1]);
  const [pickedSlot, setPickedSlot] = useState<number | null>(null);

  const speakPrompt = (text: string) => {
    AudioManager.speak(text, { lang: 'en', rate: 0.92 });
  };

  const handleCorrect = (msg?: string) => {
    setWonRound(true);
    AudioManager.playCelebrate();
    const praise = msg || t(UI_TEXT.greatJob, lang);
    speakPrompt(praise);
    onWinStar(praise);
    window.setTimeout(() => {
      setWonRound(false);
      setRound((r) => r + 1);
      setSelectedShape(null);
      setMatchedShapes([]);
    }, 1150);
  };

  const handleGentleMiss = (id: string) => {
    setShakeId(id);
    AudioManager.playGentleRetry();
    speakPrompt(t(UI_TEXT.tryAgain, lang));
    window.setTimeout(() => setShakeId(null), 400);
  };

  // Generate round data deterministically per round counter
  const letterRound = useMemo(() => {
    const target = ALPHABET_DATA[(round * 3 + 1) % ALPHABET_DATA.length];
    const pool = ALPHABET_DATA.filter((a) => a.letter !== target.letter);
    const choices = shuffle([target, pool[(round + 2) % pool.length], pool[(round + 7) % pool.length]]);
    return { target, choices };
  }, [round]);

  const numberRound = useMemo(() => {
    const target = ((round * 3) % 10) + 1;
    const nums = new Set<number>([target]);
    while (nums.size < 3) {
      nums.add(Math.floor(Math.random() * 10) + 1);
    }
    return { target, choices: shuffle(Array.from(nums)) };
  }, [round]);

  const matchRound = useMemo(() => {
    const target = ALPHABET_DATA[(round * 2) % ALPHABET_DATA.length];
    const others = ALPHABET_DATA.filter((a) => a.letter !== target.letter);
    const choices = shuffle([target, others[(round + 4) % others.length], others[(round + 9) % others.length]]);
    return { target, choices };
  }, [round]);

  const countRound = useMemo(() => {
    const target = (round % 6) + 2; // 2..7 easy toddler counting
    const choices = shuffle([target, target === 2 ? 4 : target - 1, target + 1]);
    const artKey = ['apple', 'mango', 'orange', 'strawberry'][round % 4];
    return { target, choices, artKey };
  }, [round]);

  const animalRound = useMemo(() => {
    const soundAnimals = ANIMALS_DATA.filter((a) => a.soundType);
    const target = soundAnimals[(round * 2) % soundAnimals.length];
    const others = soundAnimals.filter((a) => a.id !== target.id);
    const choices = shuffle([target, others[(round + 3) % others.length], others[(round + 6) % others.length]]);
    return { target, choices };
  }, [round]);

  const colourRound = useMemo(() => {
    const target = COLOURS_DATA[round % 8]; // bright primary/friendly colors
    const others = COLOURS_DATA.slice(0, 8).filter((c) => c.id !== target.id);
    const choices = shuffle([target, others[(round + 2) % others.length], others[(round + 5) % others.length]]);
    return { target, choices };
  }, [round]);

  const shapeRoundItems = useMemo(() => {
    const start = (round * 2) % (SHAPES_DATA.length - 3);
    return SHAPES_DATA.slice(start, start + 3);
  }, [round]);

  const shuffledShapeOutlines = useMemo(() => shuffle(shapeRoundItems), [shapeRoundItems]);

  const openGame = (id: GameId) => {
    setActiveGame(id);
    setRound((r) => r + 1);
    setWonRound(false);
    setMatchedShapes([]);
    setSelectedShape(null);
    setPickedSlot(null);
    setPuzzleOrder([2, 0, 3, 1]);
    AudioManager.playPop();
  };

  if (!activeGame) {
    return (
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-4 pb-12 pt-2 md:px-6">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-[#4A2B18] md:text-4xl">
            Fun Learning Games
          </h2>
          <p className="mt-1 text-base font-bold text-[#6E4A32]">
            Pick a game and collect shiny stars!
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {GAME_LIST.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => openGame(g.id)}
              className="sticker-card flex min-h-[168px] flex-col items-center justify-center gap-3 rounded-[28px] p-5 text-center"
            >
              <CartoonArtwork artKey={g.artKey} size={78} />
              <span className="font-display text-xl font-bold" style={{ color: g.color }}>
                {g.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const handlePuzzleTileClick = (slotIdx: number) => {
    AudioManager.playPop();
    if (pickedSlot === null) {
      setPickedSlot(slotIdx);
      return;
    }
    if (pickedSlot === slotIdx) {
      setPickedSlot(null);
      return;
    }
    const next = [...puzzleOrder];
    const tmp = next[pickedSlot];
    next[pickedSlot] = next[slotIdx];
    next[slotIdx] = tmp;
    setPuzzleOrder(next);
    setPickedSlot(null);

    if (next.every((val, idx) => val === idx)) {
      handleCorrect('Yay! You solved the puzzle!');
      window.setTimeout(() => setPuzzleOrder([3, 1, 0, 2]), 1100);
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-5 px-4 pb-12 pt-2">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setActiveGame(null)}
          className="tactile-btn flex items-center gap-2 rounded-full bg-white px-5 py-2 font-display text-base font-bold text-[#4A2B18]"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>All Games</span>
        </button>
        <div className="flex items-center gap-1.5 font-display text-lg font-bold tabular-nums text-[#4A2B18]">
          <Star className="h-5 w-5 fill-[#FFC107] text-[#E69B00]" />
          <span>Round {round}</span>
        </div>
      </div>

      <section className="sticker-card flex min-h-[380px] flex-col items-center justify-center gap-6 rounded-[36px] p-6 text-center md:p-10">
        {/* GAME 1: Find the Letter */}
        {activeGame === 'find-letter' && (
          <>
            <button
              type="button"
              onClick={() => speakPrompt(`Can you find the letter ${letterRound.target.letter}?`)}
              className="tactile-btn flex items-center gap-2 rounded-full bg-[#E82E3B] px-6 py-2.5 font-display text-xl font-bold text-white"
            >
              <Volume2 className="h-6 w-6" />
              <span>Can you find the letter {letterRound.target.letter}?</span>
            </button>
            <div className="flex flex-wrap items-center justify-center gap-5">
              {letterRound.choices.map((item) => (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() =>
                    item.letter === letterRound.target.letter
                      ? handleCorrect(`Yes! That is letter ${item.letter}!`)
                      : handleGentleMiss(item.letter)
                  }
                  className={`flex h-32 w-32 items-center justify-center rounded-[28px] border-4 border-white bg-[#FFFDF9] font-display text-6xl font-bold shadow-lg transition-transform hover:scale-105 ${
                    shakeId === item.letter ? 'anim-soft-shake' : ''
                  }`}
                  style={{ color: item.color }}
                >
                  {item.letter}
                </button>
              ))}
            </div>
          </>
        )}

        {/* GAME 2: Find the Number */}
        {activeGame === 'find-number' && (
          <>
            <button
              type="button"
              onClick={() => speakPrompt(`Where is number ${numberRound.target}?`)}
              className="tactile-btn flex items-center gap-2 rounded-full bg-[#1995EC] px-6 py-2.5 font-display text-xl font-bold text-white"
            >
              <Volume2 className="h-6 w-6" />
              <span>Where is number {numberRound.target}?</span>
            </button>
            <div className="flex flex-wrap items-center justify-center gap-5">
              {numberRound.choices.map((num, idx) => (
                <button
                  key={num}
                  type="button"
                  onClick={() =>
                    num === numberRound.target
                      ? handleCorrect(`Hooray! You found number ${num}!`)
                      : handleGentleMiss(String(num))
                  }
                  className={`flex h-32 w-32 items-center justify-center rounded-[28px] border-4 border-white bg-[#FFFDF9] font-display text-6xl font-bold tabular-nums shadow-lg transition-transform hover:scale-105 ${
                    shakeId === String(num) ? 'anim-soft-shake' : ''
                  }`}
                  style={{ color: ['#E82E3B', '#1995EC', '#F27B35'][idx % 3] }}
                >
                  {num}
                </button>
              ))}
            </div>
          </>
        )}

        {/* GAME 3: Match the Object */}
        {activeGame === 'match-object' && (
          <>
            <button
              type="button"
              onClick={() => speakPrompt(`Which picture starts with ${matchRound.target.letter}?`)}
              className="tactile-btn flex items-center gap-2 rounded-full bg-[#F27B35] px-6 py-2.5 font-display text-xl font-bold text-white"
            >
              <Volume2 className="h-6 w-6" />
              <span>Match letter {matchRound.target.letter}</span>
            </button>
            <div
              className="font-display text-7xl font-bold text-sticker"
              style={{ color: matchRound.target.color }}
            >
              {matchRound.target.letter}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5">
              {matchRound.choices.map((item) => (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() =>
                    item.letter === matchRound.target.letter
                      ? handleCorrect(`Yes! ${item.letter} is for ${item.word}!`)
                      : handleGentleMiss(item.letter)
                  }
                  className={`flex flex-col items-center gap-1 rounded-[28px] border-4 border-white bg-[#FFFDF9] p-4 shadow-lg transition-transform hover:scale-105 ${
                    shakeId === item.letter ? 'anim-soft-shake' : ''
                  }`}
                >
                  <CartoonArtwork artKey={item.artKey} size={96} />
                  <span className="font-display text-lg font-bold text-[#4A2B18]">{item.word}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* GAME 4: Count the Objects */}
        {activeGame === 'count-fruits' && (
          <>
            <h3 className="font-display text-2xl font-bold text-[#4A2B18]">
              How many fruits do you see?
            </h3>
            <div className="flex max-w-md flex-wrap items-center justify-center gap-3 rounded-3xl bg-[#F2FAFD] p-5">
              {Array.from({ length: countRound.target }).map((_, i) => (
                <CartoonArtwork key={i} artKey={countRound.artKey} size={64} />
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {countRound.choices.map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() =>
                    num === countRound.target
                      ? handleCorrect(`Wonderful counting! There are ${num}!`)
                      : handleGentleMiss(String(num))
                  }
                  className={`tactile-btn h-20 w-20 rounded-2xl bg-[#7EB83E] font-display text-4xl font-bold tabular-nums text-white ${
                    shakeId === String(num) ? 'anim-soft-shake' : ''
                  }`}
                >
                  {num}
                </button>
              ))}
            </div>
          </>
        )}

        {/* GAME 5: Identify the Animal */}
        {activeGame === 'identify-animal' && (
          <>
            <button
              type="button"
              onClick={() => {
                AudioManager.playAnimalSound(animalRound.target.soundType);
                window.setTimeout(
                  () => speakPrompt(`Which animal says ${animalRound.target.soundLabel}?`),
                  360
                );
              }}
              className="tactile-btn flex items-center gap-2 rounded-full bg-[#E69B1E] px-6 py-2.5 font-display text-xl font-bold text-white"
            >
              <Volume2 className="h-6 w-6" />
              <span>Who says {animalRound.target.soundLabel}?</span>
            </button>
            <div className="flex flex-wrap items-center justify-center gap-5">
              {animalRound.choices.map((animal) => (
                <button
                  key={animal.id}
                  type="button"
                  onClick={() =>
                    animal.id === animalRound.target.id
                      ? handleCorrect(`Yes! The ${animal.name} says ${animal.soundLabel}!`)
                      : handleGentleMiss(animal.id)
                  }
                  className={`flex flex-col items-center gap-2 rounded-[28px] border-4 border-white bg-[#FFFDF9] p-4 shadow-lg transition-transform hover:scale-105 ${
                    shakeId === animal.id ? 'anim-soft-shake' : ''
                  }`}
                >
                  <CartoonArtwork artKey={animal.artKey} size={96} />
                  <span className="font-display text-lg font-bold text-[#4A2B18]">{animal.name}</span>
                </button>
              ))}
            </div>
          </>
        )}

        {/* GAME 6: Colour Matching */}
        {activeGame === 'colour-match' && (
          <>
            <button
              type="button"
              onClick={() => speakPrompt(`Tap the ${colourRound.target.name} circle!`)}
              className="tactile-btn flex items-center gap-2 rounded-full bg-[#9B5DE5] px-6 py-2.5 font-display text-xl font-bold text-white"
            >
              <Volume2 className="h-6 w-6" />
              <span>Find the {colourRound.target.name} colour!</span>
            </button>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {colourRound.choices.map((col) => (
                <button
                  key={col.id}
                  type="button"
                  onClick={() =>
                    col.id === colourRound.target.id
                      ? handleCorrect(`Yay! That is ${col.name}!`)
                      : handleGentleMiss(col.id)
                  }
                  className={`flex h-28 w-28 items-center justify-center rounded-full border-4 border-white shadow-xl transition-transform hover:scale-110 ${
                    shakeId === col.id ? 'anim-soft-shake' : ''
                  }`}
                  style={{ backgroundColor: col.hex }}
                  aria-label={col.name}
                />
              ))}
            </div>
          </>
        )}

        {/* GAME 7: Shape Matching (tap-or-drag friendly!) */}
        {activeGame === 'shape-match' && (
          <>
            <h3 className="font-display text-2xl font-bold text-[#4A2B18]">
              Tap a shape, then tap its matching outline!
            </h3>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {shapeRoundItems.map((sh) => {
                const done = matchedShapes.includes(sh.id);
                return (
                  <button
                    key={sh.id}
                    type="button"
                    disabled={done}
                    draggable={!done}
                    onDragStart={() => setSelectedShape(sh.id)}
                    onClick={() => {
                      AudioManager.playPop();
                      setSelectedShape(sh.id);
                    }}
                    className={`rounded-3xl border-4 p-3 transition-transform ${
                      done
                        ? 'border-transparent opacity-30'
                        : selectedShape === sh.id
                        ? 'scale-110 border-[#4A2B18] bg-[#FFF8D6] shadow-lg'
                        : 'border-white bg-white shadow'
                    }`}
                  >
                    <CartoonArtwork artKey={sh.artKey} size={76} shapeColor={sh.color} />
                  </button>
                );
              })}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6">
              {shuffledShapeOutlines.map((sh) => {
                const done = matchedShapes.includes(sh.id);
                const tryMatch = () => {
                  if (!selectedShape) return;
                  if (selectedShape === sh.id) {
                    const next = [...matchedShapes, sh.id];
                    setMatchedShapes(next);
                    setSelectedShape(null);
                    AudioManager.playChime();
                    if (next.length === shapeRoundItems.length) {
                      handleCorrect('Awesome! All shapes matched!');
                    }
                  } else {
                    handleGentleMiss(sh.id);
                  }
                };
                return (
                  <button
                    key={`outline-${sh.id}`}
                    type="button"
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={tryMatch}
                    onClick={tryMatch}
                    className={`flex h-28 w-28 flex-col items-center justify-center rounded-3xl border-4 border-dashed transition-transform ${
                      done
                        ? 'border-[#7EB83E] bg-[#EEF8E2]'
                        : shakeId === sh.id
                        ? 'anim-soft-shake border-[#E82E3B] bg-[#FFFDF9]'
                        : 'border-[#6E4A32]/40 bg-[#F4F9FC] hover:scale-105'
                    }`}
                  >
                    {done ? (
                      <Check className="h-10 w-10 text-[#64B238]" />
                    ) : (
                      <div className="opacity-30 grayscale">
                        <CartoonArtwork artKey={sh.artKey} size={64} shapeColor="#4A2B18" />
                      </div>
                    )}
                    <span className="mt-1 text-xs font-extrabold text-[#6E4A32]">{sh.name}</span>
                  </button>
                );
              })}
            </div>
          </>
        )}

        {/* GAME 8: 2x2 Picture Puzzle */}
        {activeGame === 'puzzle-play' && (
          <>
            <div className="flex items-center gap-2">
              <Puzzle className="h-6 w-6 text-[#E84A7F]" />
              <h3 className="font-display text-2xl font-bold text-[#4A2B18]">
                Tap two pieces to swap and put the picture in order!
              </h3>
            </div>
            <div className="grid grid-cols-2 gap-3 rounded-3xl bg-[#F2FAFD] p-4">
              {puzzleOrder.map((pieceId, slotIdx) => {
                const bgPositions = ['0% 0%', '100% 0%', '0% 100%', '100% 100%'];
                const picked = pickedSlot === slotIdx;
                return (
                  <button
                    key={slotIdx}
                    type="button"
                    onClick={() => handlePuzzleTileClick(slotIdx)}
                    className={`relative h-32 w-32 overflow-hidden rounded-2xl border-4 shadow-md transition-transform ${
                      picked ? 'scale-105 border-[#E84A7F] ring-4 ring-[#FFE066]' : 'border-white hover:scale-[1.03]'
                    }`}
                    style={{
                      backgroundImage: 'url(/assets/aistudio/image_4e5fe180.png)',
                      backgroundSize: '200% 200%',
                      backgroundPosition: bgPositions[pieceId],
                    }}
                    aria-label={`Puzzle piece ${pieceId + 1}`}
                  >
                    <span className="absolute bottom-1 right-1 rounded-lg bg-white/90 px-2 py-0.5 font-display text-xs font-bold text-[#4A2B18]">
                      {pieceId + 1}
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={() => setPuzzleOrder([3, 1, 0, 2])}
              className="flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-sm font-bold text-[#6E4A32] shadow"
            >
              <RefreshCw className="h-4 w-4" />
              <span>Mix Pieces</span>
            </button>
          </>
        )}

        {wonRound && (
          <div className="anim-pop flex items-center gap-2 font-display text-2xl font-bold text-[#64B238]">
            <Star className="h-7 w-7 fill-[#FFC107] text-[#E69B00]" />
            <span>Yay! Star earned!</span>
          </div>
        )}
      </section>
    </div>
  );
};
