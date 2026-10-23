/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { GameScreen, StoryNode, ChoiceOption } from './types/game';
import { STORY_NODES } from './data/storyData';
import { TitleScreen } from './components/TitleScreen';
import { CharactersCodex } from './components/CharactersCodex';
import { EndingsGallery } from './components/EndingsGallery';
import { BoomerangCharacter } from './components/BoomerangCharacter';
import { DialogueBox } from './components/DialogueBox';
import { ChoiceModal } from './components/ChoiceModal';
import { EndCreditsModal } from './components/EndCreditsModal';
import { sound } from './utils/audio';
import { 
  Volume2, 
  VolumeX, 
  Music,
  Home, 
  RotateCcw, 
  BookOpen, 
  Award,
  Sparkles,
  Shield,
  FlaskConical,
  ChevronLeft
} from 'lucide-react';

interface AutoSaveData {
  currentNodeId: string;
  nodeHistory: string[];
  timestamp: number;
}

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE');
  const [previousScreen, setPreviousScreen] = useState<GameScreen>('TITLE');
  const [currentNodeId, setCurrentNodeId] = useState<string>('intro_chichi');
  const [nodeHistory, setNodeHistory] = useState<string[]>([]);
  const [autoSaveData, setAutoSaveData] = useState<AutoSaveData | null>(() => {
    try {
      const saved = localStorage.getItem('gem_of_memorias_autosave');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [unlockedEndings, setUnlockedEndings] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('gem_of_memorias_endings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isMuted, setIsMuted] = useState<boolean>(() => sound.getMuted());
  const [isMusicEnabled, setIsMusicEnabled] = useState<boolean>(() => sound.getMusicEnabled());
  const [showInventory, setShowInventory] = useState(false);
  const [isChoiceRevealed, setIsChoiceRevealed] = useState(false);
  const [showCredits, setShowCredits] = useState(false);
  const [activeCreditsEnding, setActiveCreditsEnding] = useState<'ENDING_1' | 'ENDING_2' | 'ENDING_3' | null>(null);

  // Current node data
  const currentNode: StoryNode = STORY_NODES[currentNodeId] || STORY_NODES['intro_chichi'];

  // Reset choice reveal state whenever story node changes
  useEffect(() => {
    setIsChoiceRevealed(false);
  }, [currentNodeId]);

  // ==========================================
  // AUTO-SAVE SYSTEM
  // ==========================================
  // Automatically saves whenever the player is playing, on every node change, and on exit/pagehide
  const saveCurrentProgress = useCallback((nodeId: string, history: string[]) => {
    if (!STORY_NODES[nodeId]) return;
    const saveObj: AutoSaveData = {
      currentNodeId: nodeId,
      nodeHistory: history,
      timestamp: Date.now(),
    };
    try {
      localStorage.setItem('gem_of_memorias_autosave', JSON.stringify(saveObj));
      setAutoSaveData(saveObj);
    } catch {}
  }, []);

  // Save on node changes while in PLAYING mode
  useEffect(() => {
    if (screen === 'PLAYING') {
      saveCurrentProgress(currentNodeId, nodeHistory);
    }
  }, [screen, currentNodeId, nodeHistory, saveCurrentProgress]);

  // Window close / tab close / accidental exit protection
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (screen === 'PLAYING') {
        saveCurrentProgress(currentNodeId, nodeHistory);
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    window.addEventListener('pagehide', handleBeforeUnload);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      window.removeEventListener('pagehide', handleBeforeUnload);
    };
  }, [screen, currentNodeId, nodeHistory, saveCurrentProgress]);

  // ==========================================
  // PROCEDURAL RPG MUSIC TRACK MANAGEMENT
  // ==========================================
  useEffect(() => {
    if (screen === 'TITLE' || screen === 'CHARACTERS' || screen === 'ENDINGS_GALLERY') {
      sound.setTrack('explore');
    } else if (screen === 'PLAYING') {
      if (currentNode.activeMonster) {
        sound.setTrack('battle');
      } else {
        sound.setTrack('explore');
      }
    }
  }, [screen, currentNode.activeMonster]);

  // Track unlocked endings
  useEffect(() => {
    if (currentNode.endingReached && !unlockedEndings.includes(currentNode.endingReached)) {
      const updated = [...unlockedEndings, currentNode.endingReached];
      setUnlockedEndings(updated);
      try {
        localStorage.setItem('gem_of_memorias_endings', JSON.stringify(updated));
      } catch {}
    }
  }, [currentNode.endingReached, unlockedEndings]);

  // Sound effects on node load
  useEffect(() => {
    if (currentNode.soundEffect) {
      if (currentNode.soundEffect === 'slash') sound.playSlash();
      else if (currentNode.soundEffect === 'potion') sound.playPotion();
      else if (currentNode.soundEffect === 'portal') sound.playPortal();
      else if (currentNode.soundEffect === 'monster_hit') sound.playMonsterHit();
      else if (currentNode.soundEffect === 'victory') sound.playVictory();
      else if (currentNode.soundEffect === 'tragedy') sound.playTragedy();
    }
  }, [currentNode.soundEffect]);

  // ==========================================
  // STORY NAVIGATION & HISTORY
  // ==========================================
  const handleNext = useCallback(() => {
    if (currentNode.choices && currentNode.choices.length > 0) {
      return;
    }
    if (currentNode.endingReached) {
      sound.playSelect();
      setActiveCreditsEnding(currentNode.endingReached);
      setShowCredits(true);
      return;
    }
    if (currentNode.nextNodeId && STORY_NODES[currentNode.nextNodeId]) {
      setNodeHistory((prev) => [...prev, currentNodeId]);
      setCurrentNodeId(currentNode.nextNodeId);
    }
  }, [currentNode, currentNodeId]);

  const handlePrev = useCallback(() => {
    if (nodeHistory.length > 0) {
      const prevNodeId = nodeHistory[nodeHistory.length - 1];
      setNodeHistory((prev) => prev.slice(0, prev.length - 1));
      setCurrentNodeId(prevNodeId);
    }
  }, [nodeHistory]);


  const handleSelectChoice = (choice: ChoiceOption) => {
    if (STORY_NODES[choice.targetNodeId]) {
      setNodeHistory((prev) => [...prev, currentNodeId]);
      setCurrentNodeId(choice.targetNodeId);
    }
  };

  // Screen transition handlers maintaining PREVIOUS page history
  const navigateToCharacters = () => {
    setPreviousScreen(screen);
    setScreen('CHARACTERS');
  };

  const navigateToEndings = () => {
    setPreviousScreen(screen);
    setScreen('ENDINGS_GALLERY');
  };

  const handleBackToPreviousScreen = () => {
    setScreen(previousScreen);
  };

  // Keyboard controls (Space & Enter are handled within DialogueBox for two-step reveal/proceed)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (screen !== 'PLAYING') return;

      if (e.code === 'ArrowLeft') {
        e.preventDefault();
        handlePrev();
      } else if (e.code === 'KeyM') {
        const newMute = sound.toggleMute();
        setIsMuted(newMute);
      } else if (e.code === 'Escape') {
        setScreen('TITLE');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screen, handlePrev]);

  const toggleSound = () => {
    const newMute = sound.toggleMute();
    setIsMuted(newMute);
  };

  const toggleMusic = () => {
    const enabled = sound.toggleMusic();
    setIsMusicEnabled(enabled);
  };

  // Background style renderer
  const getBackgroundStyle = () => {
    // Priority 1: Direct backgroundScene mapping to user artworks and generated scenes
    if (currentNode.backgroundScene) {
      switch (currentNode.backgroundScene) {
        case 'school_gate':
          return {
            backgroundImage: `url(/assets/images/balot_school_gate_1792638944355.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'classroom':
          return {
            backgroundImage: `url(/assets/images/chichi_classroom_1792638945231.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'forge_shop':
          return {
            backgroundImage: `url(/assets/images/jeremiah_blacksmith_shop_1792638946644.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'mountain_altar':
          return {
            backgroundImage: `url(/assets/aistudio/image_6fe1d976.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'omori_realm':
          return {
            backgroundImage: `url(/assets/aistudio/image_8c9821e3.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'vecna_realm':
          return {
            backgroundImage: `url(/assets/aistudio/image_63088192.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'abstract_daddy_realm':
          return {
            backgroundImage: `url(/assets/aistudio/image_230f7eb9.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'basilisk_realm':
          return {
            backgroundImage: `url(/assets/aistudio/image_cd1efa43.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'rescue_scene':
          return {
            backgroundImage: `url(/assets/images/rescue_aliere_basilisk_1792638947363.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'exit_portal_scene':
          return {
            backgroundImage: `url(/assets/images/exit_portal_rescue_1792638947418.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'house':
          return {
            backgroundImage: `linear-gradient(rgba(15, 10, 20, 0.85), rgba(5, 5, 10, 0.95)), radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.25) 0%, transparent 70%), #0f0a14`,
          };
        case 'desk':
          return {
            backgroundImage: `url(/assets/images/chichi_classroom_1792638945231.jpg)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          };
        case 'void':
          return {
            background: 'radial-gradient(circle at center, #1e1b4b 0%, #030712 70%, #000000 100%)',
          };
      }
    }

    // Fallback to legacy backgroundType
    switch (currentNode.backgroundType) {
      case 'memorias':
      case 'boss_arena':
        return {
          backgroundImage: `url(/assets/aistudio/image_8c9821e3.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        };
      case 'mountain':
        return {
          backgroundImage: `url(/assets/aistudio/image_6fe1d976.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        };
      case 'forge':
        return {
          backgroundImage: `url(/assets/images/jeremiah_blacksmith_shop_1792638946644.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        };
      case 'school':
        return {
          backgroundImage: `url(/assets/images/balot_school_gate_1792638944355.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        };
      case 'house':
        return {
          backgroundImage: `linear-gradient(rgba(15, 10, 20, 0.85), rgba(5, 5, 10, 0.95)), radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.25) 0%, transparent 70%), #0f0a14`,
        };
      case 'real_world_desk':
        return {
          backgroundImage: `url(/assets/images/chichi_classroom_1792638945231.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        };
      case 'void':
        return {
          background: 'radial-gradient(circle at center, #1e1b4b 0%, #030712 70%, #000000 100%)',
        };
      default:
        return {
          background: '#090d16',
        };
    }
  };

  return (
    <div className="w-full h-screen overflow-hidden bg-black text-slate-100 flex flex-col font-sans select-none relative">
      
      {/* SCREEN 1: MINIMALIST PIXELATED DARK HOMEPAGE */}
      {screen === 'TITLE' && (
        <TitleScreen
          onPlay={() => {
            setCurrentNodeId('intro_chichi');
            setNodeHistory([]);
            setScreen('PLAYING');
          }}
          onContinue={() => {
            if (autoSaveData && STORY_NODES[autoSaveData.currentNodeId]) {
              setCurrentNodeId(autoSaveData.currentNodeId);
              setNodeHistory(autoSaveData.nodeHistory || []);
              setScreen('PLAYING');
            }
          }}
          hasAutoSave={Boolean(autoSaveData && STORY_NODES[autoSaveData.currentNodeId])}
          autoSaveNodeId={autoSaveData?.currentNodeId}
          onOpenCharacters={navigateToCharacters}
          onOpenEndings={navigateToEndings}
          unlockedEndings={unlockedEndings}
          isMusicPlaying={isMusicEnabled}
          onToggleMusic={toggleMusic}
        />
      )}

      {/* SCREEN 2: CHARACTERS & MONSTERS CODEX (Back button returns to PREVIOUS page) */}
      {screen === 'CHARACTERS' && (
        <CharactersCodex onBack={handleBackToPreviousScreen} />
      )}

      {/* SCREEN 3: TIMELINE ARCHIVE & ENDINGS (Back button returns to PREVIOUS page) */}
      {screen === 'ENDINGS_GALLERY' && (
        <EndingsGallery
          unlockedEndings={unlockedEndings}
          onBack={handleBackToPreviousScreen}
          onPlayBranch={(nodeId) => {
            setNodeHistory((prev) => [...prev, currentNodeId]);
            setCurrentNodeId(nodeId);
            setScreen('PLAYING');
          }}
          onViewCredits={(endingId) => {
            setActiveCreditsEnding(endingId);
            setShowCredits(true);
          }}
        />
      )}

      {/* SCREEN 4: PLAYING THE STORY MODE */}
      {screen === 'PLAYING' && (
        <div className="relative w-full h-full flex flex-col justify-between overflow-hidden">
          
          {/* Dynamic Visual Scene Background */}
          <div
            className="absolute inset-0 z-0 transition-all duration-700 filter brightness-90"
            style={getBackgroundStyle()}
          >
            <div className="absolute inset-0 bg-radial-[circle_at_center,transparent_40%,rgba(0,0,0,0.85)_100%]" />
            <div className="absolute inset-0 scanlines opacity-25 pointer-events-none" />
          </div>

          {/* ============================================================== */}
          {/* TOP RPG HUD BAR                                                */}
          {/* ============================================================== */}
          <header className="relative z-20 w-full px-4 py-2.5 bg-black/80 backdrop-blur-md border-b border-slate-800 flex items-center justify-between">
            {/* Left: Previous Page / Home / Chapter */}
            <div className="flex items-center gap-2 md:gap-3">
              {/* Back to previous story node button */}
              {nodeHistory.length > 0 && (
                <button
                  onClick={() => {
                    sound.playSelect();
                    handlePrev();
                  }}
                  type="button"
                  className="px-2.5 py-1.5 rounded-md bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white transition-colors cursor-pointer flex items-center gap-1 text-[11px] font-pixel"
                  title="Go back to previous page in story"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">PREV</span>
                </button>
              )}

              <button
                onClick={() => {
                  sound.playSelect();
                  saveCurrentProgress(currentNodeId, nodeHistory);
                  setScreen('TITLE');
                }}
                type="button"
                className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Save & Return to Title Menu"
              >
                <Home className="w-4 h-4" />
              </button>

              <div className="flex flex-col">
                <span className="font-pixel text-[11px] md:text-xs text-yellow-300 gold-glow">
                  The Gem of Memorias
                </span>
                <span className="text-[10px] text-slate-400 font-medium">
                  {currentNode.chapter}
                </span>
              </div>
            </div>

            {/* Right Controls: Potions HUD, Music, SFX, Codex, Endings */}
            <div className="flex items-center gap-2">
              {/* Quick Potions HUD button */}
              <button
                onClick={() => {
                  sound.playSelect();
                  setShowInventory(!showInventory);
                }}
                type="button"
                className="px-2.5 py-1 rounded bg-slate-900 border border-amber-500/50 hover:border-amber-400 text-amber-300 text-xs font-pixel flex items-center gap-1.5 cursor-pointer shadow-sm"
                title="View Potions & Inventory"
              >
                <FlaskConical className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">POTIONS</span>
              </button>

              {/* Characters Reference */}
              <button
                onClick={navigateToCharacters}
                type="button"
                className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="Codex / Characters Lore"
              >
                <BookOpen className="w-4 h-4" />
              </button>

              {/* Endings Archive */}
              <button
                onClick={navigateToEndings}
                type="button"
                className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title="View Endings"
              >
                <Award className="w-4 h-4" />
              </button>

              {/* Procedural RPG BGM Toggle */}
              <button
                onClick={toggleMusic}
                type="button"
                className={`p-1.5 rounded-md transition-colors cursor-pointer ${
                  isMusicEnabled ? 'text-emerald-400 hover:bg-slate-800' : 'text-slate-600 hover:bg-slate-800'
                }`}
                title={isMusicEnabled ? 'Mute Music' : 'Enable 8-Bit RPG BGM'}
              >
                <Music className="w-4 h-4" />
              </button>

              {/* Sound SFX Toggle */}
              <button
                onClick={toggleSound}
                type="button"
                className="p-1.5 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                title={isMuted ? 'Unmute SFX' : 'Mute SFX'}
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>
          </header>

          {/* ============================================================== */}
          {/* QUICK POTIONS INVENTORY DRAWER (Overlay)                       */}
          {/* ============================================================== */}
          {showInventory && (
            <div className="absolute top-14 right-4 z-40 w-80 rpg-box-gold rounded-xl p-4 shadow-2xl backdrop-blur-md">
              <div className="flex items-center justify-between pb-2 mb-3 border-b border-amber-500/30">
                <span className="font-pixel text-xs text-yellow-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
                  HERO INVENTORY
                </span>
                <button
                  onClick={() => setShowInventory(false)}
                  className="text-slate-400 hover:text-white font-pixel text-xs cursor-pointer"
                >
                  ✕
                </button>
              </div>

              <div className="flex flex-col gap-2 text-xs font-sans">
                <div className="p-2 rounded bg-black/60 border border-cyan-500/30 flex items-center justify-between">
                  <div>
                    <span className="font-pixel text-[10px] text-cyan-300 block">Potion of Elixir</span>
                    <span className="text-[11px] text-slate-400">Restores stamina & magic (Last in Universe)</span>
                  </div>
                  <span className="font-pixel text-xs text-emerald-400">x1</span>
                </div>

                <div className="p-2 rounded bg-black/60 border border-red-500/30 flex items-center justify-between">
                  <div>
                    <span className="font-pixel text-[10px] text-red-300 block">Potion of Wrath</span>
                    <span className="text-[11px] text-slate-400">Crimson attack boost vs Vecna & Basilisk</span>
                  </div>
                  <span className="font-pixel text-xs text-red-400">x1</span>
                </div>

                <div className="p-2 rounded bg-black/60 border border-amber-500/30 flex items-center justify-between">
                  <div>
                    <span className="font-pixel text-[10px] text-amber-300 block">Potion of Strength</span>
                    <span className="text-[11px] text-slate-400">Titan fortitude vs Abstract Daddy</span>
                  </div>
                  <span className="font-pixel text-xs text-amber-400">x1</span>
                </div>

                <div className="p-2 rounded bg-black/60 border border-purple-500/30 flex items-center justify-between">
                  <div>
                    <span className="font-pixel text-[10px] text-purple-300 block">Polyjuice Potion</span>
                    <span className="text-[11px] text-slate-400">Illusory disguise & deception vs Basilisk</span>
                  </div>
                  <span className="font-pixel text-xs text-purple-400">x1</span>
                </div>

                <div className="p-2 rounded bg-emerald-950/60 border border-emerald-500/50 mt-1 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span className="text-[11px] text-emerald-200">
                    Equipped: Enchanted Sword with Green Gem & Guardian Armor
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* CENTER STAGE: BOOMERANG MOVING PHOTO CHARACTERS & MONSTERS     */}
          {/* ============================================================== */}
          <main className="relative z-10 flex-1 w-full flex items-center justify-center p-2">
            <BoomerangCharacter
              characterId={currentNode.activeCharacter}
              companionId={currentNode.companionCharacter}
              chichiOutfit={currentNode.chichiOutfit}
              characterExpression={currentNode.characterExpression}
              pose={currentNode.characterPose}
              chapter={currentNode.chapter}
              storyNodeId={currentNode.id}
              monsterId={currentNode.activeMonster}
              monsterHp={currentNode.monsterHp}
              monsterMaxHp={currentNode.monsterMaxHp}
              isCombatScene={Boolean(currentNode.activeMonster)}
            />
          </main>

          {/* ============================================================== */}
          {/* CENTER CHOICE MODAL: ONLY APPEARS AFTER PLAYER CLICKS NEXT     */}
          {/* TO PROCEED TO THE DECISION AFTER READING COMPLETE TEXT         */}
          {/* ============================================================== */}
          {currentNode.choices && currentNode.choices.length > 0 && isChoiceRevealed && (
            <ChoiceModal
              key={currentNode.id}
              choices={currentNode.choices}
              onSelectChoice={handleSelectChoice}
            />
          )}

          {/* ============================================================== */}
          {/* ENDING BANNER (If story reached one of the 3 endings)          */}
          {/* ============================================================== */}
          {currentNode.endingReached && (
            <div className="relative z-20 w-full max-w-5xl mx-auto px-4 mb-2">
              <div className={`p-4 rounded-xl border-2 flex items-center justify-between ${
                currentNode.endingReached === 'ENDING_1'
                  ? 'bg-emerald-950/90 border-emerald-400 text-emerald-100 shadow-[0_0_25px_rgba(16,185,129,0.5)]'
                  : 'bg-red-950/90 border-red-500 text-red-100 shadow-[0_0_25px_rgba(239,68,68,0.5)]'
              }`}>
                <div>
                  <span className="font-pixel text-[11px] text-yellow-300 block">
                    TIMELINE COMPLETED: {currentNode.endingReached === 'ENDING_1' ? 'ENDING 1 / 3' : currentNode.endingReached === 'ENDING_2' ? 'ENDING 2 / 3' : 'ENDING 3 / 3'}
                  </span>
                  <span className="text-xs font-sans text-slate-200">
                    {currentNode.endingReached === 'ENDING_1'
                      ? 'The Power of Forgiveness · True Rescue'
                      : currentNode.endingReached === 'ENDING_2'
                      ? 'The Forgotten Plea · Gem Discarded'
                      : 'The Fallen Hero · Sacrifice in Memorias'}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      sound.playSelect();
                      setActiveCreditsEnding(currentNode.endingReached as 'ENDING_1' | 'ENDING_2' | 'ENDING_3');
                      setShowCredits(true);
                    }}
                    type="button"
                    className="px-3.5 py-1.5 rounded bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 font-pixel text-xs text-black font-bold border border-yellow-200 cursor-pointer flex items-center gap-1.5 shadow-[0_0_15px_rgba(245,158,11,0.6)] animate-pulse"
                  >
                    <span>🎬</span>
                    <span>END CREDITS</span>
                  </button>
                  <button
                    onClick={() => {
                      sound.playSelect();
                      setNodeHistory([]);
                      setCurrentNodeId('intro_chichi');
                    }}
                    type="button"
                    className="px-3 py-1.5 rounded bg-black/60 hover:bg-black font-pixel text-xs text-white border border-white/30 cursor-pointer flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>PLAY AGAIN</span>
                  </button>
                  <button
                    onClick={navigateToEndings}
                    type="button"
                    className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-500 font-pixel text-xs text-white border border-emerald-300 cursor-pointer"
                  >
                    ARCHIVE
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* BOTTOM DIALOGUE BOX WITH TWO-STEP REVEAL & PROCEED CONTROLS    */}
          {/* ============================================================== */}
          <footer className="relative z-20 w-full px-4 pb-4">
            <DialogueBox
              speaker={currentNode.speaker}
              text={currentNode.text}
              chapter={currentNode.chapter}
              bannerKicker={currentNode.bannerKicker}
              onNext={handleNext}
              onPrev={handlePrev}
              onRevealChoices={() => setIsChoiceRevealed(true)}
              isChoiceRevealed={isChoiceRevealed}
              hasNext={Boolean(currentNode.nextNodeId || currentNode.endingReached)}
              hasPrev={nodeHistory.length > 0}
              isChoiceActive={Boolean(currentNode.choices && currentNode.choices.length > 0)}
            />
          </footer>

        </div>
      )}

      {/* ============================================================== */}
      {/* END CREDITS MODAL (For every ending + Proceed to Home)          */}
      {/* ============================================================== */}
      {showCredits && activeCreditsEnding && (
        <EndCreditsModal
          endingType={activeCreditsEnding}
          onProceedHome={() => {
            setShowCredits(false);
            setScreen('TITLE');
          }}
          onPlayAgain={() => {
            setShowCredits(false);
            setNodeHistory([]);
            setCurrentNodeId('intro_chichi');
            setScreen('PLAYING');
          }}
          onOpenArchive={() => {
            setShowCredits(false);
            navigateToEndings();
          }}
        />
      )}

    </div>
  );
}
