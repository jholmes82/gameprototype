/**
 * Monster Database
 * Extracted from ShatteredFate RPG Maker project (Enemies.json)
 *
 * This file contains all enemy definitions with stats, AI behaviors, and rewards.
 * Only includes named enemies (filters out empty placeholder entries).
 */

import {
  Monster,
  GameMonster,
  MonsterTier,
  ActionConditionType,
  DropItemKind
} from '../types/monsters';

/**
 * Raw monster data converted from RPG Maker format
 * These are the 26 defined enemies from the original game
 */
export const MONSTERS: GameMonster[] = [
  // ===== TRASH TIER - Basic Enemies =====
  {
    id: 1,
    name: 'Bat',
    battlerName: 'Bat2',
    battlerHue: 0,
    stats: { hp: 75, mp: 0, atk: 7, def: 12, mat: 1, mdf: 1, agi: 11, lck: 1 },
    exp: 9,
    gold: 4,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '<Floating>',
    tier: MonsterTier.Trash,
    description: 'A small flying creature that dwells in caves.',
    emoji: '🦇'
  },
  {
    id: 2,
    name: 'Slime',
    battlerName: 'slime2',
    battlerHue: 0,
    stats: { hp: 100, mp: 0, atk: 6, def: 12, mat: 1, mdf: 1, agi: 10, lck: 10 },
    exp: 11,
    gold: 5,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.Item, dataId: 1, denominator: 12 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Trash,
    description: 'A gelatinous blob that absorbs anything it touches.',
    emoji: '🟢'
  },
  {
    id: 5,
    name: 'Hornet',
    battlerName: 'Hornet',
    battlerHue: 0,
    stats: { hp: 100, mp: 0, atk: 10, def: 10, mat: 30, mdf: 10, agi: 20, lck: 10 },
    exp: 11,
    gold: 2,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 13, conditionType: ActionConditionType.HP, conditionParam1: 0, conditionParam2: 0.5, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Trash,
    description: 'An aggressive insect that becomes desperate when wounded.',
    emoji: '🐝'
  },
  {
    id: 16,
    name: 'Rat',
    battlerName: 'Rat',
    battlerHue: 0,
    stats: { hp: 200, mp: 0, atk: 8, def: 10, mat: 10, mdf: 10, agi: 12, lck: 10 },
    exp: 12,
    gold: 0,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.Item, dataId: 5, denominator: 20 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Trash,
    description: 'A diseased rodent that scurries through dark places.',
    emoji: '🐀'
  },

  // ===== COMMON TIER - Standard Enemies =====
  {
    id: 3,
    name: 'Shrewm',
    battlerName: 'Mushroom',
    battlerHue: 0,
    stats: { hp: 100, mp: 0, atk: 6, def: 10, mat: 30, mdf: 30, agi: 22, lck: 30 },
    exp: 11,
    gold: 5,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 48, conditionType: ActionConditionType.Turn, conditionParam1: 1, conditionParam2: 0, rating: 5 } // Poison Gas
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '<no breathing>',
    tier: MonsterTier.Common,
    description: 'A toxic mushroom creature that releases poisonous spores.',
    emoji: '🍄'
  },
  {
    id: 4,
    name: 'Gibloblin',
    battlerName: 'HumpBack',
    battlerHue: 293,
    stats: { hp: 160, mp: 0, atk: 9, def: 15, mat: 30, mdf: 30, agi: 22, lck: 30 },
    exp: 16,
    gold: 8,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 14, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 3 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Common,
    description: 'A hunched goblin-like creature with surprising strength.',
    emoji: '👹'
  },
  {
    id: 8,
    name: 'Soldier',
    battlerName: 'Soldier',
    battlerHue: 0,
    stats: { hp: 300, mp: 0, atk: 8, def: 11, mat: 10, mdf: 10, agi: 10, lck: 10 },
    exp: 25,
    gold: 10,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 2, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 2 } // Guard
    ],
    dropItems: [
      { kind: DropItemKind.Armor, dataId: 21, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Common,
    description: 'A trained soldier equipped with standard military gear.',
    emoji: '⚔️'
  },
  {
    id: 17,
    name: 'Zombie',
    battlerName: 'Zombie2',
    battlerHue: 350,
    stats: { hp: 350, mp: 0, atk: 20, def: 30, mat: 10, mdf: 10, agi: 10, lck: 10 },
    exp: 40,
    gold: 0,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Common,
    description: 'An undead creature that shambles toward its prey.',
    emoji: '🧟'
  },

  // ===== ELITE TIER - Tough Enemies =====
  {
    id: 6,
    name: 'Forest Bandit',
    battlerName: 'sv_forestBandit',
    battlerHue: 0,
    stats: { hp: 450, mp: 0, atk: 12, def: 15, mat: 10, mdf: 10, agi: 25, lck: 10 },
    exp: 23,
    gold: 10,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 42, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.Item, dataId: 4, denominator: 20 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Elite,
    description: 'A skilled outlaw who attacks travelers in the forest.',
    emoji: '🏹'
  },
  {
    id: 9,
    name: 'Boathouse Guard',
    battlerName: 'Soldier',
    battlerHue: 284,
    stats: { hp: 600, mp: 0, atk: 14, def: 14, mat: 10, mdf: 10, agi: 10, lck: 10 },
    exp: 60,
    gold: 40,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 13, conditionType: ActionConditionType.HP, conditionParam1: 0, conditionParam2: 0.3, rating: 6 }
    ],
    dropItems: [
      { kind: DropItemKind.Item, dataId: 1, denominator: 1 },
      { kind: DropItemKind.Armor, dataId: 22, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Elite,
    description: 'An elite guard defending the boathouse.',
    emoji: '🛡️'
  },
  {
    id: 15,
    name: 'Rogue',
    battlerName: 'Rogue',
    battlerHue: 0,
    stats: { hp: 200, mp: 0, atk: 8, def: 8, mat: 10, mdf: 10, agi: 14, lck: 10 },
    exp: 25,
    gold: 15,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 13, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 4 }, // Dual Attack
      { skillId: 3, conditionType: ActionConditionType.Turn, conditionParam1: 5, conditionParam2: 0, rating: 5 } // Escape
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '<Sideview Battler: rogue>',
    tier: MonsterTier.Elite,
    description: 'A nimble thief with quick attacks and evasion skills.',
    emoji: '🗡️'
  },
  {
    id: 18,
    name: 'Ruins Guardian',
    battlerName: 'Paladin_m',
    battlerHue: 247,
    stats: { hp: 500, mp: 0, atk: 25, def: 40, mat: 10, mdf: 10, agi: 10, lck: 10 },
    exp: 45,
    gold: 0,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Elite,
    description: 'An ancient paladin bound to protect sacred ruins.',
    emoji: '⚔️'
  },
  {
    id: 21,
    name: 'Desert Bandit',
    battlerName: 'Bandit2',
    battlerHue: 0,
    stats: { hp: 400, mp: 0, atk: 14, def: 17, mat: 10, mdf: 10, agi: 14, lck: 10 },
    exp: 23,
    gold: 7,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.Item, dataId: 4, denominator: 20 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Elite,
    description: 'A desert-hardened criminal who preys on caravans.',
    emoji: '🏜️'
  },
  {
    id: 22,
    name: 'Ruins Rat',
    battlerName: 'Rat',
    battlerHue: 277,
    stats: { hp: 400, mp: 0, atk: 14, def: 13, mat: 10, mdf: 10, agi: 12, lck: 10 },
    exp: 22,
    gold: 10,
    actions: [
      { skillId: 14, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 0, denominator: 20 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Elite,
    description: 'A mutated rat grown large from feeding on ancient magic.',
    emoji: '🐀'
  },
  {
    id: 24,
    name: 'Dungeon Slime',
    battlerName: 'Clay Slime',
    battlerHue: 0,
    stats: { hp: 1000, mp: 0, atk: 25, def: 10, mat: 10, mdf: 10, agi: 10, lck: 10 },
    exp: 35,
    gold: 17,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Elite,
    description: 'A massive acidic slime that dwells in dungeon depths.',
    emoji: '🟤'
  },
  {
    id: 25,
    name: 'Evil Fae',
    battlerName: 'Fairy',
    battlerHue: 199,
    stats: { hp: 1200, mp: 0, atk: 20, def: 10, mat: 35, mdf: 10, agi: 10, lck: 10 },
    exp: 36,
    gold: 18,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 4 },
      { skillId: 45, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Elite,
    description: 'A corrupted fairy that uses dark magic.',
    emoji: '🧚'
  },

  // ===== MINIBOSS TIER - Named Enemies =====
  {
    id: 7,
    name: 'Jayne',
    battlerName: 'Actor2_3',
    battlerHue: 274,
    stats: { hp: 755, mp: 100, atk: 10, def: 10, mat: 24, mdf: 25, agi: 10, lck: 10 },
    exp: 0,
    gold: 90,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.HP, conditionParam1: 0.4, conditionParam2: 1, rating: 5 },
      { skillId: 8, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 3 }, // Heal
      { skillId: 19, conditionType: ActionConditionType.HP, conditionParam1: 0, conditionParam2: 0.4, rating: 5 } // Fire
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 0, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '<Sideview Battler: support1battlerbak>',
    tier: MonsterTier.MiniBoss,
    description: 'A cunning antagonist who seeks Rosa for his own purposes.',
    emoji: '👤'
  },
  {
    id: 12,
    name: 'Paladin Guard',
    battlerName: 'Actor1_7',
    battlerHue: 0,
    stats: { hp: 300, mp: 0, atk: 10, def: 8, mat: 10, mdf: 10, agi: 10, lck: 10 },
    exp: 25,
    gold: 5,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 }
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.MiniBoss,
    description: 'An elite paladin sworn to protect sacred sites.',
    emoji: '🛡️'
  },
  {
    id: 19,
    name: 'Wisp',
    battlerName: 'Wisp View3',
    battlerHue: 0,
    stats: { hp: 400, mp: 0, atk: 28, def: 10, mat: 40, mdf: 10, agi: 20, lck: 10 },
    exp: 0,
    gold: 0,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 20, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 } // Spark
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.15 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '<Floating>',
    tier: MonsterTier.MiniBoss,
    description: 'A mystical spirit of pure magical energy.',
    emoji: '✨'
  },

  // ===== BOSS TIER - Major Bosses =====
  {
    id: 20,
    name: 'Helga',
    battlerName: 'Assassin',
    battlerHue: 159,
    stats: { hp: 2800, mp: 0, atk: 35, def: 40, mat: 45, mdf: 10, agi: 25, lck: 10 },
    exp: 400,
    gold: 150,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 46, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 3 }, // Wind Blast
      { skillId: 47, conditionType: ActionConditionType.HP, conditionParam1: 0, conditionParam2: 0.35, rating: 5 } // Banshee Wail
    ],
    dropItems: [
      { kind: DropItemKind.Armor, dataId: 52, denominator: 1 } // Helga's Necklace
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '<Sideview Battler: support1battler>',
    tier: MonsterTier.Boss,
    description: 'A deadly assassin and major antagonist in the story.',
    emoji: '⚔️'
  },
  {
    id: 23,
    name: 'Guardian of Light',
    battlerName: 'Angel2',
    battlerHue: 0,
    stats: { hp: 5000, mp: 0, atk: 40, def: 12, mat: 40, mdf: 10, agi: 22, lck: 10 },
    exp: 0,
    gold: 0,
    actions: [
      { skillId: 1, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 },
      { skillId: 43, conditionType: ActionConditionType.Always, conditionParam1: 0, conditionParam2: 0, rating: 5 } // Holy Blast
    ],
    dropItems: [
      { kind: DropItemKind.None, dataId: 1, denominator: 1 }
    ],
    traits: [
      { code: 22, dataId: 0, value: 0.95 },
      { code: 22, dataId: 1, value: 0.05 },
      { code: 31, dataId: 1, value: 0 }
    ],
    note: '',
    tier: MonsterTier.Boss,
    description: 'A divine being of immense power protecting sacred realms.',
    emoji: '😇'
  }
];

/**
 * Helper function to get monster by ID
 */
export function getMonsterById(id: number): GameMonster | undefined {
  return MONSTERS.find(m => m.id === id);
}

/**
 * Helper function to get monsters by tier
 */
export function getMonstersByTier(tier: MonsterTier): GameMonster[] {
  return MONSTERS.filter(m => m.tier === tier);
}

/**
 * Helper function to get random monster from a tier
 */
export function getRandomMonsterFromTier(tier: MonsterTier): GameMonster | undefined {
  const monsters = getMonstersByTier(tier);
  if (monsters.length === 0) return undefined;
  return monsters[Math.floor(Math.random() * monsters.length)];
}

/**
 * Get asset path for monster sprite
 * This makes it easy to swap out images - just replace the file in public/assets/enemies/
 */
export function getMonsterSpritePath(monster: GameMonster): string {
  // If custom sprite path is set, use that
  if (monster.sprite) {
    return `/assets/enemies/${monster.sprite}`;
  }

  // Otherwise use the original battler name from RPG Maker
  return `/assets/enemies/${monster.battlerName}.png`;
}

/**
 * Get fallback emoji for monster (useful during development/testing)
 */
export function getMonsterEmoji(monster: GameMonster): string {
  return monster.emoji || '👾';
}
