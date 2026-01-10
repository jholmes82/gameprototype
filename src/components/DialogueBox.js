/**
 * Dialogue Box Component with Face Portraits
 *
 * RPG Maker MV face format:
 * - 4×2 grid (8 faces per sheet)
 * - Each face: 144×144 pixels
 */

import React from 'react';

const DialogueBox = ({ event, onClose }) => {
  if (!event || !event.dialogue || event.dialogue.length === 0) return null;

  // Extract face info from event
  const page = event.pages?.[0];
  let faceName = null;
  let faceIndex = 0;

  // Find Show Text command (code 101) for face info
  if (page?.list) {
    const showTextCmd = page.list.find(cmd => cmd.code === 101);
    if (showTextCmd && showTextCmd.parameters) {
      faceName = showTextCmd.parameters[0];
      faceIndex = showTextCmd.parameters[1] || 0;
    }
  }

  // Calculate face position in sprite sheet
  const FACE_SIZE = 144;
  const facesPerRow = 4;
  const faceCol = faceIndex % facesPerRow;
  const faceRow = Math.floor(faceIndex / facesPerRow);

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-black/95 border-t-4 border-yellow-500 p-4 z-30">
      <div className="flex gap-4">
        {/* Face Portrait */}
        {faceName && (
          <div
            className="flex-shrink-0"
            style={{
              width: '96px',
              height: '96px',
              backgroundImage: `url(/assets/faces/${faceName}.png)`,
              backgroundPosition: `-${faceCol * FACE_SIZE}px -${faceRow * FACE_SIZE}px`,
              backgroundSize: `${FACE_SIZE * 4}px ${FACE_SIZE * 2}px`,
              imageRendering: 'pixelated',
              border: '2px solid #fbbf24'
            }}
          />
        )}

        {/* Dialogue Text */}
        <div className="flex-1 text-white space-y-2">
          {event.dialogue.map((line, idx) => (
            <div key={idx} className="text-sm">
              {line}
            </div>
          ))}
        </div>
      </div>

      {/* Close Prompt */}
      <div className="text-gray-400 text-xs mt-3 text-center">
        Press Enter, Space, or Escape to close
      </div>
    </div>
  );
};

export default DialogueBox;
