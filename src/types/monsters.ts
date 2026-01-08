/**
 * Monster/Enemy Type Definitions
 * Extracted from ShatteredFate RPG Maker project
 */

// Action condition types for enemy AI
export enum ActionConditionType {
  Always = 0,
  Turn = 1,
  HP = 2,
  MP = 3,
  State = 4,
  PartyLevel = 5,
  Switch = 6,
}

// Drop item types
export enum DropItemKind {
  None = 0,
  Item = 1,
  Weapon = 2,
  Armor = 3,
}

/**
 * Enemy AI action pattern
 */
export interface MonsterAction {
  skillId: number; // ID of the skill to use
  conditionType: ActionConditionType; // When this action can be used
  conditionParam1: number; // First parameter (e.g., turn number, HP threshold)
  conditionParam2: number; // Second parameter (e.g., turn interval)
  rating: number; // Priority/weight for action selection (higher = more likely)
}

/**
 * Item drop configuration
 */
export interface DropItem {
  kind: DropItemKind; // Type of item
  dataId: number; // ID of the item/weapon/armor
  denominator: number; // Drop rate (1/denominator chance)
}

/**
 * Trait/passive effect
 * RPG Maker trait codes:
 * 22 = Action times (attack frequency)
 * 31 = Special flag
 * 13 = Debuff rate
 */
export interface MonsterTrait {
  code: number; // Trait type code
  dataId: number; // Data reference ID
  value: number; // Trait value/multiplier
}

/**
 * Core monster statistics
 * Index mapping from RPG Maker params array:
 * [0] HP, [1] MP, [2] ATK, [3] DEF, [4] MAT, [5] MDF, [6] AGI, [7] LCK
 */
export interface MonsterStats {
  hp: number; // Hit Points
  mp: number; // Magic Points
  atk: number; // Attack power
  def: number; // Defense
  mat: number; // Magic Attack
  mdf: number; // Magic Defense
  agi: number; // Agility/Speed
  lck: number; // Luck
}

/**
 * Complete monster/enemy definition
 */
export interface Monster {
  id: number; // Unique monster ID
  name: string; // Display name
  battlerName: string; // Sprite/image filename (without extension)
  battlerHue: number; // Color hue shift (0-360)

  // Stats
  stats: MonsterStats;

  // Rewards
  exp: number; // Experience points awarded
  gold: number; // Gold/currency awarded

  // Combat behavior
  actions: MonsterAction[]; // AI action patterns
  dropItems: DropItem[]; // Possible item drops
  traits: MonsterTrait[]; // Passive abilities/traits

  // Metadata
  note: string; // Custom notes/tags (e.g., <Floating>, <no breathing>)

  // Display preferences (for easy customization)
  sprite?: string; // Override sprite path (relative to public/assets/enemies/)
  emoji?: string; // Simple emoji fallback for testing
}

/**
 * Monster tier/category for organization
 */
export enum MonsterTier {
  Trash = 'trash', // Weak enemies (Bats, Rats, Slimes)
  Common = 'common', // Standard enemies (Soldiers, Bandits)
  Elite = 'elite', // Tough enemies (Guards, Rogues)
  MiniBoss = 'miniboss', // Named enemies (Helga, Jayne)
  Boss = 'boss', // Major bosses (Guardian of Light)
}

/**
 * Extended monster with game-specific metadata
 */
export interface GameMonster extends Monster {
  tier: MonsterTier;
  description?: string; // Flavor text
  encounterWeight?: number; // Spawn weight for random encounters
}
