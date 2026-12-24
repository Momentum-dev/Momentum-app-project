import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function ProgressScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Progress</Text>
        <Text style={styles.subtitle}>
          Every small improvement counts.
        </Text>
      </View>

      <View style={styles.mainCard}>
        <Text style={styles.mainLabel}>OVERALL SUCCESS RATE</Text>
        <Text style={styles.mainNumber}>0%</Text>
        <Text style={styles.mainDescription}>
          Your statistics will appear as you complete habits.
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Weekly overview</Text>

      <View style={styles.statsCard}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Completed habits</Text>
          <Text style={styles.statValue}>0</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Current streak</Text>
          <Text style={styles.statValue}>0 days</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Best time of day</Text>
          <Text style={styles.statValue}>—</Text>
        </View>
      </View>

      <View style={styles.emptyCard}>
        <Text style={styles.emptyTitle}>Your journey starts here</Text>
        <Text style={styles.emptyText}>
          Keep checking in. Your weekly reports and achievements
          will become available as you build your habits.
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
  mainCard: {
    backgroundColor: "#FF7617",
    borderRadius: 18,
    padding: 25,
    marginBottom: 30,
  },
  mainLabel: {
    color: "#FFD7B9",
    fontSize: 10,
    fontWeight: "bold",
    letterSpacing: 1,
  },
  mainNumber: {
    fontSize: 43,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginTop: 15,
  },
  mainDescription: {
    color: "#FFD7B9",
    fontSize: 12,
    marginTop: 8,
    lineHeight: 19,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#292D32",
    marginBottom: 15,
  },
  statsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
  },
  statRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 15,
  },
  statLabel: {
    color: "#8A7467",
    fontSize: 13,
  },
  statValue: {
    color: "#292D32",
    fontWeight: "bold",
    fontSize: 13,
  },
  divider: {
    height: 1,
    backgroundColor: "#EADFD8",
  },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 18,
    marginTop: 20,
    marginBottom: 30,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#292D32",
  },
  emptyText: {
    color: "#8A7467",
    fontSize: 13,
    lineHeight: 21,
    marginTop: 8,
  },
});