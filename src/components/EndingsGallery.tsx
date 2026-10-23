import React from 'react';
import { sound } from '../utils/audio';

interface EndingsGalleryProps {
  unlockedEndings: string[];
  onBack: () => void;
  onPlayBranch: (nodeId: string) => void;
  onViewCredits?: (ending: 'ENDING_1' | 'ENDING_2' | 'ENDING_3') => void;
}

export const EndingsGallery: React.FC<EndingsGalleryProps> = ({
  unlockedEndings,
  onBack,
  onPlayBranch,
  onViewCredits,
}) => {
  const endings = [
    {
      id: 'ENDING_1',
      number: '1 / 3',
      title: 'The Power of Forgiveness',
      subtitle: 'The True & Virtuous Ending',
      desc: 'Chichi chose compassion and understanding over revenge, breaking the cycle of fear and academic trauma. Aliere was rescued from the Land of Memorias, and both returned safely to Balot High School.',
      verdict: 'VICTORY · BONDS RESTORED',
      color: 'border-emerald-500 bg-emerald-950/40 text-emerald-300',
      startNodeId: 'intro_chichi',
    },
    {
      id: 'ENDING_2',
      number: '2 / 3',
      title: 'The Forgotten Plea',
      subtitle: 'The Tragic Discarded Relic',
      desc: 'Chichi decided the plea was not her responsibility and threw the gem away. With the portal sealed forever, Aliere was swallowed by the Basilisk in the dark abyss of her own nightmares.',
      verdict: 'TRAGEDY · LOST FOREVER',
      color: 'border-cyan-500 bg-slate-900/40 text-cyan-300',
      startNodeId: 'mysterious_gem',
    },
    {
      id: 'ENDING_3',
      number: '3 / 3',
      title: 'The Fallen Hero',
      subtitle: 'The Tragic Sacrifice in the Void',
      desc: 'Chichi courageously entered the portal but was overwhelmed by Vecna’s psychic illusions. She collapsed and passed away inside Memorias whispering Aliere’s name, leaving her student trapped forever.',
      verdict: 'TRAGEDY · MARTYRDOM',
      color: 'border-red-500 bg-red-950/40 text-red-300',
      startNodeId: 'encounter_vecna',
    },
  ];

  return (
    <div className="relative w-full min-h-screen bg-black text-slate-100 flex flex-col p-4 md:p-8 overflow-y-auto">
      <div className="fixed inset-0 scanlines opacity-20 pointer-events-none" />

      {/* Header */}
      <div className="max-w-4xl w-full mx-auto flex items-center justify-between pb-4 border-b border-slate-800 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              sound.playSelect();
              onBack();
            }}
            type="button"
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 font-pixel text-xs border border-slate-600 transition-colors cursor-pointer flex items-center gap-1.5"
          >
            <span>◀</span>
            <span>BACK</span>
          </button>
          <h2 className="font-pixel text-sm md:text-lg text-yellow-300 gold-glow tracking-wider">
            TIMELINE ARCHIVE & ENDINGS
          </h2>
        </div>

        <div className="text-xs font-pixel text-emerald-400">
          {unlockedEndings.length} / 3 DISCOVERED
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl w-full mx-auto mt-6 z-10 flex flex-col gap-4">
        {endings.map((ending) => {
          const isUnlocked = unlockedEndings.includes(ending.id);
          return (
            <div
              key={ending.id}
              className={`p-6 rounded-xl border-2 transition-all relative ${
                isUnlocked
                  ? ending.color
                  : 'border-slate-800 bg-slate-950/80 text-slate-500'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <span className="font-pixel text-xs text-amber-400">
                    ENDING {ending.number}
                  </span>
                  <span className="text-slate-400 text-xs font-sans">
                    {ending.subtitle}
                  </span>
                </div>
                <div className="font-pixel text-[10px] tracking-widest uppercase">
                  {isUnlocked ? ending.verdict : 'LOCKED ???'}
                </div>
              </div>

              <div className="mt-3">
                <h3 className="font-pixel text-base md:text-lg text-white">
                  {isUnlocked ? ending.title : 'Unexplored Timeline'}
                </h3>
                <p className="mt-2 text-sm text-slate-300 font-sans leading-relaxed">
                  {isUnlocked
                    ? ending.desc
                    : 'This timeline remains shrouded in the mists of the Land of Memorias. Make different choices during key story moments to discover this outcome.'}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-end gap-2.5">
                {isUnlocked && onViewCredits && (
                  <button
                    onClick={() => {
                      sound.playSelect();
                      onViewCredits(ending.id as 'ENDING_1' | 'ENDING_2' | 'ENDING_3');
                    }}
                    type="button"
                    className="px-3.5 py-1.5 rounded-lg bg-amber-600/90 hover:bg-amber-500 text-white font-pixel text-xs tracking-wider border border-amber-300 cursor-pointer shadow-sm active:scale-95 transition-all flex items-center gap-1.5"
                  >
                    <span>🎬</span>
                    <span>CREDITS</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    sound.playSelect();
                    onPlayBranch(ending.startNodeId);
                  }}
                  type="button"
                  className="px-4 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-pixel text-xs tracking-wider border border-emerald-400 cursor-pointer shadow-sm active:scale-95 transition-all"
                >
                  {isUnlocked ? 'REPLAY THIS PATH ▶' : 'EXPLORE PATHWAY ▶'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
