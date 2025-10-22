import React, { useState, useEffect, useRef } from "react";
import {
  View,
  StyleSheet,
  Pressable,
  Text,
  Dimensions,
  Modal,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";

const PLAYER_SIZE = 40;
const MOVE_SPEED = 4;
const OBSTACLE_SIZE = 30;

interface PlayerState {
  x: number;
  y: number;
}

interface Obstacle {
  id: number;
  x: number;
  y: number;
}

export function TopDownGame() {
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const windowHeight = Dimensions.get("window").height;
  const windowWidth = Dimensions.get("window").width;
  const gameHeight = Math.max(
    260,
    windowHeight - (insets.top + insets.bottom + tabBarHeight) - 220,
  );
  const bottomSafePadding = Math.max(12, insets.bottom + tabBarHeight + 8);

  const [player, setPlayer] = useState<PlayerState>({
    x: (windowWidth - PLAYER_SIZE) / 2,
    y: gameHeight - PLAYER_SIZE,
  });

  const [keysPressed, setKeysPressed] = useState({
    up: false,
    down: false,
    left: false,
    right: false,
  });

  const [obstacles, setObstacles] = useState<Obstacle[]>([
    { id: 1, x: 50, y: 50 },
    { id: 2, x: windowWidth - 80, y: 100 },
    { id: 3, x: windowWidth / 2 - 15, y: 150 },
  ]);

  const [score, setScore] = useState(0);
  const [showInfo, setShowInfo] = useState(false);
  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const obstacleTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Main game loop for player movement
  useEffect(() => {
    gameLoopRef.current = setInterval(() => {
      setPlayer((prevPlayer) => {
        let newX = prevPlayer.x;
        let newY = prevPlayer.y;

        // Handle movement input
        if (keysPressed.up) {
          newY = Math.max(0, newY - MOVE_SPEED);
        }
        if (keysPressed.down) {
          newY = Math.min(gameHeight - PLAYER_SIZE, newY + MOVE_SPEED);
        }
        if (keysPressed.left) {
          newX = Math.max(0, newX - MOVE_SPEED);
        }
        if (keysPressed.right) {
          newX = Math.min(windowWidth - PLAYER_SIZE, newX + MOVE_SPEED);
        }

        return { x: newX, y: newY };
      });
    }, 1000 / 60); // 60 FPS

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [keysPressed, gameHeight, windowWidth]);

  // Obstacle movement and collision detection
  useEffect(() => {
    obstacleTimerRef.current = setInterval(() => {
      setObstacles((prevObstacles) => {
        const updated = prevObstacles.map((obstacle) => ({
          ...obstacle,
          y: obstacle.y + 2,
        }));

        // Check collision with player
        updated.forEach((obstacle) => {
          if (
            player.x < obstacle.x + OBSTACLE_SIZE &&
            player.x + PLAYER_SIZE > obstacle.x &&
            player.y < obstacle.y + OBSTACLE_SIZE &&
            player.y + PLAYER_SIZE > obstacle.y
          ) {
            setScore((prev) => prev + 1);
            // Respawn obstacle at top
            obstacle.y = -OBSTACLE_SIZE;
            obstacle.x = Math.random() * (windowWidth - OBSTACLE_SIZE);
          }
        });

        // Remove obstacles that went off-screen and add new ones
        return updated.filter((obstacle) => obstacle.y < gameHeight);
      });
    }, 1000 / 60); // 60 FPS

    return () => {
      if (obstacleTimerRef.current) clearInterval(obstacleTimerRef.current);
    };
  }, [player, gameHeight, windowWidth]);

  const handleKeyDown = (key: keyof typeof keysPressed) => {
    setKeysPressed((prev) => ({ ...prev, [key]: true }));
  };

  const handleKeyUp = (key: keyof typeof keysPressed) => {
    setKeysPressed((prev) => ({ ...prev, [key]: false }));
  };

  return (
    <ThemedView
      style={[styles.container, { paddingBottom: bottomSafePadding }]}
    >
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          Top-Down Adventure
        </ThemedText>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <ThemedText style={styles.score}>Score: {score}</ThemedText>
          <Pressable
            onPress={() => setShowInfo(true)}
            style={{
              paddingVertical: 6,
              paddingHorizontal: 10,
              borderRadius: 8,
              backgroundColor: "#4A90E2",
            }}
          >
            <Text style={{ color: "white", fontWeight: "bold", fontSize: 12 }}>
              Info
            </Text>
          </Pressable>
        </View>
      </View>
      <ThemedText style={styles.info}>
        Collect items moving down the screen!
      </ThemedText>

      {/* Game area */}
      <View
        style={[
          styles.gameArea,
          {
            height: gameHeight,
            width: windowWidth - 32,
            backgroundColor: "#1a1a1a",
          },
        ]}
      >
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
          ]}
        >
          <ThemedText style={{ fontSize: 24, textAlign: "center" }}>
            🟩
          </ThemedText>
        </View>

        {/* Obstacles/Items to collect */}
        {obstacles.map((obstacle) => (
          <View
            key={obstacle.id}
            style={[
              styles.obstacle,
              {
                width: OBSTACLE_SIZE,
                height: OBSTACLE_SIZE,
                left: obstacle.x,
                top: obstacle.y,
              },
            ]}
          >
            <ThemedText style={{ fontSize: 18, textAlign: "center" }}>
              ⭐
            </ThemedText>
          </View>
        ))}
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <View style={styles.dpadContainer}>
          <Pressable
            style={[styles.dpadButton, styles.upButton]}
            onPressIn={() => handleKeyDown("up")}
            onPressOut={() => handleKeyUp("up")}
          >
            <Text style={styles.buttonText}>↑</Text>
          </Pressable>
          <View style={styles.dpadMiddle}>
            <Pressable
              style={[styles.dpadButton, styles.leftButton]}
              onPressIn={() => handleKeyDown("left")}
              onPressOut={() => handleKeyUp("left")}
            >
              <Text style={styles.buttonText}>←</Text>
            </Pressable>
            <Pressable
              style={[styles.dpadButton, styles.rightButton]}
              onPressIn={() => handleKeyDown("right")}
              onPressOut={() => handleKeyUp("right")}
            >
              <Text style={styles.buttonText}>→</Text>
            </Pressable>
          </View>
          <Pressable
            style={[styles.dpadButton, styles.downButton]}
            onPressIn={() => handleKeyDown("down")}
            onPressOut={() => handleKeyUp("down")}
          >
            <Text style={styles.buttonText}>↓</Text>
          </Pressable>
        </View>
      </View>

      {/* Educational info */}
      <Modal
        visible={showInfo}
        animationType="fade"
        transparent
        onRequestClose={() => setShowInfo(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
          }}
        >
          <View
            style={{
              width: "90%",
              maxWidth: 520,
              backgroundColor: "white",
              borderRadius: 12,
              padding: 16,
            }}
          >
            <ThemedText type="defaultSemiBold" style={{ marginBottom: 8 }}>
              How it works
            </ThemedText>
            <ThemedText
              style={{ fontSize: 13, lineHeight: 18, marginBottom: 12 }}
            >
              • All 4 directions respond independently{"\n"}• Obstacles move
              down the screen{"\n"}• Collision detection checks overlapping
              rectangles{"\n"}• Score increments on item collection
            </ThemedText>
            <Pressable
              onPress={() => setShowInfo(false)}
              style={{
                alignSelf: "flex-end",
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 8,
                backgroundColor: "#4A90E2",
              }}
            >
              <Text style={{ color: "white", fontWeight: "bold" }}>Close</Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    justifyContent: "space-between",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  title: {
    marginBottom: 0,
  },
  score: {
    fontSize: 16,
    fontWeight: "bold",
  },
  info: {
    marginBottom: 12,
    opacity: 0.7,
  },
  gameArea: {
    backgroundColor: "#1a1a1a",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    position: "relative",
    borderWidth: 2,
    borderColor: "#666",
  },
  player: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  obstacle: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  controlsContainer: {
    alignItems: "center",
    marginBottom: 12,
  },
  dpadContainer: {
    alignItems: "center",
    gap: 4,
  },
  dpadButton: {
    width: 50,
    height: 50,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4A90E2",
  },
  upButton: {
    backgroundColor: "#FF6B6B",
  },
  downButton: {
    backgroundColor: "#FF6B6B",
  },
  leftButton: {
    backgroundColor: "#FFB366",
  },
  rightButton: {
    backgroundColor: "#FFB366",
  },
  dpadMiddle: {
    flexDirection: "row",
    gap: 4,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  infoBox: {
    backgroundColor: "#F0F0F0",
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
