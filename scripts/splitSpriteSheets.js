/**
 * Split RPG Maker MV sprite sheets into individual frames
 * Run with: node scripts/splitSpriteSheets.js
 */

const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage } = require('canvas');

const FRAME_WIDTH = 192;
const FRAME_HEIGHT = 128;
const COLS = 3;
const ROWS = 3;

const characters = ['Erik', 'Rosah', 'Frick', 'Frack'];

const frameNames = [
  'idle',     // 0
  'chant',    // 1
  'guard',    // 2
  'damaged',  // 3
  'evade',    // 4
  'thrust',   // 5
  'swing',    // 6
  'missile',  // 7
  'skill'     // 8
];

async function splitSpriteSheet(characterName) {
  const inputPath = path.join(__dirname, '..', 'public', 'assets', 'characters', `${characterName}.png`);
  const outputDir = path.join(__dirname, '..', 'public', 'assets', 'characters', characterName);

  // Create output directory
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Load the sprite sheet
  const image = await loadImage(inputPath);

  // Extract each frame
  for (let frame = 0; frame < 9; frame++) {
    const col = frame % COLS;
    const row = Math.floor(frame / ROWS);

    // Create canvas for this frame
    const canvas = createCanvas(FRAME_WIDTH, FRAME_HEIGHT);
    const ctx = canvas.getContext('2d');

    // Draw the specific frame
    ctx.drawImage(
      image,
      col * FRAME_WIDTH,  // source x
      row * FRAME_HEIGHT, // source y
      FRAME_WIDTH,        // source width
      FRAME_HEIGHT,       // source height
      0,                  // dest x
      0,                  // dest y
      FRAME_WIDTH,        // dest width
      FRAME_HEIGHT        // dest height
    );

    // Save to file
    const outputPath = path.join(outputDir, `${frameNames[frame]}.png`);
    const buffer = canvas.toBuffer('image/png');
    fs.writeFileSync(outputPath, buffer);
    console.log(`Created: ${outputPath}`);
  }
}

async function main() {
  console.log('Splitting sprite sheets...\n');

  for (const character of characters) {
    console.log(`Processing ${character}...`);
    await splitSpriteSheet(character);
    console.log('');
  }

  console.log('Done! Sprite sheets have been split into individual frames.');
}

main().catch(console.error);
