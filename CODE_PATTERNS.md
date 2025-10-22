# 🎮 Game Mechanics - Code Patterns Reference

This guide explains the key programming patterns used across all four games.

## Table of Contents
1. [Game Loop Pattern](#game-loop-pattern)
2. [State Management Pattern](#state-management-pattern)
3. [Collision Detection Pattern](#collision-detection-pattern)
4. [Input Handling Pattern](#input-handling-pattern)
5. [Physics Pattern](#physics-pattern)
6. [Object Spawning Pattern](#object-spawning-pattern)

---

## Game Loop Pattern

### What is a Game Loop?
A game loop runs repeatedly (typically 60 times per second) to:
1. Handle input from the player
2. Update game state (positions, velocities, etc.)
3. Check for collisions
4. Render the updated game state

### Implementation
```javascript
// Used in: All games

useEffect(() => {
  // This function runs every frame
  const gameLoopRef.current = setInterval(() => {
    setPlayer((prevPlayer) => {
      // 1. Get current state
      let newPlayer = { ...prevPlayer };

      // 2. Apply physics/movement
      if (keysPressed.left) {
        newPlayer.x -= MOVE_SPEED;
      }

      // 3. Check boundaries
      if (newPlayer.x < 0) newPlayer.x = 0;

      // 4. Return updated state (triggers re-render)
      return newPlayer;
    });
  }, 1000 / 60); // Run 60 times per second

  // Cleanup: stop the interval when component unmounts
  return () => clearInterval(gameLoopRef.current);
}, [keysPressed]); // Re-create when keysPressed changes
```

### Why Use setInterval?
- **Consistent timing:** Always runs at same rate
- **Smooth animation:** 60 FPS feels smooth to human eyes
- **Easy cleanup:** Can stop with clearInterval

### Frame Rate
```
1000ms / 60 = 16.67ms per frame
At 60 FPS, each frame lasts ~16.67 milliseconds
```

---

## State Management Pattern

### Single Player State
```javascript
// Used in: Platformer, Free Movement

interface PlayerState {
  x: number;        // Horizontal position
  y: number;        // Vertical position
  velocityY: number; // Vertical speed (for physics)
  isJumping: boolean; // Current state
}

const [player, setPlayer] = useState<PlayerState>({
  x: 100,
  y: 200,
  velocityY: 0,
  isJumping: false,
});

// Update player in game loop
setPlayer((prevPlayer) => {
  const newPlayer = { ...prevPlayer };
  newPlayer.velocityY += GRAVITY;
  newPlayer.y += newPlayer.velocityY;
  return newPlayer;
});
```

### Multiple Objects Array
```javascript
// Used in: Top-Down, Endless Jumper

interface Platform {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

const [platforms, setPlatforms] = useState<Platform[]>([
  { id: 1, x: 50, y: 100, width: 60, height: 12 },
  { id: 2, x: 150, y: 150, width: 60, height: 12 },
]);

// Add new object
setPlatforms((prev) => [
  { id: Date.now(), x: randomX, y: randomY, width: 60, height: 12 },
  ...prev,
]);

// Remove objects that are off-screen
setPlatforms((prev) =>
  prev.filter((platform) => platform.y < gameHeight)
);
```

### Input State Tracking
```javascript
// Used in: All games

const [keysPressed, setKeysPressed] = useState({
  left: false,
  right: false,
  up: false,
  down: false,
});

// Handle button press
const handleLeftPress = () => {
  setKeysPressed((prev) => ({ ...prev, left: true }));
};

// Handle button release
const handleLeftRelease = () => {
  setKeysPressed((prev) => ({ ...prev, left: false }));
};

// In game loop, check current state
if (keysPressed.left) {
  newX -= MOVE_SPEED;
}
```

---

## Collision Detection Pattern

### AABB Collision Detection (Axis-Aligned Bounding Box)
This is the most common collision detection method for 2D games.

```javascript
// Used in: All games

function checkCollision(rect1, rect2) {
  return (
    rect1.x < rect2.x + rect2.width &&      // rect1 left < rect2 right
    rect1.x + rect1.width > rect2.x &&      // rect1 right > rect2 left
    rect1.y < rect2.y + rect2.height &&     // rect1 top < rect2 bottom
    rect1.y + rect1.height > rect2.y        // rect1 bottom > rect2 top
  );
}

// Usage
if (checkCollision(player, obstacle)) {
  console.log("Collision detected!");
}
```

### Visual Explanation
```
Player (rect1)              Obstacle (rect2)
┌─────────┐                ┌────────────┐
│ 100,100 │                │ 150, 80    │
│ 40x40   │                │ 60x30      │
└─────────┘                └────────────┘

Check if they overlap:
- Player left (100) < Obstacle right (210)? ✓
- Player right (140) > Obstacle left (150)? ✗
- No collision!
```

### Platform Landing Detection (Platformer)
```javascript
// Check if player is falling ONTO platform

if (
  newPlayer.velocityY > 0 &&              // Moving downward
  prevPlayer.y + PLAYER_SIZE <= platform.y && // Was above platform
  newPlayer.y + PLAYER_SIZE >= platform.y &&  // Now overlapping
  newPlayer.x + PLAYER_SIZE > platform.x &&   // Horizontal overlap
  newPlayer.x < platform.x + platform.width
) {
  newPlayer.velocityY = JUMP_STRENGTH;    // Auto-jump
  newPlayer.isJumping = true;
}
```

### Item Collection (Top-Down, Free Movement)
```javascript
// Check if player overlaps item, then remove item

const updated = items.filter((item) => {
  if (
    player.x < item.x + ITEM_SIZE &&
    player.x + PLAYER_SIZE > item.x &&
    player.y < item.y + ITEM_SIZE &&
    player.y + PLAYER_SIZE > item.y
  ) {
    // Collision! Remove item and increase score
    setScore((prev) => prev + 10);
    return false; // Remove from array
  }
  return true; // Keep item
});
```

---

## Input Handling Pattern

### Continuous Key Tracking
The key insight: Store which keys are pressed, not just handle one keypress.

```javascript
// Setup
const [keysPressed, setKeysPressed] = useState({
  left: false,
  right: false,
});

// Handle button events
<Pressable
  onPressIn={() => setKeysPressed((prev) => ({ ...prev, left: true }))}
  onPressOut={() => setKeysPressed((prev) => ({ ...prev, left: false }))}
>
  ← LEFT
</Pressable>

// In game loop: check current state
if (keysPressed.left) {
  newX -= MOVE_SPEED;
}
```

### Why Not Just Handle Keypresses?
❌ Wrong approach:
```javascript
// This only works for a single keypress
<Pressable onPress={() => moveLeft()}>
  ← LEFT
</Pressable>
// Problem: Can't hold left AND right simultaneously
```

✅ Right approach:
```javascript
// Track all keys pressed
onPressIn={() => setKeysPressed(prev => ({...prev, left: true}))}
onPressOut={() => setKeysPressed(prev => ({...prev, left: false}))}

// Check in game loop
if (keysPressed.left && keysPressed.right) {
  // Both pressed at same time!
}
```

---

## Physics Pattern

### Basic Velocity-Based Movement
```javascript
// Used in: Free Movement, Top-Down

const [player, setPlayer] = useState({ x: 100, y: 100 });

// In game loop
if (keysPressed.left) {
  newPlayer.x -= MOVE_SPEED; // Constant velocity
}
```

### Acceleration-Based Physics (Gravity)
```javascript
// Used in: Platformer, Endless Jumper

const GRAVITY = 0.6;           // Acceleration downward
const JUMP_STRENGTH = -12;     // Initial velocity upward

// In game loop
velocityY += GRAVITY;          // Apply acceleration
y += velocityY;                // Update position

// Jumping
if (canJump) {
  velocityY = JUMP_STRENGTH;   // Set upward velocity
}
```

### Physics Flow
```
Frame 1: y=100, velocityY=0
  -> velocityY += GRAVITY (0.6)  -> velocityY = 0.6
  -> y += velocityY              -> y = 100.6

Frame 2: y=100.6, velocityY=0.6
  -> velocityY += GRAVITY (0.6)  -> velocityY = 1.2
  -> y += velocityY              -> y = 101.8

Frame 3: y=101.8, velocityY=1.2
  -> velocityY += GRAVITY (0.6)  -> velocityY = 1.8
  -> y += velocityY              -> y = 103.6

Player accelerates downward!
```

### Jump Physics
```
Normal falling: velocityY starts at 0, increases (accelerates down)
Jump: velocityY starts at -12 (negative = upward), increases toward 0

Frame 1 (after jump): velocityY = -12
  -> velocityY += GRAVITY        -> velocityY = -11.4 (still going up, but slower)
  -> y -= 12                     -> y goes up

Frame 5: velocityY = -6
  -> velocityY += GRAVITY        -> velocityY = -5.4
  -> y goes up slightly

Frame 10: velocityY = 0
  (Peak of jump - momentary stillness)

Frame 15: velocityY = 3 (now positive)
  -> Player starts falling down

Frame 20: velocityY = 6 (falling faster)
  -> Player accelerates downward
```

---

## Object Spawning Pattern

### Continuous Spawning with Cleanup
```javascript
// Used in: Endless Jumper

useEffect(() => {
  const spawnTimer = setInterval(() => {
    setPlatforms((prevPlatforms) => {
      // Get the topmost platform
      const minY = Math.min(...prevPlatforms.map((p) => p.y));

      // Only spawn if there's space at top
      if (minY > 50) {
        const newPlatform = {
          id: Date.now(),
          x: Math.random() * (windowWidth - PLATFORM_WIDTH),
          y: minY - 70,
          width: PLATFORM_WIDTH,
          height: PLATFORM_HEIGHT,
        };

        // Add new platform and remove off-screen ones
        return [newPlatform, ...prevPlatforms]
          .filter((p) => p.y < gameHeight + 50);
      }

      // Just clean up off-screen platforms
      return prevPlatforms.filter((p) => p.y < gameHeight + 50);
    });
  }, 800); // Spawn every 800ms

  return () => clearInterval(spawnTimer); // Cleanup
}, [windowWidth, gameHeight]);
```

### Random Spawning
```javascript
// Random X position
const randomX = Math.random() * (windowWidth - objectWidth);

// Random position anywhere on screen
const randomX = Math.random() * windowWidth;
const randomY = Math.random() * gameHeight;

// Random from array
const colors = ['red', 'blue', 'green'];
const randomColor = colors[Math.floor(Math.random() * colors.length)];
```

### Batch Operations
```javascript
// Remove all collected items and spawn new ones
if (items.length === 0) {
  setItems(
    Array.from({ length: 5 }, (_, i) => ({
      id: Date.now() + i,
      x: Math.random() * windowWidth,
      y: Math.random() * gameHeight,
    }))
  );
}
```

---

## Common Anti-Patterns (What NOT to Do)

### ❌ Updating State Inside Game Loop Without setState
```javascript
// WRONG - player won't update visually
let player = { x: 100, y: 100 };
setInterval(() => {
  player.x += 5; // Direct mutation, React doesn't know!
}, 16);
```

### ✅ Correct Way
```javascript
// RIGHT - React knows state changed
const [player, setPlayer] = useState({ x: 100, y: 100 });
useEffect(() => {
  setInterval(() => {
    setPlayer((prev) => ({ ...prev, x: prev.x + 5 }));
  }, 16);
}, []);
```

### ❌ Not Cleaning Up Intervals
```javascript
// WRONG - intervals keep multiplying
useEffect(() => {
  setInterval(() => {
    // Game loop
  }, 16);
  // No cleanup!
}, []);
```

### ✅ Correct Way
```javascript
// RIGHT - cleanup prevents multiple intervals
useEffect(() => {
  const id = setInterval(() => {
    // Game loop
  }, 16);

  return () => clearInterval(id); // Cleanup
}, []);
```

### ❌ Checking Keys Without Tracking State
```javascript
// WRONG - can't press multiple keys at once
<Pressable onPress={() => moveLeft()}>
  Left
</Pressable>
<Pressable onPress={() => moveRight()}>
  Right
</Pressable>
// If you press Left then Right, Right overrides Left
```

### ✅ Correct Way
```javascript
// RIGHT - track all keys independently
const [keysPressed, setKeysPressed] = useState({
  left: false,
  right: false,
});

// Now you can check both at once in game loop
if (keysPressed.left && !keysPressed.right) {
  moveLeft();
}
```

---

## Performance Tips

### Use References for Intervals
```javascript
// Good - can cleanup later
const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);

gameLoopRef.current = setInterval(() => {
  // Game loop
}, 16);

return () => {
  if (gameLoopRef.current) clearInterval(gameLoopRef.current);
};
```

### Filter Arrays Efficiently
```javascript
// Remove off-screen objects
platforms.filter((p) => p.y < gameHeight + buffer)

// Collect items (remove if collision)
items.filter((item) => {
  if (collision(player, item)) {
    setScore((prev) => prev + 1);
    return false; // Remove
  }
  return true; // Keep
});
```

### Avoid Unnecessary State Updates
```javascript
// WRONG - updates on every render
const [collision, setCollision] = useState(false);
useEffect(() => {
  setCollision(checkCollision(a, b)); // Runs often!
}, []);

// RIGHT - only update when needed
setPlatforms((prevPlatforms) => {
  prevPlatforms.forEach((platform) => {
    if (collision(player, platform)) {
      // Handle collision immediately
    }
  });
  return prevPlatforms;
});
```

---

## Summary

| Pattern | Used In | Purpose |
|---------|---------|---------|
| Game Loop | All games | Update state 60x/second |
| State Management | All games | Store positions, velocity, items |
| Collision Detection | All games | Detect overlaps for interactions |
| Input Handling | All games | Track which buttons are pressed |
| Physics | Platformer, Endless | Simulate gravity and velocity |
| Spawning | Top-Down, Endless | Generate new objects dynamically |

---

## Next Steps

1. Find each pattern in the game source code
2. Trace through how it works with console.log()
3. Try modifying constants and see what happens
4. Combine patterns to create new features

Good luck! 🎮