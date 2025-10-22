import React from "react";
import { View, StyleSheet, ScrollView, Pressable } from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { useRouter } from "expo-router";

export function IntroScreen() {
  const router = useRouter();

  const games = [
    {
      title: "🟦 Platformer",
      description: "Learn about gravity, jumping, and collision detection",
      route: "platformer",
      concepts: [
        "Gravity",
        "Velocity",
        "Collision Detection",
        "Jumping Physics",
      ],
    },
    {
      title: "🟩 Top-Down",
      description: "Explore 4-directional movement and item collection",
      route: "topdown",
      concepts: ["Input Handling", "Scoring", "AABB Collision", "Obstacles"],
    },
    {
      title: "🔴 Endless Jumper",
      description: "Master platform physics and continuous spawning",
      route: "endless",
      concepts: [
        "Auto-spawning",
        "Screen Wrapping",
        "Difficulty",
        "Game States",
      ],
    },
    {
      title: "🟨 Free Movement",
      description: "Understand smooth movement and boundary checking",
      route: "freeform",
      concepts: ["Smooth Movement", "Boundaries", "Collection", "Regeneration"],
    },
  ];

  return (
    <ThemedView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
          <ThemedText type="title" style={styles.mainTitle}>
            🎮 Game Mechanics
          </ThemedText>
          <ThemedText type="subtitle" style={styles.subtitle}>
            Learn Game Development Fundamentals
          </ThemedText>
          <ThemedText style={styles.description}>
            Explore four interactive games that teach core concepts used in
            professional game development.
          </ThemedText>
        </View>

        {/* Games Grid */}
        <View style={styles.gamesContainer}>
          {games.map((game, index) => (
            <Pressable
              key={index}
              style={styles.gameCard}
              onPress={() => {
                const route = `/(tabs)/${game.route}` as const;
                router.push(route as any);
              }}
            >
              <View style={styles.gameCardContent}>
                <ThemedText type="defaultSemiBold" style={styles.gameTitle}>
                  {game.title}
                </ThemedText>
                <ThemedText style={styles.gameDescription}>
                  {game.description}
                </ThemedText>
                <View style={styles.conceptsContainer}>
                  {game.concepts.map((concept, idx) => (
                    <View key={idx} style={styles.conceptBadge}>
                      <ThemedText style={styles.conceptText}>
                        {concept}
                      </ThemedText>
                    </View>
                  ))}
                </View>
                <ThemedText style={styles.tapText}>Tap to Play →</ThemedText>
              </View>
            </Pressable>
          ))}
        </View>

        {/* Key Concepts Section */}
        <View style={styles.conceptsSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            Key Programming Concepts
          </ThemedText>

          <View style={styles.conceptItem}>
            <ThemedText type="defaultSemiBold">🔄 Game Loop</ThemedText>
            <ThemedText style={styles.conceptDescription}>
              All games run at 60 FPS using setInterval. Updates happen each
              frame: input, physics, collision detection, rendering.
            </ThemedText>
          </View>

          <View style={styles.conceptItem}>
            <ThemedText type="defaultSemiBold">
              📍 Collision Detection
            </ThemedText>
            <ThemedText style={styles.conceptDescription}>
              AABB (Axis-Aligned Bounding Box) checks if two rectangular objects
              overlap. Essential for game interactions.
            </ThemedText>
          </View>

          <View style={styles.conceptItem}>
            <ThemedText type="defaultSemiBold">⬆️ Physics Systems</ThemedText>
            <ThemedText style={styles.conceptDescription}>
              Objects have velocity and acceleration. Gravity pulls downward,
              jumps apply upward velocity, movement adds horizontal velocity.
            </ThemedText>
          </View>

          <View style={styles.conceptItem}>
            <ThemedText type="defaultSemiBold">⌨️ Input Handling</ThemedText>
            <ThemedText style={styles.conceptDescription}>
              Track which keys/buttons are pressed using state. Update player
              movement based on current input state each frame.
            </ThemedText>
          </View>

          <View style={styles.conceptItem}>
            <ThemedText type="defaultSemiBold">🎯 State Management</ThemedText>
            <ThemedText style={styles.conceptDescription}>
              React hooks manage player position, velocity, score, game state.
              Changes trigger re-renders showing new positions.
            </ThemedText>
          </View>
        </View>

        {/* Learning Path */}
        <View style={styles.learningPath}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            📚 Suggested Learning Path
          </ThemedText>

          <View style={styles.pathStep}>
            <View style={[styles.stepBadge, { backgroundColor: "#4ECDC4" }]}>
              <ThemedText style={styles.stepNumber}>1</ThemedText>
            </View>
            <View style={styles.stepContent}>
              <ThemedText type="defaultSemiBold">
                Start: Free Movement
              </ThemedText>
              <ThemedText style={styles.stepDescription}>
                Learn basic input and simple collision detection
              </ThemedText>
            </View>
          </View>

          <View style={styles.pathStep}>
            <View style={[styles.stepBadge, { backgroundColor: "#FF6B6B" }]}>
              <ThemedText style={styles.stepNumber}>2</ThemedText>
            </View>
            <View style={styles.stepContent}>
              <ThemedText type="defaultSemiBold">
                Next: Top-Down Adventure
              </ThemedText>
              <ThemedText style={styles.stepDescription}>
                See moving obstacles and independent directional input
              </ThemedText>
            </View>
          </View>

          <View style={styles.pathStep}>
            <View style={[styles.stepBadge, { backgroundColor: "#FFB366" }]}>
              <ThemedText style={styles.stepNumber}>3</ThemedText>
            </View>
            <View style={styles.stepContent}>
              <ThemedText type="defaultSemiBold">
                Level Up: Platformer
              </ThemedText>
              <ThemedText style={styles.stepDescription}>
                Master gravity, velocity, and jumping mechanics
              </ThemedText>
            </View>
          </View>

          <View style={styles.pathStep}>
            <View style={[styles.stepBadge, { backgroundColor: "#9C27B0" }]}>
              <ThemedText style={styles.stepNumber}>4</ThemedText>
            </View>
            <View style={styles.stepContent}>
              <ThemedText type="defaultSemiBold">
                Challenge: Endless Jumper
              </ThemedText>
              <ThemedText style={styles.stepDescription}>
                Learn dynamic spawning and complex game state
              </ThemedText>
            </View>
          </View>
        </View>

        {/* Tips Section */}
        <View style={styles.tipsSection}>
          <ThemedText type="subtitle" style={styles.sectionTitle}>
            💡 Learning Tips
          </ThemedText>
          <ThemedText style={styles.tipItem}>
            • Try each game and understand its mechanics before reading the code
          </ThemedText>
          <ThemedText style={styles.tipItem}>
            • Look for the &apsHow it works&aps section at the bottom of each
            game
          </ThemedText>
          <ThemedText style={styles.tipItem}>
            • Experiment by changing speed, size, and color constants
          </ThemedText>
          <ThemedText style={styles.tipItem}>
            • Trace through the collision detection logic step by step
          </ThemedText>
          <ThemedText style={styles.tipItem}>
            • Try combining mechanics from different games into new ideas
          </ThemedText>
        </View>

        {/* Footer spacing */}
        <View style={{ height: 40 }} />
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    marginBottom: 24,
    marginTop: 16,
  },
  mainTitle: {
    fontSize: 32,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 12,
  },
  description: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 20,
  },
  gamesContainer: {
    marginBottom: 24,
    gap: 12,
  },
  gameCard: {
    backgroundColor: "#f0f0f0",
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: "#4A90E2",
  },
  gameCardContent: {
    padding: 16,
  },
  gameTitle: {
    fontSize: 18,
    marginBottom: 8,
  },
  gameDescription: {
    fontSize: 13,
    marginBottom: 12,
    opacity: 0.7,
  },
  conceptsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 12,
  },
  conceptBadge: {
    backgroundColor: "#E0E0E0",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  conceptText: {
    fontSize: 11,
    fontWeight: "600",
  },
  tapText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#4A90E2",
  },
  conceptsSection: {
    marginBottom: 24,
  },
  sectionTitle: {
    marginBottom: 16,
    fontSize: 18,
  },
  conceptItem: {
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#e0e0e0",
  },
  conceptDescription: {
    fontSize: 13,
    marginTop: 6,
    opacity: 0.7,
    lineHeight: 18,
  },
  learningPath: {
    marginBottom: 24,
  },
  pathStep: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 16,
    alignItems: "flex-start",
  },
  stepBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
  },
  stepNumber: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  stepContent: {
    flex: 1,
  },
  stepDescription: {
    fontSize: 12,
    marginTop: 4,
    opacity: 0.7,
  },
  tipsSection: {
    backgroundColor: "#FFF9E6",
    borderLeftWidth: 4,
    borderLeftColor: "#FFB800",
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
  },
  tipItem: {
    fontSize: 13,
    marginBottom: 8,
    lineHeight: 18,
  },
});
