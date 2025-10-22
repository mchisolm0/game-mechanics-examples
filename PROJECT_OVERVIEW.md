# 🎮 Game Mechanics Educational App - Project Overview

## Welcome!

This is an interactive educational application that teaches students **game development fundamentals** through four playable games. Each game demonstrates different programming patterns and game mechanics used in professional game development.

## 🎯 Learning Objectives

After playing and studying these games, students will understand:

### Programming Concepts
- **Game Loops:** How games update 60 times per second
- **State Management:** Using React hooks to track game state
- **Collision Detection:** AABB (Axis-Aligned Bounding Box) algorithm
- **Input Handling:** Processing continuous player input
- **Physics Systems:** Velocity, acceleration, and gravity

### Game Design Patterns
- **Platformer Mechanics:** Gravity-based movement and jumping
- **Top-Down Movement:** Multi-directional independent input
- **Continuous Spawning:** Generating objects dynamically
- **Game State Management:** Tracking game progress and game-over conditions
- **Score Tracking:** Implementing scoring systems

---

## 🎮 The Four Games

### 1. **🏠 Home Tab** - Introduction & Overview
- Browse all games and key concepts
- Suggested learning path for students
- Quick reference to programming patterns
- Links to detailed documentation

### 2. **🟦 Platformer** - Classic 2D Side-Scroller
**File:** `components/games/platformer-game.tsx`

**What You Learn:**
- Gravity system (constant downward acceleration)
- Jumping mechanics (applying upward velocity)
- Collision detection with ground
- Boundary checking to prevent leaving screen

**Game Mechanics:**
- Player can move left/right
- Gravity constantly pulls player downward
- Pressing JUMP applies upward velocity
- Landing on ground allows jumping again
- Screen boundaries prevent moving off-screen

**Key Code Patterns:**
```javascript
// Apply gravity
velocityY += GRAVITY;

// Update position
y += velocityY;

// Ground collision
if (y >= groundY) {
  velocityY = 0;
  isJumping = false;
}
```

### 3. **🟩 Top-Down Adventure** - 4-Directional Movement
**File:** `components/games/topdown-game.tsx`

**What You Learn:**
- Independent directional input tracking
- Moving obstacles and dynamic objects
- AABB collision detection
- Scoring system implementation
- Random object spawning

**Game Mechanics:**
- Player can move in all 4 directions simultaneously
- Items spawn at top and move downward
- Collision with items increases score
- Items respawn at top after reaching bottom
- Independent game loops for player and obstacles

**Key Code Patterns:**
```javascript
// Track all directions independently
keysPressed: { up: false, down: false, left: false, right: false }

// AABB collision check
if (x1 < x2 + w2 && x1 + w1 > x2 && 
    y1 < y2 + h2 && y1 + h1 > y2) {
  // Collision!
}
```

### 4. **🔴 Endless Jumper** - Platform Hopping
**File:** `components/games/endless-jumper.tsx`

**What You Learn:**
- Continuous object spawning and cleanup
- Auto-collision response (auto-jumping)
- Screen wrapping (exit one side, appear on other)
- Game state management (playing/game-over)
- Difficulty progression through scoring

**Game Mechanics:**
- Player automatically jumps when landing on platforms
- Platforms spawn continuously at top
- Exiting left side wraps to right side
- Falling off bottom triggers game over
- Score increases with each platform landed on

**Key Code Patterns:**
```javascript
// Continuous spawning
if (minY > 50) {
  newPlatforms = [newPlatform, ...prevPlatforms]
    .filter(p => p.y < gameHeight);
}

// Screen wrapping
if (x < -PLAYER_SIZE) x = windowWidth;
if (x > windowWidth) x = -PLAYER_SIZE;
```

### 5. **🟨 Free Movement** - Exploration & Collection
**File:** `components/games/free-movement.tsx`

**What You Learn:**
- Simple linear movement (no physics)
- Boundary enforcement
- Item collection and filtering
- Batch respawning
- Score accumulation

**Game Mechanics:**
- Player can move in 4 directions
- No gravity (simple constant velocity)
- Collecting gems increases score
- All items respawn when collected
- Player confined to screen boundaries

**Key Code Patterns:**
```javascript
// Simple movement (no physics)
if (keysPressed.left) {
  newX -= MOVE_SPEED;
}

// Collect items
items.filter(item => {
  if (collision(player, item)) {
    setScore(s => s + 10);
    return false; // Remove
  }
  return true;
});
```

---

## 📁 Project Structure

