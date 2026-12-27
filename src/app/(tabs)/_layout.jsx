import { Tabs } from "expo-router";
import { Text } from "react-native";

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
          tabBarIcon: ({ color }) => <TabIcon symbol="⌂" color={color} />,
        }}
      />

      <Tabs.Screen
        name="habits"
        options={{
          title: "Habits",
          tabBarLabel: "Habits",
          tabBarIcon: ({ color }) => <TabIcon symbol="✓" color={color} />,
        }}
      />

      <Tabs.Screen
        name="checkins"
        options={{
          title: "Check-ins",
          tabBarLabel: "Check-ins",
          tabBarIcon: ({ color }) => <TabIcon symbol="◷" color={color} />,
        }}
      />

      <Tabs.Screen
        name="progress"
        options={{
          title: "Progress",
          tabBarLabel: "Progress",
          tabBarIcon: ({ color }) => <TabIcon symbol="↗" color={color} />,
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          title: "Profile",
          tabBarLabel: "Profile",
          tabBarIcon: ({ color }) => <TabIcon symbol="☺" color={color} />,
        }}
      />

      <Tabs.Screen
        name="reminders"
        options={{
          title: "Reminders",
          tabBarLabel: "Reminders",
          tabBarIcon: ({ color }) => <TabIcon symbol="♧" color={color} />,
        }}
      />

      <Tabs.Screen
        name="notifications"
        options={{ href: null }}
      />
    </Tabs>
  );
}

function TabIcon({ symbol, color }) {
  return (
    <Text style={{ fontSize: 22, fontWeight: "600", color }}>
      {symbol}
    </Text>
  );
}
