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

const GRAVITY = 0.5;
const JUMP_STRENGTH = -10;
const PLAYER_SIZE = 35;
const PLATFORM_WIDTH = 60;
const PLATFORM_HEIGHT = 12;
const MOVE_SPEED = 5;

interface PlayerState {
  x: number;
  y: number;
  velocityY: number;
  isJumping: boolean;
}

interface Platform {
  id: number;
  x: number;
  y: number;
  width: number;
  height: number;
}

export function EndlessJumperGame() {
  const windowHeight = Dimensions.get("window").height;
  const windowWidth = Dimensions.get("window").width;
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const availableHeight = windowHeight - (tabBarHeight + insets.bottom + 160);
  const gameHeight = Math.max(220, Math.min(availableHeight, 360));

  const [player, setPlayer] = useState<PlayerState>({
    x: (windowWidth - PLAYER_SIZE) / 2,
    y: gameHeight - 100,
    velocityY: 0,
    isJumping: false,
  });

  const [keysPressed, setKeysPressed] = useState({ left: false, right: false });
  const [platforms, setPlatforms] = useState<Platform[]>([
    {
      id: 1,
      x: (windowWidth - PLATFORM_WIDTH) / 2,
      y: gameHeight - 80,
      width: PLATFORM_WIDTH,
      height: PLATFORM_HEIGHT,
    },
    {
      id: 2,
      x: 30,
      y: gameHeight - 150,
      width: PLATFORM_WIDTH,
      height: PLATFORM_HEIGHT,
    },
    {
      id: 3,
      x: windowWidth - 90,
      y: gameHeight - 220,
      width: PLATFORM_WIDTH,
      height: PLATFORM_HEIGHT,
    },
    {
      id: 4,
      x: (windowWidth - PLATFORM_WIDTH) / 2,
      y: gameHeight - 290,
      width: PLATFORM_WIDTH,
      height: PLATFORM_HEIGHT,
    },
  ]);

  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [infoVisible, setInfoVisible] = useState(false);
  const gameLoopRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const platformTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const nextPlatformIdRef = useRef(5);

  // Main game loop
  useEffect(() => {
    if (gameOver) return;

    gameLoopRef.current = setInterval(() => {
      setPlayer((prevPlayer) => {
        let newPlayer = { ...prevPlayer };

        // Apply gravity
        newPlayer.velocityY += GRAVITY;
        newPlayer.y += newPlayer.velocityY;

        // Horizontal movement
        if (keysPressed.left) {
          newPlayer.x = Math.max(0, newPlayer.x - MOVE_SPEED);
        }
        if (keysPressed.right) {
          newPlayer.x = Math.min(
            windowWidth - PLAYER_SIZE,
            newPlayer.x + MOVE_SPEED,
          );
        }

        // Wrap around screen edges
        if (newPlayer.x < -PLAYER_SIZE) {
          newPlayer.x = windowWidth;
        } else if (newPlayer.x > windowWidth) {
          newPlayer.x = -PLAYER_SIZE;
        }

        // Game over if fell off bottom
        if (newPlayer.y > gameHeight) {
          setGameOver(true);
        }

        // Platform collision detection
        setPlatforms((prevPlatforms) => {
          prevPlatforms.forEach((platform) => {
            // Check if player is falling onto platform
            if (
              newPlayer.velocityY > 0 &&
              prevPlayer.y + PLAYER_SIZE <= platform.y &&
              newPlayer.y + PLAYER_SIZE >= platform.y &&
              newPlayer.x + PLAYER_SIZE > platform.x &&
              newPlayer.x < platform.x + platform.width
            ) {
              newPlayer.velocityY = JUMP_STRENGTH;
              newPlayer.isJumping = true;
              setScore((prev) => prev + 1);
            }
          });
          return prevPlatforms;
        });

        return newPlayer;
      });
    }, 1000 / 60);

    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [keysPressed, gameOver, gameHeight, windowWidth]);

  // Generate new platforms
  useEffect(() => {
    if (gameOver) return;

    platformTimerRef.current = setInterval(() => {
      setPlatforms((prevPlatforms) => {
        const minY = Math.min(...prevPlatforms.map((p) => p.y));

        if (minY > 50) {
          const newPlatform: Platform = {
            id: nextPlatformIdRef.current++,
            x: Math.random() * (windowWidth - PLATFORM_WIDTH),
            y: minY - 70,
            width: PLATFORM_WIDTH,
            height: PLATFORM_HEIGHT,
          };

          return [
            newPlatform,
            ...prevPlatforms.filter((p) => p.y < gameHeight + 50),
          ];
        }

        return prevPlatforms.filter((p) => p.y < gameHeight + 50);
      });
    }, 800);

    return () => {
      if (platformTimerRef.current) clearInterval(platformTimerRef.current);
    };
  }, [gameOver, gameHeight, windowWidth]);

  const handleLeftPress = () =>
    setKeysPressed((prev) => ({ ...prev, left: true }));
  const handleLeftRelease = () =>
    setKeysPressed((prev) => ({ ...prev, left: false }));
  const handleRightPress = () =>
    setKeysPressed((prev) => ({ ...prev, right: true }));
  const handleRightRelease = () =>
    setKeysPressed((prev) => ({ ...prev, right: false }));

  const handleJump = () => {
    setPlayer((prev) => ({
      ...prev,
      velocityY: JUMP_STRENGTH,
      isJumping: true,
    }));
  };

  const handleReset = () => {
    setPlayer({
      x: (windowWidth - PLAYER_SIZE) / 2,
      y: gameHeight - 100,
      velocityY: 0,
      isJumping: false,
    });
    setScore(0);
    setGameOver(false);
    nextPlatformIdRef.current = 5;
    setPlatforms([
      {
        id: 1,
        x: (windowWidth - PLATFORM_WIDTH) / 2,
        y: gameHeight - 80,
        width: PLATFORM_WIDTH,
        height: PLATFORM_HEIGHT,
      },
      {
        id: 2,
        x: 30,
        y: gameHeight - 150,
        width: PLATFORM_WIDTH,
        height: PLATFORM_HEIGHT,
      },
      {
        id: 3,
        x: windowWidth - 90,
        y: gameHeight - 220,
        width: PLATFORM_WIDTH,
        height: PLATFORM_HEIGHT,
      },
      {
        id: 4,
        x: (windowWidth - PLATFORM_WIDTH) / 2,
        y: gameHeight - 290,
        width: PLATFORM_WIDTH,
        height: PLATFORM_HEIGHT,
      },
    ]);
  };

  return (
    <ThemedView
      style={[
        styles.container,
        { paddingBottom: insets.bottom + tabBarHeight + 12 },
      ]}
    >
      <View style={styles.header}>
        <ThemedText type="subtitle" style={styles.title}>
          Endless Jumper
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
        Jump on platforms to climb higher!
      </ThemedText>

      {/* Game area */}
      <View
        style={[
          styles.gameArea,
          {
            height: gameHeight,
            width: windowWidth - 32,
            backgroundColor: "#191970",
          },
        ]}
      >
        {/* Platforms */}
        {platforms.map((platform) => (
          <View
            key={platform.id}
            style={[
              styles.platform,
              {
                width: platform.width,
                height: platform.height,
                left: platform.x,
                top: platform.y,
              },
            ]}
          />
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
            🔴
          </ThemedText>
        </View>

        {/* Game Over overlay */}
        {gameOver && (
          <View style={styles.gameOverOverlay}>
            <ThemedText type="subtitle" style={styles.gameOverText}>
              Game Over!
            </ThemedText>
            <ThemedText style={styles.gameOverScore}>
              Final Score: {score}
            </ThemedText>
          </View>
        )}
      </View>

      {/* Controls */}
      <View style={styles.controlsContainer}>
        <Pressable
          style={[styles.button, styles.leftButton]}
          onPressIn={handleLeftPress}
          onPressOut={handleLeftRelease}
        >
          <Text style={styles.buttonText}>← LEFT</Text>
        </Pressable>

        {gameOver ? (
          <Pressable
            style={[styles.button, styles.resetButton]}
            onPress={handleReset}
          >
            <Text style={styles.buttonText}>RESTART</Text>
          </Pressable>
        ) : (
          <Pressable
            style={[styles.button, styles.jumpButton]}
            onPress={handleJump}
          >
            <Text style={styles.buttonText}>JUMP</Text>
          </Pressable>
        )}

        <Pressable
          style={[styles.button, styles.rightButton]}
          onPressIn={handleRightPress}
          onPressOut={handleRightRelease}
        >
          <Text style={styles.buttonText}>RIGHT →</Text>
        </Pressable>
      </View>

      {/* Educational info (as modal) */}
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
              maxWidth: 560,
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
              • Platforms spawn continuously at the top{"\n"}• Collision
              detection triggers jumps{"\n"}• Gravity and velocity create
              physics{"\n"}• Screen wrapping allows edge movement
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
  infoButton: {
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 8,
    backgroundColor: "#4ECDC4",
  },
  infoButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
  },
  info: {
    marginBottom: 12,
    opacity: 0.7,
  },
  gameArea: {
    backgroundColor: "#191970",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 16,
    position: "relative",
    borderWidth: 2,
    borderColor: "#4169E1",
  },
  platform: {
    position: "absolute",
    backgroundColor: "#00FF00",
    borderRadius: 4,
  },
  player: {
    position: "absolute",
    justifyContent: "center",
    alignItems: "center",
  },
  gameOverOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    justifyContent: "center",
    alignItems: "center",
  },
  gameOverText: {
    color: "white",
    marginBottom: 12,
  },
  gameOverScore: {
    color: "white",
    fontSize: 16,
    marginBottom: 16,
  },
  controlsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 8,
    marginBottom: 12,
  },
  button: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#4A90E2",
    justifyContent: "center",
    alignItems: "center",
    flex: 1,
  },
  leftButton: {
    backgroundColor: "#FF6B6B",
  },
  rightButton: {
    backgroundColor: "#FF6B6B",
  },
  jumpButton: {
    backgroundColor: "#4ECDC4",
  },
  resetButton: {
    backgroundColor: "#4ECDC4",
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 12,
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
  modalBackdrop: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    maxWidth: 560,
    borderRadius: 12,
    backgroundColor: "white",
    padding: 16,
  },
  modalTitle: {
    marginBottom: 8,
  },
  modalCloseButton: {
    marginTop: 16,
    alignSelf: "flex-end",
    backgroundColor: "#4A90E2",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  modalCloseText: {
    color: "white",
    fontWeight: "bold",
  },
});
