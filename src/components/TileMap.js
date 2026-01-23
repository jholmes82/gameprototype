/**
 * TileMap Renderer for RPG Maker MV maps
 *
 * RPG Maker MV Tile ID System:
 * - 0: Empty
 * - 1536-1791: A5 (normal tiles, 256 tiles)
 * - 2048-2815: A1 (animated water/waterfalls, autotiles)
 * - 2816-4351: A2 (ground autotiles, 1536 tiles)
 * - 4352-5887: A3 (building autotiles, 1536 tiles)
 * - 5888-8191: A4 (wall autotiles, 2304 tiles)
 * - 5120-8191: B (regular tiles, 3072 tiles) -- NOTE: Overlaps with A4!
 * - 8192+: C (upper layer tiles)
 *
 * The actual ranges in RPG Maker are:
 * - A5: 1536-1791 (256 tiles)
 * - A1: 2048-2815 (autotiles)
 * - A2: 2816-4351 (autotiles)
 * - A3: 4352-5887 (autotiles)
 * - A4: 5888-8191 (autotiles)
 * - B: 0-255 offset from 5120 = 5120-5375 for first row, etc.
 * - C: 8192+
 */

import { useEffect, useRef, useState } from 'react';

const TileMap = ({
  mapData,
  tilesetData,
  cameraX = 0,
  cameraY = 0,
  viewportWidth = 15,
  viewportHeight = 12,
  tileSize = 32,
  className = ''
}) => {
  const canvasRef = useRef(null);
  const [tilesetImages, setTilesetImages] = useState({});
  const [isLoaded, setIsLoaded] = useState(false);

  // Load tileset images
  useEffect(() => {
    if (!tilesetData || !tilesetData.tilesetNames) {
      console.warn('No tileset data available');
      return;
    }

    const loadTilesetImages = async () => {
      const images = {};
      const loadPromises = [];

      // Load all available tilesets
      const tilesetMap = {
        0: 'A1', 1: 'A2', 2: 'A3', 3: 'A4', 4: 'A5', 5: 'B', 6: 'C'
      };

      for (let i = 0; i < tilesetData.tilesetNames.length; i++) {
        const name = tilesetData.tilesetNames[i];
        if (name && name.trim() !== '') {
          const img = new Image();
          const key = tilesetMap[i] || `tileset_${i}`;

          const loadPromise = new Promise((resolve, reject) => {
            img.onload = () => {
              images[key] = img;
              console.log(`Loaded tileset ${key}: ${name} (${img.width}×${img.height})`);
              resolve();
            };
            img.onerror = (e) => {
              console.error(`Failed to load tileset ${key}: ${name}`, e);
              reject(e);
            };
          });

          img.src = `/assets/tilesets/${name}.png`;
          loadPromises.push(loadPromise);
        }
      }

      try {
        await Promise.all(loadPromises);
        setTilesetImages(images);
        setIsLoaded(true);
        console.log('All tilesets loaded:', Object.keys(images));
      } catch (error) {
        console.error('Failed to load some tilesets:', error);
        // Still set loaded even if some failed
        setTilesetImages(images);
        setIsLoaded(true);
      }
    };

    loadTilesetImages();
  }, [tilesetData]);

  // Render the tilemap
  useEffect(() => {
    if (!isLoaded || !mapData || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Fill with background color
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Calculate visible tile range
    const startX = Math.max(0, Math.floor(cameraX));
    const startY = Math.max(0, Math.floor(cameraY));
    const endX = Math.min(mapData.width, Math.ceil(cameraX + viewportWidth));
    const endY = Math.min(mapData.height, Math.ceil(cameraY + viewportHeight));

    // RPG Maker MV uses 6 layers in the data array
    const layerSize = mapData.width * mapData.height;

    // Render tiles layer by layer
    for (let layer = 0; layer < 6; layer++) { // All 6 layers
      for (let y = startY; y < endY; y++) {
        for (let x = startX; x < endX; x++) {
          const index = (y * mapData.width + x) + (layer * layerSize);
          const tileId = mapData.data[index];

          if (tileId > 0) {
            renderTile(ctx, tileId, x - cameraX, y - cameraY);
          }
        }
      }
    }
  }, [isLoaded, mapData, cameraX, cameraY, viewportWidth, viewportHeight, tilesetImages]);

  const renderTile = (ctx, tileId, screenX, screenY) => {
    const TILE_SIZE = 48; // RPG Maker tile size

    // Determine which tileset and position
    let tileset = null;
    let localId = 0;

    if (tileId >= 8192) {
      // Tileset C (upper layer)
      tileset = tilesetImages.C;
      localId = tileId - 8192;
    } else if (tileId >= 5888) {
      // A4 (walls)
      tileset = tilesetImages.A4;
      localId = tileId - 5888;
    } else if (tileId >= 5120) {
      // Tileset B (main tiles) - but check if it's actually A4
      if (tileId >= 5888) {
        tileset = tilesetImages.A4;
        localId = tileId - 5888;
      } else {
        tileset = tilesetImages.B;
        localId = tileId - 5120;
      }
    } else if (tileId >= 4352) {
      // A3 (buildings)
      tileset = tilesetImages.A3;
      localId = tileId - 4352;
    } else if (tileId >= 2816) {
      // A2 (ground)
      tileset = tilesetImages.A2;
      localId = tileId - 2816;
    } else if (tileId >= 2048) {
      // A1 (animated water)
      tileset = tilesetImages.A1;
      localId = tileId - 2048;
    } else if (tileId >= 1536) {
      // A5 (normal tiles)
      tileset = tilesetImages.A5;
      localId = tileId - 1536;
    }

    if (tileset && tileset.complete) {
      const tilesPerRow = tileset.width / TILE_SIZE;
      if (tilesPerRow > 0) {
        const srcX = (localId % tilesPerRow) * TILE_SIZE;
        const srcY = Math.floor(localId / tilesPerRow) * TILE_SIZE;

        // Make sure we're not drawing outside the tileset
        if (srcX < tileset.width && srcY < tileset.height) {
          ctx.drawImage(
            tileset,
            srcX, srcY, TILE_SIZE, TILE_SIZE,
            screenX * tileSize, screenY * tileSize, tileSize, tileSize
          );
        }
      }
    } else {
      // Debug: draw colored squares for missing tiles
      const hue = (tileId * 37) % 360;
      ctx.fillStyle = `hsl(${hue}, 60%, 30%)`;
      ctx.fillRect(screenX * tileSize, screenY * tileSize, tileSize, tileSize);

      // Draw tile ID for debugging
      ctx.fillStyle = '#ffffff';
      ctx.font = '8px monospace';
      ctx.fillText(tileId.toString(), screenX * tileSize + 2, screenY * tileSize + 10);
    }
  };

  return (
    <canvas
      ref={canvasRef}
      width={viewportWidth * tileSize}
      height={viewportHeight * tileSize}
      className={className}
      style={{
        imageRendering: 'pixelated'
      }}
    />
  );
};

export default TileMap;
