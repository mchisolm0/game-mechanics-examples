# 🎮 Game Mechanics Cheat Sheet

Quick reference for game development patterns used in this project.

## Game Loop (All Games)
```javascript
useEffect(() => {
  const interval = setInterval(() => {
    setPlayer(prev => {
      // Update game state here
      return newState;
    });
  }, 1000 / 60); // 60 FPS
  
  return () => clearInterval(interval);
}, [dependencies]);
```

## State Management

### Player State
```javascript
const [player, setPlayer] = useState({
  x: 100,           // Position
  y: 100,
  velocityY: 0,     // For physics
  isJumping: false
});
```

### Input State
```javascript
const [keysPressed, setKeysPressed] = useState({
  left: false,
  right: false,
  up: false,
  down: false
});
```

### Objects Array
```javascript
const [platforms, setPlatforms] = useState<Platform[]>([]);

// Add object
setPlatforms(prev => [newObject, ...prev]);

// Remove objects
setPlatforms(prev => prev.filter(obj => obj.y < height));
```

## Collision Detection (AABB)

### Formula
```javascript
if (x1 < x2 + w2 &&
    x1 + w1 > x2 &&
    y1 < y2 + h2 &&
    y1 + h1 > y2) {
  // Collision!
}
```

### Item Collection
```javascript
items.filter(item => {
  if (collision(player, item)) {
    setScore(prev => prev + 1);
    return false; // Remove
  }
  return true;
});
```

## Physics

### Gravity
```javascript
const GRAVITY = 0.6;

velocityY += GRAVITY;  // Accelerate downward
y += velocityY;         // Update position
```

### Jumping
```javascript
if (canJump) {
  velocityY = -12;    // Negative = upward
}
```

### Simple Movement
```javascript
if (keysPressed.left) {
  x -= MOVE_SPEED;    // Constant velocity
}
```

## Input Handling

### Button Press
```javascript
<Pressable
  onPressIn={() => setKeysPressed(prev => ({
    ...prev, 
    left: true 
  }))}
  onPressOut={() => setKeysPressed(prev => ({
    ...prev, 
    left: false 
  }))}
>
  ← LEFT
</Pressable>
```

### Check Input
```javascript
if (keysPressed.left && keysPressed.right) {
  // Both pressed simultaneously
}
```

## Spawning Objects

### Add New Object
```javascript
const newPlatform = {
  id: Date.now(),
  x: Math.random() * width,
  y: -50,
  width: 60,
  height: 12
};

setPlatforms(prev => [newPlatform, ...prev]);
```

### Remove Off-Screen
```javascript
setPlatforms(prev => 
  prev.filter(p => p.y < gameHeight + buffer)
);
```

## Key Constants

| Game | Property | Value |
|------|----------|-------|
| Platformer | GRAVITY | 0.6 |
| Platformer | JUMP_STRENGTH | -12 |
| Platformer | MOVE_SPEED | 5 |
| Top-Down | MOVE_SPEED | 4 |
| Endless | GRAVITY | 0.5 |
| Endless | JUMP_STRENGTH | -10 |
| Free Move | MOVE_SPEED | 4 |

## Screen Wrapping
```javascript
if (x < -PLAYER_SIZE) x = windowWidth;
if (x > windowWidth) x = -PLAYER_SIZE;
```

## Boundary Checking
```javascript
newX = Math.max(0, Math.min(newX, windowWidth - PLAYER_SIZE));
newY = Math.max(0, Math.min(newY, gameHeight - PLAYER_SIZE));
```

## Rendering Position
```javascript
<View
  style={{
    position: 'absolute',
    left: player.x,
    top: player.y,
    width: PLAYER_SIZE,
    height: PLAYER_SIZE
  }}
>
  🟦
</View>
```

## Common Patterns

### Check Collision Then Action
```javascript
if (collision(player, platform)) {
  newPlayer.velocityY = JUMP_STRENGTH;
  setScore(prev => prev + 1);
}
```

### Random Position
```javascript
x: Math.random() * (width - objectWidth)
y: Math.random() * (height - objectHeight)
```

### Get Min/Max Value
```javascript
const minY = Math.min(...objects.map(o => o.y));
const maxScore = Math.max(...scores);
```

## Debugging

### Log Values
```javascript
console.log('Player:', player);
console.log('Keys pressed:', keysPressed);
console.log('Collision?', checkCollision(a, b));
```

### Test Collision
```javascript
if (collision(rect1, rect2)) {
  console.log('rect1:', rect1);
  console.log('rect2:', rect2);
}
```

## Performance Tips

✅ Do
- Clean up intervals in useEffect return
- Filter arrays to remove off-screen objects
- Use refs for interval IDs
- Batch state updates
- Use TypeScript for type safety

❌ Don't
- Forget to return cleanup function
- Update state directly without setState
- Create intervals without cleanup
- Mutate objects directly (use spread operator)
- Check collisions with all objects (optimize)

## Game States

### Active Game
```javascript
if (!gameOver) {
  // Run game loop
  // Accept input
  // Update position
}
```

### Game Over
```javascript
if (gameOver) {
  <View style={styles.gameOverOverlay}>
    <Text>Game Over!</Text>
    <Pressable onPress={handleReset}>
      RESTART
    </Pressable>
  </View>
}
```

## Quick Reference

| Task | Pattern |
|------|---------|
| Update position | `position += velocity` |
| Apply gravity | `velocityY += GRAVITY` |
| Check collision | AABB formula |
| Handle input | Track in state |
| Spawn object | Spread into array |
| Remove object | Array filter |
| Wrap screen | If/else boundary |
| Score point | `setScore(prev => prev + 1)` |
| Reset game | `setState(initialState)` |
| Draw at position | `left: x, top: y` |

## File Locations

| Game | File |
|------|------|
| Platformer | `components/games/platformer-game.tsx` |
| Top-Down | `components/games/topdown-game.tsx` |
| Endless | `components/games/endless-jumper.tsx` |
| Free Move | `components/games/free-movement.tsx` |
| Home | `components/games/intro-screen.tsx` |

## Getting Help

1. Read bottom "How it works" section in each game
2. Check `CODE_PATTERNS.md` for detailed explanations
3. Review `GAME_MECHANICS_README.md` for deep dives
4. Look at game source code - it's commented!
5. Use console.log to debug values

---

**Remember:** Game development is all about updating positions every frame, checking collisions, and responding to input! 🎮