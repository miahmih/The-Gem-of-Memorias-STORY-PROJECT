export type GameScreen = 'TITLE' | 'PLAYING' | 'CHARACTERS' | 'ENDINGS_GALLERY';

export type CharacterId = 
  | 'chichi' 
  | 'aliere' 
  | 'jeremiah' 
  | 'narrator' 
  | 'omori' 
  | 'vecna' 
  | 'abstract_daddy' 
  | 'basilisk';

export type CharacterPose = 
  | 'normal' 
  | 'determined' 
  | 'combat' 
  | 'shocked' 
  | 'exhausted' 
  | 'compassionate'
  | 'triumphant'
  | 'fallen';

export type MonsterId = 'omori' | 'vecna' | 'abstract_daddy' | 'basilisk';

export type PotionType = 'elixir' | 'wrath' | 'strength' | 'polyjuice';

export interface PotionInfo {
  id: PotionType;
  name: string;
  tagline: string;
  description: string;
  whenToUse: string;
  color: string;
  iconBg: string;
}

export interface CharacterBio {
  id: string;
  name: string;
  subtitle: string;
  age: string;
  occupation: string;
  address: string;
  mother: string;
  father: string;
  description: string;
  strengths?: string;
  portrait: string;
}

export interface MonsterBio {
  id: MonsterId;
  name: string;
  title: string;
  appearance: string;
  abilities: string;
  weakness: string;
  howToDefeat: string;
  bestPotion: string;
  bestWeapon: string;
  finishingMove: string;
  themeColor: string;
}

export interface ChoiceOption {
  text: string;
  targetNodeId: string;
  potionRequired?: PotionType;
  potionConsumed?: PotionType;
  hpCost?: number;
  hpRestore?: number;
  badge?: string;
  variant?: 'emerald' | 'crimson' | 'gold' | 'default';
}

export interface StoryNode {
  id: string;
  title: string;
  chapter: string;
  speaker: string;
  speakerId: CharacterId;
  text: string;
  backgroundType?: 'school' | 'house' | 'forge' | 'mountain' | 'memorias' | 'boss_arena' | 'real_world_desk' | 'void';
  backgroundScene?: 
    | 'school_gate' 
    | 'classroom' 
    | 'forge_shop' 
    | 'mountain_altar' 
    | 'omori_realm' 
    | 'vecna_realm' 
    | 'abstract_daddy_realm' 
    | 'basilisk_realm' 
    | 'rescue_scene' 
    | 'exit_portal_scene' 
    | 'house' 
    | 'desk' 
    | 'void';
  backgroundImage?: string;
  activeCharacter?: CharacterId;
  companionCharacter?: CharacterId;
  chichiOutfit?: 'no_armor' | 'with_armor';
  characterExpression?: 'cheerful' | 'determined' | 'shocked' | 'angry' | 'exhausted' | 'blood_injured' | 'compassionate' | 'fallen';
  characterPose?: CharacterPose;
  activeMonster?: MonsterId;
  monsterHp?: number;
  monsterMaxHp?: number;
  choices?: ChoiceOption[];
  nextNodeId?: string;
  soundEffect?: 'select' | 'slash' | 'potion' | 'portal' | 'monster_hit' | 'victory' | 'tragedy';
  endingReached?: 'ENDING_1' | 'ENDING_2' | 'ENDING_3';
  bannerKicker?: string;
}

export interface PlayerInventory {
  potions: {
    elixir: number;
    wrath: number;
    strength: number;
    polyjuice: number;
  };
  hasSword: boolean;
  gemAttached: boolean;
  guardianArmor: boolean;
  hp: number;
  maxHp: number;
  stamina: number;
  maxStamina: number;
}
