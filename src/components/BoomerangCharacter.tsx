import React, { useState, useEffect } from 'react';
import { CharacterId, CharacterPose, MonsterId } from '../types/game';

interface BoomerangCharacterProps {
  characterId?: CharacterId;
  companionId?: CharacterId;
  chichiOutfit?: 'no_armor' | 'with_armor';
  characterExpression?: 'cheerful' | 'determined' | 'shocked' | 'angry' | 'exhausted' | 'blood_injured' | 'compassionate' | 'fallen';
  pose?: CharacterPose;
  chapter?: string;
  storyNodeId?: string;
  monsterId?: MonsterId;
  monsterHp?: number;
  monsterMaxHp?: number;
  isCombatScene?: boolean;
}

export const BoomerangCharacter: React.FC<BoomerangCharacterProps> = ({
  characterId = 'chichi',
  companionId,
  chichiOutfit = 'no_armor',
  characterExpression = 'cheerful',
  pose = 'normal',
  chapter = '',
  storyNodeId = '',
  monsterId,
  monsterHp,
  monsterMaxHp,
  isCombatScene = false,
}) => {
  // Boomerang frame step (0 -> 1 -> 2 -> 3 -> 2 -> 1 -> 0)
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const frameSequence = [0, 1, 2, 3, 2, 1];
    let step = 0;
    const interval = setInterval(() => {
      step = (step + 1) % frameSequence.length;
      setFrameIndex(frameSequence[step]);
    }, 320); // ~320ms per frame gives that authentic vintage GIF / Boomerang cadence

    return () => clearInterval(interval);
  }, []);

  // Boomerang micro-transform values based on frameIndex (0, 1, 2, 3)
  const getBoomerangStyles = (isFighting: boolean) => {
    if (isFighting) {
      switch (frameIndex) {
        case 0:
          return { transform: 'translateY(0px) rotate(-1.5deg) scale(1)' };
        case 1:
          return { transform: 'translateY(-6px) rotate(-3deg) scale(1.02)' };
        case 2:
          return { transform: 'translateY(-10px) rotate(-2deg) scale(1.03)' };
        case 3:
          return { transform: 'translateY(-4px) rotate(-1deg) scale(1.015)' };
        default:
          return {};
      }
    }

    switch (frameIndex) {
      case 0:
        return { transform: 'translateY(0px) rotate(0deg) scale(1)' };
      case 1:
        return { transform: 'translateY(-4px) rotate(0.6deg) scale(1.012)' };
      case 2:
        return { transform: 'translateY(-7px) rotate(0deg) scale(1.02)' };
      case 3:
        return { transform: 'translateY(-3px) rotate(-0.6deg) scale(1.012)' };
      default:
        return {};
    }
  };

  const isAngryCombat = characterExpression === 'angry' || characterExpression === 'blood_injured' || isCombatScene;
  const hasBloodDamage = characterExpression === 'blood_injured' || monsterId === 'basilisk';

  // Resilient image source resolver with automatic public/ fallback
  const getChichiSrc = () => {
    // In Prologue or Sequence 1, use the user-provided smiling teacher artwork (image_1d79ebfe.png)
    const isPrologueOrSeq1 = 
      (Boolean(chapter) && (
        chapter.toLowerCase().includes('prologue') || 
        chapter.toLowerCase().includes('sequence 1')
      )) ||
      (Boolean(storyNodeId) && (
        storyNodeId.startsWith('intro_') || 
        storyNodeId.startsWith('seq1_')
      )) ||
      (characterExpression === 'cheerful' && chichiOutfit === 'no_armor');

    if (isPrologueOrSeq1) {
      return '/assets/aistudio/image_1d79ebfe.png';
    }

    if (chichiOutfit === 'with_armor') {
      return '/assets/aistudio/image_db9e0c6a.png';
    }
    return '/assets/aistudio/image_0a4f413e.png';
  };

  const getAliereSrc = () => {
    return '/assets/aistudio/image_b9f2b51b.png';
  };

  const getJeremiahSrc = () => {
    return '/assets/images/jeremiah_blacksmith_shop_1792638946644.jpg';
  };

  const getMonsterSrc = (id: MonsterId) => {
    switch (id) {
      case 'omori':
        return '/assets/aistudio/image_8c9821e3.png';
      case 'vecna':
        return '/assets/aistudio/image_63088192.png';
      case 'abstract_daddy':
        return '/assets/aistudio/image_230f7eb9.png';
      case 'basilisk':
        return '/assets/aistudio/image_cd1efa43.png';
      default:
        return '';
    }
  };

  const handleImageError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
    const target = e.currentTarget;
    if (target.src.includes('/assets/aistudio/')) {
      target.src = target.src.replace('/assets/aistudio/', '/assets/images/');
    } else if (target.src.includes('/src/assets/images/')) {
      target.src = target.src.replace('/src/assets/images/', '/assets/images/');
    } else if (target.src.includes('/assets/images/')) {
      target.src = target.src.replace('/assets/images/', '/assets/aistudio/');
    }
  };

  const getExpressionTag = () => {
    switch (characterExpression) {
      case 'angry':
        return '💢 Angry & Ready for Battle';
      case 'blood_injured':
        return '🩸 Battle Wounded · Defending Life';
      case 'shocked':
        return '⚡ Startled / Concerned';
      case 'determined':
        return '✨ Determined Focus';
      case 'compassionate':
        return '💚 Gentle Compassion';
      case 'exhausted':
        return '💧 Exhausted';
      case 'fallen':
        return '🖤 Fallen';
      default:
        return '🍃 Cheerful Educator';
    }
  };

  return (
    <div className="relative w-full h-full flex items-end justify-center px-4 pb-2 select-none pointer-events-none">
      
      {/* Dynamic ambient battle spotlight or school ambiance */}
      <div 
        className="absolute inset-0 pointer-events-none transition-all duration-700"
        style={{
          background: isCombatScene
            ? 'radial-gradient(circle at 50% 60%, rgba(220, 38, 38, 0.25) 0%, transparent 75%)'
            : 'radial-gradient(circle at 50% 70%, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
        }}
      />

      {/* Main Full-Body Characters Stage */}
      <div className="relative w-full max-w-5xl flex items-end justify-around gap-4 z-10 min-h-[360px] md:min-h-[460px]">
        
        {/* ============================================================== */}
        {/* HERO: FULL BODY CHICHI (Without Armor OR With Armor)          */}
        {/* ============================================================== */}
        {(characterId === 'chichi' || isCombatScene || characterId === 'jeremiah' || characterId === 'narrator') && (
          <div 
            className={`relative flex flex-col items-center transition-all duration-300 ${
              isCombatScene ? 'translate-x-0 md:-translate-x-8' : 'translate-x-0'
            }`}
          >
            {/* Expression / Status Tag Floating Above Head */}
            <div className="mb-2 px-2.5 py-1 rounded bg-black/85 backdrop-blur-xs border border-emerald-500/50 text-[10px] md:text-xs font-pixel text-yellow-300 shadow-md flex items-center gap-1.5 whitespace-nowrap">
              <span>{getExpressionTag()}</span>
              {chichiOutfit === 'with_armor' && (
                <span className="text-emerald-400">· 🛡️ Guardian Armor</span>
              )}
            </div>

            {/* FULL BODY SPRITE WRAPPER WITH BOOMERANG MOTION */}
            <div 
              className="relative transition-transform duration-300"
              style={getBoomerangStyles(isAngryCombat)}
            >
              {/* Full-Body Character Sprite */}
              <div className="relative w-44 md:w-56 h-[320px] md:h-[400px] flex items-end justify-center">
                <img
                  src={getChichiSrc()}
                  alt="Chichi Full Body"
                  onError={handleImageError}
                  referrerPolicy="no-referrer"
                  className={`w-full h-full object-contain pixelated filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)] transition-all ${
                    isAngryCombat ? 'brightness-105 contrast-110' : ''
                  }`}
                />

                {/* Combat Fighting Stance: Glowing Emerald Sword */}
                {(isAngryCombat || chichiOutfit === 'with_armor') && (
                  <div className="absolute top-[28%] -right-4 md:-right-6 w-12 md:w-16 h-36 flex flex-col items-center pointer-events-none animate-pulse">
                    <div className="text-3xl md:text-4xl filter drop-shadow-[0_0_15px_rgba(16,185,129,0.95)] transform rotate-12">
                      🗡️
                    </div>
                    <div className="w-3.5 h-3.5 bg-emerald-400 rounded-full blur-xs shadow-[0_0_14px_rgba(16,185,129,1)]" />
                  </div>
                )}

                {/* Angry Expression Effect */}
                {characterExpression === 'angry' && (
                  <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-16 h-6 pointer-events-none flex items-center justify-center">
                    <span className="text-sm font-pixel text-red-500 animate-ping">💢</span>
                  </div>
                )}

                {/* Drops of Blood & Battle Scratches on Basilisk Sequence */}
                {hasBloodDamage && (
                  <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    {/* Battle scratches */}
                    <div className="absolute top-[35%] left-[25%] w-8 h-1 bg-red-600/90 rounded transform -rotate-12 shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
                    <div className="absolute top-[48%] right-[30%] w-6 h-1 bg-red-600/90 rounded transform rotate-45 shadow-[0_0_6px_rgba(239,68,68,0.8)]" />
                    {/* Drops of blood */}
                    <div className="absolute top-[58%] left-[38%] w-2.5 h-4 bg-red-600/95 rounded-full animate-bounce shadow-[0_0_8px_rgba(220,38,38,1)]" />
                    <div className="absolute top-[65%] right-[34%] w-2 h-3.5 bg-red-600/90 rounded-full animate-bounce delay-150" />
                    <div className="absolute bottom-[26%] left-[46%] w-1.5 h-2.5 bg-red-700/90 rounded-full animate-pulse" />
                  </div>
                )}

                {/* Ground Shadow */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-32 md:w-40 h-5 bg-black/60 rounded-full blur-xs pointer-events-none" />
              </div>
            </div>

            {/* Chichi Name Plate */}
            <div className="mt-1 text-center">
              <span className="font-pixel text-xs text-yellow-300 drop-shadow-md">
                Chichi
              </span>
              <span className="block text-[10px] text-slate-300 font-sans">
                {chichiOutfit === 'with_armor' ? 'Warrior Teacher · Enchanted Blade' : 'English Teacher at Balot NHS & TV Reporter'}
              </span>
            </div>
          </div>
        )}
        {/* ============================================================== */}
        {/* BLACKSMITH: FULL BODY JEREMIAH IN HIS FORGE SHOP              */}
        {/* ============================================================== */}
        {(characterId === 'jeremiah' || companionId === 'jeremiah') && (
          <div className="relative flex flex-col items-center transition-all duration-300">
            {/* Status indicator */}
            <div className="mb-2 px-2.5 py-1 rounded bg-black/85 backdrop-blur-xs border border-amber-500/50 text-[10px] md:text-xs font-pixel text-amber-300 shadow-md flex items-center gap-1.5">
              <span>⚒️ Master Blacksmith of Eel City</span>
            </div>

            {/* FULL BODY SPRITE */}
            <div 
              className="relative transition-transform duration-300"
              style={getBoomerangStyles(false)}
            >
              <div className="relative w-44 md:w-56 h-[310px] md:h-[390px] flex items-end justify-center rounded-xl overflow-hidden shadow-2xl border-2 border-amber-500/50 bg-black/50">
                <img
                  src={getJeremiahSrc()}
                  alt="Jeremiah Blacksmith Shop"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover pixelated"
                />
                <div className="absolute top-2 right-2 px-2 py-0.5 rounded bg-amber-950/80 border border-amber-400 text-[10px] font-pixel text-yellow-300">
                  FORGE
                </div>
              </div>
            </div>

            {/* Name Plate */}
            <div className="mt-1 text-center">
              <span className="font-pixel text-xs text-amber-300 drop-shadow-md">
                Jeremiah Jerusalem
              </span>
              <span className="block text-[10px] text-slate-300 font-sans">
                Master Blacksmith · Brgy Pitipiwpiw wiwiw
              </span>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* COMPANION: FULL BODY ALIERE (When in School or Rescued)       */}
        {/* ============================================================== */}
        {(characterId === 'aliere' || companionId === 'aliere') && !isCombatScene && (
          <div className="relative flex flex-col items-center transition-all duration-300">
            {/* Status indicator */}
            <div className="mb-2 px-2.5 py-1 rounded bg-black/80 backdrop-blur-xs border border-sky-500/50 text-[10px] md:text-xs font-pixel text-sky-300 shadow-md flex items-center gap-1.5">
              <span>{characterExpression === 'shocked' ? '⚡ Math Anxiety' : '🎨 Sketching Student'}</span>
            </div>

            {/* FULL BODY SPRITE */}
            <div 
              className="relative transition-transform duration-300"
              style={getBoomerangStyles(false)}
            >
              <div className="relative w-44 md:w-56 h-[300px] md:h-[380px] flex items-end justify-center">
                <img
                  src={getAliereSrc()}
                  alt="Aliere Full Body"
                  onError={handleImageError}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain pixelated filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.8)]"
                />
                {/* Ground Shadow */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-28 md:w-36 h-4 bg-black/60 rounded-full blur-xs pointer-events-none" />
              </div>
            </div>

            {/* Name Plate */}
            <div className="mt-1 text-center">
              <span className="font-pixel text-xs text-sky-300 drop-shadow-md">
                Aliere Skibidi Toilet
              </span>
              <span className="block text-[10px] text-slate-300 font-sans">
                Balot NHS Student · 17 yo
              </span>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* MONSTER IN BATTLE: REAL PROVIDED PIXEL ARTWORK               */}
        {/* ============================================================== */}
        {monsterId && (
          <div className="relative flex flex-col items-center">
            
            {/* Monster HP & Dossier Tag */}
            <div className="mb-2 px-3 py-1 rounded bg-black/90 border border-red-500/60 shadow-lg text-center">
              <span className="font-pixel text-xs text-red-400 uppercase tracking-wider block">
                {monsterId === 'omori' ? 'Omori · Shadow of Silence' : 
                 monsterId === 'vecna' ? 'Vecna · Mind Reaper' : 
                 monsterId === 'abstract_daddy' ? 'Abstract Daddy · Fleshbound Horror' : 
                 'Basilisk · The Serpent King'}
              </span>
              {monsterHp !== undefined && monsterMaxHp !== undefined && (
                <div className="mt-1 w-36 md:w-48 bg-slate-900 border border-slate-700 h-2.5 rounded overflow-hidden relative">
                  <div 
                    className="h-full bg-linear-to-r from-red-600 via-amber-500 to-red-500 transition-all duration-500"
                    style={{ width: `${Math.max(0, Math.min(100, (monsterHp / monsterMaxHp) * 100))}%` }}
                  />
                </div>
              )}
            </div>

            {/* REAL ARTWORK FRAME WITH BOOMERANG MENACING SHIVER */}
            <div 
              className="relative transition-transform duration-300"
              style={{
                transform: `translateY(${frameIndex % 2 === 0 ? -6 : 6}px) scale(${frameIndex % 2 === 0 ? 1.03 : 0.98})`,
              }}
            >
              <div className="w-56 md:w-80 h-[280px] md:h-[360px] rounded-2xl overflow-hidden border-4 border-red-600/80 bg-black shadow-[0_0_30px_rgba(220,38,38,0.7)] relative">
                <img
                  src={getMonsterSrc(monsterId)}
                  alt={monsterId}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover pixelated filter contrast-110"
                />

                {/* Scanline CRT overlay */}
                <div className="absolute inset-0 scanlines opacity-30 pointer-events-none" />

                {/* Animated Eldritch border pulse */}
                <div className="absolute inset-0 border-2 border-red-400/30 animate-pulse pointer-events-none" />
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
