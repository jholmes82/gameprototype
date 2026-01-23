import React, { useState, useEffect } from 'react';
import { Heart, Zap } from 'lucide-react';
import { getRandomMonsterFromTier, getMonsterEmoji, getMonsterSpritePath } from './data/monsters';
import { MonsterTier } from './types/monsters';
import { BattleCalculations } from './utils/damageCalculations';
import { ClassType, getClass } from './data/classes';
import CharacterSprite from './components/CharacterSprite';
import Town from './components/Town';
import { getRandomSFEnemy } from './data/sfEnemies';

// Helper to randomly select from Trash or Common tier (using ShatteredFate enemies)
const getRandomEnemy = () => {
  const tier = Math.random() < 0.5 ? 'trash' : 'common';
  const sfEnemy = getRandomSFEnemy(tier);

  // Convert to old format for compatibility
  return {
    name: sfEnemy.name,
    tier: sfEnemy.tier,
    stats: sfEnemy.stats,
    spritePath: `/assets/sv_enemies/${sfEnemy.spriteName}.png`,
    emoji: getMonsterEmoji({ tier: sfEnemy.tier }) // Fallback to emoji
  };
};

function App() {
  const [currentScreen, setCurrentScreen] = useState('town'); // 'town' or 'battle'

  if (currentScreen === 'town') {
    return <Town onEnterBattle={() => setCurrentScreen('battle')} />;
  }

  return <FF6Battle onReturnToTown={() => setCurrentScreen('town')} />;
}

