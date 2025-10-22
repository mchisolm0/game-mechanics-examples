# 🎮 Game Mechanics Educational App

An interactive educational application teaching **game development fundamentals** through four playable games built with React Native and Expo.

## 🎯 Overview

This app demonstrates core game programming concepts through hands-on interactive examples. Each game showcases different mechanics and patterns used in professional game development.

### The Four Games

1. **🟦 Platformer** - Classic 2D side-scroller with gravity, jumping, and collision detection
2. **🟩 Top-Down Adventure** - 4-directional movement with moving obstacles and item collection
3. **🔴 Endless Jumper** - Platform hopping with continuous spawning and screen wrapping
4. **🟨 Free Movement** - Exploration-based collection game with smooth movement

## 📚 What You'll Learn

### Programming Concepts
- **Game Loop Architecture** - How games update at 60 FPS
- **State Management** - Using React hooks in real-time applications
- **Collision Detection** - AABB (Axis-Aligned Bounding Box) algorithm
- **Input Handling** - Processing continuous player input
- **Physics Systems** - Velocity, acceleration, and gravity
- **Dynamic Object Spawning** - Creating and cleaning up game objects
- **Game State Management** - Tracking progress and game-over conditions

### Game Design Patterns
- Platformer mechanics (gravity-based movement)
- Top-down movement (multi-directional independent input)
- Continuous object generation
- Scoring systems
- Physics-based interaction

## 🚀 Quick Start

### Installation
```bash
npm install
# or
bun install
```

### Run on Web
```bash
npm run web
```

### Run on Mobile
```bash
npm run ios    # iOS
npm run android # Android
```

### Lint Code
```bash
npm run lint
```

## 📁 Project Structure

```
fly/
├── components/games/
│   ├── platformer-game.tsx      # 2D platformer with gravity
│   ├── topdown-game.tsx          # 4-directional + obstacles
│   ├── endless-jumper.tsx        # Platform hopping game
│   ├── free-movement.tsx         # Exploration game
│   └── intro-screen.tsx          # Home screen overview
├── app/(tabs)/
│   ├── index.tsx                 # Home/intro screen
│   ├── platformer.tsx            # Platformer game
│   ├── topdown.tsx               # Top-down game
│   ├── endless.tsx               # Endless jumper
│   └── freeform.tsx              # Free movement
└── Documentation/
    ├── QUICK_START.md            # Getting started guide
    ├── GAME_MECHANICS_README.md  # Detailed technical docs
    ├── CODE_PATTERNS.md          # Code patterns reference
    ├── CHEAT_SHEET.md            # Quick reference
    └── PROJECT_OVERVIEW.md       # Complete overview
```

## 🎮 Game Descriptions

### 🟦 Platformer - Classic 2D Gravity-Based Game

**Learn:** Gravity, jumping, collision detection

Move left/right and jump over obstacles using gravity-based physics.

**Key Concepts:**
- Velocity and acceleration
- Ground collision detection
- Boundary checking
- Jumping mechanics

```javascript
// Apply gravity every frame
velocityY += GRAVITY;
y += velocityY;

// Detect collision with ground
if (y >= groundY) {
  velocityY = 0;
  isJumping = false;
}
```

### 🟩 Top-Down Adventure - 4-Directional Movement

**Learn:** Independent input handling, obstacles, AABB collision

Collect items moving down the screen while avoiding obstacles.

**Key Concepts:**
- Multi-directional input
- Moving obstacles
- AABB collision detection
- Score tracking
- Random spawning

```javascript
// Track all directions independently
keysPressed: { up: false, down: false, left: false, right: false }

// AABB collision check
if (x1 < x2 + w2 && x1 + w1 > x2 && 
    y1 < y2 + h2 && y1 + h1 > y2) {
  // Collision detected!
}
```

### 🔴 Endless Jumper - Platform Hopping

**Learn:** Continuous spawning, screen wrapping, game state

Jump on platforms to climb higher, avoiding falling off the bottom.

**Key Concepts:**
- Continuous platform generation
- Screen edge wrapping
- Auto-jumping on collision
- Game-over detection
- Difficulty progression

```javascript
// Continuous spawning with cleanup
if (minY > 50) {
  newPlatforms = [newPlatform, ...prevPlatforms]
    .filter(p => p.y < gameHeight);
}

// Screen wrapping
if (x < -PLAYER_SIZE) x = windowWidth;
```

### 🟨 Free Movement - Exploration & Collection

**Learn:** Simple movement, boundaries, item collection

Move freely around the screen collecting gems.

**Key Concepts:**
- Linear movement (no physics)
- Boundary enforcement
- Item collection and filtering
- Batch respawning
- Score accumulation

## 💻 Technology Stack

- **React 19.1.0** - UI framework
- **React Native 0.81.4** - Mobile framework
- **Expo 54.0.16** - Development environment
- **TypeScript 5.9.2** - Type safety
- **Expo Router 6.0.13** - Navigation

## 📖 Documentation

### For Getting Started
- **[QUICK_START.md](QUICK_START.md)** - Installation and basic gameplay guide

