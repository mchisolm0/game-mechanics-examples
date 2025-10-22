# 🎮 Game Mechanics Educational App - Quick Start Guide

Welcome! This app teaches you game development fundamentals through four interactive games.

## Getting Started

### Installation
```bash
npm install
# or
bun install
```

### Running the App

**For Web:**
```bash
npm run web
```

**For iOS:**
```bash
npm run ios
```

**For Android:**
```bash
npm run android
```

## The Four Games

### 1. 🏠 Home Tab
Start here! Get an overview of all games and key concepts.

### 2. 🟦 Platformer
**Classic Side-Scroller Movement**

Learn:
- Gravity and velocity-based physics
- Jumping mechanics
- Collision detection with ground
- Boundary checking

Try it: Move left/right and jump over obstacles!

**Key Code Patterns:**
```javascript
// Apply gravity each frame
velocityY += GRAVITY;

// Update position
y += velocityY;

// Detect collision with ground
if (y >= groundY) {
  velocityY = 0;
  isJumping = false;
}
```

### 3. 🟩 Top-Down Adventure
**4-Directional Movement with Item Collection**

Learn:
- Independent directional input handling
- Moving obstacles
- AABB collision detection
- Score tracking and item spawning

Try it: Collect all the stars without hitting obstacles!

**Key Code Patterns:**
```javascript
// Track all directions independently
const [keysPressed, setKeysPressed] = useState({
  up: false, down: false, left: false, right: false
});

// Check collision (AABB - Axis-Aligned Bounding Box)
if (x1 < x2 + width2 &&
    x1 + width1 > x2 &&
    y1 < y2 + height2 &&
    y1 + height1 > y2) {
  // Collision detected!
}
```

### 4. 🔴 Endless Jumper
**Platform-Based Jumping Game**

Learn:
- Continuous platform spawning
- Auto-jumping on collision
- Screen wrapping (exiting left/right sides)
- Game state management (playing/game over)

Try it: Jump on platforms to climb higher!

**Key Code Patterns:**
```javascript
// Generate new platforms continuously
useEffect(() => {
  const timer = setInterval(() => {
    setPlatforms(prev => {
      const newPlatform = createRandomPlatform();
      return [newPlatform, ...prev].filter(p => p.y < gameHeight);
    });
  }, 800);
}, []);

// Screen wrapping
if (x < -PLAYER_SIZE) x = windowWidth;
if (x > windowWidth) x = -PLAYER_SIZE;
```

### 5. 🟨 Free Movement
**Smooth Movement and Collection**

Learn:
- Simple linear movement (no physics)
- Boundary enforcement
- Item collection and respawning
- Score management

Try it: Collect all the gems!

---

## Core Concepts You'll Learn

### Game Loop (60 FPS)
```javascript
useEffect(() => {
  const interval = setInterval(() => {
    // 1. Handle input
    // 2. Update positions
    // 3. Check collisions
    // 4. Update game state
  }, 1000 / 60); // 60 frames per second
}, []);
```

### Collision Detection (AABB)
The most common collision detection for 2D games:

```javascript
function isColliding(rect1, rect2) {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
}
```

### Physics
- **Velocity:** How fast something moves per frame
- **Acceleration:** How velocity changes (gravity = -9.8 m/s²)
- **Position:** x + velocity each frame

```javascript
// Simple physics
velocity += acceleration; // Apply acceleration
position += velocity;     // Update position
```

### Input Handling
```javascript
// Store which keys are pressed
const [keysPressed, setKeysPressed] = useState({});

// Handle button press
onPressIn={() => setKeysPressed(prev => ({...prev, left: true}))}

// Handle button release
onPressOut={() => setKeysPressed(prev => ({...prev, left: false}))}

// In game loop, check keysPressed state
if (keysPressed.left) {
  x -= moveSpeed;
}
```

---

## Modifying the Games

### Change Movement Speed
Find `MOVE_SPEED` constant and change it:
```javascript
const MOVE_SPEED = 4; // Increase for faster movement
```

### Change Gravity
Find `GRAVITY` constant (Platformer and Endless Jumper):
```javascript
const GRAVITY = 0.6; // Increase for stronger gravity
```

### Change Colors
Modify background colors in game area:
```javascript
backgroundColor: '#87CEEB' // Change to any hex color
```

### Add New Features
Try adding:
- Power-ups that increase speed
- Obstacles to avoid
- Combo scoring system
- Sound effects (expo-av)
- Particle effects

---

