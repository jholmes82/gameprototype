# Enemy Sprite Assets

This directory contains all enemy/monster sprite images for the battle system.

## Asset Management

The game uses a **filename-based asset system** that makes it easy to swap sprites without touching code:

### How It Works

1. Each monster in `src/data/monsters.ts` has a `battlerName` property
2. The system automatically looks for `{battlerName}.png` in this directory
3. **To replace a sprite:** Simply overwrite the PNG file with your new image

### Example

```typescript
// In monsters.ts
{
  name: 'Bat',
  battlerName: 'Bat2',  // Looks for: Bat2.png
  ...
}
```

To replace the Bat sprite:
1. Create your new bat image
2. Name it `Bat2.png`
3. Replace the existing file in this directory
4. Done! The game automatically uses the new image

### Custom Sprite Paths

You can also override sprites using the `sprite` property:

```typescript
{
  name: 'Bat',
  battlerName: 'Bat2',
  sprite: 'custom/my-cool-bat.png',  // Looks in: assets/enemies/custom/my-cool-bat.png
  ...
}
```

### Fallback Emoji

During development or if an image is missing, the system falls back to emoji:

```typescript
{
  name: 'Bat',
  emoji: '🦇',  // Shown if Bat2.png is missing
  ...
}
```

## Sprite Files from ShatteredFate RPG

The following sprites are extracted from the original RPG Maker project:

### Trash Tier
- `Bat2.png` - Flying bat creature
- `slime2.png` - Gelatinous slime
- `Hornet.png` - Aggressive insect
- `Rat.png` - Diseased rodent

### Common Tier
- `Mushroom.png` - Toxic shrewm
- `HumpBack.png` - Gibloblin creature
- `Soldier.png` - Standard soldier
- `Zombie2.png` - Undead zombie

### Elite Tier
- `sv_forestBandit.png` - Forest bandit
- `Rogue.png` - Nimble thief
- `Paladin_m.png` - Ruins guardian
- `Bandit2.png` - Desert bandit
- `Clay Slime.png` - Dungeon slime
- `Fairy.png` - Evil fae

### Boss Tier
- `Actor2_3.png` - Jayne (miniboss)
- `Assassin.png` - Helga (boss)
- `Angel2.png` - Guardian of Light (final boss)
- `Wisp View3.png` - Wisp spirit

## Image Specifications

- **Format:** PNG with transparency
- **Recommended Size:** 128x128 to 256x256 pixels
- **Orientation:** Front-facing for side-view battle
- **Background:** Transparent

## Usage in Code

```typescript
import { MONSTERS, getMonsterSpritePath, getMonsterEmoji } from '../data/monsters';

const bat = MONSTERS[0]; // Bat

// Get sprite path
const spritePath = getMonsterSpritePath(bat);
// Returns: "/assets/enemies/Bat2.png"

// Get fallback emoji
const emoji = getMonsterEmoji(bat);
// Returns: "🦇"

// In React component:
<img src={spritePath} alt={bat.name} onError={(e) => {
  // Fallback to emoji if image fails to load
  e.target.style.display = 'none';
  e.target.parentElement.textContent = emoji;
}} />
```

## Tips

1. **Keep original filenames** if possible - they match the monster data
2. **Use consistent dimensions** for all sprites in a tier
3. **Test with fallback emoji** first before adding final art
4. **Organize in subdirectories** if you have many custom sprites (e.g., `custom/`, `seasonal/`)
