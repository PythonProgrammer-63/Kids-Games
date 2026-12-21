import React from 'react';
import { Award, Smile, Star, X } from 'lucide-react';
import { ChildProgress } from '../types';
import { CartoonArtwork } from './CartoonArtwork';

interface RewardsModalProps {
  open: boolean;
  progress: ChildProgress;
  onClose: () => void;
}

const BADGE_MILESTONES = [
  { id: 'abc-starter', title: 'ABC Friend', desc: 'Learn 5 letters', art: 'apple', check: (p: ChildProgress) => p.lettersLearned.length >= 5 },
  { id: 'abc-star', title: 'Alphabet Star', desc: 'Learn 15 letters', art: 'star', check: (p: ChildProgress) => p.lettersLearned.length >= 15 },
  { id: 'num-counter', title: 'Little Counter', desc: 'Explore 5 numbers', art: 'ball', check: (p: ChildProgress) => p.numbersLearned.length >= 5 },
  { id: 'game-pal', title: 'Game Buddy', desc: 'Win 3 mini-games', art: 'kite', check: (p: ChildProgress) => p.gamesWon >= 3 },
  { id: 'singer', title: 'Song Bird', desc: 'Play 2 rhymes', art: 'parrot', check: (p: ChildProgress) => p.rhymesPlayed.length >= 2 },
  { id: 'reader', title: 'Story Lover', desc: 'Finish a story', art: 'book', check: (p: ChildProgress) => p.storiesRead.length >= 1 },
];

export const RewardsModal: React.FC<RewardsModalProps> = ({ open, progress, onClose }) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#14224A]/50 p-4 backdrop-blur-xs">
      <div className="sticker-card relative flex max-h-[90vh] w-full max-w-2xl flex-col gap-5 overflow-y-auto rounded-[36px] bg-[#FFFDF9] p-6 md:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-5 top-5 flex h-11 w-11 items-center justify-center rounded-full bg-[#F2F6FA] text-[#4A2B18] hover:bg-[#E6EEF5]"
          aria-label="Close rewards"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-[#4A2B18]">My Sticker Book</h2>
          <p className="mt-1 text-base font-bold text-[#6E4A32]">
            Every step you learn earns shiny smiles and stars!
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="flex flex-col items-center rounded-3xl bg-[#FFF6D6] p-4">
            <Star className="h-8 w-8 fill-[#FFC107] text-[#E69B00]" />
            <span className="mt-1 font-display text-3xl font-bold tabular-nums text-[#4A2B18]">{progress.stars}</span>
            <span className="text-xs font-extrabold text-[#6E4A32]">Stars</span>
          </div>
          <div className="flex flex-col items-center rounded-3xl bg-[#FFEAF2] p-4">
            <Smile className="h-8 w-8 text-[#E84A7F]" />
            <span className="mt-1 font-display text-3xl font-bold tabular-nums text-[#4A2B18]">{progress.smiles}</span>
            <span className="text-xs font-extrabold text-[#6E4A32]">Smiles</span>
          </div>
          <div className="flex flex-col items-center rounded-3xl bg-[#E6F4FF] p-4">
            <Award className="h-8 w-8 text-[#1995EC]" />
            <span className="mt-1 font-display text-3xl font-bold tabular-nums text-[#4A2B18]">{progress.lettersLearned.length}</span>
            <span className="text-xs font-extrabold text-[#6E4A32]">Letters</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {BADGE_MILESTONES.map((badge) => {
            const unlocked = badge.check(progress);
            return (
              <div
                key={badge.id}
                className={`flex flex-col items-center rounded-3xl border-3 p-4 text-center ${
                  unlocked
                    ? 'border-[#FFE066] bg-[#FFFDF0] shadow-md'
                    : 'border-[#E6E0D8] bg-[#F7F5F2] opacity-55 grayscale'
                }`}
              >
                <CartoonArtwork artKey={badge.art} size={62} />
                <span className="mt-1 font-display text-base font-bold text-[#4A2B18]">{badge.title}</span>
                <span className="text-xs font-bold text-[#6E4A32]">{unlocked ? 'Unlocked!' : badge.desc}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
