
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
  { id: 3, title: "Drink 8 glasses of water", time: "Throughout the day", completed: false },
];

export default function HomeScreen() {
  const [habits, setHabits] = useState(initialHabits);

  const completedCount = habits.filter((habit) => habit.completed).length;

  function toggleHabit(id: number) {
    setHabits((currentHabits) =>
      currentHabits.map((habit) =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>GOOD MORNING</Text>
            <Text style={styles.heading}>Your Momentum</Text>
          </View>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>M</Text>
          </View>
        </View>

        <View style={styles.welcomeCard}>
          <Text style={styles.welcomeTitle}>A little progress,</Text>
          <Text style={styles.welcomeTitle}>every day. 🌱</Text>
          <Text style={styles.welcomeSubtitle}>
            Show up for yourself. One step at a time.
          </Text>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🔥</Text>
            <Text style={styles.statNumber}>0 days</Text>
            <Text style={styles.statLabel}>Current streak</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statEmoji}>🌸</Text>
            <Text style={styles.statNumber}>
              {completedCount}/{habits.length}
            </Text>
            <Text style={styles.statLabel}>Today's habits</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Today's routine</Text>
            <Text style={styles.sectionSubtitle}>
              Small steps make a big difference.
            </Text>
          </View>
          <Text style={styles.progressText}>
            {Math.round((completedCount / habits.length) * 100)}%
          </Text>
        </View>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progressFill,
              { width: `${(completedCount / habits.length) * 100}%` },
            ]}
          />
        </View>

        {habits.map((habit) => (
          <Pressable
            key={habit.id}
            style={styles.habitCard}
            onPress={() => toggleHabit(habit.id)}
          >
            <View
              style={[
                styles.checkbox,
                habit.completed && styles.checkboxCompleted,
              ]}
            >
              {habit.completed && <Text style={styles.checkmark}>✓</Text>}
            </View>

            <View style={styles.habitInfo}>
              <Text
                style={[
                  styles.habitTitle,
                  habit.completed && styles.completedText,
                ]}
              >
                {habit.title}
              </Text>
              <Text style={styles.habitTime}>{habit.time}</Text>
            </View>

            <Text style={styles.habitArrow}>›</Text>
          </Pressable>
        ))}

        <View style={styles.restartCard}>
          <Text style={styles.restartTitle}>Need a fresh start?</Text>
          <Text style={styles.restartSubtitle}>
            It's okay to begin again. Every day is a new opportunity.
          </Text>
          <Pressable
            style={styles.restartButton}
            onPress={() =>
              setHabits((current) =>
                current.map((habit) => ({ ...habit, completed: false }))
              )
            }
          >
            <Text style={styles.restartButtonText}>Restart my day</Text>
          </Pressable>
        </View>

        <Text style={styles.footer}>MOMENTUM · KEEP GROWING 🌷</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFF8F2",
  },
  container: {
    padding: 20,
    paddingBottom: 35,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  greeting: {
    color: "#A36D58",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 6,
  },
  heading: {
    color: "#49352D",
    fontSize: 25,
    fontWeight: "800",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#F5D5C5",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#8B513B",
    fontSize: 19,
    fontWeight: "800",
  },
  welcomeCard: {
    backgroundColor: "#F6D7C7",
    borderRadius: 22,
    padding: 23,
    marginBottom: 18,
  },
  welcomeTitle: {
    color: "#54382E",
    fontSize: 25,
    fontWeight: "800",
  },
  welcomeSubtitle: {
    color: "#79594D",
    fontSize: 13,
    marginTop: 12,
    lineHeight: 20,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 28,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 17,
    borderWidth: 1,
    borderColor: "#F3E6DE",
  },
  statEmoji: {
    fontSize: 22,
    marginBottom: 9,
  },
  statNumber: {
    color: "#49352D",
    fontSize: 20,
    fontWeight: "800",
  },
  statLabel: {
    color: "#967F74",
    fontSize: 12,
    marginTop: 5,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  sectionTitle: {
    color: "#49352D",
    fontSize: 20,
    fontWeight: "800",
  },
  sectionSubtitle: {
    color: "#967F74",
    fontSize: 12,
    marginTop: 5,
  },
  progressText: {
    color: "#D87950",
    fontWeight: "800",
    fontSize: 16,
  },
  progressBackground: {
    height: 8,
    backgroundColor: "#F0E3DB",
    borderRadius: 10,
    marginBottom: 17,
    overflow: "hidden",
  },
  progressFill: {
    height: 8,
    backgroundColor: "#E58B62",
    borderRadius: 10,
  },
  habitCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 16,
    marginBottom: 11,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F3E6DE",
  },
  checkbox: {
    width: 25,
    height: 25,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: "#D9B8A8",
    justifyContent: "center",
    alignItems: "center",
  },
  checkboxCompleted: {
    backgroundColor: "#E58B62",
    borderColor: "#E58B62",
  },
  checkmark: {
    color: "#FFFFFF",
    fontWeight: "800",
  },
  habitInfo: {
    flex: 1,
    marginLeft: 13,
  },
  habitTitle: {
    color: "#49352D",
    fontSize: 14,
    fontWeight: "700",
  },
  completedText: {
    textDecorationLine: "line-through",
    color: "#A99A92",
  },
  habitTime: {
    color: "#A18C81",
    fontSize: 11,
    marginTop: 5,
  },
  habitArrow: {
    color: "#C7A99A",
    fontSize: 25,
  },
  restartCard: {
    backgroundColor: "#FFF0E8",
    borderRadius: 19,
    padding: 20,
    marginTop: 17,
  },
  restartTitle: {
    color: "#654438",
    fontSize: 17,
    fontWeight: "800",
  },
  restartSubtitle: {
    color: "#967568",
    fontSize: 12,
    lineHeight: 19,
    marginTop: 7,
  },
  restartButton: {
    backgroundColor: "#E58B62",
    padding: 14,
    borderRadius: 13,
    alignItems: "center",
    marginTop: 15,
  },
  restartButtonText: {
    color: "#FFFFFF",
    fontWeight: "800",
    fontSize: 13,
  },
  footer: {
    color: "#B49A8D",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    textAlign: "center",
    marginTop: 25,
  },
});
