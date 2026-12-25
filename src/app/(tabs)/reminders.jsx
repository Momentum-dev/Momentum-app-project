import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function RemindersScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Reminders</Text>
        <Text style={styles.subtitle}>
          Stay consistent with your daily routine.
        </Text>
      </View>

      <View style={styles.highlightCard}>
        <Text style={styles.highlightIcon}>♧</Text>
        <Text style={styles.highlightTitle}>Never miss a habit</Text>
        <Text style={styles.highlightText}>
          Set reminders to help you stay on track with your goals.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Your reminders</Text>

      <View style={styles.emptyCard}>
        <Text style={styles.emptyIcon}>◷</Text>
        <Text style={styles.emptyTitle}>No reminders yet</Text>
        <Text style={styles.emptyText}>
          Your habit reminders will appear here after you create them.
        </Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>Reminder settings</Text>
        <Text style={styles.infoText}>
          You will be able to manage reminder times, snooze options,
          and quiet hours here.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F2EF",
    padding: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 25,
  },
  title: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#292D32",
  },
  subtitle: {
    color: "#8A7467",
    fontSize: 13,
    marginTop: 8,
  },
  highlightCard: {
    backgroundColor: "#FF7617",
    borderRadius: 18,
    padding: 25,
    marginBottom: 30,
  },
  highlightIcon: {
    fontSize: 30,
    color: "#FFFFFF",
  },
  highlightTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
  },
  highlightText: {
    color: "#FFD7B9",
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#292D32",
    marginBottom: 15,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 30,
    alignItems: "center",
  },
  emptyIcon: {
    fontSize: 35,
    color: "#FF7617",
    marginBottom: 15,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#292D32",
  },
  emptyText: {
    color: "#8A7467",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 10,
  },
  infoCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    marginTop: 20,
    marginBottom: 30,
  },
  infoTitle: {
    color: "#292D32",
    fontSize: 15,
    fontWeight: "bold",
  },
  infoText: {
    color: "#8A7467",
    fontSize: 12,
    lineHeight: 20,
    marginTop: 8,
  },
});