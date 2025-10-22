# Game Mechanics Educational App

Welcome to an interactive educational app that teaches students different movement mechanics used in video games!

## Overview

This app demonstrates four fundamental game control schemes through playable examples. Each game showcases different programming concepts and physics implementations.

## Games Included

### 1. 🟦 Platformer (Left/Right Tab)
**Learning Focus:** Gravity, Jumping, and Collision Detection

The classic 2D platformer movement pattern used in games like Super Mario Bros.

**Mechanics:**
- **Gravity System:** Constant downward acceleration pulls the player toward the ground
- **Jumping:** Applies negative velocity to overcome gravity
- **Collision Detection:** Detects when player touches the ground to allow jumping
- **Boundary Checking:** Player cannot move beyond screen edges

**Code Concepts:**
- Velocity-based physics (`velocityY`)
- Acceleration (gravity constant)
- State management for jumping
- Collision detection with rectangular boundaries (AABB)
- Game loop running at 60 FPS

**Controls:**
- LEFT: Move character left
- RIGHT: Move character right
- JUMP: Make character jump

---

### 2. 🟩 Top-Down Adventure (Up/Down/Left/Right Tab)
**Learning Focus:** Independent Directional Input and Item Collection

Similar to classic games like The Legend of Zelda or roguelike dungeon crawlers.

**Mechanics:**
- **4-Directional Movement:** All four directions can be pressed independently
- **Dynamic Obstacles:** Items that move down the screen
- **Collision Detection:** Simple AABB (Axis-Aligned Bounding Box) collision
- **Scoring System:** Collect items to increase score
- **Obstacle Spawning:** New items continuously appear

**Code Concepts:**
- Independent key tracking for 4 directions
- Separate game loops for player and obstacle movement
- Collision detection between moving objects
- Score management and UI updates
- Random spawning and positioning

**Controls:**
- UP: Move up
- DOWN: Move down
- LEFT: Move left
- RIGHT: Move right

---

### 3. 🔴 Endless Jumper (Endless Tab)
**Learning Focus:** Platform Physics and Continuous Spawning

Inspired by games like Doodle Jump where the player jumps on platforms to climb higher.

**Mechanics:**
- **Auto-Jumping:** Player automatically jumps when landing on platforms
- **Platform Generation:** New platforms spawn continuously at the top
- **Screen Wrapping:** Player can exit left/right sides to appear on opposite side
- **Difficulty Progression:** As score increases, gameplay becomes challenging
- **Game Over Detection:** Falling off bottom ends the game

**Code Concepts:**
- Collision detection optimized for vertical landing
- Dynamic object generation and cleanup
- Physics-based jumping (velocity application)
- Game state management (active/game over)
- Continuous spawning algorithm

**Controls:**
- LEFT: Move left
- RIGHT: Move right
- JUMP: Automatic on platform collision
- RESTART: Appears when game is over

---

### 4. 🟨 Free Movement (Free Move Tab)
**Learning Focus:** Smooth Movement and Collision-Based Collection

A more relaxed exploration-based game where the player can move freely.

**Mechanics:**
- **Unrestricted Movement:** Move in any of 4 directions (no gravity)
- **Item Collection:** Walk over gems to collect them
- **Boundary Enforcement:** Cannot move beyond screen edges
- **Respawning Items:** Collectibles regenerate when all are collected
- **Score Accumulation:** Each item is worth 10 points

**Code Concepts:**
- Simple linear movement without physics
- Efficient collision detection
- Array filtering for item collection
- Batch item regeneration
- UI score tracking

**Controls:**
- UP: Move up
- DOWN: Move down
- LEFT: Move left
- RIGHT: Move right

---

## Core Programming Concepts

### 1. Game Loop
Every game uses a game loop that runs at 60 FPS (frames per second):

```javascript
useEffect(() => {
  gameLoopRef.current = setInterval(() => {
    // Update game state
    // Check collisions
    // Render new positions
  }, 1000 / 60);
}, []);
```

### 2. Physics Systems

**Velocity-Based Movement:**
- Position changes by adding velocity each frame
- Velocity can be modified (acceleration/deceleration)

