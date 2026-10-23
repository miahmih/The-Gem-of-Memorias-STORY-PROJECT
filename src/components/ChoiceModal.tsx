import React, { useState, useEffect } from 'react';
import { ChoiceOption } from '../types/game';
import { sound } from '../utils/audio';

interface ChoiceModalProps {
  choices: ChoiceOption[];
  onSelectChoice: (choice: ChoiceOption) => void;
}

export const ChoiceModal: React.FC<ChoiceModalProps> = ({
  choices,
  onSelectChoice,
}) => {
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isExiting, setIsExiting] = useState(false);

  // ALWAYS reset selection & exit state when choices change
  useEffect(() => {
    setSelectedIdx(null);
    setIsExiting(false);
  }, [choices]);

  const handleClick = (choice: ChoiceOption, idx: number) => {
    if (isExiting) return;
    setSelectedIdx(idx);
    setIsExiting(true);
    sound.playSelect();

    // Disappear after swift click feedback (160ms)
    setTimeout(() => {
      onSelectChoice(choice);
    }, 160);
  };

  // Keyboard shortcut support (1, 2, 3, 4)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (isExiting) return;
      const keyNum = parseInt(e.key, 10);
      if (!isNaN(keyNum) && keyNum >= 1 && keyNum <= choices.length) {
        e.preventDefault();
        handleClick(choices[keyNum - 1], keyNum - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [choices, isExiting]);

  const getChoiceBoxStyle = (choice: ChoiceOption, isSelected: boolean) => {
    if (isSelected) {
      return 'bg-white text-slate-900 border-yellow-400 scale-[0.98] shadow-[0_0_25px_rgba(250,204,21,0.9)]';
    }

    if (choice.variant === 'crimson') {
      return 'bg-red-950/95 text-red-100 border-red-500 hover:bg-red-900 hover:border-red-400 shadow-[0_0_15px_rgba(239,68,68,0.3)]';
    }
    if (choice.variant === 'gold') {
      return 'bg-amber-950/95 text-amber-100 border-amber-500 hover:bg-amber-900 hover:border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.3)]';
    }
    if (choice.variant === 'emerald') {
      return 'bg-emerald-950/95 text-emerald-100 border-emerald-500 hover:bg-emerald-900 hover:border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.3)]';
    }
    return 'bg-slate-900/95 text-slate-100 border-cyan-500 hover:bg-slate-800 hover:border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.3)]';
  };

  return (
    <div 
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs transition-opacity duration-150 ${
        isExiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div 
        className={`w-full max-w-xl flex flex-col items-center transform transition-all duration-150 ${
          isExiting ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
      >
        {/* Choice Header Badge */}
        <div className="font-pixel text-xs md:text-sm text-yellow-400 gold-glow tracking-widest mb-3 bg-black/90 px-4 py-1.5 rounded-full border border-yellow-500/60 flex items-center gap-2 shadow-lg">
          <span>⚔️</span>
          <span>DECISION REQUIRED</span>
          <span>⚔️</span>
        </div>

        {/* Choice Options List */}
        <div className="w-full flex flex-col gap-3">
          {choices.map((choice, index) => {
            const isSelected = selectedIdx === index;
            return (
              <button
                key={index}
                onClick={() => handleClick(choice, index)}
                type="button"
                className={`w-full text-left p-4 md:p-5 rounded-xl border-2 transition-all duration-150 relative group cursor-pointer ${getChoiceBoxStyle(
                  choice,
                  isSelected
                )}`}
              >
                {/* Index marker */}
                <div className="flex items-start gap-3">
                  <div className="font-pixel text-xs px-2.5 py-1 rounded bg-black/60 border border-white/20 shrink-0 mt-0.5 text-yellow-300">
                    {index + 1}
                  </div>

                  <div className="flex-1">
                    {choice.badge && (
                      <div className="text-[10px] font-pixel uppercase tracking-wider text-amber-300/90 mb-1">
                        {choice.badge}
                      </div>
                    )}
                    <div className="font-sans font-medium text-base md:text-lg leading-snug">
                      {choice.text}
                    </div>
                  </div>

                  <div className="font-pixel text-xs opacity-0 group-hover:opacity-100 transition-opacity text-emerald-400 shrink-0 self-center">
                    SELECT ▶
                  </div>
                </div>

                {/* Scanline texture */}
                <div className="absolute inset-0 scanlines opacity-20 pointer-events-none rounded-xl" />
              </button>
            );
          })}
        </div>

        {/* Helper prompt below choices */}
        <div className="mt-3 text-[11px] font-pixel text-slate-400 text-center">
          [Click an option or press number 1 - {choices.length} on keyboard]
        </div>
      </div>
    </div>
  );
};