```
fly/
│
├── components/
│   ├── games/
│   │   ├── platformer-game.tsx          # 2D platformer with gravity
│   │   ├── topdown-game.tsx             # 4-directional + obstacles
│   │   ├── endless-jumper.tsx           # Platform hopping game
│   │   ├── free-movement.tsx            # Smooth exploration game
│   │   └── intro-screen.tsx             # Home screen overview
│   │
│   ├── themed-text.tsx                  # Styled text component
│   ├── themed-view.tsx                  # Styled container
│   ├── haptic-tab.tsx                   # Tab navigation
│   └── ... (other shared components)
│
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx                  # Tab navigation setup
│   │   ├── index.tsx                    # Home/intro screen
│   │   ├── platformer.tsx               # Platformer game screen
│   │   ├── topdown.tsx                  # Top-down game screen
│   │   ├── endless.tsx                  # Endless jumper screen
│   │   └── freeform.tsx                 # Free movement screen
│   │
│   ├── _layout.tsx                      # Root layout
│   └── modal.tsx                        # Modal overlay (not used)
│
├── constants/
│   └── theme.ts                         # Color and styling constants
│
├── hooks/
│   └── use-color-scheme.ts              # Dark/light mode hook
│
├── GAME_MECHANICS_README.md             # Detailed technical docs
├── QUICK_START.md                       # Getting started guide
├── CODE_PATTERNS.md                     # Code patterns reference
├── PROJECT_OVERVIEW.md                  # This file
├── package.json                         # Dependencies
└── README.md                            # Original Expo template
```

---

## 🚀 Getting Started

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

### Run on iOS
```bash
npm run ios
```

### Run on Android
```bash
npm run android
```

### Linting
```bash
npm run lint
```

---

## 🏗️ Technology Stack

### Framework & Environment
- **React 19.1.0** - UI framework
- **React Native 0.81.4** - Mobile framework
- **Expo 54.0.16** - React Native tooling
- **Expo Router 6.0.13** - Navigation (tabs)
- **TypeScript 5.9.2** - Type safety

### Key Libraries
- `react-native-reanimated` - Animation library
- `@react-navigation/bottom-tabs` - Tab navigation
- `@react-navigation/native` - Navigation core
- `expo-vector-icons` - Icon system

### Styling & UI
- React Native StyleSheet - Component styling
- Themed components - Consistent design system
- Tab-based navigation - Multi-screen interface

---

## 💡 Core Programming Patterns

### 1. Game Loop (60 FPS)
Every game runs a game loop at 60 frames per second:
```javascript
useEffect(() => {
  const interval = setInterval(() => {
    setPlayer(prev => {
      // Update state based on game logic
      return updatedState;
    });
  }, 1000 / 60); // ~16.67ms per frame

  return () => clearInterval(interval);
}, [dependencies]);
```

### 2. State Management with React Hooks
```javascript
// Player state
const [player, setPlayer] = useState({ x: 0, y: 0, velocityY: 0 });

// Input state
const [keysPressed, setKeysPressed] = useState({ left: false, right: false });

// Game objects
const [platforms, setPlatforms] = useState<Platform[]>([]);

// Game state
const [score, setScore] = useState(0);
const [gameOver, setGameOver] = useState(false);
```

### 3. Collision Detection (AABB)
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

### 4. Input Handling
```javascript
// Track pressed keys
<Pressable
  onPressIn={() => setKeysPressed(prev => ({...prev, left: true}))}
  onPressOut={() => setKeysPressed(prev => ({...prev, left: false}))}
>
  ← LEFT
</Pressable>

// Check in game loop
if (keysPressed.left) newX -= MOVE_SPEED;
```

### 5. Physics Systems
```javascript
// Velocity-based movement
velocity += acceleration; // Apply forces
position += velocity;     // Update position

// Gravity example
velocityY += GRAVITY;     // Accelerate downward
y += velocityY;           // Move downward
```

### 6. Dynamic Object Spawning
```javascript
// Add new object
setPlatforms(prev => [
  { id: Date.now(), x: randomX, y: randomY, width, height },
  ...prev
]);

// Remove off-screen objects
setPlatforms(prev => prev.filter(p => p.y < gameHeight));
```

---

## 📚 Learning Path

### Level 1: Beginner
1. **Play Free Movement** - Understand basic controls
2. **Read intro-screen.tsx** - See how components are structured
3. **Modify constants** - Change MOVE_SPEED and see what happens
4. **Understand collision** - Read AABB collision detection

### Level 2: Intermediate
1. **Play Top-Down Adventure** - Learn multiple inputs at once
2. **Study topdown-game.tsx** - See two game loops working together
3. **Add obstacles** - Modify the obstacle spawning
4. **Change colors** - Customize the visual appearance

### Level 3: Advanced
1. **Play Platformer** - Understand gravity and physics
2. **Study platformer-game.tsx** - See physics calculations
3. **Tweak gravity** - Adjust GRAVITY constant
4. **Try Endless Jumper** - Most complex example

### Level 4: Expert
1. **Combine mechanics** - Mix platformer jumping with top-down movement
2. **Add features** - Implement power-ups or special items
3. **Create new game** - Design your own game mode
4. **Optimize performance** - Profile and improve the code

---

## 🔑 Key Constants by Game

### Platformer
```javascript
const GRAVITY = 0.6;              // Downward acceleration
const JUMP_STRENGTH = -12;        // Initial upward velocity
const PLAYER_SIZE = 40;           // Player width/height
const MOVE_SPEED = 5;             // Horizontal movement speed
```

