import React, { useEffect, useRef, useState } from 'react';
import { Lock, Mic, Play, RotateCcw, ShieldCheck, Square, Trash2, Volume2, X } from 'lucide-react';
import { ChildProgress, Language, ParentSettings } from '../types';
import { deleteVoiceClip, listVoiceClipKeys, saveVoiceClip } from '../services/realVoiceStore';
import { AudioManager } from '../services/audioManager';
import { RHYMES_DATA } from '../data/mediaData';

interface ParentSectionProps {
  open: boolean;
  settings: ParentSettings;
  progress: ChildProgress;
  onUpdateSettings: (next: ParentSettings) => void;
  onResetProgress: () => void;
  onClose: () => void;
}

const RECORD_TARGETS: { key: string; label: string }[] = [
  { key: 'welcome', label: 'Welcome Greeting' },
  { key: 'letter-A', label: 'A for Apple' },
  { key: 'letter-B', label: 'B for Ball' },
  { key: 'letter-C', label: 'C for Cat' },
  ...RHYMES_DATA.slice(0, 5).map((r) => ({ key: `rhyme-${r.id}`, label: `Rhyme: ${r.title}` })),
];

export const ParentSection: React.FC<ParentSectionProps> = ({
  open,
  settings,
  progress,
  onUpdateSettings,
  onResetProgress,
  onClose,
}) => {
  const [unlocked, setUnlocked] = useState(false);
  const [answer, setAnswer] = useState('');
  const [gateError, setGateError] = useState(false);
  const [selectedClipKey, setSelectedClipKey] = useState('welcome');
  const [recordedKeys, setRecordedKeys] = useState<string[]>([]);
  const [isRecording, setIsRecording] = useState(false);
  const [micStatus, setMicStatus] = useState<string | null>(null);
  const recorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  useEffect(() => {
    if (open && unlocked) {
      listVoiceClipKeys().then(setRecordedKeys);
    }
  }, [open, unlocked]);

  const stopRecording = () => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    setIsRecording(false);
  };

  const startRecording = async () => {
    setMicStatus(null);
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      setMicStatus('Microphone recording is not supported in this browser.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) chunksRef.current.push(ev.data);
      };
      recorder.onstop = async () => {
        stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const ok = await saveVoiceClip(selectedClipKey, blob);
        if (ok) {
          const updated = await listVoiceClipKeys();
          setRecordedKeys(updated);
          setMicStatus('Saved! Your real voice will now play automatically.');
        } else {
          setMicStatus('Could not save clip on this device.');
        }
      };
      recorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
      setMicStatus('Recording your real voice… tap Stop when done.');
    } catch {
      setMicStatus('Please allow microphone access to record your voice.');
    }
  };

  if (!open) return null;

  const handleClose = () => {
    stopRecording();
    setUnlocked(false);
    setAnswer('');
    setGateError(false);
    setMicStatus(null);
    onClose();
  };

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() === '11') {
      setUnlocked(true);
      setGateError(false);
    } else {
      setGateError(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#14224A]/55 p-4 backdrop-blur-xs">
      <div className="sticker-card relative flex max-h-[92vh] w-full max-w-xl flex-col gap-5 overflow-y-auto rounded-[34px] bg-[#FFFDF9] p-6 md:p-8">
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F6FA] text-[#4A2B18] hover:bg-[#E6EEF5]"
          aria-label="Close parent settings"
        >
          <X className="h-5 w-5" />
        </button>

        {!unlocked ? (
          <form onSubmit={handleUnlock} className="flex flex-col items-center gap-4 py-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#E6F4FF] text-[#1995EC]">
              <Lock className="h-8 w-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#4A2B18]">Grown-Ups Only</h2>
            <p className="max-w-sm text-sm font-bold text-[#6E4A32]">
              Please answer this quick question to open Parent Settings:
            </p>
            <p className="font-display text-3xl font-bold text-[#1995EC]">7 + 4 = ?</p>
            <input
              type="number"
              inputMode="numeric"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Enter answer"
              className="w-36 rounded-2xl border-3 border-[#CFE4F2] bg-white px-4 py-2 text-center font-display text-2xl font-bold text-[#4A2B18] focus:border-[#1995EC] focus:outline-none"
            />
            {gateError && (
              <p className="text-sm font-bold text-[#E82E3B]">Not quite — try 7 + 4 again.</p>
            )}
            <button
              type="submit"
              className="tactile-btn rounded-full bg-[#1995EC] px-8 py-2.5 font-display text-lg font-bold text-white"
            >
              Open Settings
            </button>
          </form>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-7 w-7 text-[#64B238]" />
              <h2 className="font-display text-2xl font-bold text-[#4A2B18]">Parent Controls &amp; Progress</h2>
            </div>

            {/* Progress Summary */}
            <div className="grid grid-cols-2 gap-3 rounded-3xl bg-[#F4F9FC] p-4 sm:grid-cols-4">
              <div className="text-center">
                <p className="font-display text-2xl font-bold tabular-nums text-[#E82E3B]">{progress.lettersLearned.length}/26</p>
                <p className="text-xs font-bold text-[#6E4A32]">Letters</p>
              </div>
              <div className="text-center">
                <p className="font-display text-2xl font-bold tabular-nums text-[#1995EC]">{progress.numbersLearned.length}</p>
                <p className="text-xs font-bold text-[#6E4A32]">Numbers</p>
              </div>
              <div className="text-center">
                <p className="font-display text-2xl font-bold tabular-nums text-[#F27B35]">{progress.gamesWon}</p>
                <p className="text-xs font-bold text-[#6E4A32]">Game Wins</p>
              </div>
              <div className="text-center">
                <p className="font-display text-2xl font-bold tabular-nums text-[#7EB83E]">{progress.stars}</p>
                <p className="text-xs font-bold text-[#6E4A32]">Stars</p>
              </div>
            </div>

            {/* Language */}
            <div className="flex flex-col gap-2">
              <span className="text-sm font-extrabold text-[#4A2B18]">App Language (English ABC &amp; 1–1000 always included)</span>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    ['en', 'English'],
                    ['hi', 'हिन्दी (Hindi)'],
                    ['mr', 'मराठी (Marathi)'],
                  ] as [Language, string][]
                ).map(([code, label]) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, language: code })}
                    className={`rounded-2xl px-4 py-2 font-display text-sm font-bold ${
                      settings.language === code
                        ? 'bg-[#1995EC] text-white'
                        : 'bg-[#F0F4F8] text-[#4A2B18]'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Narrator Voice & Volume */}
            <div className="flex flex-col gap-3 rounded-3xl border-2 border-[#EFECE6] p-4">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-sm font-extrabold text-[#4A2B18]">
                  <Volume2 className="h-4 w-4" />
                  Narrator Voice
                </span>
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, voiceGender: 'female' })}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold ${
                      settings.voiceGender === 'female' ? 'bg-[#E84A7F] text-white' : 'bg-[#F0F4F8] text-[#4A2B18]'
                    }`}
                  >
                    Friendly Female
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, voiceGender: 'male' })}
                    className={`rounded-xl px-3.5 py-1.5 text-xs font-extrabold ${
                      settings.voiceGender === 'male' ? 'bg-[#1995EC] text-white' : 'bg-[#F0F4F8] text-[#4A2B18]'
                    }`}
                  >
                    Warm Male
                  </button>
                </div>
              </div>

              <label className="flex items-center justify-between gap-4 text-sm font-bold text-[#6E4A32]">
                <span>Voice Volume</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={settings.voiceVolume}
                  onChange={(e) => onUpdateSettings({ ...settings, voiceVolume: Number(e.target.value) })}
                  className="w-40 accent-[#1995EC]"
                />
              </label>

              <label className="flex items-center justify-between gap-4 text-sm font-bold text-[#6E4A32]">
                <span>Music &amp; Lullaby Volume</span>
                <input
                  type="range"
                  min={0}
                  max={1}
                  step={0.05}
                  value={settings.musicVolume}
                  onChange={(e) => onUpdateSettings({ ...settings, musicVolume: Number(e.target.value) })}
                  className="w-40 accent-[#E84A7F]"
                />
              </label>
            </div>

            {/* Record Your Own Real Voice Studio (100% Offline) */}
            <div className="flex flex-col gap-3 rounded-3xl border-2 border-[#CFE4F2] bg-[#F4FAFF] p-4">
              <div className="flex items-center gap-2">
                <Mic className="h-5 w-5 text-[#1995EC]" />
                <span className="text-sm font-extrabold text-[#4A2B18]">
                  Record Your Real Voice (Offline)
                </span>
              </div>
              <p className="text-xs font-bold text-[#6E4A32]">
                Record yourself singing rhymes or saying greetings — your real voice plays automatically instead of device speech!
              </p>

              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <select
                  value={selectedClipKey}
                  onChange={(e) => {
                    stopRecording();
                    setSelectedClipKey(e.target.value);
                    setMicStatus(null);
                  }}
                  className="flex-1 rounded-2xl border-2 border-[#CFE4F2] bg-white px-3 py-2 text-sm font-bold text-[#4A2B18]"
                >
                  {RECORD_TARGETS.map((target) => (
                    <option key={target.key} value={target.key}>
                      {target.label} {recordedKeys.includes(target.key) ? '(Recorded)' : ''}
                    </option>
                  ))}
                </select>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => (isRecording ? stopRecording() : startRecording())}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-extrabold text-white shadow ${
                      isRecording ? 'bg-[#E82E3B]' : 'bg-[#1995EC]'
                    }`}
                  >
                    {isRecording ? <Square className="h-3.5 w-3.5 fill-white" /> : <Mic className="h-3.5 w-3.5" />}
                    <span>{isRecording ? 'Stop' : 'Record'}</span>
                  </button>

                  {recordedKeys.includes(selectedClipKey) && (
                    <>
                      <button
                        type="button"
                        onClick={() => AudioManager.tryPlayRealRecording(selectedClipKey)}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#7EB83E] text-white shadow"
                        aria-label="Play recorded voice"
                      >
                        <Play className="h-4 w-4 fill-white" />
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          await deleteVoiceClip(selectedClipKey);
                          setRecordedKeys(await listVoiceClipKeys());
                          setMicStatus('Recording removed.');
                        }}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#E82E3B] shadow"
                        aria-label="Delete recorded voice"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </>
                  )}
                </div>
              </div>

              {micStatus && (
                <p className="text-xs font-extrabold text-[#1995EC]">{micStatus}</p>
              )}
            </div>

            {/* Screen Time & Bedtime Default */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-extrabold text-[#4A2B18]">Screen-Time Reminder</span>
                <select
                  value={settings.screenTimeMinutes}
                  onChange={(e) => onUpdateSettings({ ...settings, screenTimeMinutes: Number(e.target.value) })}
                  className="rounded-2xl border-2 border-[#E2E8F0] bg-white px-3 py-2 text-sm font-bold text-[#4A2B18]"
                >
                  <option value={0}>Unlimited</option>
                  <option value={10}>10 minutes</option>
                  <option value={20}>20 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={45}>45 minutes</option>
                </select>
              </div>
              <div className="flex flex-col gap-1.5">
                <span className="text-sm font-extrabold text-[#4A2B18]">Default Bedtime Timer</span>
                <select
                  value={settings.defaultBedtimeMinutes}
                  onChange={(e) => onUpdateSettings({ ...settings, defaultBedtimeMinutes: Number(e.target.value) })}
                  className="rounded-2xl border-2 border-[#E2E8F0] bg-white px-3 py-2 text-sm font-bold text-[#4A2B18]"
                >
                  <option value={5}>5 minutes</option>
                  <option value={10}>10 minutes</option>
                  <option value={15}>15 minutes</option>
                  <option value={30}>30 minutes</option>
                  <option value={60}>60 minutes</option>
                </select>
              </div>
            </div>

            {/* Offline Privacy Note */}
            <div className="flex flex-col gap-2 rounded-2xl bg-[#EEF8E2] p-3.5 text-xs font-bold text-[#3D6B22]">
              <p>Safe &amp; Offline-Ready: Progress is stored only on this device. No ads, no chats, no external links, and no personal child data collected.</p>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={settings.offlinePackEnabled}
                  onChange={(e) => onUpdateSettings({ ...settings, offlinePackEnabled: e.target.checked })}
                  className="accent-[#64B238]"
                />
                <span>Use built-in offline audio &amp; voice synthesis</span>
              </label>
            </div>

            <button
              type="button"
              onClick={() => {
                onResetProgress();
              }}
              className="flex items-center justify-center gap-2 self-start rounded-full border-2 border-[#E82E3B]/40 px-4 py-2 text-sm font-bold text-[#E82E3B] hover:bg-[#FFEBEF]"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Reset Learning Progress</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
