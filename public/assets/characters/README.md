# Character Sprite Sheets

This directory contains RPG Maker MV style side-view battle sprite sheets for playable characters.

## Sprite Sheet Format

### Dimensions
- **Full sprite sheet:** 576 × 384 pixels
- **Individual frame:** 192 × 128 pixels
- **Grid layout:** 3 columns × 3 rows (9 frames total)

### Frame Layout

```
┌─────────────┬─────────────┬─────────────┐
│  Frame 0    │  Frame 1    │  Frame 2    │
│  Ready/Idle │  Chant      │  Guard      │
├─────────────┼─────────────┼─────────────┤
│  Frame 3    │  Frame 4    │  Frame 5    │
│  Damage     │  Evade      │  Thrust     │
├─────────────┼─────────────┼─────────────┤
│  Frame 6    │  Frame 7    │  Frame 8    │
│  Swing      │  Missile    │  Skill      │
└─────────────┴─────────────┴─────────────┘
```

### Animation Mapping

| Animation | Frame | Description |
|-----------|-------|-------------|
| `idle` | 0 | Standing ready position |
| `chant` | 1 | Magic casting animation |
| `guard` | 2 | Defensive stance |
| `damaged` | 3 | Taking damage |
| `evade` | 4 | Dodging/Evasion |
| `thrust` | 5 | Thrusting attack |
| `swing` | 6 | Swinging attack (default attack) |
| `missile` | 7 | Ranged/Projectile attack |
| `skill` | 8 | Special skill animation |

### Aliases
- `attack` → Frame 6 (Swing)
- `magic` → Frame 1 (Chant)
- `victory` → Frame 2 (Guard)

## Current Characters

| Character | Class | Sprite File |
|-----------|-------|-------------|
| Erik | Paladin | Erik.png |
| Rosah | Rogue | Rosah.png |
| Frick | Archer | Frick.png |
| Frack | Caster | Frack.png |

## Usage

The `CharacterSprite` component handles sprite sheet rendering:

```jsx
<CharacterSprite
  characterName="Erik"
  animation="idle"
  scale={0.5}
/>
```

### Props
- `characterName` (string): Name of the character (matches filename)
- `animation` (string): Animation to display (see mapping above)
- `scale` (number): Scale factor (default: 1.0)

## Technical Details

- **Format:** PNG with alpha transparency
- **Color depth:** RGBA (8-bit per channel)
- **Rendering:** Uses CSS `background-position` to display specific frames
- **Pixel art:** `image-rendering: pixelated` for crisp edges

## Source

Sprite sheets extracted from ShatteredFate RPG Maker MV project:
- `ShatteredFate/www/img/sv_actors/`
