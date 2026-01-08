/**
 * Character Class Definitions
 * Based on Mistborn series - Allomancy and Feruchemy powers
 */

import { ClassType, AbilityType, TargetType } from '../types/classes';

// Re-export types for convenience
export { ClassType, AbilityType, TargetType };

// =============================================================================
// ABILITIES
// =============================================================================

export const ABILITIES = {
  // Mistborn Abilities (Wax)
  steelPush: {
    id: 1,
    name: 'Steel Push',
    description: 'Push with steel - powerful physical attack',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 0,
    icon: '⚔️',
    damageMultiplier: 4,  // Uses base physical formula
  },
  coinshotBarrage: {
    id: 2,
    name: 'Coinshot Barrage',
    description: 'Rain steel death upon enemies',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 15,
    icon: '💰',
    damageMultiplier: 6,
  },
  pewterEnhancement: {
    id: 3,
    name: 'Pewter Enhancement',
    description: 'Burn pewter to increase strength',
    type: AbilityType.Buff,
    targetType: TargetType.Self,
    mpCost: 20,
    icon: '💪',
    buffType: 'atk',
    buffAmount: 20,
    duration: 3,
  },

  // Coinshot Abilities (Wayne)
  steelShot: {
    id: 4,
    name: 'Steel Shot',
    description: 'Fire a steel projectile',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 0,
    icon: '🎯',
    damageMultiplier: 4,
  },
  rapidFire: {
    id: 5,
    name: 'Rapid Fire',
    description: 'Multiple quick shots',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 18,
    icon: '🔫',
    damageMultiplier: 3,
    hitCount: 3,  // Hits 3 times
  },
  dodgeBoost: {
    id: 6,
    name: 'Speed Bubble',
    description: 'Create a speed bubble to boost evasion',
    type: AbilityType.Buff,
    targetType: TargetType.Self,
    mpCost: 15,
    icon: '💨',
    buffType: 'agi',
    buffAmount: 25,
    duration: 3,
  },

  // Keeper Abilities (Steris)
  ironPull: {
    id: 7,
    name: 'Iron Pull',
    description: 'Pull with iron - defensive strike',
    type: AbilityType.Physical,
    targetType: TargetType.SingleEnemy,
    mpCost: 0,
    icon: '🛡️',
    damageMultiplier: 3,
  },
  fortify: {
    id: 8,
    name: 'Iron Fortify',
    description: 'Store health to increase defense',
    type: AbilityType.Buff,
    targetType: TargetType.Self,
    mpCost: 18,
    icon: '🏰',
    buffType: 'def',
    buffAmount: 30,
    duration: 3,
  },
  restore: {
    id: 9,
    name: 'Gold Restore',
    description: 'Tap gold to restore health',
    type: AbilityType.Heal,
    targetType: TargetType.SingleAlly,
    mpCost: 25,
    icon: '✨',
    healing: 200,
  },

  // Soother Abilities (Marasi)
  emotionalBlast: {
    id: 10,
    name: 'Emotional Blast',
    description: 'Overwhelm foe with emotions',
    type: AbilityType.Magic,
    targetType: TargetType.SingleEnemy,
    mpCost: 0,
    icon: '🌟',
    damageMultiplier: 1.4,
    basePower: 100,
  },
  soothe: {
    id: 11,
    name: 'Soothe',
    description: 'Dampen enemy aggression',
    type: AbilityType.Debuff,
    targetType: TargetType.SingleEnemy,
    mpCost: 20,
    icon: '😌',
    buffType: 'atk',
    buffAmount: -15,
    duration: 3,
  },
  riot: {
    id: 12,
    name: 'Riot',
    description: 'Enflame ally\'s power',
    type: AbilityType.Buff,
    targetType: TargetType.SingleAlly,
    mpCost: 22,
    icon: '🔥',
    buffType: 'mat',
    buffAmount: 20,
    duration: 3,
  },
};

// =============================================================================
// CLASSES
// =============================================================================

export const CLASSES = {
  [ClassType.Mistborn]: {
    id: ClassType.Mistborn,
    name: 'Mistborn',
    description: 'A rare Allomancer who can burn all metals - balanced fighter with versatile abilities',
    baseStats: {
      hpMod: 1.0,
      mpMod: 1.2,
      atkMod: 1.15,
      defMod: 1.0,
      matMod: 1.1,
      mdfMod: 1.0,
      agiMod: 1.1,
    },
    abilities: [
      ABILITIES.steelPush,
      ABILITIES.coinshotBarrage,
      ABILITIES.pewterEnhancement,
    ],
    icon: '⭐',
  },

  [ClassType.Coinshot]: {
    id: ClassType.Coinshot,
    name: 'Coinshot',
    description: 'Steel Allomancer - fast attacker with ranged capabilities',
    baseStats: {
      hpMod: 0.85,
      mpMod: 0.9,
      atkMod: 1.2,
      defMod: 0.85,
      matMod: 0.8,
      mdfMod: 0.8,
      agiMod: 1.35,
    },
    abilities: [
      ABILITIES.steelShot,
      ABILITIES.rapidFire,
      ABILITIES.dodgeBoost,
    ],
    icon: '💨',
  },

  [ClassType.Keeper]: {
    id: ClassType.Keeper,
    name: 'Keeper',
    description: 'Feruchemist - defensive support with healing abilities',
    baseStats: {
      hpMod: 1.25,
      mpMod: 0.85,
      atkMod: 0.85,
      defMod: 1.4,
      matMod: 0.75,
      mdfMod: 1.3,
      agiMod: 0.75,
    },
    abilities: [
      ABILITIES.ironPull,
      ABILITIES.fortify,
      ABILITIES.restore,
    ],
    icon: '🛡️',
  },

  [ClassType.Soother]: {
    id: ClassType.Soother,
    name: 'Soother',
    description: 'Emotional Allomancer - magic damage and support specialist',
    baseStats: {
      hpMod: 0.9,
      mpMod: 1.3,
      atkMod: 0.75,
      defMod: 0.9,
      matMod: 1.35,
      mdfMod: 1.1,
      agiMod: 1.0,
    },
    abilities: [
      ABILITIES.emotionalBlast,
      ABILITIES.soothe,
      ABILITIES.riot,
    ],
    icon: '🌟',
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
