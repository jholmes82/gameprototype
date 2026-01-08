/**
 * Character Class System
 * Defines character classes and their unique abilities for the battle system
 */

export const ClassType = {
  Mistborn: 'mistborn',
  Coinshot: 'coinshot',
  Keeper: 'keeper',
  Soother: 'soother',
};

export const AbilityType = {
  Physical: 'physical',      // Physical damage attack
  Magic: 'magic',           // Magic damage attack
  Heal: 'heal',            // Healing ability
  Buff: 'buff',            // Stat increase
  Debuff: 'debuff',        // Stat decrease
  Special: 'special',      // Special effects
};

export const TargetType = {
  SingleEnemy: 'single_enemy',
  AllEnemies: 'all_enemies',
  SingleAlly: 'single_ally',
  AllAllies: 'all_allies',
  Self: 'self',
};

// Note: These are the structure definitions for TypeScript reference
// Ability structure:
// {
//   id: number,
//   name: string,
//   description: string,
//   type: AbilityType,
//   targetType: TargetType,
//   mpCost: number,
//   icon: string (emoji),
//   damageMultiplier?: number,  // For damage abilities
//   healing?: number,            // For healing abilities
//   buffType?: string,          // For buff/debuff abilities
//   buffAmount?: number,
//   duration?: number,
//   cooldown?: number,
// }

// CharacterClass structure:
// {
//   id: string,
//   name: string,
//   description: string,
//   baseStats: {
//     hpMod: number,
//     mpMod: number,
//     atkMod: number,
//     defMod: number,
//     matMod: number,
//     mdfMod: number,
//     agiMod: number,
//   },
//   abilities: Ability[],
//   icon: string (emoji),
// }
