import React, { useState, useEffect, useCallback } from 'react';
import townData from '../data/townData.json';
import WalkingSprite from './WalkingSprite';
import TileMap from './TileMap';
import DialogueBox from './DialogueBox';
import mapsData from '../data/shatteredFate/maps.json';
import tilesetsData from '../data/shatteredFate/tilesets.json';

const TILE_SIZE = 32; // pixels per tile
const VIEWPORT_WIDTH = 15; // tiles visible horizontally
const VIEWPORT_HEIGHT = 12; // tiles visible vertically

const Town = ({ onEnterBattle }) => {
  // Load current map data (Map004 - Erik's House)
  const currentMap = mapsData.find(m => m.id === 4);
  const currentTileset = tilesetsData.find(t => t && t.id === currentMap.tilesetId);

  // Add a battle NPC to the map
  const battleNPC = {
    id: 999,
    name: 'Battle Trainer',
    x: 8,
    y: 6,
    pages: [{
      image: {
        characterName: 'Actor1',
        characterIndex: 0,
        direction: 2
      },
      list: [
        { code: 101, parameters: ['Actor1', 0, 0, 2] },
        { code: 401, parameters: ['Ready for battle training?'] },
        { code: 401, parameters: ['Face me and press Enter to fight!'] },
        { code: 0, parameters: [] }
      ]
    }]
  };

  // Add battle NPC to the current map's events
  const enhancedMap = {
    ...currentMap,
    events: [...currentMap.events, battleNPC]
  };

  const [playerPos, setPlayerPos] = useState({ x: 8, y: 10 });
  const [playerDirection, setPlayerDirection] = useState(2); // 2=down, 4=left, 6=right, 8=up
  const [playerFrame, setPlayerFrame] = useState(1); // 0, 1, 2 for walk animation
  const [isMoving, setIsMoving] = useState(false);
  const [showDialogue, setShowDialogue] = useState(null);

  // Camera position (top-left of viewport)
  const [cameraX, setCameraX] = useState(0);
  const [cameraY, setCameraY] = useState(0);

  // Update camera to follow player
  useEffect(() => {
    const targetX = Math.max(0, Math.min(townData.width - VIEWPORT_WIDTH, playerPos.x - Math.floor(VIEWPORT_WIDTH / 2)));
    const targetY = Math.max(0, Math.min(townData.height - VIEWPORT_HEIGHT, playerPos.y - Math.floor(VIEWPORT_HEIGHT / 2)));
    setCameraX(targetX);
    setCameraY(targetY);
  }, [playerPos]);

  // Check collision with events or world boundaries
  const canMoveTo = (x, y) => {
    // Boundary check
    if (x < 0 || x >= enhancedMap.width || y < 0 || y >= enhancedMap.height) return false;

    // Event collision check (NPCs, doors, etc.)
    const eventAtPos = enhancedMap.events.find(e => e.x === x && e.y === y && e.pages[0]?.image?.characterName);
    if (eventAtPos) return false;

    // TODO: Add tilemap collision checking for walls/obstacles
    return true;
  };

  // Handle movement
  const movePlayer = useCallback((dx, dy, direction) => {
    const newX = playerPos.x + dx;
    const newY = playerPos.y + dy;

    setPlayerDirection(direction);

    if (canMoveTo(newX, newY)) {
      setIsMoving(true);
      setPlayerPos({ x: newX, y: newY });

      // Animate walk cycle
      setPlayerFrame(prev => (prev + 1) % 3);

      setTimeout(() => setIsMoving(false), 150);
    } else {
      // Still turn in that direction even if blocked
      setPlayerFrame(1); // Stand still frame
    }
  }, [playerPos]);

  // Check for NPC interaction
  const interact = useCallback(() => {
    // Check tile in front of player
    const directions = { 2: [0, 1], 4: [-1, 0], 6: [1, 0], 8: [0, -1] };
    const [dx, dy] = directions[playerDirection];
    const targetX = playerPos.x + dx;
    const targetY = playerPos.y + dy;

    // Find event at target position
    const event = enhancedMap.events.find(e => e.x === targetX && e.y === targetY);

    if (event && event.pages[0]) {
      // Check if this is the battle NPC
      if (event.id === 999) {
        // Show dialogue first
        const dialogue = [];
        for (const cmd of event.pages[0].list) {
          if (cmd.code === 401) {
            dialogue.push(cmd.parameters[0]);
          }
        }

        if (dialogue.length > 0) {
          setShowDialogue({
            ...event,
            dialogue,
            isBattleNPC: true // Flag to trigger battle
          });
        }
        return;
      }

      // Regular dialogue for other NPCs
      const dialogue = [];
      for (const cmd of event.pages[0].list) {
        if (cmd.code === 401) { // Text data
          dialogue.push(cmd.parameters[0]);
        }
      }

      if (dialogue.length > 0) {
        setShowDialogue({ ...event, dialogue });
      }
    }
  }, [playerPos, playerDirection, enhancedMap, onEnterBattle]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (showDialogue) {
        // Close dialogue on any key
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Escape') {
          const wasBattleNPC = showDialogue.isBattleNPC;
          setShowDialogue(null);

          // Trigger battle if it was the battle NPC
          if (wasBattleNPC && onEnterBattle) {
            setTimeout(() => onEnterBattle(), 100);
          }
        }
        return;
      }

      if (isMoving) return; // Prevent movement while already moving

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          e.preventDefault();
          movePlayer(0, -1, 8);
          break;
        case 'ArrowDown':
        case 's':
          e.preventDefault();
          movePlayer(0, 1, 2);
          break;
        case 'ArrowLeft':
        case 'a':
          e.preventDefault();
          movePlayer(-1, 0, 4);
          break;
        case 'ArrowRight':
        case 'd':
          e.preventDefault();
          movePlayer(1, 0, 6);
          break;
        case 'Enter':
        case ' ':
          e.preventDefault();
          interact();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [movePlayer, interact, isMoving, showDialogue]);

  // Render the tilemap using actual tilesets
  const renderTown = () => {
    return (
      <TileMap
        mapData={enhancedMap}
        tilesetData={currentTileset}
        cameraX={cameraX}
        cameraY={cameraY}
        viewportWidth={VIEWPORT_WIDTH}
        viewportHeight={VIEWPORT_HEIGHT}
        tileSize={TILE_SIZE}
        className="absolute top-0 left-0"
      />
    );
  };

  // Render NPCs from map events
  const renderNPCs = () => {
    return enhancedMap.events
      .filter(event => event.pages[0]?.image?.characterName) // Only render events with sprites
      .filter(event => {
        // Only render events within viewport
        return event.x >= cameraX && event.x < cameraX + VIEWPORT_WIDTH &&
               event.y >= cameraY && event.y < cameraY + VIEWPORT_HEIGHT;
      })
      .map(event => {
        const page = event.pages[0];
        const screenX = (event.x - cameraX) * TILE_SIZE;
        const screenY = (event.y - cameraY) * TILE_SIZE - 8; // Offset to align with tile

        return (
          <div
            key={event.id}
            className="absolute"
            style={{
              left: `${screenX}px`,
              top: `${screenY}px`
            }}
          >
            <WalkingSprite
              spriteName={page.image.characterName}
              characterIndex={page.image.characterIndex}
              direction={page.image.direction}
              frame={1}
              scale={0.67}
            />
          </div>
        );
      });
  };

  // Render player
  const renderPlayer = () => {
    const screenX = (playerPos.x - cameraX) * TILE_SIZE;
    const screenY = (playerPos.y - cameraY) * TILE_SIZE - 8; // Offset to align with tile

    return (
      <div
        className="absolute z-10"
        style={{
          left: `${screenX}px`,
          top: `${screenY}px`,
          transition: isMoving ? 'none' : 'all 0.15s'
        }}
      >
        <WalkingSprite
          spriteName="mainactorswalk"
          characterIndex={0}
          direction={playerDirection}
          frame={playerFrame}
          scale={0.67}
        />
      </div>
    );
  };

  return (
    <div className="w-full h-screen bg-black flex items-center justify-center">
      <div className="relative">
        {/* Town Info */}
        <div className="absolute top-0 left-0 right-0 bg-black/80 text-white p-2 text-center z-20">
          <div className="text-xl font-bold">{currentMap.displayName || currentMap.name}</div>
          <div className="text-sm text-gray-400">
            Use Arrow Keys or WASD to move | Press Enter/Space to interact
          </div>
        </div>

        {/* Viewport */}
        <div
          className="relative bg-green-900 border-4 border-yellow-600 mt-16"
          style={{
            width: `${VIEWPORT_WIDTH * TILE_SIZE}px`,
            height: `${VIEWPORT_HEIGHT * TILE_SIZE}px`,
            overflow: 'hidden'
          }}
        >
          {/* Render tiles */}
          {renderTown()}

          {/* Render NPCs */}
          {renderNPCs()}

          {/* Render player */}
          {renderPlayer()}
        </div>

        {/* Dialogue Box */}
        <DialogueBox
          event={showDialogue}
          onClose={() => setShowDialogue(null)}
        />

        {/* Debug Info */}
        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs p-2 rounded">
          Player: ({playerPos.x}, {playerPos.y}) | Dir: {playerDirection} | NPCs: {townData.npcs.length}
        </div>
      </div>
    </div>
  );
};

export default Town;
