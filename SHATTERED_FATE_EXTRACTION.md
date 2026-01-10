# ShatteredFate Game Data Extraction

Complete extraction of all game data and assets from the ShatteredFate RPG Maker MV project.

## Extracted Data (src/data/shatteredFate/)

### Game Data Files (11.7MB total)

| File | Size | Content |
|------|------|---------|
| **maps.json** | 11MB | All 38 game maps with full tilemap data, events, and NPCs |
| **tilesets.json** | 578KB | 7 tileset definitions for rendering maps |
| **classes.json** | 109KB | 10 character classes with stats and skills |
| **enemies.json** | 49KB | 50 enemy definitions |
| **troops.json** | 40KB | 50 enemy group formations |
| **armors.json** | 35KB | 100 armor items |
| **skills.json** | 30KB | 50 skills and abilities |
| **items.json** | 24KB | 50 consumable items |
| **weapons.json** | 23KB | 50 weapon items |
| **system.json** | 18KB | Game configuration and settings |
| **actors.json** | 3.8KB | 10 playable characters |
| **assetManifest.json** | 2.7KB | Index of all graphics files |

## Extracted Assets (29.6MB total)

### Graphics Assets

| Directory | Size | Files | Content |
|-----------|------|-------|---------|
| **public/assets/tilesets/** | 19MB | 33 files | Map tileset graphics (ground, walls, decorations) |
| **public/assets/faces/** | 4.1MB | 19 files | Dialogue portrait images |
| **public/assets/characters/** | 3.4MB | 36 files | Character walking sprite sheets |
| **public/assets/sv_enemies/** | 1.2MB | 26 files | Enemy battle sprites |
| **public/assets/enemies/** | 1.2MB | Various | Enemy graphics |
| **public/assets/sv_actors/** | 700KB | 14 files | Character battle sprites |

## Maps (38 Total)

### Towns
- **Map002** - Town01 (Unocia) - 30×30 - Starting town
- **Map008** - Town2 (Portia de Dos) - 20×21 - Second town (currently implemented)
- **Map031** - Town01-2 - 30×30 - Alternative town version
- **Map038** - town3 - 150×150 - Large third town

### Town Buildings
- Map003 - Pub (15×13)
- Map004 - Erik's House (17×13)
- Map005 - Rosa's House (17×10)
- Map006 - Town1 Shop (10×10)
- Map007 - Gifu's House (10×10)
- Map009 - Boathouse (17×13)
- Map010 - Inn (17×13)
- Map011 - Item Shop (12×6)
- Map012 - Paladin Guild (17×14)
- Map014 - Jealous House (10×11)
- Map015 - Inn Basement (17×13)
- Map019 - Paladin Spa (17×13)
- Map020 - Paladin Armory (17×13)
- Map022 - Jones House (10×11)
- Map025 - Farm (17×13)

### Dungeons
- Map013 - Tower F1 (30×30)
- Map021 - Dungeon (40×13)
- Map023 - Tower F2 (30×30)
- Map024 - Tower F3 (30×30)
- Map027 - Tower F4 (30×30)
- Map028 - Tower Inside Top (10×30)
- Map032 - Cave (17×13)

### Overworld
- **Map036** - Overworld (256×256) - Main world map
- Map037 - MAP037 (256×256) - Alternative overworld

### Special Maps
- Map001 - MAP001 (22×25)
- Map016 - Boathouse Night (17×13)
- Map017 - Town2 Night (20×21)
- Map018 - Inn Night (17×13)
- Map026 - Tower F3 Out (17×13)
- Map029 - Tower Out Top (17×13)
- Map030 - MAP002 (22×25)
- Map033 - Rosa Paladin Room (8×10)
- Map034 - Rosa Thief Room (8×10)
- Map035 - **Starting Map** (17×13) - Game spawn point

## Items & Equipment

### Items (50 total)
- Consumables (potions, elixirs, etc.)
- Key items
- Quest items

### Weapons (50 total)
- Swords, axes, daggers
- Bows and crossbows
- Staves and wands

### Armors (100 total)
- Helmets, armor, shields
- Accessories and rings
- Class-specific equipment

## Skills & Abilities (50 total)
- Physical attacks
- Magic spells
- Healing abilities
- Buffs and debuffs
- Special techniques

## Enemies (50 total)
Enemy database with stats, skills, drops, and AI patterns
- Categorized by difficulty/tier
- Boss enemies included
- 50 pre-configured troop formations

## Characters & Classes

### Actors (10 playable characters)
Main characters with base stats, equipment, and class assignments

### Classes (10 total)
Character progression systems with:
- Stat growth curves
- Learnable skills
- Equipment restrictions

## Usage in Project

### Currently Implemented
✅ Town exploration (Map008 - Portia de Dos)
✅ NPC dialogue system
✅ Walking sprites
✅ Character battle sprites
✅ Battle system with enemy data

### Ready to Implement
- Full tilemap rendering (tilesets copied)
- Dialogue face portraits (faces copied)
- Additional towns and maps
- Item/equipment system
- Skills from original game
- Enemy battles from troops.json
- Overworld exploration

## File Formats

### Map Data Structure
```javascript
{
  "id": 8,
  "name": "Town2",
  "displayName": "Portia de Dos",
  "width": 20,
  "height": 21,
  "tilesetId": 2,
  "data": [/* tile IDs */],
  "events": [/* NPCs and interactions */]
}
```

### NPC Event Structure
```javascript
{
  "id": 11,
  "name": "EV011",
  "x": 18,
  "y": 1,
  "pages": [{
    "image": {
      "characterName": "People4",
      "characterIndex": 0,
      "direction": 2
    },
    "list": [/* dialogue commands */]
  }]
}
```

## RPG Maker MV Formats

### Sprite Sheets
- **Walking sprites**: 48×48px per frame, 3×4 grid per character, 8 characters per sheet
- **Battle sprites**: 64×64px per frame, 9×6 grid (side-view battler)
- **Faces**: 144×144px per face, 4×2 grid (8 faces per sheet)

### Tilesets
- **A1**: Animated water/walls
- **A2**: Ground autotiles
- **A3**: Building autotiles
- **A4**: Wall autotiles
- **A5**: Normal tiles
- **B**: Upper layer walls
- **C**: Upper layer decorations

## Extraction Scripts

- `scripts/extractTownData.js` - Extract individual town (currently Map008)
- `scripts/extractAllGameData.js` - **Extract all game data** (used for full extraction)
- `scripts/split_sprites.py` - Split battle sprite sheets into individual frames

## Next Steps

1. ✅ Extract all data (COMPLETE)
2. ✅ Copy all assets (COMPLETE)
3. 🔄 Implement tilemap rendering
4. 🔄 Add face portraits to dialogue
5. ⏳ Create map switching system
6. ⏳ Implement item/equipment system
7. ⏳ Add more towns and dungeons
8. ⏳ Implement overworld map

---

*All content extracted from ShatteredFate RPG Maker MV project*
*Total extraction: ~41.3MB of game data and assets*
