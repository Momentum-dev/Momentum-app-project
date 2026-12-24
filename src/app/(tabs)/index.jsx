import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>WELCOME BACK</Text>
          <Text style={styles.title}>Keep moving forward.</Text>
          <Text style={styles.subtitle}>
            Small steps create big changes.
          </Text>
        </View>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>M</Text>
        </View>
      </View>

      <View style={styles.highlightCard}>
        <Text style={styles.cardLabel}>YOUR DAILY MOTIVATION</Text>
        <Text style={styles.quote}>
          "Success is the sum of small efforts repeated every day."
        </Text>
        <Text style={styles.quoteAuthor}>— Robert Collier</Text>
      </View>

      <Text style={styles.sectionTitle}>Today's overview</Text>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Total habits</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Completed</Text>
        </View>
      </View>

      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Current streak</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>0%</Text>
          <Text style={styles.statLabel}>Success rate</Text>
        </View>
      </View>

      <View style={styles.emptyCard}>
        <Text style={styles.emptyTitle}>Start your journey!</Text>
        <Text style={styles.emptyText}>
          Create your first habit and begin building a better routine.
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
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 35,
    marginBottom: 25,
  },
  greeting: {
    color: "#FF7617",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 1.5,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#292D32",
    marginTop: 8,
  },
  subtitle: {
    color: "#8A7467",
    marginTop: 6,
    fontSize: 13,
  },
  avatar: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: "#FF7617",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "bold",
  },
  highlightCard: {
    backgroundColor: "#FF7617",
    borderRadius: 18,
    padding: 22,
    marginBottom: 28,
  },
  cardLabel: {
    color: "#FFD7B9",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1.2,
  },
  quote: {
    color: "#FFFFFF",
    fontSize: 19,
    fontWeight: "600",
    lineHeight: 28,
    marginTop: 15,
  },
  quoteAuthor: {
    color: "#FFD7B9",
    fontSize: 12,
    marginTop: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#292D32",
    marginBottom: 15,
  },
  statsContainer: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
  },
  statNumber: {
    fontSize: 25,
    fontWeight: "bold",
    color: "#FF7617",
  },
  statLabel: {
    color: "#8A7467",
    fontSize: 12,
    marginTop: 7,
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 15,
    padding: 20,
    marginTop: 18,
    marginBottom: 30,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#292D32",
  },
  emptyText: {
    fontSize: 13,
    color: "#8A7467",
    marginTop: 8,
    lineHeight: 20,
  },
});