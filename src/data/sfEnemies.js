/**
 * ShatteredFate Enemies converted to battle system format
 * Converted from src/data/shatteredFate/enemies.json
 *
 * RPG Maker param order: [HP, MP, ATK, DEF, MAT, MDF, AGI, LUK]
 */

import enemiesData from './shatteredFate/enemies.json';

// Convert RPG Maker enemy to our battle format
const convertEnemy = (enemy) => {
  if (!enemy) return null;

  const [hp, mp, atk, def, mat, mdf, agi, luk] = enemy.params;

  return {
    id: `sf_${enemy.id}`,
    name: enemy.name,
    tier: getTierFromStats(hp, atk), // Classify based on stats
    stats: {
      hp,
      atk,
      def,
      mat,
      mdf,
      agi
    },
    spriteName: enemy.battlerName,
    exp: enemy.exp,
    gold: enemy.gold
  };
};

// Classify enemies into tiers based on HP and ATK
const getTierFromStats = (hp, atk) => {
  if (hp <= 100 && atk <= 10) return 'trash';
  if (hp <= 200 && atk <= 20) return 'common';
  if (hp <= 400 && atk <= 40) return 'uncommon';
  if (hp <= 800 && atk <= 60) return 'rare';
  return 'boss';
};

// Convert all enemies
export const SF_ENEMIES = enemiesData
  .filter(e => e) // Remove nulls
  .map(convertEnemy)
  .filter(e => e); // Remove any conversion failures

// Export by tier
export const SF_ENEMIES_BY_TIER = {
  trash: SF_ENEMIES.filter(e => e.tier === 'trash'),
  common: SF_ENEMIES.filter(e => e.tier === 'common'),
  uncommon: SF_ENEMIES.filter(e => e.tier === 'uncommon'),
  rare: SF_ENEMIES.filter(e => e.tier === 'rare'),
  boss: SF_ENEMIES.filter(e => e.tier === 'boss')
};

// Get random enemy from tier
export const getRandomSFEnemy = (tier = 'common') => {
  const tierEnemies = SF_ENEMIES_BY_TIER[tier] || SF_ENEMIES_BY_TIER.common;
  if (tierEnemies.length === 0) return SF_ENEMIES[0]; // Fallback
  return tierEnemies[Math.floor(Math.random() * tierEnemies.length)];
};

// Get specific enemy by ID
export const getSFEnemyById = (id) => {
  return SF_ENEMIES.find(e => e.id === id);
};

export default SF_ENEMIES;