## File Structure

```
fly/
├── components/games/
│   ├── platformer-game.tsx          # 2D gravity-based platformer
│   ├── topdown-game.tsx             # 4-directional movement
│   ├── endless-jumper.tsx           # Platform jumping
│   ├── free-movement.tsx            # Free roaming collection
│   └── intro-screen.tsx             # Home tab with overview
│
├── app/(tabs)/
│   ├── _layout.tsx                  # Tab navigation setup
│   ├── index.tsx                    # Home screen
│   ├── platformer.tsx               # Platformer screen
│   ├── topdown.tsx                  # Top-down screen
│   ├── endless.tsx                  # Endless jumper screen
│   └── freeform.tsx                 # Free movement screen
│
└── GAME_MECHANICS_README.md         # Detailed documentation
```

---

## Learning Path for Students

### 🌱 Beginner (Start Here)
1. Play **Free Movement** - Simple controls and collection
2. Read the "How it works" section at the bottom
3. Look at the code: `components/games/free-movement.tsx`

### 🌿 Intermediate
1. Play **Top-Down Adventure** - Learn about obstacles and input
2. Play **Platformer** - Understand gravity and jumping
3. Compare collision detection in both games

### 🌳 Advanced
1. Play **Endless Jumper** - Complex game state and spawning
2. Try modifying game constants (speed, gravity, size)
3. Add your own game mode combining mechanics

---

## Debugging Tips

### Game feels laggy
- Check the game loop interval (should be 1000/60)
- Reduce number of objects on screen
- Profile performance in React DevTools

### Controls don't respond
- Verify `onPressIn` and `onPressOut` are connected
- Check that `keysPressed` state is updating
- Try increasing `MOVE_SPEED`

### Collisions not working
- Log collision values to console
- Verify object dimensions are correct
- Check AABB formula step by step

### Specific game issues
- **Platformer:** Check gravity and jump velocity values
- **Top-Down:** Verify obstacle spawning and movement
- **Endless:** Check platform generation and cleanup
- **Free Movement:** Ensure boundary checking works

---

## Resources

### Game Development Concepts
- **Game Loop:** Run every frame (1/60th second) to update game state
- **Collision Detection:** Check if objects overlap
- **Physics:** Simulate realistic movement with velocity/acceleration
- **State Management:** React hooks track game state

### Further Learning
- Read `GAME_MECHANICS_README.md` for detailed explanations
- Study each game's source code
- Try modifying constants and see what happens
- Combine mechanics from different games

---

## Common Modifications

### Make Platformer Harder
```javascript
const GRAVITY = 0.8;  // Increase gravity
const JUMP_STRENGTH = -10; // Decrease jump power
const MOVE_SPEED = 3;  // Decrease speed
```

### Make Top-Down Easier
```javascript
const MOVE_SPEED = 6;  // Increase speed
// Slow down obstacles in the game loop
newY += 1; // Changed from 2
```

### Customize Endless Jumper
```javascript
const PLAYER_SIZE = 40;      // Player size
const PLATFORM_WIDTH = 80;   // Wider platforms = easier
const PLATFORM_HEIGHT = 15;  // Thicker platforms
```

---

## Troubleshooting

**Error: Cannot find module '@/components/games/xxx'**
- Make sure all game component files exist
- Check file names match exactly
- Restart the development server

**White screen when loading a game**
- Check browser console for errors (web)
- Verify all imports are correct
- Make sure `useEffect` dependencies are correct

**Game doesn't start**
- Clear cache: `npm start -- --clear`
- Reinstall dependencies: `rm -rf node_modules && npm install`
- Restart development server

---

## Fun Experiments

Try these modifications:

1. **Make a hybrid game:** Combine platformer jumping with top-down movement
2. **Add difficulty levels:** Increase speed as score goes up
3. **Create power-ups:** Speed boost, double jump, shield
4. **Add sound:** Use Expo's audio library when collecting items
5. **Multiplayer:** Track two players on the same screen
6. **Leaderboard:** Save high scores to local storage

---

## Next Steps

1. ✅ Run the app
2. ✅ Play each game
3. ✅ Read "How it works" sections
4. ✅ Study the source code
5. ✅ Modify constants
6. ✅ Add your own features
7. ✅ Create a new game mode!

---

## Questions?

Check `GAME_MECHANICS_README.md` for:
- Detailed explanations of each game
- Advanced programming concepts
- Physics calculations
- Collision detection deep dives

Good luck, and have fun learning! 🎮
