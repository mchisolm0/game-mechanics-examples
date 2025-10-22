import { Tabs } from "expo-router";
import React from "react";

import { HapticTab } from "@/components/haptic-tab";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? "light"].tint,
        headerShown: false,
        tabBarButton: HapticTab,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="house.fill" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="platformer"
        options={{
          title: "Platformer",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="arrow.left.and.right" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="topdown"
        options={{
          title: "Top-Down",
          tabBarIcon: ({ color }) => (
            <IconSymbol
              size={28}
              name="arrow.up.and.down.and.arrow.left.and.right"
              color={color}
            />
          ),
        }}
      />
      <Tabs.Screen
        name="endless"
        options={{
          title: "Endless",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="arrow.up" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="freeform"
        options={{
          title: "Free Move",
          tabBarIcon: ({ color }) => (
            <IconSymbol size={28} name="arrow.up.and.down" color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
