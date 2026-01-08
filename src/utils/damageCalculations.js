/**
 * Damage Calculation System
 * Extracted from ShatteredFate RPG Maker project (Skills.json)
 *
 * All formulas and mechanics preserved from the original game.
 */

/**
 * Apply variance to a base damage value
 * @param {number} baseDamage - The base damage before variance
 * @param {number} variance - Variance percentage (e.g., 20 for ±20%)
 * @returns {number} - Damage with random variance applied
 */
export function applyVariance(baseDamage, variance = 20) {
  const variancePercent = variance / 100;
  const randomFactor = 1 + (Math.random() * variancePercent * 2 - variancePercent);
  return Math.floor(baseDamage * randomFactor);
}

/**
 * Calculate physical attack damage
 * Formula from Skills.json #1 (Attack): "a.atk * 4 - b.def * 2"
 *
 * @param {Object} attacker - The attacking character/monster
 * @param {number} attacker.atk - Attack power
 * @param {Object} defender - The defending character/monster
 * @param {number} defender.def - Defense
 * @param {number} multiplier - Damage multiplier (default 4)
 * @param {number} variance - Variance percentage (default 20)
 * @param {boolean} canCrit - Whether this attack can critical hit
 * @returns {number} - Final damage value
 */
export function calculatePhysicalDamage(attacker, defender, multiplier = 4, variance = 20, canCrit = true) {
  // Base formula: a.atk * multiplier - b.def * 2
  let baseDamage = attacker.atk * multiplier - defender.def * 2;

  // Critical hit check (10% chance if enabled)
  let isCritical = false;
  if (canCrit && Math.random() < 0.1) {
    baseDamage *= 2;
    isCritical = true;
  }

  // Apply variance
  const finalDamage = Math.max(0, applyVariance(baseDamage, variance));

  return {
    damage: finalDamage,
    isCritical
  };
}

/**
 * Calculate magical attack damage
 * Formula from Skills.json #19 (Fire): "100 + a.mat * 1.4 - b.mdf * 2"
 *
 * @param {Object} attacker - The attacking character/monster
 * @param {number} attacker.mat - Magic Attack
 * @param {Object} defender - The defending character/monster
 * @param {number} defender.mdf - Magic Defense
 * @param {number} basePower - Base spell power (default 100)
 * @param {number} multiplier - MAT multiplier (default 1.4)
 * @param {number} variance - Variance percentage (default 20)
 * @returns {number} - Final damage value
 */
export function calculateMagicDamage(attacker, defender, basePower = 100, multiplier = 1.4, variance = 20) {
  // Base formula: basePower + a.mat * multiplier - b.mdf * 2
  const baseDamage = basePower + attacker.mat * multiplier - defender.mdf * 2;

  // Apply variance
  const finalDamage = Math.max(0, applyVariance(baseDamage, variance));

  return {
    damage: finalDamage,
    isCritical: false
  };
}

/**
 * Calculate healing amount
 * Formula from Skills.json #8 (Heal): "a.mat * 4 + 150"
 *
 * @param {Object} caster - The healing character
 * @param {number} caster.mat - Magic Attack
 * @param {number} multiplier - MAT multiplier (default 4)
 * @param {number} basePower - Base heal power (default 150)
 * @param {number} variance - Variance percentage (default 20)
 * @returns {number} - Amount healed
 */
export function calculateHealing(caster, multiplier = 4, basePower = 150, variance = 20) {
  // Base formula: a.mat * multiplier + basePower
  const baseHealing = caster.mat * multiplier + basePower;

  // Apply variance
  const finalHealing = Math.max(0, applyVariance(baseHealing, variance));

  return finalHealing;
}

/**
 * Skill-specific damage calculations
 * Extracted from Skills.json with exact formulas
 */
