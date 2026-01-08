/**
 * Monster/Enemy Type Definitions
 * Extracted from ShatteredFate RPG Maker project
 */

// Action condition types for enemy AI
export const ActionConditionType = {
  Always: 0,
  Turn: 1,
  HP: 2,
  MP: 3,
  State: 4,
  PartyLevel: 5,
  Switch: 6,
};

// Drop item types
export const DropItemKind = {
  None: 0,
  Item: 1,
  Weapon: 2,
  Armor: 3,
};

/**
 * Monster tier/category for organization
 */
export const MonsterTier = {
  Trash: 'trash',      // Weak enemies (Bats, Rats, Slimes)
  Common: 'common',    // Standard enemies (Soldiers, Bandits)
  Elite: 'elite',      // Tough enemies (Guards, Rogues)
  MiniBoss: 'miniboss', // Named enemies (Helga, Jayne)
  Boss: 'boss',        // Major bosses (Guardian of Light)
};
