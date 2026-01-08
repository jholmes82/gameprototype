/**
 * Monster System Demo Component
 * Shows how to use the monster database in the battle system
 */

import React, { useState } from 'react';
import {
  MONSTERS,
  getMonsterById,
  getMonstersByTier,
  getRandomMonsterFromTier,
  getMonsterSpritePath,
  getMonsterEmoji
} from './data/monsters';
import { MonsterTier } from './types/monsters';
import { Heart, Zap, Shield, Coins, Award } from 'lucide-react';

const MonsterDemo = () => {
  const [selectedMonster, setSelectedMonster] = useState(MONSTERS[0]);
  const [selectedTier, setSelectedTier] = useState(MonsterTier.Trash);
  const [imageError, setImageError] = useState({});

  const tierMonsters = getMonstersByTier(selectedTier);

  const handleRandomMonster = () => {
    const random = getRandomMonsterFromTier(selectedTier);
    if (random) setSelectedMonster(random);
  };

  const handleImageError = (monsterId) => {
    setImageError(prev => ({ ...prev, [monsterId]: true }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-purple-900 to-black p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-5xl font-bold text-white mb-2 text-center">
          Monster Database Demo
        </h1>
        <p className="text-gray-300 text-center mb-8">
          Extracted from ShatteredFate RPG Maker Project
        </p>

        {/* Tier Filter */}
        <div className="bg-black/50 border-4 border-yellow-500 p-6 mb-8">
          <h2 className="text-yellow-300 text-2xl font-bold mb-4">Filter by Tier</h2>
          <div className="flex flex-wrap gap-3">
            {Object.values(MonsterTier).map(tier => (
              <button
                key={tier}
                onClick={() => {
                  setSelectedTier(tier);
                  const monsters = getMonstersByTier(tier);
                  if (monsters.length > 0) setSelectedMonster(monsters[0]);
                }}
                className={`px-6 py-3 border-2 font-bold transition-all ${
                  selectedTier === tier
                    ? 'bg-yellow-600 border-yellow-400 text-white scale-105'
                    : 'bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700'
                }`}
              >
                {tier.toUpperCase()} ({getMonstersByTier(tier).length})
              </button>
            ))}
          </div>
          <button
            onClick={handleRandomMonster}
            className="mt-4 px-6 py-3 bg-blue-600 hover:bg-blue-700 border-2 border-blue-400 text-white font-bold transition-all"
          >
            🎲 Random {selectedTier} Monster
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Monster Details */}
          <div className="bg-black/50 border-4 border-blue-500 p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-blue-300 text-3xl font-bold">{selectedMonster.name}</h2>
              <span className="px-4 py-2 bg-purple-600 border-2 border-purple-400 text-white font-bold text-sm">
                {selectedMonster.tier.toUpperCase()}
              </span>
            </div>

            {/* Monster Sprite */}
            <div className="bg-gray-900 border-2 border-gray-700 p-8 mb-6 flex items-center justify-center min-h-[200px]">
              {imageError[selectedMonster.id] ? (
                <div className="text-9xl">{getMonsterEmoji(selectedMonster)}</div>
              ) : (
                <img
                  src={getMonsterSpritePath(selectedMonster)}
                  alt={selectedMonster.name}
                  className="max-h-48 object-contain"
                  onError={() => handleImageError(selectedMonster.id)}
                />
              )}
            </div>

            {selectedMonster.description && (
              <p className="text-gray-300 italic mb-6 text-center">
                "{selectedMonster.description}"
              </p>
            )}

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-red-900/30 border-2 border-red-600 p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Heart className="w-5 h-5 text-red-500" />
                  <span className="text-red-400 font-bold">HP</span>
                </div>
                <div className="text-white text-2xl font-bold">{selectedMonster.stats.hp}</div>
              </div>

              <div className="bg-blue-900/30 border-2 border-blue-600 p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Zap className="w-5 h-5 text-blue-500" />
                  <span className="text-blue-400 font-bold">MP</span>
                </div>
                <div className="text-white text-2xl font-bold">{selectedMonster.stats.mp}</div>
              </div>

              <div className="bg-orange-900/30 border-2 border-orange-600 p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-5 h-5 text-orange-500" />
                  <span className="text-orange-400 font-bold">ATK</span>
                </div>
                <div className="text-white text-2xl font-bold">{selectedMonster.stats.atk}</div>
              </div>

              <div className="bg-green-900/30 border-2 border-green-600 p-3">
                <div className="flex items-center gap-2 mb-1">
                  <Shield className="w-5 h-5 text-green-500" />
                  <span className="text-green-400 font-bold">DEF</span>
                </div>
                <div className="text-white text-2xl font-bold">{selectedMonster.stats.def}</div>
              </div>

              <div className="bg-purple-900/30 border-2 border-purple-600 p-3">
                <span className="text-purple-400 font-bold">MAT:</span>
                <span className="text-white text-xl font-bold ml-2">{selectedMonster.stats.mat}</span>
              </div>

              <div className="bg-purple-900/30 border-2 border-purple-600 p-3">
                <span className="text-purple-400 font-bold">MDF:</span>
                <span className="text-white text-xl font-bold ml-2">{selectedMonster.stats.mdf}</span>
              </div>

              <div className="bg-cyan-900/30 border-2 border-cyan-600 p-3">
                <span className="text-cyan-400 font-bold">AGI:</span>
                <span className="text-white text-xl font-bold ml-2">{selectedMonster.stats.agi}</span>
              </div>

              <div className="bg-yellow-900/30 border-2 border-yellow-600 p-3">
                <span className="text-yellow-400 font-bold">LCK:</span>
                <span className="text-white text-xl font-bold ml-2">{selectedMonster.stats.lck}</span>
              </div>
            </div>

            {/* Rewards */}
            <div className="flex gap-4">
              <div className="flex-1 bg-yellow-900/30 border-2 border-yellow-600 p-3 flex items-center gap-2">
                <Award className="w-5 h-5 text-yellow-500" />
                <span className="text-yellow-400 font-bold">EXP:</span>
                <span className="text-white text-xl font-bold">{selectedMonster.exp}</span>
              </div>
              <div className="flex-1 bg-yellow-900/30 border-2 border-yellow-600 p-3 flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-500" />
                <span className="text-yellow-400 font-bold">Gold:</span>
                <span className="text-white text-xl font-bold">{selectedMonster.gold}</span>
              </div>
            </div>

            {/* AI Actions */}
            <div className="mt-6 bg-gray-900 border-2 border-gray-700 p-4">
              <h3 className="text-cyan-400 font-bold mb-2">AI Behavior</h3>
              <div className="space-y-2">
                {selectedMonster.actions.map((action, idx) => (
                  <div key={idx} className="text-gray-300 text-sm">
                    • Skill #{action.skillId} (Priority: {action.rating},
                    Condition: {['Always', 'Turn', 'HP', 'MP', 'State'][action.conditionType] || 'Unknown'})
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Data */}
            <div className="mt-4 bg-gray-900 border-2 border-gray-700 p-4">
              <h3 className="text-cyan-400 font-bold mb-2">Technical Data</h3>
              <div className="text-gray-300 text-sm space-y-1">
                <div>ID: {selectedMonster.id}</div>
                <div>Battler: {selectedMonster.battlerName}</div>
                <div>Hue: {selectedMonster.battlerHue}</div>
                {selectedMonster.note && <div>Note: {selectedMonster.note}</div>}
              </div>
            </div>
          </div>

          {/* Monster List */}
          <div className="bg-black/50 border-4 border-green-500 p-6">
            <h2 className="text-green-300 text-2xl font-bold mb-4">
              {selectedTier.toUpperCase()} Monsters ({tierMonsters.length})
            </h2>
            <div className="space-y-2 max-h-[800px] overflow-y-auto">
              {tierMonsters.map(monster => (
                <button
                  key={monster.id}
                  onClick={() => setSelectedMonster(monster)}
                  className={`w-full flex items-center gap-4 p-4 border-2 transition-all ${
                    selectedMonster.id === monster.id
                      ? 'bg-green-700 border-green-400 scale-105'
                      : 'bg-gray-800 border-gray-600 hover:bg-gray-700'
                  }`}
                >
                  <div className="text-4xl">{getMonsterEmoji(monster)}</div>
                  <div className="flex-1 text-left">
                    <div className="text-white font-bold">{monster.name}</div>
                    <div className="text-gray-400 text-sm">
                      HP: {monster.stats.hp} | ATK: {monster.stats.atk} |
                      EXP: {monster.exp} | Gold: {monster.gold}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Database Stats */}
        <div className="mt-8 bg-black/50 border-4 border-purple-500 p-6">
          <h2 className="text-purple-300 text-2xl font-bold mb-4">Database Statistics</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <div className="text-3xl font-bold text-white">{MONSTERS.length}</div>
              <div className="text-gray-400">Total Monsters</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">{getMonstersByTier(MonsterTier.Boss).length}</div>
              <div className="text-gray-400">Boss Enemies</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">
                {Math.max(...MONSTERS.map(m => m.stats.hp))}
              </div>
              <div className="text-gray-400">Highest HP</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-white">
                {MONSTERS.reduce((sum, m) => sum + m.exp, 0)}
              </div>
              <div className="text-gray-400">Total EXP Pool</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MonsterDemo;
