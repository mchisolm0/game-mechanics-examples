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
const COLLECTIBLE_SIZE = 25;

interface PlayerState {
  x: number;
  y: number;
}

interface Collectible {
  id: number;
  x: number;
  y: number;
}

export function FreeMovementGame() {
  const windowHeight = Dimensions.get("window").height;
  const windowWidth = Dimensions.get("window").width;
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const paddingBottom = insets.bottom + tabBarHeight + 12;
  // Make the game area smaller so controls sit above the tab bar
  const gameHeight = Math.max(260, Math.floor(windowHeight * 0.45));

  const [player, setPlayer] = useState<PlayerState>({
    x: (windowWidth - PLAYER_SIZE) / 2,
    y: (gameHeight - PLAYER_SIZE) / 2,
  });

  const [keysPressed, setKeysPressed] = useState({
    up: false,
    down: false,
    left: false,
    right: false,
  });

  const [collectibles, setCollectibles] = useState<Collectible[]>(
    Array.from({ length: 5 }, (_, i) => ({
      id: i,
      x: Math.random() * (windowWidth - COLLECTIBLE_SIZE),
      y: Math.random() * (gameHeight - COLLECTIBLE_SIZE),
    })),
  );

  const [score, setScore] = useState(0);
  const [infoVisible, setInfoVisible] = useState(false);
  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);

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

        // Collision detection with collectibles
        setCollectibles((prevCollectibles) => {
          const updated = prevCollectibles.filter((collectible) => {
            if (
              newX < collectible.x + COLLECTIBLE_SIZE &&
              newX + PLAYER_SIZE > collectible.x &&
              newY < collectible.y + COLLECTIBLE_SIZE &&
              newY + PLAYER_SIZE > collectible.y
            ) {
              setScore((prev) => prev + 10);
              return false; // Remove collected item
            }
            return true;
          });

          // Spawn new collectible if all collected
          if (updated.length === 0) {
            return Array.from({ length: 5 }, (_, i) => ({
              id: Date.now() + i,
              x: Math.random() * (windowWidth - COLLECTIBLE_SIZE),
              y: Math.random() * (gameHeight - COLLECTIBLE_SIZE),
            }));
          }

          return updated;
        });

        return { x: newX, y: newY };
      });
    }, 1000 / 60); // 60 FPS

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [keysPressed, gameHeight, windowWidth]);

  const handleKeyDown = (key: keyof typeof keysPressed) => {
    setKeysPressed((prev) => ({ ...prev, [key]: true }));
  };

  const handleKeyUp = (key: keyof typeof keysPressed) => {
    setKeysPressed((prev) => ({ ...prev, [key]: false }));
  };

  return (
    <ThemedView style={[styles.container, { paddingBottom }]}>
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          Free Movement
        </ThemedText>
        <View style={{ flexDirection: "row", alignItems: "center", gap: 8 }}>
          <ThemedText style={styles.score}>Score: {score}</ThemedText>
          <Pressable
            onPress={() => setInfoVisible(true)}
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
        Move freely and collect all the gems!
      </ThemedText>

      {/* Game area */}
      <View
        style={[
          styles.gameArea,
          {
            height: gameHeight,
            width: windowWidth - 32,
            backgroundColor: "#2a4d2a",
          },
        ]}
      >
        {/* Collectibles */}
        {collectibles.map((collectible) => (
          <View
            key={collectible.id}
            style={[
              styles.collectible,
              {
                width: COLLECTIBLE_SIZE,
                height: COLLECTIBLE_SIZE,
                left: collectible.x,
                top: collectible.y,
              },
            ]}
          >
            <ThemedText style={{ fontSize: 16, textAlign: "center" }}>
              💎
            </ThemedText>
          </View>
        ))}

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
            🟨
          </ThemedText>
        </View>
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
        visible={infoVisible}
        animationType="fade"
        transparent
        onRequestClose={() => setInfoVisible(false)}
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
              • Boundary checking prevents leaving screen{"\n"}• AABB collision
              detection with items{"\n"}• Smooth movement with constant velocity
              {"\n"}• Items respawn when all collected
            </ThemedText>
            <Pressable
              onPress={() => setInfoVisible(false)}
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
    backgroundColor: "#2a4d2a",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    position: "relative",
    borderWidth: 2,
    borderColor: "#4CAF50",
  },
  player: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  collectible: {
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
    backgroundColor: "#9C27B0",
  },
  downButton: {
    backgroundColor: "#9C27B0",
  },
  leftButton: {
    backgroundColor: "#00BCD4",
  },
  rightButton: {
    backgroundColor: "#00BCD4",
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
  infoButton: {
    alignSelf: "flex-start",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#E8F1FF",
    borderWidth: 1,
    borderColor: "#4A90E2",
    marginBottom: 8,
  },
  infoButtonText: {
    color: "#1B5FCC",
    fontWeight: "600",
    fontSize: 12,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    maxWidth: 560,
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
  },
  modalClose: {
    marginTop: 12,
    alignSelf: "flex-end",
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: "#4A90E2",
  },
  modalCloseText: {
    color: "white",
    fontWeight: "bold",
  },
  infoText: {
    fontSize: 12,
    marginTop: 8,
    lineHeight: 18,
  },
});
