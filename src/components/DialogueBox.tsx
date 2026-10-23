import React, { useState, useEffect, useRef, useCallback } from 'react';
import { sound } from '../utils/audio';

interface DialogueBoxProps {
  speaker: string;
  text: string;
  chapter?: string;
  bannerKicker?: string;
  onNext: () => void;
  onPrev?: () => void;
  onRevealChoices?: () => void;
  isChoiceRevealed?: boolean;
  hasNext: boolean;
  hasPrev?: boolean;
  isChoiceActive?: boolean;
}

export const DialogueBox: React.FC<DialogueBoxProps> = ({
  speaker,
  text,
  chapter,
  bannerKicker,
  onNext,
  onPrev,
  onRevealChoices,
  isChoiceRevealed = false,
  hasNext,
  hasPrev = false,
  isChoiceActive = false,
}) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  
  const timerRef = useRef<number | null>(null);
  const isTypingRef = useRef<boolean>(true);

  // Instantly finish typing animation and display complete narration text
  const completeTypingImmediately = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setDisplayedText(text);
    setIsTyping(false);
    isTypingRef.current = false;
  }, [text]);

  // Unified two-step Next handler across the whole story:
  // 1st click on NEXT: Instantly finishes and generates all narration/dialogue text
  // 2nd click on NEXT:
  //   - If a decision is required: Reveals the decision choices!
  //   - If normal story node: Proceeds to the next scene!
  const handleNextStep = useCallback(() => {
    if (isTypingRef.current) {
      // Step 1: Finish the text first!
      completeTypingImmediately();
    } else if (isChoiceActive) {
      // Step 2 on a decision node:
      if (!isChoiceRevealed && onRevealChoices) {
        sound.playChoicePrompt();
        onRevealChoices();
      } else {
        sound.playChoicePrompt();
      }
    } else if (hasNext) {
      // Step 2 on a regular node: proceed to next scene
      sound.playSelect();
      onNext();
    }
  }, [completeTypingImmediately, isChoiceActive, isChoiceRevealed, onRevealChoices, hasNext, onNext]);

  // Typewriter effect setup on text change
  useEffect(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setDisplayedText('');
    setIsTyping(true);
    isTypingRef.current = true;
    let index = 0;

    const timer = window.setInterval(() => {
      index++;
      if (index <= text.length) {
        setDisplayedText(text.slice(0, index));
        // Sound blip on occasional characters
        if (index % 3 === 0) {
          sound.playTextBeep();
        }
      } else {
        setIsTyping(false);
        isTypingRef.current = false;
        if (timerRef.current !== null) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
      }
    }, 20);

    timerRef.current = timer;

    return () => {
      if (timerRef.current !== null) {
        clearInterval(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [text]);

  // Keyboard navigation for Space & Enter: triggers the two-step Next behavior
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        handleNextStep();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNextStep]);

  const handleBoxClick = () => {
    handleNextStep();
  };

  const handleNextBtnClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    handleNextStep();
  };

  const handlePrevBtnClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasPrev && onPrev) {
      sound.playSelect();
      onPrev();
    }
  };

  // Speaker badge color
  const getSpeakerStyle = () => {
    const s = speaker.toLowerCase();
    if (s.includes('chichi')) return 'bg-emerald-950 text-emerald-300 border-emerald-500';
    if (s.includes('aliere')) return 'bg-sky-950 text-sky-300 border-sky-500';
    if (s.includes('jeremiah')) return 'bg-amber-950 text-amber-300 border-amber-500';
    if (s.includes('vecna') || s.includes('omori') || s.includes('basilisk') || s.includes('abstract')) {
      return 'bg-red-950 text-red-300 border-red-500';
    }
    return 'bg-slate-900 text-slate-300 border-slate-600';
  };

  return (
    <div 
      onClick={handleBoxClick}
      className="w-full max-w-5xl mx-auto cursor-pointer select-none transition-all duration-200"
    >
      {/* Outer RPG Dialogue Frame */}
      <div className="rpg-box rounded-xl p-4 md:p-6 relative backdrop-blur-md">
        
        {/* Top Header / Kicker Ribbon */}
        <div className="flex items-center justify-between pb-3 mb-2 border-b border-slate-800">
          <div className="flex items-center gap-3">
            {/* Speaker Name Tag */}
            <div className={`font-pixel text-[11px] md:text-xs px-3 py-1 rounded border shadow-xs ${getSpeakerStyle()}`}>
              {speaker}
            </div>

            {bannerKicker && (
              <span className="text-[11px] font-silkscreen text-slate-400 tracking-wider">
                {bannerKicker}
              </span>
            )}
          </div>

          {chapter && (
            <div className="text-[11px] font-sans font-medium text-slate-400 hidden sm:block">
              {chapter}
            </div>
          )}
        </div>

        {/* Narrative Description Content (Body) */}
        <div className="min-h-[70px] md:min-h-[85px] py-1 text-slate-100 font-sans text-base md:text-lg leading-relaxed antialiased">
          {displayedText}
          {isTyping && (
            <span className="inline-block w-2 h-4 bg-emerald-400 ml-1 animate-pulse align-middle" />
          )}
        </div>

        {/* Footer Area: Prev / Next controls on bottom-left, status on bottom-right */}
        <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-800/80">
          
          {/* Bottom-left controls */}
          <div className="flex items-center gap-2">
            {/* PREVIOUS button: goes back to previous page in story history */}
            {hasPrev && (
              <button
                onClick={handlePrevBtnClick}
                type="button"
                className="px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 active:scale-95 text-slate-400 hover:text-white font-pixel text-[10px] tracking-wide border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                title="Go back to previous story page"
              >
                <span>◀</span>
                <span>BACK</span>
              </button>
            )}

            {isTyping ? (
              // While typing: NEXT generates all text immediately
              <button
                onClick={handleNextBtnClick}
                type="button"
                className="px-4 py-1.5 rounded font-pixel text-[10px] tracking-wide border transition-all flex items-center gap-1.5 cursor-pointer bg-emerald-700 hover:bg-emerald-600 text-emerald-100 border-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.3)]"
                title="Display full text immediately"
              >
                <span>NEXT</span>
                <span>▶</span>
              </button>
            ) : isChoiceActive && !isChoiceRevealed ? (
              // Text finished, decision not yet revealed: NEXT reveals the decision!
              <button
                onClick={handleNextBtnClick}
                type="button"
                className="px-4 py-1.5 rounded font-pixel text-[10px] tracking-wide border transition-all flex items-center gap-1.5 cursor-pointer bg-amber-600 hover:bg-amber-500 active:scale-95 text-white border-amber-300 shadow-[0_0_15px_rgba(245,158,11,0.5)] animate-pulse"
                title="Proceed to decision"
              >
                <span>NEXT</span>
                <span>▶</span>
              </button>
            ) : isChoiceActive && isChoiceRevealed ? (
              // Decision is revealed: prompt to choose
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playChoicePrompt();
                }}
                type="button"
                className="px-3.5 py-1.5 rounded font-pixel text-[10px] tracking-wide border transition-all flex items-center gap-1.5 cursor-pointer bg-amber-600 hover:bg-amber-500 text-white border-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.6)] animate-pulse"
                title="Select one of the choices above"
              >
                <span>CHOOSE</span>
                <span>▲</span>
              </button>
            ) : (
              // Regular node text finished: NEXT proceeds to next scene
              <button
                onClick={handleNextBtnClick}
                type="button"
                className="px-4 py-1.5 rounded font-pixel text-[10px] tracking-wide border transition-all flex items-center gap-1.5 cursor-pointer bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white border-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.5)]"
                title="Proceed to next scene"
              >
                <span>NEXT</span>
                <span>▶</span>
              </button>
            )}

            <span className="text-[11px] text-slate-400 hidden md:inline ml-2">
              {isTyping
                ? '[Click or Space to reveal all]'
                : isChoiceActive && !isChoiceRevealed
                ? '[Click or Space for decision]'
                : isChoiceActive && isChoiceRevealed
                ? '[Select an option above]'
                : '[Click or Space to continue]'}
            </span>
          </div>

          {/* Bottom-Right indicator */}
          <div className="flex items-center gap-2 text-[11px] font-pixel text-slate-400">
            {isTyping ? (
              <span className="text-emerald-400/70 text-[10px] animate-pulse">
                TYPING...
              </span>
            ) : isChoiceActive && !isChoiceRevealed ? (
              <span className="text-amber-400 animate-pulse text-[10px]">
                READY FOR DECISION ▶
              </span>
            ) : isChoiceActive && isChoiceRevealed ? (
              <span className="text-amber-400 animate-pulse text-[10px]">
                DECISION REQUIRED ▾
              </span>
            ) : hasNext ? (
              <span className="text-emerald-400 animate-bounce text-xs">
                ▼
              </span>
            ) : null}
          </div>

        </div>

      </div>
    </div>
  );
};
