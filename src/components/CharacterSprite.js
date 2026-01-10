/**
 * Character Sprite Component
 * Displays individual sprite frame images
 *
 * RPG Maker side-view battler format
 * Each sprite frame: 64x64 pixels
 * Expects individual frame files in: /assets/characters/{characterName}/{animation}.png
 *
 * Available animations: idle, chant, guard, damaged, evade, thrust, swing, missile, skill
 */

const CharacterSprite = ({
  characterName,
  animation = 'idle',
  scale = 1,
  className = ''
}) => {
  // Sprite dimensions (RPG Maker side-view battler)
  const FRAME_WIDTH = 64;
  const FRAME_HEIGHT = 64;

  // Map animation names (including aliases)
  const animationMap = {
    idle: 'idle',
    chant: 'chant',
    guard: 'guard',
    damaged: 'damaged',
    evade: 'evade',
    thrust: 'thrust',
    swing: 'swing',
    missile: 'missile',
    skill: 'skill',
    // Aliases
    attack: 'swing',
    magic: 'chant',
    victory: 'guard'
  };

  const frameName = animationMap[animation] || 'idle';
  const spritePath = `/assets/characters/${characterName}/${frameName}.png`;

  return (
    <img
      src={spritePath}
      alt={`${characterName} ${frameName}`}
      className={`character-sprite ${className}`}
      style={{
        width: `${FRAME_WIDTH * scale}px`,
        height: `${FRAME_HEIGHT * scale}px`,
        imageRendering: 'pixelated',
        display: 'block'
      }}
      title={characterName}
    />
  );
};

export default CharacterSprite;