**Gravity & Jumping:**
```
velocityY += GRAVITY; // Apply gravity each frame
y += velocityY;       // Update position
```

**Collision Detection (AABB):**
```
if (x1 < x2 + width2 &&
    x1 + width1 > x2 &&
    y1 < y2 + height2 &&
    y1 + height1 > y2) {
  // Collision detected!
}
```

### 3. Input Handling

**Continuous Input Tracking:**
```javascript
const [keysPressed, setKeysPressed] = useState({
  left: false,
  right: false,
  up: false,
  down: false,
});
```

**Event Listeners:**
- `onPressIn`: Triggered when button is pressed
- `onPressOut`: Triggered when button is released

### 4. State Management

React's `useState` hook manages:
- Player position (x, y)
- Velocity (for physics-based games)
- Collected items and score
- Game state (playing/game over)

### 5. Dynamic Object Generation

Objects are created and destroyed based on game logic:

```javascript
setPlatforms(prevPlatforms => {
  const newPlatform = { id: uniqueId, x, y, width, height };
  return [newPlatform, ...prevPlatforms]
    .filter(p => p.y < gameHeight + buffer);
});
```

---

## Learning Path for Students

### Beginner
1. Start with **Free Movement** - Understand basic input handling and collision detection
2. Move to **Top-Down Adventure** - Learn how obstacle movement and scoring work

### Intermediate
3. Try **Platformer** - See gravity and jumping mechanics in action
4. Study the collision detection patterns

### Advanced
5. Explore **Endless Jumper** - Understand continuous spawning and complex game state
6. Try modifying speed, difficulty, or adding new mechanics

---

## How to Modify and Experiment

### Change Difficulty (Endless Jumper)
```javascript
const GRAVITY = 0.5; // Increase for harder jumping
const PLATFORM_WIDTH = 60; // Decrease to make platforms smaller
```

### Change Speed (Any Game)
```javascript
const MOVE_SPEED = 4; // Increase for faster movement
```

### Add Power-ups
- Add new object type with collision handler
- Award bonus points
- Trigger special effects

### Change Colors
All games use customizable background colors:
```javascript
backgroundColor: '#87CEEB' // Change to any hex color
```

---

## Architecture Overview

```
fly/
├── components/games/
│   ├── platformer-game.tsx      # 2D Platformer with gravity
│   ├── topdown-game.tsx          # 4-directional movement
│   ├── endless-jumper.tsx        # Platform jumping
│   └── free-movement.tsx         # Free movement collection
├── app/(tabs)/
│   ├── _layout.tsx               # Tab navigation setup
│   ├── platformer.tsx            # Platformer screen
│   ├── topdown.tsx               # Top-down screen
│   ├── endless.tsx               # Endless jumper screen
│   └── freeform.tsx              # Free movement screen
└── ...
```

---

## Performance Considerations

1. **Game Loop Frequency:** All games run at 60 FPS via `setInterval(fn, 1000/60)`
2. **Collision Detection:** O(n) in most cases, acceptable for small object counts
3. **Memory Management:** Platforms and obstacles are cleaned up when off-screen
4. **State Updates:** React batches state updates efficiently

---

## Resources for Further Learning

- **Physics:** Study gravity constants and velocity calculations
- **Collision Detection:** AABB (Axis-Aligned Bounding Box) is most common for 2D games
- **Game Loops:** Understanding frame rates and delta time
- **Input Handling:** Key state tracking vs. event-based input
- **State Management:** How React's hooks support game logic

---

## Troubleshooting

**Game feels laggy:**
- Reduce number of objects on screen
- Lower the collision detection frequency
- Profile with React DevTools

**Controls feel unresponsive:**
- Increase `MOVE_SPEED` constant
- Check that `onPressIn` and `onPressOut` are properly connected
- Verify game loop is running at 60 FPS

**Collisions not working:**
- Verify AABB formula is correct
- Log collision values to debug
- Check that object dimensions are accurate

---

## Credits

Built as an educational tool to teach game development fundamentals through interactive examples.

Each game demonstrates real game development patterns used in professional game engines and educational frameworks.

Enjoy learning! 🎮