### Top-Down
```javascript
const PLAYER_SIZE = 40;
const MOVE_SPEED = 4;
const OBSTACLE_SIZE = 30;
```

### Endless Jumper
```javascript
const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;
const PLAYER_SIZE = 35;
const PLATFORM_WIDTH = 60;
const PLATFORM_HEIGHT = 12;
const MOVE_SPEED = 5;
```

### Free Movement
```javascript
const PLAYER_SIZE = 40;
const MOVE_SPEED = 4;
const COLLECTIBLE_SIZE = 25;
```

---

## 🎨 Customization Ideas

### Visual Customization
- Change emoji characters for player/obstacles
- Modify background colors
- Adjust button colors and layouts
- Add gradient backgrounds

### Gameplay Customization
- Increase/decrease difficulty
- Add new obstacle types
- Implement power-ups
- Create special effects
- Add sound effects (expo-av)

### Feature Additions
- Leaderboard/high scores
- Multiple levels/difficulty modes
- Character customization
- Achievements/badges
- Particle effects

### Combination Ideas
- Platformer + top-down controls
- Endless jumper + obstacle avoidance
- Puzzle mechanics mixed with platforming
- Time-based challenges

---

## 🐛 Debugging Tips

### Enable Logging
Add console.log statements to track values:
```javascript
setPlayer(prev => {
  console.log('Player position:', prev.x, prev.y);
  console.log('Velocity:', prev.velocityY);
  return updatedPlayer;
});
```

### Check Collision Values
```javascript
if (collision detected) {
  console.log('Player:', player);
  console.log('Obstacle:', obstacle);
  console.log('All values that contributed to collision');
}
```

### Monitor Game Loop
```javascript
let frameCount = 0;
useEffect(() => {
  const interval = setInterval(() => {
    frameCount++;
    if (frameCount % 60 === 0) {
      console.log('60 frames passed');
    }
  }, 1000 / 60);
}, []);
```

### Common Issues & Solutions

**Game runs but is laggy:**
- Reduce object count on screen
- Check if intervals are being cleaned up properly
- Profile with React DevTools

**Controls don't respond:**
- Verify `onPressIn` and `onPressOut` are connected
- Check that `keysPressed` state is updating
- Increase `MOVE_SPEED` to test

**Collisions don't trigger:**
- Log the AABB values
- Verify object dimensions are correct
- Test collision formula step by step

**Game over happens too quickly:**
- Adjust boundary checking
- Verify collision detection logic
- Check game state conditions

---

## 📖 Documentation Files

1. **QUICK_START.md**
   - Getting started guide
   - How to run the app
   - Description of each game
   - Simple modification examples

2. **GAME_MECHANICS_README.md**
   - Detailed technical documentation
   - Complete explanation of each game
   - Architecture overview
   - Performance considerations

3. **CODE_PATTERNS.md**
   - Reference guide for common patterns
   - Detailed code examples
   - Anti-patterns to avoid
   - Performance tips

4. **PROJECT_OVERVIEW.md** (this file)
   - High-level project summary
   - Technology stack
   - Learning path recommendations
   - Customization ideas

---

## 🎓 Educational Value

This project demonstrates:

### Real-World Game Development
- How professional games implement physics
- Collision detection algorithms
- Input handling systems
- Game loop architecture

### React/React Native
- State management with hooks
- Effect hooks for side effects
- Component composition
- Tab-based navigation

### TypeScript
- Type definitions for game objects
- Interface usage
- Type safety in game logic

### Performance Optimization
- Efficient state updates
- Array filtering for object cleanup
- Interval management
- Re-render optimization

---

## 🚀 Next Steps

1. **Run the app** - `npm run web`
2. **Play each game** - Understand the mechanics
3. **Read the code** - Study how each game works
4. **Modify constants** - See what changes
5. **Add features** - Create your own additions
6. **Share your work** - Show what you built!

---

## 📝 Notes for Instructors

### Using in a Classroom
- Have students play all four games first
- Discuss what game mechanics they observe
- Review code patterns together
- Assign modifications as homework
- Have students create their own games

### Suggested Assignments
1. **Modify Game:** Change constants and observe effects
2. **Combine Mechanics:** Mix features from different games
3. **Add Feature:** Implement power-ups or new obstacles
4. **Create Game:** Design a new game using these patterns
5. **Optimize:** Profile and improve performance

### Discussion Topics
- Why use game loops instead of event-based updates?
- How would you implement this without React?
- What other collision detection methods exist?
- How do professional games handle this at scale?
- What optimizations would be needed for 1000 objects?

---

## 🤝 Contributing & Modifications

Feel free to:
- Modify game mechanics
- Add new features
- Create new games
- Improve visuals
- Optimize performance
- Add educational documentation

All code is well-commented to help students learn!

---

## 📜 License

Educational project - freely available for learning purposes.

---

## 🎉 Summary

This educational app provides hands-on learning of game development fundamentals through four interactive games. Each game demonstrates important programming patterns used in real game engines.

**Start playing and learning today!** 🎮

---

**Questions?** Check the documentation files or examine the source code - it's all commented for learning!