import React, { useEffect, useState } from 'react';
import { Moon, Pause, Play, SunDim, Timer } from 'lucide-react';
import { LULLABY_TRACKS } from '../data/mediaData';
import { Language, LullabyTrack } from '../types';
import { AudioManager } from '../services/audioManager';
import { CartoonArtwork, MascotCat } from './CartoonArtwork';

interface BedtimeModuleProps {
  lang: Language;
  defaultMinutes: number;
  dimMode: boolean;
  onToggleDimMode: () => void;
}

const TIMER_OPTIONS = [5, 10, 15, 30, 60];

export const BedtimeModule: React.FC<BedtimeModuleProps> = ({
  lang,
  defaultMinutes,
  dimMode,
  onToggleDimMode,
}) => {
  const [selectedTrack, setSelectedTrack] = useState<LullabyTrack>(LULLABY_TRACKS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedMinutes, setSelectedMinutes] = useState<number>(defaultMinutes || 15);
  const [secondsLeft, setSecondsLeft] = useState<number>((defaultMinutes || 15) * 60);

  useEffect(() => {
    return () => {
      AudioManager.stopMusic();
      AudioManager.setFadeMultiplier(1);
    };
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          AudioManager.stopMusic();
          setIsPlaying(false);
          return 0;
        }
        // Smooth gentle fade-out during the final 30 seconds
        if (prev <= 30) {
          AudioManager.setFadeMultiplier(prev / 30);
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isPlaying]);

  const handleTogglePlay = (track: LullabyTrack) => {
    if (isPlaying && selectedTrack.id === track.id) {
      AudioManager.stopMusic();
      setIsPlaying(false);
      return;
    }
    setSelectedTrack(track);
    if (secondsLeft <= 0) setSecondsLeft(selectedMinutes * 60);
    AudioManager.startLullaby(track);
    setIsPlaying(true);
  };

  const chooseTimer = (mins: number) => {
    setSelectedMinutes(mins);
    setSecondsLeft(mins * 60);
    AudioManager.setFadeMultiplier(1);
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 pb-16 pt-2 md:px-6">
      {/* Gentle starry night hero stage */}
      <section className="relative flex flex-col items-center overflow-hidden rounded-[36px] border-2 border-white/20 bg-[#122046]/80 p-6 text-center text-white shadow-2xl md:p-10">
        {/* Decorative calm twinkling stars */}
        {[
          ['10%', '18%', 10],
          ['24%', '12%', 6],
          ['76%', '14%', 12],
          ['88%', '28%', 8],
          ['16%', '65%', 7],
          ['84%', '70%', 10],
        ].map(([left, top, size], i) => (
          <span
            key={i}
            className="anim-twinkle pointer-events-none absolute rounded-full bg-[#FFF2B2]"
            style={{
              left: String(left),
              top: String(top),
              width: Number(size),
              height: Number(size),
              animationDelay: `${i * 0.6}s`,
            }}
          />
        ))}

        <div className="flex items-center justify-center gap-6">
          <div className="anim-float">
            <CartoonArtwork artKey="moon" size={110} sleeping />
          </div>
          <div className="anim-sleep">
            <MascotCat size={120} sleeping />
          </div>
        </div>

        <h2 className="mt-2 font-display text-3xl font-bold text-[#FFF4C2] md:text-4xl">
          {lang === 'hi'
            ? 'शुभ रात्रि, मीठी नींद'
            : lang === 'mr'
            ? 'शुभ रात्री, गोड झोप'
            : 'Sweet Dreams Lullabies'}
        </h2>
        <p className="mt-1 text-base font-semibold text-white/75">
          {selectedTrack.title} · {selectedTrack.subtitle}
        </p>

        {/* Sleep Timer Readout & Play button */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => handleTogglePlay(selectedTrack)}
            className="flex items-center gap-2.5 rounded-full border-2 border-[#FFF2B2]/60 bg-[#3B5998] px-8 py-3 font-display text-lg font-bold text-[#FFF8D6] shadow-lg transition-transform hover:scale-105 active:scale-95"
          >
            {isPlaying ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            <span>{isPlaying ? 'Pause Lullaby' : 'Play Lullaby'}</span>
          </button>

          <button
            type="button"
            onClick={onToggleDimMode}
            className={`flex items-center gap-2 rounded-full border-2 px-5 py-3 font-display text-sm font-bold transition-colors ${
              dimMode
                ? 'border-[#FFE066] bg-[#FFE066]/20 text-[#FFE066]'
                : 'border-white/25 bg-white/10 text-white/85'
            }`}
          >
            <SunDim className="h-5 w-5" />
            <span>{dimMode ? 'Dimmed' : 'Dim Screen'}</span>
          </button>
        </div>

        {/* Sleep Timer Selection */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 text-sm font-bold text-[#FFF2B2]">
            <Timer className="h-4 w-4" />
            <span className="tabular-nums">Sleep Timer: {mm}:{ss}</span>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            {TIMER_OPTIONS.map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => chooseTimer(m)}
                className={`rounded-full px-4 py-1.5 font-display text-sm font-bold tabular-nums transition-colors ${
                  selectedMinutes === m
                    ? 'bg-[#FFE58F] text-[#1A2B55]'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {m} min
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lullaby Tracks List */}
      <section className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {LULLABY_TRACKS.map((track) => {
          const active = selectedTrack.id === track.id;
          return (
            <button
              key={track.id}
              type="button"
              onClick={() => handleTogglePlay(track)}
              className={`flex items-center gap-4 rounded-[26px] border-2 p-4 text-left transition-transform hover:scale-[1.02] ${
                active
                  ? 'border-[#FFE58F] bg-[#213A73] text-white'
                  : 'border-white/15 bg-[#162958]/80 text-white/90'
              }`}
            >
              <div
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: `${track.accent}33`, color: track.accent }}
              >
                {isPlaying && active ? <Pause className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </div>
              <div className="min-w-0">
                <h3 className="truncate font-display text-lg font-bold">
                  {lang === 'hi' ? track.hiTitle : lang === 'mr' ? track.mrTitle : track.title}
                </h3>
                <p className="truncate text-xs font-semibold text-white/65">{track.subtitle}</p>
              </div>
            </button>
          );
        })}
      </section>
    </div>
  );
};
