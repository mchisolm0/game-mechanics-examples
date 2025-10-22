import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Pressable, Text, Dimensions } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

const GRAVITY = 0.6;
const JUMP_STRENGTH = -12;
const PLAYER_SIZE = 40;
const GROUND_HEIGHT = 60;
const MOVE_SPEED = 5;

interface PlayerState {
  x: number;
  y: number;
  velocityY: number;
  isJumping: boolean;
}

export function PlatformerGame() {
  const windowHeight = Dimensions.get('window').height;
  const windowWidth = Dimensions.get('window').width;
  const gameHeight = windowHeight - 200;

  const [player, setPlayer] = useState<PlayerState>({
    x: 50,
    y: gameHeight - GROUND_HEIGHT - PLAYER_SIZE,
    velocityY: 0,
    isJumping: false,
  });

  const [keysPressed, setKeysPressed] = useState({ left: false, right: false });
  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Game loop - runs on every frame
  useEffect(() => {
    gameLoopRef.current = setInterval(() => {
      setPlayer((prevPlayer) => {
        let newPlayer = { ...prevPlayer };

        // Apply gravity
        newPlayer.velocityY += GRAVITY;

        // Update vertical position
        newPlayer.y += newPlayer.velocityY;

        // Ground collision detection
        const groundY = gameHeight - GROUND_HEIGHT - PLAYER_SIZE;
        if (newPlayer.y >= groundY) {
          newPlayer.y = groundY;
          newPlayer.velocityY = 0;
          newPlayer.isJumping = false;
        }

        // Horizontal movement
        if (keysPressed.left) {
          newPlayer.x = Math.max(0, newPlayer.x - MOVE_SPEED);
        }
        if (keysPressed.right) {
          newPlayer.x = Math.min(windowWidth - PLAYER_SIZE, newPlayer.x + MOVE_SPEED);
        }

        // Boundary collisions
        if (newPlayer.x < 0) newPlayer.x = 0;
        if (newPlayer.x > windowWidth - PLAYER_SIZE) newPlayer.x = windowWidth - PLAYER_SIZE;

        return newPlayer;
      });
    }, 1000 / 60); // 60 FPS

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [keysPressed, gameHeight, windowWidth]);

  const handleJump = () => {
    setPlayer((prev) => {
      if (!prev.isJumping) {
        return {
          ...prev,
          velocityY: JUMP_STRENGTH,
          isJumping: true,
        };
      }
      return prev;
    });
  };

  const handleLeftPress = () => setKeysPressed((prev) => ({ ...prev, left: true }));
  const handleLeftRelease = () => setKeysPressed((prev) => ({ ...prev, left: false }));
  const handleRightPress = () => setKeysPressed((prev) => ({ ...prev, right: true }));
  const handleRightRelease = () => setKeysPressed((prev) => ({ ...prev, right: false }));

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="subtitle" style={styles.title}>
        2D Platformer
      </ThemedText>
      <ThemedText style={styles.info}>
        Jump to avoid obstacles and reach the goal!
      </ThemedText>

      {/* Game area */}
      <View
        style={[
          styles.gameArea,
          {
            height: gameHeight,
            backgroundColor: '#87CEEB',
          },
        ]}>
        {/* Ground */}
        <View
          style={[
            styles.ground,
            {
              height: GROUND_HEIGHT,
              backgroundColor: '#8B7355',
            },
          ]}
        />

        {/* Player character */}
        <View
          style={[
            styles.player,
            {
              width: PLAYER_SIZE,
              height: PLAYER_SIZE,
              left: player.x,
              top: player.y,
            },
          ]}>
          <ThemedText style={{ fontSize: 30, textAlign: 'center' }}>🟦</ThemedText>
        </View>
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <Pressable
          style={[styles.button, styles.leftButton]}
          onPressIn={handleLeftPress}
          onPressOut={handleLeftRelease}>
          <Text style={styles.buttonText}>← LEFT</Text>
        </Pressable>

        <Pressable style={[styles.button, styles.jumpButton]} onPress={handleJump}>
          <Text style={styles.buttonText}>JUMP</Text>
        </Pressable>

        <Pressable
          style={[styles.button, styles.rightButton]}
          onPressIn={handleRightPress}
          onPressOut={handleRightRelease}>
          <Text style={styles.buttonText}>RIGHT →</Text>
        </Pressable>
      </View>

      {/* Educational info */}
      <View style={styles.infoBox}>
        <ThemedText type="defaultSemiBold">How it works:</ThemedText>
        <ThemedText style={styles.infoText}>
          • Gravity pulls the player down constantly{'\n'}
          • Jump applies negative velocity{'\n'}
          • Collision stops vertical movement on ground{'\n'}
          • Left/Right move horizontally
        </ThemedText>
      </View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: 'space-between',
  },
  title: {
    marginBottom: 8,
  },
  info: {
    marginBottom: 12,
    opacity: 0.7,
  },
  gameArea: {
    backgroundColor: '#87CEEB',
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 16,
    position: 'relative',
    borderWidth: 2,
    borderColor: '#333',
  },
  ground: {
    position: 'absolute',
    bottom: 0,
    width: '100%',
  },
  player: {
    position: 'absolute',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
  },
  controlsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 12,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#4A90E2',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  leftButton: {
    backgroundColor: '#FF6B6B',
  },
  rightButton: {
    backgroundColor: '#FF6B6B',
  },
  jumpButton: {
    backgroundColor: '#4ECDC4',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12,
  },
  infoBox: {
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 8,
    marginTop: 12,
  },
  infoText: {
    fontSize: 12,
    marginTop: 8,
    lineHeight: 18,
  },
});
