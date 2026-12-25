import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function CheckinsScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Daily Check-ins</Text>
        <Text style={styles.subtitle}>
          Track your progress, one day at a time.
        </Text>
      </View>

      <View style={styles.dateCard}>
        <Text style={styles.dateLabel}>YOUR DAILY ACTIVITY</Text>
        <Text style={styles.dateTitle}>Today's check-ins</Text>
        <Text style={styles.dateDescription}>
          Your completed, skipped and late habits will appear here.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Today's activity</Text>

      <View style={styles.emptyCard}>
        <Text style={styles.emptyIcon}>◷</Text>
        <Text style={styles.emptyTitle}>Nothing to track yet</Text>
        <Text style={styles.emptyText}>
          Create a habit first. You can then record your daily progress here.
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
    fontSize: 26,
    fontWeight: "bold",
    color: "#292D32",
  },
  subtitle: {
    color: "#8A7467",
    fontSize: 13,
    marginTop: 8,
  },
  dateCard: {
    backgroundColor: "#FF7617",
    padding: 22,
    borderRadius: 18,
    marginBottom: 30,
  },
  dateLabel: {
    color: "#FFD7B9",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  dateTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    fontWeight: "bold",
    marginTop: 14,
  },
  dateDescription: {
    color: "#FFD7B9",
    fontSize: 12,
    lineHeight: 19,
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
});