### For Learning the Code
- **[CODE_PATTERNS.md](CODE_PATTERNS.md)** - Common patterns explained with examples
- **[CHEAT_SHEET.md](CHEAT_SHEET.md)** - Quick reference for game dev patterns

### For Deep Understanding
- **[GAME_MECHANICS_README.md](GAME_MECHANICS_README.md)** - Detailed technical documentation
- **[PROJECT_OVERVIEW.md](PROJECT_OVERVIEW.md)** - Complete architecture overview

## 🎓 Learning Path

### Beginner Level
1. Play **Free Movement** - Simple controls
2. Read the "How it works" section at bottom of game
3. Look at `free-movement.tsx` source code
4. Change `MOVE_SPEED` and observe effects

### Intermediate Level
1. Play **Top-Down Adventure** - Learn multiple inputs
2. Study `topdown-game.tsx` - See two game loops
3. Play **Platformer** - Understand gravity
4. Compare collision detection between games

### Advanced Level
1. Play **Endless Jumper** - Complex game state
2. Study `endless-jumper.tsx` - Dynamic spawning
3. Modify constants and see effects
4. Add your own features

## 🔑 Core Patterns

### Game Loop (60 FPS)
```javascript
useEffect(() => {
  const interval = setInterval(() => {
    setPlayer(prev => {
      // Update game state
      return newState;
    });
  }, 1000 / 60); // 16.67ms per frame

  return () => clearInterval(interval);
}, [dependencies]);
```

### Collision Detection (AABB)
```javascript
function checkCollision(rect1, rect2) {
  return (
    rect1.x < rect2.x + rect2.width &&
    rect1.x + rect1.width > rect2.x &&
    rect1.y < rect2.y + rect2.height &&
    rect1.y + rect1.height > rect2.y
  );
}
```

### Input Handling
```javascript
<Pressable
  onPressIn={() => setKeysPressed(prev => ({...prev, left: true}))}
  onPressOut={() => setKeysPressed(prev => ({...prev, left: false}))}
>
  ← LEFT
</Pressable>
```

### Physics (Velocity-Based)
```javascript
// Apply acceleration
velocityY += GRAVITY;

// Update position
y += velocityY;
```

## 🎨 Customization

### Change Game Speed
Find the `MOVE_SPEED` constant:
```javascript
const MOVE_SPEED = 4; // Increase for faster movement
```

### Change Gravity
Find the `GRAVITY` constant (Platformer, Endless):
```javascript
const GRAVITY = 0.6; // Increase for stronger gravity
```

### Change Colors
Modify background colors:
```javascript
backgroundColor: '#87CEEB' // Change to any hex color
```

## 🐛 Debugging

### Common Issues

**Game is laggy:**
- Reduce objects on screen
- Check intervals are being cleaned up
- Profile with React DevTools

**Controls don't respond:**
- Verify `onPressIn` and `onPressOut` connected
- Check `keysPressed` state updating
- Increase `MOVE_SPEED` to test

**Collisions not working:**
- Log AABB values
- Verify object dimensions
- Test collision formula step by step

## 📚 Educational Value

This project teaches real-world game development patterns:

✅ Professional game architecture
✅ Collision detection algorithms
✅ Physics simulation
✅ Input systems
✅ State management at scale
✅ Performance optimization
✅ TypeScript for game logic

## 🎉 Key Features

- 🎮 **4 Interactive Games** - Different mechanics and patterns
- 💡 **Educational Focus** - Code commented for learning
- 📱 **Cross-Platform** - Works on web, iOS, Android
- 🎨 **Clean Design** - Simple, minimalist interface
- 📖 **Comprehensive Docs** - Multiple guides for different levels
- 🚀 **Well-Structured** - Professional code organization
- 📊 **Performance-Optimized** - Runs smoothly at 60 FPS

## 💡 Next Steps

1. ✅ Run the app (`npm run web`)
2. ✅ Play each game
3. ✅ Read "How it works" sections
4. ✅ Study the source code
5. ✅ Modify constants
6. ✅ Add your own features
7. ✅ Create a new game!

## 📝 Suggested Exercises

1. **Modify Constants** - Change speed, gravity, size
2. **Combine Mechanics** - Mix features from different games
3. **Add Features** - Implement power-ups or obstacles
4. **Create New Game** - Design using these patterns
5. **Optimize** - Profile and improve performance
6. **Visualize** - Add particle effects or animations

## 🤝 Contributing

Feel free to:
- Modify game mechanics
- Add new features
- Create new games
- Improve documentation
- Optimize code
- Share improvements

## 📜 License

Educational project - freely available for learning purposes.

---

## 🚀 Getting Started Right Now

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run web

# 3. Play the games!
# 4. Read QUICK_START.md for detailed guide
# 5. Dive into CODE_PATTERNS.md to learn code patterns
# 6. Check GAME_MECHANICS_README.md for deep dives
```

---

**Questions?** Check the documentation files - they have everything you need to learn! 🎓

**Ready to learn?** Play the games and study the code! 🎮