/**
 * TileMap Renderer for RPG Maker MV maps
 *
 * RPG Maker MV Tile ID System:
 * - Tile IDs are organized in layers
 * - Each map has 6 layers (4 ground layers + 2 overhead layers)
 * - Tilesets define which graphics to use
 *
 * Simplified rendering for performance:
 * - We'll render the combined tilemap as a single canvas
 * - Cache the rendered map for performance
 */

import React, { useEffect, useRef, useState } from 'react';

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
    if (!tilesetData) return;

    const loadTilesetImages = async () => {
      const images = {};
      const loadPromises = [];

      // Load tileset B (main ground/decoration tiles)
      if (tilesetData.tilesetNames && tilesetData.tilesetNames[5]) {
        const imgB = new Image();
        const loadPromise = new Promise((resolve, reject) => {
          imgB.onload = () => {
            images.B = imgB;
            resolve();
          };
          imgB.onerror = reject;
        });
        imgB.src = `/assets/tilesets/${tilesetData.tilesetNames[5]}.png`;
        loadPromises.push(loadPromise);
      }

      // Load tileset C (upper layer)
      if (tilesetData.tilesetNames && tilesetData.tilesetNames[6]) {
        const imgC = new Image();
        const loadPromise = new Promise((resolve, reject) => {
          imgC.onload = () => {
            images.C = imgC;
            resolve();
          };
          imgC.onerror = reject;
        });
        imgC.src = `/assets/tilesets/${tilesetData.tilesetNames[6]}.png`;
        loadPromises.push(loadPromise);
      }

      try {
        await Promise.all(loadPromises);
        setTilesetImages(images);
        setIsLoaded(true);
      } catch (error) {
        console.error('Failed to load tilesets:', error);
      }
    };

    loadTilesetImages();
  }, [tilesetData]);

  // Render the tilemap
  useEffect(() => {
    if (!isLoaded || !mapData || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Calculate visible tile range
    const startX = Math.max(0, Math.floor(cameraX));
    const startY = Math.max(0, Math.floor(cameraY));
    const endX = Math.min(mapData.width, Math.ceil(cameraX + viewportWidth));
    const endY = Math.min(mapData.height, Math.ceil(cameraY + viewportHeight));

    // RPG Maker MV uses 6 layers in the data array
    const layerSize = mapData.width * mapData.height;

    // Render tiles layer by layer
    for (let layer = 0; layer < 4; layer++) { // First 4 layers (ground)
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
    // Simplified tile rendering
    // RPG Maker tile IDs are complex - we'll use a basic approach

    // Tile ID ranges:
    // 0: Empty
    // 1-8: A1 (animated)
    // 2048-4095: A2
    // 2816-4351: A3
    // 4096-5119: A4
    // 1536-1791: A5
    // 5120-8191: B
    // 8192-13311: C

    const TILE_SIZE = 48; // RPG Maker tile size

    if (tileId >= 5120 && tileId < 8192 && tilesetImages.B) {
      // Tileset B
      const localId = tileId - 5120;
      const tilesPerRow = tilesetImages.B.width / TILE_SIZE;
      const srcX = (localId % tilesPerRow) * TILE_SIZE;
      const srcY = Math.floor(localId / tilesPerRow) * TILE_SIZE;

      ctx.drawImage(
        tilesetImages.B,
        srcX, srcY, TILE_SIZE, TILE_SIZE,
        screenX * tileSize, screenY * tileSize, tileSize, tileSize
      );
    } else if (tileId >= 8192 && tilesetImages.C) {
      // Tileset C
      const localId = tileId - 8192;
      const tilesPerRow = tilesetImages.C.width / TILE_SIZE;
      const srcX = (localId % tilesPerRow) * TILE_SIZE;
      const srcY = Math.floor(localId / tilesPerRow) * TILE_SIZE;

      ctx.drawImage(
        tilesetImages.C,
        srcX, srcY, TILE_SIZE, TILE_SIZE,
        screenX * tileSize, screenY * tileSize, tileSize, tileSize
      );
    } else {
      // Fallback: render a colored square based on tile ID
      const hue = (tileId * 37) % 360;
      ctx.fillStyle = `hsl(${hue}, 50%, 40%)`;
      ctx.fillRect(screenX * tileSize, screenY * tileSize, tileSize, tileSize);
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
