import React, { useState } from 'react';
import { CHARACTERS_DATA, MONSTERS_DATA, POTIONS_DATA } from '../data/charactersData';
import { sound } from '../utils/audio';

interface CharactersCodexProps {
  onBack: () => void;
}

export const CharactersCodex: React.FC<CharactersCodexProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'characters' | 'monsters' | 'potions'>('characters');
  const [selectedCharIndex, setSelectedCharIndex] = useState(0);
  const [selectedMonsterIndex, setSelectedMonsterIndex] = useState(0);

  const selectedCharacter = CHARACTERS_DATA[selectedCharIndex];
  const selectedMonster = MONSTERS_DATA[selectedMonsterIndex];

  const handleTabChange = (tab: 'characters' | 'monsters' | 'potions') => {
    sound.playSelect();
    setActiveTab(tab);
  };

  return (
    <div className="relative w-full min-h-screen bg-slate-950 text-slate-100 flex flex-col p-4 md:p-8 overflow-y-auto">
      {/* Background scanlines */}
      <div className="fixed inset-0 scanlines opacity-20 pointer-events-none" />

      {/* Header Bar */}
      <div className="max-w-6xl w-full mx-auto flex items-center justify-between pb-4 border-b border-slate-800 z-10">
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              sound.playSelect();
              onBack();
            }}
            type="button"
            className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 active:scale-95 text-slate-200 font-pixel text-xs border border-slate-600 transition-colors flex items-center gap-1.5 cursor-pointer"
          >
            <span>◀</span>
            <span>BACK</span>
          </button>
          <h2 className="font-pixel text-sm md:text-lg text-yellow-300 gold-glow tracking-wider">
            ARCHIVES & CODEX
          </h2>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center gap-1 p-1 bg-slate-900 rounded-lg border border-slate-800">
          <button
            onClick={() => handleTabChange('characters')}
            type="button"
            className={`px-3 py-1.5 text-xs font-pixel rounded-md transition-all cursor-pointer ${
              activeTab === 'characters'
                ? 'bg-emerald-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            CHARACTERS
          </button>
          <button
            onClick={() => handleTabChange('monsters')}
            type="button"
            className={`px-3 py-1.5 text-xs font-pixel rounded-md transition-all cursor-pointer ${
              activeTab === 'monsters'
                ? 'bg-red-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            MONSTERS
          </button>
          <button
            onClick={() => handleTabChange('potions')}
            type="button"
            className={`px-3 py-1.5 text-xs font-pixel rounded-md transition-all cursor-pointer ${
              activeTab === 'potions'
                ? 'bg-amber-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            POTIONS
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl w-full mx-auto mt-6 z-10 flex-1">
        
        {/* ============================================================== */}
        {/* TAB 1: CHARACTERS (Chichi, Aliere Skibidi Toilet, Jeremiah)   */}
        {/* ============================================================== */}
        {activeTab === 'characters' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Character List Selector */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {CHARACTERS_DATA.map((char, index) => {
                const isSelected = selectedCharIndex === index;
                return (
                  <button
                    key={char.id}
                    onClick={() => {
                      sound.playSelect();
                      setSelectedCharIndex(index);
                    }}
                    type="button"
                    className={`w-full text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer flex items-center gap-3.5 ${
                      isSelected
                        ? 'bg-emerald-950/80 border-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.4)]'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                    }`}
                  >
                    <div className="w-14 h-14 rounded-lg overflow-hidden border border-emerald-500/40 shrink-0 bg-slate-950 flex items-center justify-center p-1">
                      <img
                        src={char.portrait}
                        alt={char.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain pixelated"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-pixel text-xs text-yellow-300 truncate">
                        {char.name}
                      </div>
                      <div className="text-[11px] text-slate-400 truncate mt-0.5 font-medium">
                        {char.occupation}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5">
                        {char.age}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Detailed Profile Card */}
            <div className="lg:col-span-8">
              <div className="rpg-box-gold rounded-xl p-6 relative">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Portrait with Boomerang Motion */}
                  <div className="flex flex-col items-center shrink-0">
                    <div className="w-48 h-48 md:w-56 md:h-56 rounded-xl overflow-hidden border-2 border-amber-400 bg-slate-900 shadow-md relative flex items-center justify-center p-2">
                      <img
                        src={selectedCharacter.portrait}
                        alt={selectedCharacter.name}
                        onError={(e) => {
                          const t = e.currentTarget;
                          if (t.src.includes('/assets/aistudio/')) {
                            t.src = t.src.replace('/assets/aistudio/', '/src/assets/images/');
                          } else if (t.src.includes('/src/assets/images/')) {
                            t.src = t.src.replace('/src/assets/images/', '/public/assets/aistudio/');
                          }
                        }}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain pixelated animate-boomerang filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]"
                      />
                      <div className="absolute top-2 right-2 bg-black/80 px-2 py-0.5 rounded text-[9px] font-pixel text-emerald-400 border border-emerald-500/30">
                        BOOMERANG ↺
                      </div>
                    </div>
                  </div>

                  {/* Character Meta Details */}
                  <div className="flex-1">
                    <div className="text-emerald-400 text-xs font-silkscreen uppercase tracking-wider">
                      {selectedCharacter.subtitle}
                    </div>
                    <h3 className="font-pixel text-lg md:text-xl text-yellow-300 gold-glow mt-1">
                      {selectedCharacter.name}
                    </h3>

                    {/* Metadata Table */}
                    <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-black/40 p-3.5 rounded-lg border border-amber-500/20 font-sans">
                      <div>
                        <span className="text-slate-400 block font-medium">Age:</span>
                        <span className="text-slate-100 font-semibold">{selectedCharacter.age}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Occupation:</span>
                        <span className="text-slate-100 font-semibold">{selectedCharacter.occupation}</span>
                      </div>
                      <div className="sm:col-span-2">
                        <span className="text-slate-400 block font-medium">Address:</span>
                        <span className="text-slate-100">{selectedCharacter.address}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Mother:</span>
                        <span className="text-slate-100 font-semibold">{selectedCharacter.mother}</span>
                      </div>
                      <div>
                        <span className="text-slate-400 block font-medium">Father:</span>
                        <span className="text-slate-100 font-semibold">{selectedCharacter.father}</span>
                      </div>
                    </div>

                    {/* Bio Description */}
                    <div className="mt-4 text-slate-200 text-sm leading-relaxed font-sans">
                      {selectedCharacter.description}
                    </div>

                    {/* Strengths Callout (for Chichi) */}
                    {selectedCharacter.strengths && (
                      <div className="mt-4 p-3 bg-emerald-950/60 rounded-lg border border-emerald-500/40 text-xs text-emerald-200 leading-relaxed font-sans">
                        <strong className="text-emerald-300 block mb-0.5 font-pixel text-[10px]">
                          GREATEST STRENGTH
                        </strong>
                        {selectedCharacter.strengths}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 2: MONSTERS (Omori, Vecna, Abstract Daddy, Basilisk)     */}
        {/* ============================================================== */}
        {activeTab === 'monsters' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: Monster Selector */}
            <div className="lg:col-span-4 flex flex-col gap-3">
              {MONSTERS_DATA.map((monster, index) => {
                const isSelected = selectedMonsterIndex === index;
                return (
                  <button
                    key={monster.id}
                    onClick={() => {
                      sound.playSelect();
                      setSelectedMonsterIndex(index);
                    }}
                    type="button"
                    className={`w-full text-left p-3.5 rounded-xl border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-red-950/80 border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                        : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 hover:bg-slate-850'
                    }`}
                  >
                    <div className="font-pixel text-xs text-red-400 truncate">
                      {monster.name}
                    </div>
                    <div className="text-[11px] text-slate-300 truncate mt-0.5 font-medium">
                      {monster.title}
                    </div>
                    <div className="text-[10px] text-slate-500 mt-1 line-clamp-1">
                      Finisher: {monster.finishingMove}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Detailed Monster Dossier */}
            <div className="lg:col-span-8">
              <div className="rpg-box-crimson rounded-xl p-6 relative">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3 border-b border-red-900/50">
                    <div>
                      <div className="text-red-400 text-xs font-silkscreen uppercase tracking-wider">
                        {selectedMonster.title}
                      </div>
                      <h3 className="font-pixel text-xl text-yellow-300 crimson-glow mt-1">
                        {selectedMonster.name}
                      </h3>
                    </div>
                    {/* Monster Artwork Badge */}
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-lg overflow-hidden border-2 border-red-500 shadow-lg shrink-0 bg-black">
                      <img
                        src={`/assets/aistudio/${
                          selectedMonster.id === 'omori' ? 'image_8c9821e3.png' :
                          selectedMonster.id === 'vecna' ? 'image_63088192.png' :
                          selectedMonster.id === 'abstract_daddy' ? 'image_230f7eb9.png' :
                          'image_cd1efa43.png'
                        }`}
                        alt={selectedMonster.name}
                        onError={(e) => {
                          const t = e.currentTarget;
                          if (!t.src.includes('/public/assets/')) {
                            t.src = t.src.replace('/assets/', '/public/assets/');
                          }
                        }}
                        className="w-full h-full object-cover pixelated"
                      />
                    </div>
                  </div>

                  {/* Battle Tactics Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-sans">
                    <div className="bg-black/50 p-3 rounded-lg border border-red-900/40">
                      <strong className="text-red-400 block font-pixel text-[10px] mb-1">
                        APPEARANCE
                      </strong>
                      <p className="text-slate-200">{selectedMonster.appearance}</p>
                    </div>

                    <div className="bg-black/50 p-3 rounded-lg border border-red-900/40">
                      <strong className="text-purple-400 block font-pixel text-[10px] mb-1">
                        ABILITIES
                      </strong>
                      <p className="text-slate-200">{selectedMonster.abilities}</p>
                    </div>

                    <div className="bg-black/50 p-3 rounded-lg border border-red-900/40">
                      <strong className="text-amber-400 block font-pixel text-[10px] mb-1">
                        WEAKNESS
                      </strong>
                      <p className="text-slate-200">{selectedMonster.weakness}</p>
                    </div>

                    <div className="bg-black/50 p-3 rounded-lg border border-red-900/40">
                      <strong className="text-emerald-400 block font-pixel text-[10px] mb-1">
                        HOW TO DEFEAT
                      </strong>
                      <p className="text-slate-200">{selectedMonster.howToDefeat}</p>
                    </div>
                  </div>

                  {/* Equipment & Tactical Matrix */}
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-red-500/30 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs font-sans">
                    <div>
                      <span className="text-slate-400 block text-[11px]">Recommended Potion:</span>
                      <span className="text-amber-300 font-pixel text-[11px]">{selectedMonster.bestPotion}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Required Weapon:</span>
                      <span className="text-emerald-300 font-pixel text-[11px]">{selectedMonster.bestWeapon}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block text-[11px]">Finishing Move:</span>
                      <span className="text-cyan-300 font-pixel text-[11px]">{selectedMonster.finishingMove}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ============================================================== */}
        {/* TAB 3: POTIONS & THEIR STRATEGIC USES                         */}
        {/* ============================================================== */}
        {activeTab === 'potions' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {POTIONS_DATA.map((potion) => (
              <div
                key={potion.id}
                className="rpg-box rounded-xl p-5 relative flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-silkscreen text-cyan-400 uppercase tracking-wider">
                      {potion.tagline}
                    </span>
                    <span className={`text-[10px] font-pixel px-2 py-0.5 rounded border ${potion.iconBg}`}>
                      POTION
                    </span>
                  </div>

                  <h3 className="font-pixel text-base text-yellow-300 mt-2">
                    {potion.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-200 leading-relaxed font-sans">
                    {potion.description}
                  </p>
                </div>

                <div className="mt-4 p-3 bg-black/50 rounded-lg border border-slate-700/60 text-xs font-sans">
                  <strong className="text-emerald-400 block font-pixel text-[10px] mb-0.5">
                    WHEN TO USE IN COMBAT
                  </strong>
                  <p className="text-slate-300">{potion.whenToUse}</p>
                </div>
              </div>
            ))}

            {/* Special Artifact: The Enchanted Sword & Gem */}
            <div className="rpg-box-emerald md:col-span-2 rounded-xl p-5 flex flex-col md:flex-row gap-5 items-center">
              <div className="text-4xl">⚔️💎</div>
              <div className="flex-1 font-sans text-xs">
                <div className="font-pixel text-sm text-emerald-300">
                  Enchanted Sword with the Green Gem
                </div>
                <p className="text-slate-200 text-sm mt-1 leading-relaxed">
                  Socketed with the enigmatic gem Aliere bestowed upon Chichi. The emerald gem channels pure emotional determination and cuts through eldritch psychic illusions created by Omori, Vecna, Abstract Daddy, and the Basilisk.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
