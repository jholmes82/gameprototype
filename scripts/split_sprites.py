"""
Split RPG Maker side-view battler sprite sheets into individual frames
Run with: python scripts/split_sprites.py
Requires: pip install Pillow

RPG Maker format: 9 columns × 6 rows = 54 frames
Each frame: 64×64 pixels
Rows represent animation states (idle, attack, etc.)
"""

from PIL import Image
import os

FRAME_WIDTH = 64
FRAME_HEIGHT = 64
COLS = 9
ROWS = 6

characters = ['Erik', 'Rosah', 'Frick', 'Frack']

# Map specific frames to animation names
# Format: (row, col): 'name'
frame_mapping = {
    (0, 0): 'idle',      # Row 0, Col 0 - Standing/Ready
    (1, 0): 'swing',     # Row 1, Col 0 - Swing attack
    (2, 0): 'missile',   # Row 2, Col 0 - Ranged/Missile
    (3, 0): 'skill',     # Row 3, Col 0 - Skill/Magic
    (4, 0): 'chant',     # Row 4, Col 0 - Chanting/Casting
    (5, 0): 'guard',     # Row 5, Col 0 - Guard/Victory
    (0, 2): 'damaged',   # Row 0, Col 2 - Taking damage
    (1, 2): 'evade',     # Row 1, Col 2 - Evading
    (2, 2): 'thrust',    # Row 2, Col 2 - Thrust attack
}

def split_sprite_sheet(character_name):
    # Paths
    input_path = os.path.join('public', 'assets', 'characters', f'{character_name}.png')
    output_dir = os.path.join('public', 'assets', 'characters', character_name)

    # Create output directory
    os.makedirs(output_dir, exist_ok=True)

    # Load sprite sheet
    img = Image.open(input_path)

    # Extract each mapped frame
    for (row, col), frame_name in frame_mapping.items():
        # Calculate crop box (left, top, right, bottom)
        left = col * FRAME_WIDTH
        top = row * FRAME_HEIGHT
        right = left + FRAME_WIDTH
        bottom = top + FRAME_HEIGHT

        # Crop and save
        frame_img = img.crop((left, top, right, bottom))
        output_path = os.path.join(output_dir, f'{frame_name}.png')
        frame_img.save(output_path)
        print(f'Created: {output_path}')

def main():
    print('Splitting sprite sheets...\n')

    for character in characters:
        print(f'Processing {character}...')
        split_sprite_sheet(character)
        print()

    print('Done! Sprite sheets have been split into individual frames.')

if __name__ == '__main__':
    main()
