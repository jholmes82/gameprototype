/**
 * Character Class Definitions
 * Fantasy RPG Classes with unique abilities
 */

import { ClassType, AbilityType, TargetType } from '../types/classes';

// Re-export types for convenience
export { ClassType, AbilityType, TargetType };

// =============================================================================
// ABILITIES
// =============================================================================

export const ABILITIES = {
  // Universal Abilities (all classes have these)
  attack: {
    id: 1,
    name: 'Attack',
    description: 'Basic physical attack',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 0,
    icon: '⚔️',
    damageMultiplier: 4,
  },
  defend: {
    id: 2,
    name: 'Defend',
    description: 'Take a defensive stance',
    type: AbilityType.Buff,
    targetType: TargetType.Self,
    mpCost: 0,
    icon: '🛡️',
    buffType: 'def',
    buffAmount: 30,
    duration: 1,
  },

  // Paladin Abilities
  retribution: {
    id: 3,
    name: 'Retribution',
    description: 'Holy attack that increases with missing HP',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 15,
    icon: '⚡',
    damageMultiplier: 4,
    scaleWithMissingHp: true,
  },
  divineHeal: {
    id: 4,
    name: 'Divine Heal',
    description: 'Heal all other players based on strength',
    type: AbilityType.Heal,
    targetType: TargetType.AllAllies,
    mpCost: 25,
    icon: '✨',
    healingMultiplier: 2, // Scales with ATK
  },
  coveringDefense: {
    id: 5,
    name: 'Covering Defense',
    description: 'Forces next enemy attack to target Paladin',
    type: AbilityType.Special,
    targetType: TargetType.Self,
    mpCost: 20,
    icon: '🛡️',
    effect: 'taunt',
    duration: 1,
  },

  // Rogue Abilities
  sneakAttack: {
    id: 6,
    name: 'Sneak Attack',
    description: 'Delayed attack for 3x damage (can be interrupted)',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 20,
    icon: '🗡️',
    damageMultiplier: 12, // 3x normal
    delayed: true,
  },
  evasiveManeuvers: {
    id: 7,
    name: 'Evasive Maneuvers',
    description: 'Increase evasion chance for next 2 turns',
    type: AbilityType.Buff,
    targetType: TargetType.Self,
    mpCost: 15,
    icon: '💨',
    buffType: 'evasion',
    buffAmount: 50,
    duration: 2,
  },
  poisonBlade: {
    id: 8,
    name: 'Poison Blade',
    description: 'Add poison to attacks for next 3 turns',
    type: AbilityType.Buff,
    targetType: TargetType.Self,
    mpCost: 18,
    icon: '☠️',
    buffType: 'poison',
    duration: 3,
  },

  // Archer Abilities
  rapidShot: {
    id: 9,
    name: 'Rapid Shot',
    description: 'Attack 2-5 times randomly',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 20,
    icon: '🏹',
    damageMultiplier: 4,
    multiHit: true,
    minHits: 2,
    maxHits: 5,
  },
  aimedShot: {
    id: 10,
    name: 'Aimed Shot',
    description: 'Hits 2x as hard, decreases speed by 10%',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 15,
    icon: '🎯',
    damageMultiplier: 8, // 2x normal
    speedPenalty: 0.9, // 10% speed reduction
  },
  manaShot: {
    id: 11,
    name: 'Mana Shot',
    description: 'Restore 100 MP to lowest mana ally',
    type: AbilityType.Special,
    targetType: TargetType.SingleAlly,
    mpCost: 10,
    icon: '💙',
    manaRestore: 100,
  },

  // Caster Abilities
  heal: {
    id: 12,
    name: 'Heal',
    description: 'Heal lowest health ally for 25% + magic damage',
    type: AbilityType.Heal,
    targetType: TargetType.SingleAlly,
    mpCost: 20,
    icon: '💚',
    healingBase: 0.25, // 25% of max HP
    healingMagicMultiplier: 1.5,
  },
  fireball: {
    id: 13,
    name: 'Fireball',
    description: 'Hit all enemies with magic attack',
    type: AbilityType.Magic,
    targetType: TargetType.AllEnemies,
    mpCost: 30,
    icon: '🔥',
    damageMultiplier: 1.4,
    basePower: 100,
  },
  shimmer: {
    id: 14,
    name: 'Shimmer',
    description: 'Increase mage evasion by 50%',
    type: AbilityType.Buff,
    targetType: TargetType.Self,
    mpCost: 15,
    icon: '✨',
    buffType: 'evasion',
    buffAmount: 50,
    duration: 3,
  },
};

