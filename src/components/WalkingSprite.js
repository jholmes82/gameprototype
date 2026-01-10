/**
 * Walking Sprite Component for RPG Maker MV character sprites
 *
 * RPG Maker MV walking sprite format:
 * - 8 characters per sheet (4 columns × 2 rows)
 * - Each character has 12 frames (3 columns × 4 rows)
 * - Frame size: 48×48 pixels
 *
 * Layout for each character:
 * Row 0: Down-facing walk cycle (3 frames)
 * Row 1: Left-facing walk cycle (3 frames)
 * Row 2: Right-facing walk cycle (3 frames)
 * Row 3: Up-facing walk cycle (3 frames)
 */

const WalkingSprite = ({
  spriteName,
  characterIndex = 0,
  direction = 2, // 2=down, 4=left, 6=right, 8=up
  frame = 1, // 0, 1, 2 (walk cycle)
  scale = 1,
  className = ''
}) => {
  const CHAR_WIDTH = 48;
  const CHAR_HEIGHT = 48;
  const CHARS_PER_ROW = 4;

  // Calculate which character on the sheet (0-7)
  const sheetCol = characterIndex % CHARS_PER_ROW;
  const sheetRow = Math.floor(characterIndex / CHARS_PER_ROW);

  // Calculate direction row within the character's 3×4 grid
  const directionMap = {
    2: 0, // down
    4: 1, // left
    6: 2, // right
    8: 3  // up
  };
  const dirRow = directionMap[direction] || 0;

  // Calculate background position
  const baseX = sheetCol * (CHAR_WIDTH * 3);
  const baseY = sheetRow * (CHAR_HEIGHT * 4);

  const frameX = frame * CHAR_WIDTH;
  const frameY = dirRow * CHAR_HEIGHT;

  const bgX = -(baseX + frameX);
  const bgY = -(baseY + frameY);

  const spritePath = `/assets/characters/${spriteName}.png`;

  return (
    <div
      className={`walking-sprite ${className}`}
      style={{
        width: `${CHAR_WIDTH * scale}px`,
        height: `${CHAR_HEIGHT * scale}px`,
        backgroundImage: `url(${spritePath})`,
        backgroundPosition: `${bgX * scale}px ${bgY * scale}px`,
        backgroundSize: `${CHAR_WIDTH * 12 * scale}px ${CHAR_HEIGHT * 8 * scale}px`,
        backgroundRepeat: 'no-repeat',
        imageRendering: 'pixelated',
        display: 'inline-block'
      }}
      title={`${spriteName} [${characterIndex}]`}
    />
  );
};

export default WalkingSprite;
