import React, { useState, useEffect, useRef } from 'react';
import { sound } from '../utils/audio';

interface EndCreditsModalProps {
  endingType: 'ENDING_1' | 'ENDING_2' | 'ENDING_3';
  onProceedHome: () => void;
  onPlayAgain: () => void;
  onOpenArchive: () => void;
}

export const EndCreditsModal: React.FC<EndCreditsModalProps> = ({
  endingType,
  onProceedHome,
  onPlayAgain,
  onOpenArchive,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [hasScrolledToEnd, setHasScrolledToEnd] = useState(false);
  const [isAutoScrolling, setIsAutoScrolling] = useState(true);

  // Auto-scroll loop
  useEffect(() => {
    if (!isAutoScrolling) return;
    const container = scrollContainerRef.current;
    if (!container) return;

    const interval = setInterval(() => {
      if (!container) return;
      if (container.scrollTop + container.clientHeight >= container.scrollHeight - 10) {
        setHasScrolledToEnd(true);
        setIsAutoScrolling(false);
      } else {
        container.scrollTop += 1.2;
      }
    }, 28);

    return () => clearInterval(interval);
  }, [isAutoScrolling]);

  // Handle manual scroll detection
  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    if (container.scrollTop + container.clientHeight >= container.scrollHeight - 15) {
      setHasScrolledToEnd(true);
    }
  };

  const getEndingMeta = () => {
    switch (endingType) {
      case 'ENDING_1':
        return {
          number: 'ENDING 1 / 3',
          title: 'THE POWER OF FORGIVENESS',
          subtitle: 'The True & Virtuous Rescue',
          color: 'text-emerald-300',
          borderColor: 'border-emerald-500/80',
          badgeBg: 'bg-emerald-950/80 border-emerald-400 text-emerald-300',
          glow: 'emerald-glow',
          quote: '“True courage is not only about defeating monsters, but understanding the pain behind them.”',
        };
      case 'ENDING_2':
        return {
          number: 'ENDING 2 / 3',
          title: 'THE FORGOTTEN PLEA',
          subtitle: 'The Tragic Discarded Relic',
          color: 'text-cyan-300',
          borderColor: 'border-cyan-500/80',
          badgeBg: 'bg-slate-900 border-cyan-400 text-cyan-300',
          glow: 'cyan-glow',
          quote: '“Some calls for help come only once in a lifetime. When discarded, the silence echoes forever.”',
        };
      case 'ENDING_3':
        return {
          number: 'ENDING 3 / 3',
          title: 'THE FALLEN HERO',
          subtitle: 'The Tragic Sacrifice in Memorias',
          color: 'text-red-300',
          borderColor: 'border-red-500/80',
          badgeBg: 'bg-red-950/80 border-red-400 text-red-300',
          glow: 'crimson-glow',
          quote: '“Even in the deepest abyss, a teacher’s love remains an unquenched ember against the dark.”',
        };
    }
  };

  const meta = getEndingMeta();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-md select-none animate-in fade-in duration-500">
      <div className="absolute inset-0 scanlines opacity-30 pointer-events-none" />

      {/* Main Credits Card Frame */}
      <div className={`relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-2xl bg-slate-950/95 border-2 ${meta.borderColor} shadow-[0_0_50px_rgba(0,0,0,0.95)] overflow-hidden`}>
        
        {/* Top Header Bar */}
        <div className="px-6 py-4 border-b border-slate-800/80 flex items-center justify-between bg-black/60 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎬</span>
            <span className="font-pixel text-xs sm:text-sm text-yellow-300 tracking-wider">
              END CREDITS
            </span>
          </div>

          <div className={`px-2.5 py-1 rounded text-[10px] font-pixel border ${meta.badgeBg}`}>
            {meta.number}
          </div>
        </div>

        {/* Scrollable Credits Body */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-6 py-8 flex flex-col items-center text-center space-y-10 scrollbar-thin scrollbar-thumb-emerald-600/40"
        >
          {/* Ending Title Banner */}
          <div className="flex flex-col items-center space-y-2 pt-2">
            <div className="text-[11px] font-silkscreen uppercase tracking-[0.25em] text-slate-400">
              {meta.subtitle}
            </div>
            <h2 className={`font-pixel text-lg sm:text-2xl ${meta.color} tracking-wider leading-relaxed ${meta.glow}`}>
              {meta.title}
            </h2>
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-400/70 to-transparent mt-2" />
            <p className="italic text-xs sm:text-sm text-slate-300 max-w-md pt-2 font-serif leading-relaxed">
              {meta.quote}
            </p>
          </div>

          {/* Section: CAST */}
          <div className="w-full flex flex-col items-center space-y-3">
            <div className="font-pixel text-[11px] text-amber-400 tracking-widest uppercase border-b border-amber-500/30 pb-1">
              — CAST —
            </div>
            <div className="flex flex-col items-center space-y-2.5 w-full max-w-md">
              <div className="p-3 w-full rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-pixel text-xs text-slate-100">Ritchel Gallego</span>
                <span className="font-pixel text-[11px] text-emerald-400">Chichi</span>
              </div>
              <div className="p-3 w-full rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-pixel text-xs text-slate-100">Loraine Tingson</span>
                <span className="font-pixel text-[11px] text-sky-400">Aliere Skibidi Toilet</span>
              </div>
              <div className="p-3 w-full rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
                <span className="font-pixel text-xs text-slate-100">Jeremiah Masias</span>
                <span className="font-pixel text-[11px] text-amber-400">Jeremiah Jerusalem</span>
              </div>
            </div>
          </div>

          {/* Section: INSPIRATIONS */}
          <div className="w-full flex flex-col items-center space-y-3">
            <div className="font-pixel text-[11px] text-amber-400 tracking-widest uppercase border-b border-amber-500/30 pb-1">
              — INSPIRED BY —
            </div>
            <div className="grid grid-cols-2 gap-2.5 w-full max-w-md text-center">
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-purple-500/30 font-pixel text-[11px] text-purple-300">
                Omori game
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-red-500/30 font-pixel text-[11px] text-red-300">
                Stranger Things
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-amber-500/30 font-pixel text-[11px] text-amber-300">
                Silent Hill
              </div>
              <div className="p-2.5 rounded-lg bg-slate-900/60 border border-emerald-500/30 font-pixel text-[11px] text-emerald-300">
                Mythical Creatures
              </div>
            </div>
          </div>

          {/* Section: PRODUCERS */}
          <div className="w-full flex flex-col items-center space-y-2">
            <div className="font-pixel text-[11px] text-amber-400 tracking-widest uppercase border-b border-amber-500/30 pb-1">
              — PRODUCERS —
            </div>
            <div className="font-pixel text-xs text-slate-200">Loraine Tingson</div>
            <div className="font-pixel text-xs text-slate-200">Jeremiah Masias</div>
          </div>

          {/* Section: WRITER / DIGITAL DESIGNER */}
          <div className="w-full flex flex-col items-center space-y-2">
            <div className="font-pixel text-[11px] text-amber-400 tracking-widest uppercase border-b border-amber-500/30 pb-1">
              — WRITER / DIGITAL DESIGNER —
            </div>
            <div className="font-pixel text-xs text-slate-200">Loraine Tingson</div>
          </div>

          {/* Section: PROGRAMMER / PROMPTER / DEBUGGER */}
          <div className="w-full flex flex-col items-center space-y-2">
            <div className="font-pixel text-[11px] text-amber-400 tracking-widest uppercase border-b border-amber-500/30 pb-1">
              — PROGRAMMER / PROMPTER / DEBUGGER —
            </div>
            <div className="font-pixel text-xs text-slate-200">Jeremiah Masias</div>
          </div>

          {/* Section: SPECIAL THANKS */}
          <div className="w-full flex flex-col items-center space-y-2 pb-6">
            <div className="font-pixel text-[10px] text-slate-500 tracking-widest uppercase">
              SPECIAL THANKS
            </div>
            <p className="text-xs text-slate-400 max-w-sm">
              Balot National High School · Eel City · Biringan City
            </p>
            <p className="text-[11px] text-emerald-400/80 pt-1">
              To all teachers and students conquering mathematics and inner doubts together.
            </p>
          </div>
        </div>

        {/* Bottom Actions Bar (Prominent Proceed to Home button) */}
        <div className="px-6 py-4 border-t border-slate-800 bg-black/85 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
          
          {/* Auto-scroll toggle */}
          <button
            onClick={() => setIsAutoScrolling(!isAutoScrolling)}
            type="button"
            className="text-[10px] font-pixel text-slate-400 hover:text-slate-200 transition-colors flex items-center gap-1 cursor-pointer order-2 sm:order-1"
          >
            <span>{isAutoScrolling ? '⏸ PAUSE SCROLL' : '▶ RESUME SCROLL'}</span>
          </button>

          {/* Primary Action Buttons */}
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end order-1 sm:order-2">
            <button
              onClick={() => {
                sound.playSelect();
                onPlayAgain();
              }}
              type="button"
              className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 font-pixel text-[10px] border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
              title="Restart story from beginning"
            >
              <span>🔄</span>
              <span>REPLAY</span>
            </button>

            <button
              onClick={() => {
                sound.playSelect();
                onOpenArchive();
              }}
              type="button"
              className="px-3.5 py-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 font-pixel text-[10px] border border-slate-700 transition-colors cursor-pointer flex items-center gap-1.5"
              title="View all 3 endings"
            >
              <span>🌌</span>
              <span>ARCHIVE</span>
            </button>

            {/* THE PROCEED TO HOME BUTTON (as explicitly requested) */}
            <button
              onClick={() => {
                sound.playSelect();
                onProceedHome();
              }}
              type="button"
              className="px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-pixel text-xs tracking-wider uppercase border border-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.7)] transition-all cursor-pointer flex items-center gap-2 animate-pulse"
              title="Return to Title Home Screen"
            >
              <span>🏠</span>
              <span>PROCEED TO HOME</span>
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
