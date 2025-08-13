# Toroidal World - 2D Proof of Concept

A minimal top-down 2D proof of concept that emulates a spherical world using seamless toroidal wraparound.

## Features

- **Toroidal Wraparound**: Seamless wrapping at world edges - moving off one edge brings you to the opposite edge
- **Fixed World Size**: 2048×2048 pixel world that wraps infinitely
- **Player Movement**: Red square controlled with WASD or arrow keys at constant speed
- **Camera Following**: Viewport follows the player smoothly
- **Landmarks**: 3-7 randomly generated brown landmasses for spatial reference
- **Edge Rendering**: Objects near world edges are rendered multiple times to ensure seamless wrapping
- **Debug Overlay**: Real-time display of FPS, player position, and world coordinates

## How to Run

1. Open `index.html` in any modern web browser
2. Use WASD or arrow keys to move the red square
3. Watch the debug overlay to see your coordinates and FPS

## Controls

- **W / ↑**: Move up
- **S / ↓**: Move down
- **A / ←**: Move left
- **D / →**: Move right

## Technical Details

- Canvas-based rendering with 800×600 viewport
- Player moves at 200 pixels/second
- Diagonal movement is normalized to maintain consistent speed
- Wraparound is achieved using modulo arithmetic
- Objects are rendered up to 9 times (3×3 grid) to handle edge cases
- FPS counter updates once per second

## Files

- `index.html` - Main HTML file with canvas and debug overlay
- `game.js` - Complete game implementation
- `README.md` - This file