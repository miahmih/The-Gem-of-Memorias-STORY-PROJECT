import React from 'react';
import { sound } from '../utils/audio';
import { STORY_NODES } from '../data/storyData';
import { PixelRpgBackground } from './PixelRpgBackground';

interface TitleScreenProps {
  onPlay: () => void;
  onContinue?: () => void;
  hasAutoSave?: boolean;
  autoSaveNodeId?: string;
  onOpenCharacters: () => void;
  onOpenEndings: () => void;
  unlockedEndings: string[];
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onPlay,
  onContinue,
  hasAutoSave = false,
  autoSaveNodeId,
  onOpenCharacters,
  onOpenEndings,
  unlockedEndings,
  isMusicPlaying,
  onToggleMusic,
}) => {
  const autoSaveNode = autoSaveNodeId ? STORY_NODES[autoSaveNodeId] : null;

  const handlePlayClick = () => {
    sound.playSelect();
    onPlay();
  };

  const handleContinueClick = () => {
    sound.playSelect();
    if (onContinue) onContinue();
  };

  const handleCharactersClick = () => {
    sound.playSelect();
    onOpenCharacters();
  };

  const handleEndingsClick = () => {
    sound.playSelect();
    onOpenEndings();
  };

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center text-slate-100 select-none">
      {/* Animated 16-Bit Pixel Art RPG Story Background (Balot NHS -> Memorias Rift) */}
      <PixelRpgBackground />


      {/* Top Controls Bar (Music & Sound) */}
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
        <button
          onClick={() => {
            sound.playSelect();
            onToggleMusic();
          }}
          type="button"
          className="px-3 py-1.5 rounded bg-black/80 border border-slate-700 hover:border-emerald-500 font-pixel text-[10px] text-slate-300 hover:text-emerald-300 transition-colors cursor-pointer flex items-center gap-1.5"
          title="Toggle Procedural RPG BGM"
        >
          <span>🎵 BGM:</span>
          <span className={isMusicPlaying ? 'text-emerald-400 font-bold' : 'text-slate-500'}>
            {isMusicPlaying ? 'ON' : 'OFF'}
          </span>
        </button>
      </div>

      {/* Central RPG Slate Frame */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-lg w-full">
        
        {/* Main Menu Box with RPG styling and backdrop blur */}
        <div className="w-full rpg-box-emerald bg-slate-950/85 backdrop-blur-md p-6 sm:p-8 rounded-xl flex flex-col items-center shadow-[0_0_40px_rgba(0,0,0,0.85)] border-2 border-emerald-500/70">
          
          {/* Dual Worlds Lore Chip */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-pixel text-[8px] sm:text-[9px] tracking-wider uppercase mb-4 shadow-[0_0_10px_rgba(16,185,129,0.2)]">
            <span>🏫 Balot NHS</span>
            <span className="text-emerald-500">⇄</span>
            <span>🌌 Dimensional Rift</span>
            <span className="text-emerald-500">⇄</span>
            <span>💎 Memorias</span>
          </div>

          {/* Minimalist Pixel Gem Emblem */}
          <div className="mb-3 flex items-center justify-center">
            <div className="w-12 h-12 rounded-lg bg-black/90 border-2 border-emerald-400 shadow-[0_0_25px_rgba(16,185,129,0.6)] flex items-center justify-center transform rotate-45 animate-boomerang-slow">
              <span className="text-2xl transform -rotate-45">💎</span>
            </div>
          </div>

          {/* Title of the Story */}
          <div className="mb-6 flex flex-col items-center">
            <h1 className="font-pixel text-xl sm:text-2xl md:text-3xl text-emerald-300 tracking-wider leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)] emerald-glow">
              THE GEM OF MEMORIAS
            </h1>
            <p className="font-silkscreen text-[10px] text-slate-300 tracking-widest uppercase mt-2">
              Teacher Chichi's Quest for Courage
            </p>
            <div className="w-32 h-0.5 bg-gradient-to-r from-transparent via-emerald-400 to-transparent mt-3" />
          </div>

          {/* Action Controls Column */}
          <div className="flex flex-col items-center gap-3 w-full max-w-xs">
            
            {/* THE “CONTINUE” BUTTON (if auto-save exists) */}
            {hasAutoSave && autoSaveNode && (
              <button
                onClick={handleContinueClick}
                type="button"
                className="w-full py-3 px-5 rounded bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white font-pixel text-xs tracking-wider uppercase border-2 border-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.6)] transition-all cursor-pointer flex flex-col items-center justify-center gap-0.5"
              >
                <div className="flex items-center gap-2">
                  <span className="text-yellow-300 animate-pulse">▶</span>
                  <span>CONTINUE QUEST</span>
                </div>
                <span className="text-[9px] text-emerald-100 font-sans truncate max-w-[220px]">
                  Resume: {autoSaveNode.title}
                </span>
              </button>
            )}

            {/* THE “PLAY / NEW GAME” BUTTON */}
            <button
              onClick={handlePlayClick}
              type="button"
              className={`w-full py-3.5 px-6 rounded font-pixel text-xs tracking-wider uppercase transition-all cursor-pointer flex items-center justify-center gap-2 ${
                hasAutoSave 
                  ? 'bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700 hover:border-slate-500 hover:text-white'
                  : 'bg-emerald-600 hover:bg-emerald-500 active:scale-95 text-white border-2 border-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.7)]'
              }`}
            >
              <span>⚔️</span>
              <span>{hasAutoSave ? 'NEW GAME' : 'START ADVENTURE'}</span>
            </button>

            {/* The “Characters” Button */}
            <button
              onClick={handleCharactersClick}
              type="button"
              className="w-full py-3 px-6 rounded bg-slate-900/90 hover:bg-slate-800 active:scale-95 text-amber-300 font-pixel text-xs tracking-wider uppercase border border-amber-500/70 hover:border-amber-400 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-[0_0_10px_rgba(245,158,11,0.2)]"
            >
              <span>📜</span>
              <span>CHARACTERS CODEX</span>
            </button>

            {/* Endings Archive */}
            <button
              onClick={handleEndingsClick}
              type="button"
              className="w-full py-2.5 px-4 rounded bg-black/60 hover:bg-slate-900 text-slate-400 hover:text-white font-pixel text-[10px] tracking-wide border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer flex items-center justify-between"
            >
              <span>TIMELINE ARCHIVE</span>
              <span className="text-emerald-400 font-mono">
                {unlockedEndings.length}/3 ENDINGS
              </span>
            </button>

          </div>

          {/* Story Lore Bar */}
          <div className="mt-5 pt-3 border-t border-slate-800/80 w-full flex items-center justify-center gap-2 text-[10px] text-slate-400 font-mono">
            <span>💾 Auto-Save Active</span>
            <span className="text-slate-600">·</span>
            <span>Math Rune Magic</span>
            <span className="text-slate-600">·</span>
            <span className="text-emerald-400">16-Bit RPG</span>
          </div>

        </div>

      </div>
    </div>
  );
};
