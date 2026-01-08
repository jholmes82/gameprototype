import React, { useState, useEffect } from 'react';
import { Sword, Heart, Zap, Shield } from 'lucide-react';
import { getRandomMonsterFromTier, getMonsterEmoji, getMonsterSpritePath } from './data/monsters';
import { MonsterTier } from './types/monsters';
import { BattleCalculations } from './utils/damageCalculations';

// Helper to randomly select from Trash or Common tier
const getRandomEnemy = () => {
  const tier = Math.random() < 0.5 ? MonsterTier.Trash : MonsterTier.Common;
  return getRandomMonsterFromTier(tier);
};

const FF6Battle = () => {
  const [characters, setCharacters] = useState([
    { id: 1, name: 'Wax', hp: 850, maxHp: 850, mp: 120, maxMp: 120, atb: 0, speed: 35, sprite: '🗡️', atk: 50, def: 30, mat: 25, mdf: 20 },
    { id: 2, name: 'Wayne', hp: 720, maxHp: 720, mp: 80, maxMp: 80, atb: 15, speed: 42, sprite: '🗡️', atk: 45, def: 25, mat: 20, mdf: 18 },
    { id: 3, name: 'Steris', hp: 900, maxHp: 900, mp: 60, maxMp: 60, atb: 8, speed: 28, sprite: '🛡️', atk: 40, def: 45, mat: 15, mdf: 35 },
    { id: 4, name: 'Marasi', hp: 950, maxHp: 950, mp: 70, maxMp: 70, atb: 22, speed: 38, sprite: '👊', atk: 55, def: 28, mat: 30, mdf: 22 }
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
  const [shakeMonster, setShakeMonster] = useState(false);
  const [spriteError, setSpriteError] = useState(false);

  const menuItems = [
    { label: 'Steel Push', icon: Sword, action: 'attack' },
    { label: 'Burn Pewter', icon: Zap, action: 'magic' },
    { label: 'Duralumin Flare', icon: Shield, action: 'skill' }
  ];

  const addLog = (msg) => {
    setBattleLog(prev => [...prev.slice(-4), msg]);
  };

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!currentTurn || currentTurn.type !== 'character') return;

      if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedMenuItem(prev => (prev - 1 + menuItems.length) % menuItems.length);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedMenuItem(prev => (prev + 1) % menuItems.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        executeAction(menuItems[selectedMenuItem].action);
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

    setAnimating(`char-${target.id}`);
    setTimeout(() => setAnimating(null), 300);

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

  const executeAction = (actionType) => {
    if (!currentTurn || currentTurn.type !== 'character') return;

    const char = characters.find(c => c.id === currentTurn.id);
    let damage = 0;
    let isCritical = false;

    switch(actionType) {
      case 'attack':
        // Use real physical damage formula from ShatteredFate
        const attackResult = BattleCalculations.characterAttack(char, monster);
        damage = attackResult.damage;
        isCritical = attackResult.isCritical;
        if (isCritical) {
          addLog(`Critical hit!`);
        }
        break;
      case 'magic':
        if (char.mp < 20) {
          addLog(`${char.name} doesn't have enough MP!`);
          setCharacters(prev => prev.map(c =>
            c.id === currentTurn.id ? { ...c, atb: 0 } : c
          ));
          setCurrentTurn(null);
          return;
        }
        // Use real magic damage formula from ShatteredFate
        const magicResult = BattleCalculations.characterMagic(char, monster);
        damage = magicResult.damage;
        setCharacters(prev => prev.map(c =>
          c.id === currentTurn.id ? { ...c, mp: c.mp - 20 } : c
        ));
        break;
      case 'skill':
        // Use physical attack formula for skills
        const skillResult = BattleCalculations.characterAttack(char, monster);
        damage = skillResult.damage;
        isCritical = skillResult.isCritical;
        if (isCritical) {
          addLog(`Critical hit!`);
        }
        break;
      default:
        break;
    }

    setShakeMonster(true);
    setAnimating(`monster`);
    setTimeout(() => {
      setShakeMonster(false);
      setAnimating(null);
    }, 300);

    setMonster(prev => ({ ...prev, hp: Math.max(0, prev.hp - damage) }));
    
    const actionName = actionType === 'attack' ? 'uses Steel Push' : actionType === 'magic' ? 'burns Pewter' : 'flares Duralumin';
    addLog(`${char.name} ${actionName} for ${damage} damage!`);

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

  // Handle tab/window close
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      // Chrome requires returnValue to be set
      e.preventDefault();
      e.returnValue = '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, []);

  const handleNewBattle = () => {
    window.location.reload();
  };

  const handleStopServer = () => {
    // Show instructions modal
    const message = `🛑 STOP DEVELOPMENT SERVER\n\nTo stop the server, you have 3 options:\n\n1. In the terminal where you ran 'npm start':\n   Press: Ctrl+C\n\n2. Run this command in a new terminal:\n   npm run stop\n\n3. Manually kill the port:\n   npx kill-port 3000\n\nClick OK to see the shutdown page with instructions.`;

    if (window.confirm(message)) {
      // Navigate to shutdown instructions page
      window.location.href = '/shutdown.html';

      // Log instructions to console
      console.clear();
      console.log('%c🛑 SERVER SHUTDOWN REQUESTED', 'color: red; font-size: 24px; font-weight: bold; padding: 10px; background: #fff;');
      console.log('');
      console.log('%c📝 How to stop the server:', 'color: yellow; font-size: 18px; font-weight: bold;');
      console.log('');
      console.log('%c1. Press Ctrl+C in the terminal where npm start is running', 'color: white; font-size: 14px;');
      console.log('%c2. Run: npm run stop', 'color: cyan; font-size: 14px; font-family: monospace; background: #222; padding: 5px;');
      console.log('%c3. Run: npx kill-port 3000', 'color: cyan; font-size: 14px; font-family: monospace; background: #222; padding: 5px;');
    }
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-purple-900 via-blue-900 to-black flex items-center justify-center p-4 font-mono">
      <div className="w-full max-w-6xl h-full max-h-[800px] relative">

        {/* Control Buttons - Top Right */}
        <div className="absolute top-4 right-4 z-50 flex gap-2">
          <button
            onClick={handleNewBattle}
            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 border-2 border-purple-400 font-bold transition-all hover:scale-105 flex items-center gap-2"
            title="Start a new battle with a random enemy"
          >
            <span>🔄</span>
            <span>New Battle</span>
          </button>
          <button
            onClick={handleStopServer}
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 border-2 border-red-400 font-bold transition-all hover:scale-105 flex items-center gap-2"
            title="Stop the development server"
          >
            <span>🛑</span>
            <span>Stop Server</span>
          </button>
        </div>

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
              
              return (
                <div key={char.id} className="flex items-center gap-3">
                  <div className={`text-4xl transition-all duration-300 ${
                    animating === `char-${char.id}` ? 'brightness-150 scale-110' : ''
                  } ${char.hp <= 0 ? 'opacity-30' : ''} ${
                    isActiveTurn ? '-translate-x-8' : ''
                  }`}>
                    {char.sprite}
                  </div>
                  
                  <div className={`bg-black/70 border-2 p-2 min-w-[250px] transition-all ${
                    isActiveTurn ? 'border-yellow-400 shadow-lg shadow-yellow-400/50' : 'border-blue-500'
                  }`}>
                    <div className="text-cyan-300 text-sm font-bold">{char.name}</div>
                    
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
        {currentTurn?.type === 'character' && !battleOver && (
          <div className="absolute bottom-24 left-1/2 transform -translate-x-1/2 bg-black/95 border-4 border-yellow-500 p-4 min-w-[400px]">
            <div className="text-yellow-300 text-lg mb-3 text-center font-bold">
              {characters.find(c => c.id === currentTurn.id)?.name}'s Turn
            </div>
            <div className="space-y-2">
              {menuItems.map((item, idx) => {
                const Icon = item.icon;
                const isSelected = idx === selectedMenuItem;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setSelectedMenuItem(idx);
                      executeAction(item.action);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 border-2 transition-all ${
                      isSelected 
                        ? 'bg-blue-700 border-yellow-400 text-white scale-105' 
                        : 'bg-gray-800 border-gray-600 text-gray-300 hover:bg-gray-700'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="text-lg font-bold">{item.label}</span>
                    {isSelected && <span className="ml-auto text-yellow-400">◀</span>}
                  </button>
                );
              })}
            </div>
            <div className="text-gray-400 text-xs mt-3 text-center">
              Use ↑↓ arrows and Enter, or click to select
            </div>
          </div>
        )}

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
              <button
                onClick={handleNewBattle}
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 border-2 border-blue-400 transition-colors font-bold"
              >
                🔄 Restart Battle
              </button>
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

export default FF6Battle;