// =============================================================================
// CLASSES
// =============================================================================

export const CLASSES = {
  [ClassType.Paladin]: {
    id: ClassType.Paladin,
    name: 'Paladin',
    description: 'A strong defensive fighter with light healing abilities',
    baseStats: {
      hpMod: 1.3,
      mpMod: 0.9,
      atkMod: 1.1,
      defMod: 1.4,
      matMod: 0.7,
      mdfMod: 1.2,
      agiMod: 0.8,
    },
    abilities: [
      ABILITIES.attack,
      ABILITIES.defend,
      ABILITIES.retribution,
      ABILITIES.divineHeal,
      ABILITIES.coveringDefense,
    ],
    icon: '🛡️',
  },

  [ClassType.Rogue]: {
    id: ClassType.Rogue,
    name: 'Rogue',
    description: 'A damage dealing evasive fighter',
    baseStats: {
      hpMod: 0.9,
      mpMod: 0.85,
      atkMod: 1.25,
      defMod: 0.8,
      matMod: 0.7,
      mdfMod: 0.8,
      agiMod: 1.4,
    },
    abilities: [
      ABILITIES.attack,
      ABILITIES.defend,
      ABILITIES.sneakAttack,
      ABILITIES.evasiveManeuvers,
      ABILITIES.poisonBlade,
    ],
    icon: '🗡️',
  },

  [ClassType.Archer]: {
    id: ClassType.Archer,
    name: 'Archer',
    description: 'Ranged fighter with versatile shot techniques',
    baseStats: {
      hpMod: 0.95,
      mpMod: 0.9,
      atkMod: 1.2,
      defMod: 0.85,
      matMod: 0.75,
      mdfMod: 0.85,
      agiMod: 1.25,
    },
    abilities: [
      ABILITIES.attack,
      ABILITIES.defend,
      ABILITIES.rapidShot,
      ABILITIES.aimedShot,
      ABILITIES.manaShot,
    ],
    icon: '🏹',
  },

  [ClassType.Caster]: {
    id: ClassType.Caster,
    name: 'Caster',
    description: 'Magic user with healing and offensive spells',
    baseStats: {
      hpMod: 0.85,
      mpMod: 1.4,
      atkMod: 0.7,
      defMod: 0.75,
      matMod: 1.45,
      mdfMod: 1.15,
      agiMod: 0.95,
    },
    abilities: [
      ABILITIES.attack,
      ABILITIES.defend,
      ABILITIES.heal,
      ABILITIES.fireball,
      ABILITIES.shimmer,
    ],
    icon: '🔮',
  },
};

// =============================================================================
// HELPER FUNCTIONS
// =============================================================================

/**
 * Get a class by its type
 */
export function getClass(classType) {
  return CLASSES[classType];
}

/**
 * Get all classes as an array
 */
export function getAllClasses() {
  return Object.values(CLASSES);
}

/**
 * Get ability by ID
 */
export function getAbility(abilityId) {
  return Object.values(ABILITIES).find(ability => ability.id === abilityId);
}

/**
 * Apply class modifiers to base stats
 */
export function applyClassModifiers(baseStats, classType) {
  const characterClass = getClass(classType);
  if (!characterClass) return baseStats;

  return {
    hp: Math.floor(baseStats.hp * characterClass.baseStats.hpMod),
    maxHp: Math.floor(baseStats.maxHp * characterClass.baseStats.hpMod),
    mp: Math.floor(baseStats.mp * characterClass.baseStats.mpMod),
    maxMp: Math.floor(baseStats.maxMp * characterClass.baseStats.mpMod),
    atk: Math.floor(baseStats.atk * characterClass.baseStats.atkMod),
    def: Math.floor(baseStats.def * characterClass.baseStats.defMod),
    mat: Math.floor(baseStats.mat * characterClass.baseStats.matMod),
    mdf: Math.floor(baseStats.mdf * characterClass.baseStats.mdfMod),
    speed: Math.floor(baseStats.speed * characterClass.baseStats.agiMod),
  };
}