const FF6Battle = ({ onReturnToTown }) => {
  const [characters, setCharacters] = useState([
    {
      id: 1, name: 'Erik', classType: ClassType.Paladin,
      hp: 1100, maxHp: 1100, mp: 100, maxMp: 100, atb: 0, speed: 28,
      sprite: '🛡️', atk: 55, def: 70, mat: 20, mdf: 48
    },
    {
      id: 2, name: 'Rosah', classType: ClassType.Rogue,
      hp: 650, maxHp: 650, mp: 85, maxMp: 85, atb: 15, speed: 56,
      sprite: '🗡️', atk: 62, def: 24, mat: 20, mdf: 24
    },
    {
      id: 3, name: 'Frick', classType: ClassType.Archer,
      hp: 700, maxHp: 700, mp: 90, maxMp: 90, atb: 8, speed: 44,
      sprite: '🏹', atk: 60, def: 26, mat: 22, mdf: 26
    },
    {
      id: 4, name: 'Frack', classType: ClassType.Caster,
      hp: 600, maxHp: 600, mp: 140, maxMp: 140, atb: 22, speed: 36,
      sprite: '🔮', atk: 35, def: 22, mat: 72, mdf: 46
    }
  ]);

  // Initialize with random monster from database
  const [monsterData] = useState(() => getRandomEnemy());
  const [monster, setMonster] = useState({
    name: monsterData.name,
    hp: monsterData.stats.hp,
    maxHp: monsterData.stats.hp,
    atb: 0,
    speed: monsterData.stats.agi,
    sprite: getMonsterEmoji(monsterData),
    spritePath: getMonsterSpritePath(monsterData),
    tier: monsterData.tier,
    atk: monsterData.stats.atk,
    def: monsterData.stats.def,
    mat: monsterData.stats.mat,
    mdf: monsterData.stats.mdf
  });

  const [turnQueue, setTurnQueue] = useState([]);
  const [currentTurn, setCurrentTurn] = useState(null);
  const [selectedMenuItem, setSelectedMenuItem] = useState(0);
  const [battleLog, setBattleLog] = useState([`Battle Start! A wild ${monsterData.name} appears!`]);
  const [animating, setAnimating] = useState(null);
  const [characterAnimations, setCharacterAnimations] = useState({});
  const [shakeMonster, setShakeMonster] = useState(false);
  const [spriteError, setSpriteError] = useState(false);

  // Get abilities for the current character
  const getCharacterAbilities = (char) => {
    if (!char) return [];
    const characterClass = getClass(char.classType);
    return characterClass ? characterClass.abilities : [];
  };

  const addLog = (msg) => {
    setBattleLog(prev => [...prev.slice(-4), msg]);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!currentTurn || currentTurn.type !== 'character') return;

      const char = characters.find(c => c.id === currentTurn.id);
      const abilities = getCharacterAbilities(char);
      const COLS = 5; // Grid has 5 columns

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        // Move up one row (5 items back)
        setSelectedMenuItem(prev => {
          const newIndex = prev - COLS;
          return newIndex >= 0 ? newIndex : prev;
        });
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        // Move down one row (5 items forward)
        setSelectedMenuItem(prev => {
          const newIndex = prev + COLS;
          return newIndex < abilities.length ? newIndex : prev;
        });
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        // Move left
        setSelectedMenuItem(prev => {
          if (prev % COLS === 0) return prev; // Already at leftmost column
          return prev - 1;
        });
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        // Move right
        setSelectedMenuItem(prev => {
          if (prev % COLS === COLS - 1 || prev === abilities.length - 1) return prev; // At rightmost or last item
          return prev + 1;
        });
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeAbility(abilities[selectedMenuItem]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentTurn, selectedMenuItem]);

  // ATB System - continuously fills and adds to queue when reaching 100
  useEffect(() => {
    const interval = setInterval(() => {
      setCharacters(prev => prev.map(c => {
        if (c.hp <= 0) return c;
        
        const newAtb = Math.min(100, c.atb + (c.speed / 20));
        
        // If just reached 100, add to queue
        if (c.atb < 100 && newAtb >= 100) {
          setTurnQueue(queue => {
            // Check if already in queue
            const alreadyQueued = queue.some(t => t.type === 'character' && t.id === c.id);
            if (alreadyQueued) return queue;
            
            // Check for ties - if multiple reach 100 at same time, sort by speed
            const newTurn = { type: 'character', id: c.id, speed: c.speed, timestamp: Date.now() };
            const updatedQueue = [...queue, newTurn];
            
            // Sort ties by speed (higher speed wins)
            return updatedQueue.sort((a, b) => {
              if (Math.abs(a.timestamp - b.timestamp) < 100) {
                return b.speed - a.speed;
              }
              return 0;
            });
          });
        }
        
        return { ...c, atb: newAtb };
      }));

      setMonster(prev => {
        if (prev.hp <= 0) return prev;
        
        const newAtb = Math.min(100, prev.atb + (prev.speed / 20));
        
        // If just reached 100, add to queue
        if (prev.atb < 100 && newAtb >= 100) {
          setTurnQueue(queue => {
            const alreadyQueued = queue.some(t => t.type === 'monster');
            if (alreadyQueued) return queue;
            
            const newTurn = { type: 'monster', id: 'monster', speed: prev.speed, timestamp: Date.now() };
            const updatedQueue = [...queue, newTurn];
            
            // Sort ties by speed
            return updatedQueue.sort((a, b) => {
              if (Math.abs(a.timestamp - b.timestamp) < 100) {
                return b.speed - a.speed;
              }
              return 0;
            });
          });
        }
        
        return { ...prev, atb: newAtb };
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Process turn queue - take next turn when current turn finishes
  useEffect(() => {
    if (currentTurn || turnQueue.length === 0) return;

    const nextTurn = turnQueue[0];
    setTurnQueue(prev => prev.slice(1)); // Remove from queue
    setCurrentTurn(nextTurn);
    setSelectedMenuItem(0);

    if (nextTurn.type === 'monster') {
      // Monster turn executes automatically
      setTimeout(() => executeMonsterAttack(), 500);
    }
    // Character turns wait for player input
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [turnQueue, currentTurn]);

  const executeMonsterAttack = () => {
    const aliveChars = characters.filter(c => c.hp > 0);
    if (aliveChars.length === 0) return;

    const target = aliveChars[Math.floor(Math.random() * aliveChars.length)];

    // Use real damage formula from ShatteredFate
    const damageResult = BattleCalculations.monsterAttack(monster, target);
    const damage = damageResult.damage;

    // Set damaged animation
    setCharacterAnimations(prev => ({ ...prev, [target.id]: 'damaged' }));
    setAnimating(`char-${target.id}`);
    setTimeout(() => {
      setAnimating(null);
      // Reset to idle after damage
      setCharacterAnimations(prev => ({ ...prev, [target.id]: 'idle' }));
    }, 500);

    setCharacters(prev => prev.map(c =>
      c.id === target.id ? { ...c, hp: Math.max(0, c.hp - damage) } : c
    ));

    addLog(`${monster.name} attacks ${target.name} for ${damage} damage!`);

    // Reset monster ATB and clear turn
    setTimeout(() => {
      setMonster(prev => ({ ...prev, atb: 0 }));
      setCurrentTurn(null);
    }, 800);
  };

  const executeAbility = (ability) => {
    if (!currentTurn || currentTurn.type !== 'character' || !ability) return;

    const char = characters.find(c => c.id === currentTurn.id);

    // Check MP cost
    if (char.mp < ability.mpCost) {
      addLog(`${char.name} doesn't have enough MP!`);
      setCharacters(prev => prev.map(c =>
        c.id === currentTurn.id ? { ...c, atb: 0 } : c
      ));
      setCurrentTurn(null);
      return;
    }

    // Determine animation based on ability
    let animation = 'swing'; // default
    if (ability.type === 'magic') {
      animation = 'chant';
    } else if (ability.type === 'heal') {
      animation = 'chant';
    } else if (ability.type === 'buff' || ability.type === 'debuff') {
      animation = 'skill';
    } else if (ability.name === 'Rapid Shot' || ability.name === 'Aimed Shot') {
      animation = 'missile';
    }

    // Set character animation
    setCharacterAnimations(prev => ({ ...prev, [char.id]: animation }));

    // Deduct MP cost
    if (ability.mpCost > 0) {
      setCharacters(prev => prev.map(c =>
        c.id === currentTurn.id ? { ...c, mp: c.mp - ability.mpCost } : c
      ));
    }

    let damage = 0;
    let isCritical = false;
    let healing = 0;

    // Handle different ability types
    if (ability.type === 'physical') {
      const result = BattleCalculations.characterAttack(char, monster);
      damage = Math.floor(result.damage * (ability.damageMultiplier / 4));
      isCritical = result.isCritical;
      if (isCritical) {
        addLog(`Critical hit!`);
      }

      setShakeMonster(true);
      setAnimating(`monster`);
      setTimeout(() => {
        setShakeMonster(false);
        setAnimating(null);
      }, 300);

      setMonster(prev => ({ ...prev, hp: Math.max(0, prev.hp - damage) }));
      addLog(`${char.name} uses ${ability.name} for ${damage} damage!`);
    }
    else if (ability.type === 'magic') {
      const result = BattleCalculations.characterMagic(char, monster);
      damage = result.damage;

      setShakeMonster(true);
      setAnimating(`monster`);
      setTimeout(() => {
        setShakeMonster(false);
        setAnimating(null);
      }, 300);

      setMonster(prev => ({ ...prev, hp: Math.max(0, prev.hp - damage) }));
      addLog(`${char.name} uses ${ability.name} for ${damage} damage!`);
    }
    else if (ability.type === 'heal') {
      healing = ability.healing || 0;
      // For now, heal self (will expand for target selection later)
      setCharacters(prev => prev.map(c =>
        c.id === currentTurn.id ? { ...c, hp: Math.min(c.maxHp, c.hp + healing) } : c
      ));
      addLog(`${char.name} uses ${ability.name} and restores ${healing} HP!`);
    }
    else if (ability.type === 'buff' || ability.type === 'debuff') {
      // Simplified buff system - just log for now
      addLog(`${char.name} uses ${ability.name}!`);
    }

    // Reset animation back to idle after attack
    setTimeout(() => {
      setCharacterAnimations(prev => ({ ...prev, [char.id]: 'idle' }));
    }, 600);

    // Reset character ATB and clear turn
    setTimeout(() => {
      setCharacters(prev => prev.map(c =>
        c.id === currentTurn.id ? { ...c, atb: 0 } : c
      ));
      setCurrentTurn(null);
    }, 600);
  };

  const aliveCharacters = characters.filter(c => c.hp > 0).length;
  const battleOver = monster.hp <= 0 || aliveCharacters === 0;

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      // Clean up any timers or intervals when component unmounts
      console.log('Battle component unmounted');
    };
  }, []);

  const startNewBattle = () => {
    // Get a new random monster
    const newMonsterData = getRandomEnemy();

    // Reset monster state
    setMonster({
      name: newMonsterData.name,
      hp: newMonsterData.stats.hp,
      maxHp: newMonsterData.stats.hp,
      atb: 0,
      speed: newMonsterData.stats.agi,
      sprite: getMonsterEmoji(newMonsterData),
      spritePath: getMonsterSpritePath(newMonsterData),
      tier: newMonsterData.tier,
      atk: newMonsterData.stats.atk,
      def: newMonsterData.stats.def,
      mat: newMonsterData.stats.mat,
      mdf: newMonsterData.stats.mdf
    });

    // Reset characters to full HP/MP
    setCharacters(prev => prev.map(c => ({
      ...c,
      hp: c.maxHp,
      mp: c.maxMp,
      atb: Math.random() * 30 // Random starting ATB
    })));

    // Reset battle state
    setTurnQueue([]);
    setCurrentTurn(null);
    setSelectedMenuItem(0);
    setBattleLog([`Battle Start! A wild ${newMonsterData.name} appears!`]);
    setAnimating(null);
    setShakeMonster(false);
    setSpriteError(false);
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-black flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-6xl h-full max-h-[800px] relative">

        {/* Battle Scene */}
        <div className="absolute inset-0 flex items-center justify-between px-16">
          
          {/* Monster Side */}
          <div className="relative">
            <div className={`transition-all duration-300 ${shakeMonster ? 'animate-shake' : ''} ${animating === 'monster' ? 'brightness-150' : ''} ${currentTurn?.type === 'monster' ? 'translate-x-8' : ''}`}>
              {spriteError ? (
                <div className="text-9xl">{monster.sprite}</div>
              ) : (
                <img
                  src={monster.spritePath}
                  alt={monster.name}
                  className="w-48 h-48 object-contain"
                  onError={() => setSpriteError(true)}
                />
              )}
            </div>
            <div className="mt-4 bg-black/70 border-2 border-yellow-500 p-2 min-w-[200px]">
              <div className="text-yellow-300 text-sm font-bold">
                {monster.name}
                <span className="ml-2 text-xs text-gray-400">({monster.tier})</span>
              </div>
              <div className="flex items-center gap-2 mt-1">
                <Heart className="w-4 h-4 text-red-500" />
                <div className="flex-1 bg-gray-800 h-3 border border-gray-600">
                  <div 
                    className="h-full bg-gradient-to-r from-red-600 to-red-400 transition-all duration-300"
                    style={{ width: `${(monster.hp / monster.maxHp) * 100}%` }}
                  />
                </div>
              </div>
              <div className="text-white text-xs mt-1">{monster.hp} / {monster.maxHp}</div>
              
              {/* Monster ATB */}
              <div className="mt-2 bg-gray-800 h-2 border border-yellow-600">
                <div 
                  className="h-full bg-yellow-400 transition-all"
                  style={{ width: `${monster.atb}%` }}
                />
              </div>
            </div>
          </div>

          {/* Characters Side */}
          <div className="flex flex-col gap-4">
            {characters.map((char) => {
              const isActiveTurn = currentTurn?.type === 'character' && currentTurn.id === char.id;
              const characterClass = getClass(char.classType);

              return (
                <div key={char.id} className="flex items-center gap-3">
                  <div className={`transition-all duration-300 ${
                    animating === `char-${char.id}` ? 'brightness-150' : ''
                  } ${char.hp <= 0 ? 'opacity-30' : ''} ${
                    isActiveTurn ? '-translate-x-8' : ''
                  }`}>
                    <CharacterSprite
                      characterName={char.name}
                      animation={characterAnimations[char.id] || 'idle'}
                      scale={1.5}
                    />
                  </div>

                  <div className={`bg-black/70 border-2 p-2 min-w-[250px] transition-all ${
                    isActiveTurn ? 'border-yellow-400 shadow-lg shadow-yellow-400/50' : 'border-blue-500'
                  }`}>
                    <div className="text-cyan-300 text-sm font-bold">
                      {char.name}
                      <span className="ml-2 text-xs text-gray-400">({characterClass?.name})</span>
                    </div>
                    
                    {/* HP Bar */}
                    <div className="flex items-center gap-2 mt-1">
                      <Heart className="w-3 h-3 text-red-500" />
                      <div className="flex-1 bg-gray-800 h-2 border border-gray-600">
                        <div 
                          className={`h-full transition-all duration-300 ${
                            char.hp / char.maxHp > 0.5 ? 'bg-green-500' : 
                            char.hp / char.maxHp > 0.25 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}
                          style={{ width: `${(char.hp / char.maxHp) * 100}%` }}
                        />
                      </div>
                      <span className="text-white text-xs w-16">{char.hp}/{char.maxHp}</span>
                    </div>

                    {/* MP Bar */}
                    <div className="flex items-center gap-2 mt-1">
                      <Zap className="w-3 h-3 text-blue-400" />
                      <div className="flex-1 bg-gray-800 h-2 border border-gray-600">
                        <div 
                          className="h-full bg-blue-500 transition-all duration-300"
                          style={{ width: `${(char.mp / char.maxMp) * 100}%` }}
                        />
                      </div>
                      <span className="text-white text-xs w-16">{char.mp}/{char.maxMp}</span>
                    </div>

                    {/* ATB Bar */}
                    <div className="mt-2 bg-gray-800 h-3 border border-cyan-600">
                      <div 
                        className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 transition-all"
                        style={{ width: `${char.atb}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Command Menu */}
        {currentTurn?.type === 'character' && !battleOver && (() => {
          const char = characters.find(c => c.id === currentTurn.id);
          const abilities = getCharacterAbilities(char);
          const characterClass = getClass(char?.classType);

          return (
            <div className="absolute bottom-0 left-0 right-0 bg-black/95 border-t-4 border-yellow-500 p-3 z-10">
              <div className="text-yellow-300 text-sm mb-2 text-center font-bold">
                {char?.name}'s Turn ({characterClass?.name})
              </div>
              <div className="grid grid-cols-5 gap-2 max-w-4xl mx-auto">
                {abilities.map((ability, idx) => {
                  const isSelected = idx === selectedMenuItem;
                  const canAfford = char.mp >= ability.mpCost;
                  return (
                    <button
                      key={ability.id}
                      onClick={() => {
                        setSelectedMenuItem(idx);
                        executeAbility(ability);
                      }}
                      disabled={!canAfford}
                      className={`flex flex-col items-center gap-1 px-2 py-2 border-2 transition-all ${
                        !canAfford
                          ? 'bg-gray-900 border-gray-700 text-gray-600 cursor-not-allowed'
                          : isSelected
                            ? 'bg-blue-700 border-yellow-400 text-white'
                            : 'bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700'
                      }`}
                    >
                      <span className="text-xl">{ability.icon}</span>
                      <div className="text-xs font-bold text-center">{ability.name}</div>
                      <div className="text-xs text-cyan-400">
                        {ability.mpCost > 0 ? `${ability.mpCost} MP` : 'Free'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })()}

        {/* Battle Log */}
        <div className="absolute bottom-0 left-0 right-0 bg-black/90 border-t-4 border-yellow-500 p-4">
          <div className="text-white space-y-1">
            {battleLog.map((log, idx) => (
              <div key={idx} className="text-sm">{log}</div>
            ))}
          </div>
        </div>

        {/* Victory/Defeat Screen */}
        {battleOver && (
          <div className="absolute inset-0 bg-black/80 flex items-center justify-center">
            <div className="bg-gradient-to-b from-yellow-600 to-yellow-800 border-4 border-yellow-300 p-8 text-center">
              <div className="text-4xl font-bold text-white mb-4">
                {monster.hp <= 0 ? '⭐ VICTORY! ⭐' : '💀 DEFEATED 💀'}
              </div>
              <div className="text-yellow-200 text-lg">
                {monster.hp <= 0 ? 'The party is victorious!' : 'The party has fallen...'}
              </div>
              <div className="flex gap-4 mt-6">
                <button
                  onClick={startNewBattle}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 border-2 border-blue-400 transition-colors font-bold"
                >
                  ⚔️ New Battle
                </button>
                {onReturnToTown && (
                  <button
                    onClick={onReturnToTown}
                    className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 border-2 border-green-400 transition-colors font-bold"
                  >
                    🏠 Return to Town
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.3s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default App;