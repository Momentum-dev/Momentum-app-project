
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const initialHabits = [
  { id: 1, title: "Morning prayer", time: "7:00 AM", completed: false },
  { id: 2, title: "Read for 20 minutes", time: "9:00 AM", completed: false },
  { id: 3, title: "Drink 8 glasses of water", time: "All day", completed: false },
  { id: 4, title: "Evening reflection", time: "8:00 PM", completed: false },
];

export default function HabitsScreen() {
  const [habits, setHabits] = useState(initialHabits);

  function toggleHabit(id: number) {
    setHabits((current) =>
      current.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  }

  const completed = habits.filter((habit) => habit.completed).length;

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>My Habits</Text>
        <Text style={styles.subtitle}>
          Small steps create meaningful change.
        </Text>

        <View style={styles.summary}>
          <Text style={styles.summaryNumber}>
            {completed} / {habits.length}
          </Text>
          <Text style={styles.summaryText}>Habits completed today</Text>
        </View>

        <Text style={styles.sectionTitle}>Your daily habits</Text>

        {habits.map((habit) => (
          <Pressable
            key={habit.id}
            style={styles.habitCard}
            onPress={() => toggleHabit(habit.id)}
          >
            <View
              style={[
                styles.checkbox,
                habit.completed && styles.checked,
              ]}
            >
              {habit.completed && (
                <Text style={styles.checkmark}>✓</Text>
              )}
            </View>

            <View style={styles.habitInfo}>
              <Text
                style={[
                  styles.habitTitle,
                  habit.completed && styles.completedTitle,
                ]}
              >
                {habit.title}
              </Text>
              <Text style={styles.habitTime}>{habit.time}</Text>
            </View>
          </Pressable>
        ))}

        <Text style={styles.note}>
          Tap a habit to mark it complete.
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF8F3",
  },
  container: {
    padding: 22,
    paddingBottom: 40,
  },
  heading: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#352D2A",
    marginTop: 12,
  },
  subtitle: {
    fontSize: 15,
    color: "#887B75",
    marginTop: 6,
    marginBottom: 24,
  },
  summary: {
    backgroundColor: "#FCE1D3",
    borderRadius: 20,
    padding: 22,
    marginBottom: 28,
  },
  summaryNumber: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#C56E48",
  },
  summaryText: {
    fontSize: 14,
    color: "#795B4D",
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#352D2A",
    marginBottom: 14,
  },
  habitCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 17,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1E9E3",
  },
  checkbox: {
    width: 26,
    height: 26,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#D9A18A",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  checked: {
    backgroundColor: "#D98563",
    borderColor: "#D98563",
  },
  checkmark: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
  habitInfo: {
    flex: 1,
  },
  habitTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#352D2A",
  },
  completedTitle: {
    textDecorationLine: "line-through",
    color: "#A69B95",
  },
  habitTime: {
    fontSize: 13,
    color: "#9A8C85",
    marginTop: 5,
  },
  note: {
    textAlign: "center",
    color: "#A0928B",
    marginTop: 18,
  },
});
