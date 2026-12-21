import React from 'react';
import { Star } from 'lucide-react';

interface CelebrationProps {
  message: string | null;
}

const CONFETTI_COLORS = ['#E82E3B', '#1995EC', '#FFE047', '#7EB83E', '#F27B35', '#9B5DE5', '#EC649D'];

export const CelebrationOverlay: React.FC<CelebrationProps> = ({ message }) => {
  if (!message) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-start pt-20 overflow-hidden">
      <div className="relative w-full max-w-lg h-32">
        {Array.from({ length: 14 }).map((_, i) => (
          <span
            key={i}
            className="anim-confetti absolute top-0 rounded-full"
            style={{
              left: `${8 + i * 6.4}%`,
              width: i % 2 === 0 ? 14 : 10,
              height: i % 2 === 0 ? 14 : 10,
              backgroundColor: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
              animationDelay: `${(i % 5) * 90}ms`,
            }}
          />
        ))}
      </div>
      <div className="anim-pop -mt-20 flex items-center gap-3 rounded-3xl border-4 border-white bg-[#FFF8D6] px-7 py-3.5 shadow-xl">
        <Star className="h-8 w-8 fill-[#FFC107] text-[#E69B00]" />
        <span className="font-display text-2xl font-bold text-[#4A2B18]">{message}</span>
        <Star className="h-8 w-8 fill-[#FFC107] text-[#E69B00]" />
      </div>
    </div>
  );
};