export const SkillFormulas = {
  // Basic Attack (Skill #1)
  Attack: {
    formula: (a, b) => calculatePhysicalDamage(a, b, 4, 20, true),
    mpCost: 0,
    tpCost: 0,
    description: 'Basic physical attack'
  },

  // Dual Attack (Skill #13) - Rogue skill, 2 hits
  DualAttack: {
    formula: (a, b) => calculatePhysicalDamage(a, b, 4, 30, true),
    mpCost: 0,
    tpCost: 5,
    hits: 2,
    description: 'Strike twice with normal damage'
  },

  // Frenzy Strikes (Skill #14) - Rogue reckless attack
  FrenzyStrikes: {
    formula: (a, b) => calculatePhysicalDamage(a, b, 2.5, 30, true),
    mpCost: 0,
    tpCost: 30,
    description: 'Reckless high-power attack'
  },

  // Heal (Skill #8) - Paladin heal
  Heal: {
    formula: (a) => ({ damage: calculateHealing(a, 4, 150, 20), isCritical: false }),
    mpCost: 10,
    tpCost: 0,
    description: 'Restore HP to single target'
  },

  // Heal All (Skill #10) - Paladin party heal
  HealAll: {
    formula: (a) => ({ damage: calculateHealing(a, 4, 50, 20), isCritical: false }),
    mpCost: 10,
    tpCost: 0,
    description: 'Restore HP to all party members'
  },

  // Fire (Skill #19) - Destruction magic
  Fire: {
    formula: (a, b) => calculateMagicDamage(a, b, 100, 1.4, 20),
    mpCost: 5,
    tpCost: 0,
    element: 'fire',
    description: 'Fire elemental magic attack'
  },

  // Spark (Skill #20) - Thunder magic
  Spark: {
    formula: (a, b) => calculateMagicDamage(a, b, 100, 2.0, 20),
    mpCost: 5,
    tpCost: 0,
    element: 'thunder',
    description: 'Thunder elemental magic attack'
  },

  // Double Shot (Skill #35) - Archer skill
  DoubleShot: {
    formula: (a, b) => calculatePhysicalDamage(a, b, 4, 10, true),
    mpCost: 0,
    tpCost: 5,
    hits: 2,
    description: 'Fire two arrows at random enemies'
  },

  // Barrage (Skill #17) - Engineer/Gun skill
  Barrage: {
    formula: (a, b) => calculatePhysicalDamage(a, b, 4, 12, false),
    mpCost: 0,
    tpCost: 10,
    description: 'Spray bullets at all enemies'
  },

  // MegaShot (Skill #28) - Engineer ultimate
  MegaShot: {
    formula: (a, b) => calculatePhysicalDamage(a, b, 15, 20, true),
    mpCost: 0,
    tpCost: 0,
    description: 'Devastating shot that hits all enemies'
  },

  // Wind Blast (Skill #46) - Boss skill
  WindBlast: {
    formula: (a, b) => calculateMagicDamage(a, b, 100, 2.0, 30),
    mpCost: 0,
    tpCost: 0,
    element: 'wind',
    description: 'Powerful wind magic'
  },

  // Banshee Wail (Skill #47) - Boss skill
  BansheeWail: {
    formula: (a, b) => calculateMagicDamage(a, b, 250, 2.0, 20),
    mpCost: 0,
    tpCost: 0,
    element: 'darkness',
    description: 'Terrifying dark magic scream'
  },

  // Holy Blast (Skill #50) - Holy magic
  HolyBlast: {
    formula: (a, b) => calculateMagicDamage(a, b, 75, 2.0, 20),
    mpCost: 0,
    tpCost: 0,
    element: 'light',
    description: 'Divine light magic'
  }
};

/**
 * Apply elemental resistance/weakness
 * (Placeholder for future implementation)
 *
 * @param {number} damage - Base damage
 * @param {string} element - Element type
 * @param {Object} defender - Target with resistances
 * @returns {number} - Modified damage
 */
export function applyElementalModifier(damage, element, defender) {
  // TODO: Implement elemental system when needed
  // For now, return base damage
  return damage;
}

/**
 * Calculate damage for a specific skill by name
 *
 * @param {string} skillName - Name of the skill
 * @param {Object} attacker - Attacking unit
 * @param {Object} defender - Defending unit
 * @returns {Object} - Damage result with metadata
 */
export function calculateSkillDamage(skillName, attacker, defender) {
  const skill = SkillFormulas[skillName];

  if (!skill) {
    console.warn(`Skill ${skillName} not found, using basic attack`);
    return SkillFormulas.Attack.formula(attacker, defender);
  }

  const result = skill.formula(attacker, defender);

  return {
    ...result,
    skill: skillName,
    mpCost: skill.mpCost || 0,
    tpCost: skill.tpCost || 0,
    hits: skill.hits || 1,
    element: skill.element || 'physical'
  };
}

/**
 * Quick helper for current battle system
 * Provides simple attack/magic/skill damage with our character stats
 */
export const BattleCalculations = {
  /**
   * Calculate character attack damage on monster
   */
  characterAttack: (character, monster) => {
    // Current characters in game don't have ATK stat yet, so use HP as rough approximation
    // You'll want to add proper ATK stats to characters later
    const attacker = {
      atk: Math.floor(character.maxHp / 50), // Rough approximation
      mat: Math.floor(character.maxMp / 10)
    };

    const defender = {
      def: monster.stats ? monster.stats.def : 10,
      mdf: monster.stats ? monster.stats.mdf : 10
    };

    return calculatePhysicalDamage(attacker, defender);
  },

  /**
   * Calculate character magic damage on monster
   */
  characterMagic: (character, monster) => {
    const attacker = {
      mat: Math.floor(character.maxMp / 10)
    };

    const defender = {
      mdf: monster.stats ? monster.stats.mdf : 10
    };

    return calculateMagicDamage(attacker, defender, 100, 2.0);
  },

  /**
   * Calculate monster attack damage on character
   */
  monsterAttack: (monster, character) => {
    const attacker = {
      atk: monster.stats ? monster.stats.atk : 10,
      mat: monster.stats ? monster.stats.mat : 10
    };

    const defender = {
      def: Math.floor(character.maxHp / 100), // Rough approximation
      mdf: Math.floor(character.maxMp / 20)
    };

    return calculatePhysicalDamage(attacker, defender);
  }
};
