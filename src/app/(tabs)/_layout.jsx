import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#FF7617",
        tabBarInactiveTintColor: "#8A7467",
        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: "#FFFFFF",
          borderTopColor: "#EADFD8",
        },
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarLabel: "Home",
          tabBarIcon: () => <TabIcon symbol="⌂" />,
        }}
      />

      <Tabs.Screen
        name="habits"
        options={{
          title: "Habits",
          tabBarLabel: "Habits",
          tabBarIcon: () => <TabIcon symbol="✓" />,
        }}
      />

      <Tabs.Screen
        name="checkins"
        options={{
          title: "Check-ins",
          tabBarLabel: "Check-ins",
          tabBarIcon: () => <TabIcon symbol="◷" />,
        }}
      />

      <Tabs.Screen
        name="progress"
        options={{
          title: "Progress",
          tabBarLabel: "Progress",
          tabBarIcon: () => <TabIcon symbol="↗" />,
        }}
      />

      <Tabs.Screen
        name="reminders"
        options={{
          title: "Reminders",
          tabBarLabel: "Reminders",
          tabBarIcon: () => <TabIcon symbol="♧" />,
        }}
      />
    </Tabs>
  );
}

function TabIcon({ symbol }) {
  return (
    <TextIcon symbol={symbol} />
  );
}

import { Text } from "react-native";

function TextIcon({ symbol }) {
  return (
    <Text style={{ fontSize: 22, fontWeight: "600" }}>
      {symbol}
    </Text>
  );
}