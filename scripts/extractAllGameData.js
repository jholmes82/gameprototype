/**
 * Extract ALL game data from ShatteredFate RPG Maker MV project
 * Run with: node scripts/extractAllGameData.js
 */

const fs = require('fs');
const path = require('path');

const SHATTERED_FATE_PATH = 'C:/Users/jason/source/repos/ShatteredFate/www';
const OUTPUT_DIR = path.join(__dirname, '..', 'src', 'data', 'shatteredFate');

// Ensure output directory exists
if (!fs.existsSync(OUTPUT_DIR)) {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

console.log('Starting full game data extraction from ShatteredFate...\n');

// 1. Extract all map data
console.log('1. Extracting map data...');
const mapInfosPath = path.join(SHATTERED_FATE_PATH, 'data', 'MapInfos.json');
const mapInfos = JSON.parse(fs.readFileSync(mapInfosPath, 'utf8'));

const maps = [];
for (let i = 1; i <= 38; i++) {
  const mapPath = path.join(SHATTERED_FATE_PATH, 'data', `Map${String(i).padStart(3, '0')}.json`);

  if (fs.existsSync(mapPath)) {
    const mapData = JSON.parse(fs.readFileSync(mapPath, 'utf8'));
    const mapInfo = mapInfos[i];

    if (mapInfo) {
      maps.push({
        id: i,
        name: mapInfo.name,
        parentId: mapInfo.parentId,
        width: mapData.width,
        height: mapData.height,
        tilesetId: mapData.tilesetId,
        displayName: mapData.displayName,
        data: mapData.data,
        events: mapData.events.filter(e => e).map(event => ({
          id: event.id,
          name: event.name,
          x: event.x,
          y: event.y,
          pages: event.pages.map(page => ({
            image: page.image,
            moveType: page.moveType,
            moveSpeed: page.moveSpeed,
            list: page.list
          }))
        }))
      });
      console.log(`  ✓ Map${String(i).padStart(3, '0')}: ${mapInfo.name} (${mapData.width}×${mapData.height})`);
    }
  }
}

fs.writeFileSync(
  path.join(OUTPUT_DIR, 'maps.json'),
  JSON.stringify(maps, null, 2)
);
console.log(`  → Saved ${maps.length} maps to maps.json\n`);

// 2. Extract tileset definitions
console.log('2. Extracting tileset data...');
const tilesetsPath = path.join(SHATTERED_FATE_PATH, 'data', 'Tilesets.json');
const tilesets = JSON.parse(fs.readFileSync(tilesetsPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'tilesets.json'),
  JSON.stringify(tilesets, null, 2)
);
console.log(`  → Saved ${tilesets.filter(t => t).length} tilesets\n`);

// 3. Extract items
console.log('3. Extracting items...');
const itemsPath = path.join(SHATTERED_FATE_PATH, 'data', 'Items.json');
const items = JSON.parse(fs.readFileSync(itemsPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'items.json'),
  JSON.stringify(items, null, 2)
);
console.log(`  → Saved ${items.filter(i => i).length} items\n`);

// 4. Extract weapons
console.log('4. Extracting weapons...');
const weaponsPath = path.join(SHATTERED_FATE_PATH, 'data', 'Weapons.json');
const weapons = JSON.parse(fs.readFileSync(weaponsPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'weapons.json'),
  JSON.stringify(weapons, null, 2)
);
console.log(`  → Saved ${weapons.filter(w => w).length} weapons\n`);

// 5. Extract armors
console.log('5. Extracting armors...');
const armorsPath = path.join(SHATTERED_FATE_PATH, 'data', 'Armors.json');
const armors = JSON.parse(fs.readFileSync(armorsPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'armors.json'),
  JSON.stringify(armors, null, 2)
);
console.log(`  → Saved ${armors.filter(a => a).length} armors\n`);

// 6. Extract skills
console.log('6. Extracting skills...');
const skillsPath = path.join(SHATTERED_FATE_PATH, 'data', 'Skills.json');
const skills = JSON.parse(fs.readFileSync(skillsPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'skills.json'),
  JSON.stringify(skills, null, 2)
);
console.log(`  → Saved ${skills.filter(s => s).length} skills\n`);

// 7. Extract enemies
console.log('7. Extracting enemies...');
const enemiesPath = path.join(SHATTERED_FATE_PATH, 'data', 'Enemies.json');
const enemies = JSON.parse(fs.readFileSync(enemiesPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'enemies.json'),
  JSON.stringify(enemies, null, 2)
);
console.log(`  → Saved ${enemies.filter(e => e).length} enemies\n`);

// 8. Extract troops (enemy groups)
console.log('8. Extracting troops...');
const troopsPath = path.join(SHATTERED_FATE_PATH, 'data', 'Troops.json');
const troops = JSON.parse(fs.readFileSync(troopsPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'troops.json'),
  JSON.stringify(troops, null, 2)
);
console.log(`  → Saved ${troops.filter(t => t).length} troop formations\n`);

// 9. Extract actors
console.log('9. Extracting actors...');
const actorsPath = path.join(SHATTERED_FATE_PATH, 'data', 'Actors.json');
const actors = JSON.parse(fs.readFileSync(actorsPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'actors.json'),
  JSON.stringify(actors, null, 2)
);
console.log(`  → Saved ${actors.filter(a => a).length} actors\n`);

// 10. Extract classes
console.log('10. Extracting classes...');
const classesPath = path.join(SHATTERED_FATE_PATH, 'data', 'Classes.json');
const classes = JSON.parse(fs.readFileSync(classesPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'classes.json'),
  JSON.stringify(classes, null, 2)
);
console.log(`  → Saved ${classes.filter(c => c).length} classes\n`);

// 11. Extract system data
console.log('11. Extracting system data...');
const systemPath = path.join(SHATTERED_FATE_PATH, 'data', 'System.json');
const system = JSON.parse(fs.readFileSync(systemPath, 'utf8'));
fs.writeFileSync(
  path.join(OUTPUT_DIR, 'system.json'),
  JSON.stringify(system, null, 2)
);
console.log(`  → Saved system configuration\n`);

// 12. Create asset manifest
console.log('12. Creating asset manifest...');

const readDirSafe = (dirPath) => {
  try {
    return fs.readdirSync(dirPath).filter(f => f.endsWith('.png'));
  } catch (e) {
    return [];
  }
};

const assetManifest = {
  characters: readDirSafe(path.join(SHATTERED_FATE_PATH, 'img', 'characters')),
  faces: readDirSafe(path.join(SHATTERED_FATE_PATH, 'img', 'faces')),
  tilesets: readDirSafe(path.join(SHATTERED_FATE_PATH, 'img', 'tilesets')),
  sv_actors: readDirSafe(path.join(SHATTERED_FATE_PATH, 'img', 'sv_actors')),
  sv_enemies: readDirSafe(path.join(SHATTERED_FATE_PATH, 'img', 'sv_enemies'))
};

fs.writeFileSync(
  path.join(OUTPUT_DIR, 'assetManifest.json'),
  JSON.stringify(assetManifest, null, 2)
);
console.log(`  → Asset manifest created\n`);

// Summary
console.log('═══════════════════════════════════════');
console.log('EXTRACTION COMPLETE!');
console.log('═══════════════════════════════════════');
console.log(`Maps: ${maps.length}`);
console.log(`Items: ${items.filter(i => i).length}`);
console.log(`Weapons: ${weapons.filter(w => w).length}`);
console.log(`Armors: ${armors.filter(a => a).length}`);
console.log(`Skills: ${skills.filter(s => s).length}`);
console.log(`Enemies: ${enemies.filter(e => e).length}`);
console.log(`Troops: ${troops.filter(t => t).length}`);
console.log(`Actors: ${actors.filter(a => a).length}`);
console.log(`Classes: ${classes.filter(c => c).length}`);
console.log(`\nCharacter sprites: ${assetManifest.characters.length}`);
console.log(`Face graphics: ${assetManifest.faces.length}`);
console.log(`Tilesets: ${assetManifest.tilesets.length}`);
console.log(`Battle sprites: ${assetManifest.sv_actors.length}`);
console.log(`Enemy graphics: ${assetManifest.sv_enemies.length}`);
console.log('═══════════════════════════════════════');
console.log(`\nAll data saved to: ${OUTPUT_DIR}`);
