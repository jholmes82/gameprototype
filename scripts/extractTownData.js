/**
 * Extract town data from RPG Maker MV map files
 * Run with: node scripts/extractTownData.js
 */

const fs = require('fs');
const path = require('path');

const SOURCE_MAP = 'C:/Users/jason/source/repos/ShatteredFate/www/data/Map008.json';
const OUTPUT_FILE = path.join(__dirname, '..', 'src', 'data', 'townData.json');

// Read the RPG Maker map file
const mapData = JSON.parse(fs.readFileSync(SOURCE_MAP, 'utf8'));

// Extract relevant data
const townData = {
  name: mapData.displayName || 'Town',
  width: mapData.width,
  height: mapData.height,
  tilesetId: mapData.tilesetId,

  // Simplified tilemap data (we'll handle rendering differently)
  data: mapData.data,

  // Extract NPCs
  npcs: []
};

// Process events (NPCs)
for (const event of mapData.events) {
  if (!event) continue;

  const npc = {
    id: event.id,
    name: event.name,
    x: event.x,
    y: event.y
  };

  if (event.pages && event.pages[0]) {
    const page = event.pages[0];

    // Get sprite info
    if (page.image) {
      npc.sprite = page.image.characterName || '';
      npc.spriteIndex = page.image.characterIndex || 0;
      npc.direction = page.image.direction || 2; // 2 = down
    }

    // Extract dialogue from event commands
    const dialogue = [];
    let currentSpeaker = null;

    for (const cmd of page.list || []) {
      // Code 101: Show Text (sets up message with face graphic)
      if (cmd.code === 101) {
        currentSpeaker = {
          face: cmd.parameters[0], // face file
          faceIndex: cmd.parameters[1]
        };
      }
      // Code 401: Text data continuation
      else if (cmd.code === 401) {
        dialogue.push(cmd.parameters[0]);
      }
    }

    if (dialogue.length > 0) {
      npc.dialogue = dialogue;
      if (currentSpeaker) {
        npc.face = currentSpeaker.face;
        npc.faceIndex = currentSpeaker.faceIndex;
      }
    }

    // Check if it's a door/transfer event
    const transferCmd = page.list?.find(cmd => cmd.code === 201);
    if (transferCmd) {
      npc.isTransfer = true;
      npc.transferMapId = transferCmd.parameters[1];
    }
  }

  // Only include events that have sprites or dialogue
  if (npc.sprite || npc.dialogue) {
    townData.npcs.push(npc);
  }
}

// Create output directory if it doesn't exist
const outputDir = path.dirname(OUTPUT_FILE);
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Write extracted data
fs.writeFileSync(OUTPUT_FILE, JSON.stringify(townData, null, 2));

console.log(`Town data extracted successfully!`);
console.log(`Map: ${townData.name} (${townData.width}x${townData.height})`);
console.log(`NPCs: ${townData.npcs.length}`);
console.log(`Output: ${OUTPUT_FILE}`);
