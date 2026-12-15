
import { useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RemindersScreen() {
  const [reminders, setReminders] = useState([
    { id: 1, title: "Morning reminder", time: "7:00 AM", enabled: true },
    { id: 2, title: "Afternoon reminder", time: "1:00 PM", enabled: true },
    { id: 3, title: "Evening reminder", time: "8:00 PM", enabled: false },
  ]);

  function toggleReminder(id: number, value: boolean) {
    setReminders((current) =>
      current.map((reminder) =>
        reminder.id === id
          ? { ...reminder, enabled: value }
          : reminder
      )
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Reminders</Text>
        <Text style={styles.subtitle}>
          Gentle reminders to keep you on track.
        </Text>

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>Stay consistent</Text>
          <Text style={styles.infoText}>
            Choose when you would like Momentum to remind you about your habits.
          </Text>
        </View>

        <Text style={styles.sectionTitle}>Your reminders</Text>

        {reminders.map((reminder) => (
          <View key={reminder.id} style={styles.reminderCard}>
            <View style={styles.reminderInfo}>
              <Text style={styles.reminderTitle}>{reminder.title}</Text>
              <Text style={styles.reminderTime}>{reminder.time}</Text>
              <Text style={styles.status}>
                {reminder.enabled ? "Enabled" : "Disabled"}
              </Text>
            </View>

            <Switch
              value={reminder.enabled}
              onValueChange={(value) =>
                toggleReminder(reminder.id, value)
              }
              trackColor={{ false: "#DDD2CC", true: "#E6A080" }}
              thumbColor={reminder.enabled ? "#C56E48" : "#FFFFFF"}
            />
          </View>
        ))}

        <Text style={styles.note}>
          You can change your reminder preferences anytime.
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
  infoCard: {
    backgroundColor: "#FCE1D3",
    borderRadius: 20,
    padding: 22,
    marginBottom: 28,
  },
  infoTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#C56E48",
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    lineHeight: 21,
    color: "#795B4D",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#352D2A",
    marginBottom: 14,
  },
  reminderCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#F1E9E3",
  },
  reminderInfo: {
    flex: 1,
  },
  reminderTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#352D2A",
  },
  reminderTime: {
    fontSize: 14,
    color: "#C56E48",
    marginTop: 5,
  },
  status: {
    fontSize: 12,
    color: "#887B75",
    marginTop: 4,
  },
  note: {
    fontSize: 13,
    color: "#9A8C85",
    textAlign: "center",
    marginTop: 18,
  },
});
