import { useConvexAuth, useQuery } from "convex/react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { api } from "../../../convex/_generated/api";

export default function ProgressScreen() {
  const { isAuthenticated, isLoading: isAuthLoading } = useConvexAuth();
  const skip = isAuthLoading || !isAuthenticated;

  const checkins = useQuery(api.streaks.getCheckins, skip ? "skip" : {});
  const currentStreak = useQuery(
    api.streaks.getCurrentStreak,
    skip ? "skip" : {}
  );
  const bestStreak = useQuery(api.streaks.getBestStreak, skip ? "skip" : {});

  const isLoading =
    isAuthLoading ||
    checkins === undefined ||
    currentStreak === undefined ||
    bestStreak === undefined;

  const totalCount = checkins?.length ?? 0;
  const completedCount =
    checkins?.filter(
      (c) => c.status === "completed" || c.status === "late"
    ).length ?? 0;
  const successRate =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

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
        <Text style={styles.mainNumber}>
          {isLoading ? "—" : `${successRate}%`}
        </Text>
        <Text style={styles.mainDescription}>
          {totalCount > 0
            ? `You have completed ${completedCount} of ${totalCount} check-ins.`
            : "Your statistics will appear as you complete habits."}
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Weekly overview</Text>

      <View style={styles.statsCard}>
        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Completed habits</Text>
          <Text style={styles.statValue}>
            {isLoading ? "—" : completedCount}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Current streak</Text>
          <Text style={styles.statValue}>
            {isLoading ? "—" : `${currentStreak} days`}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Best streak</Text>
          <Text style={styles.statValue}>
            {isLoading ? "—" : `${bestStreak} days`}
          </Text>
        </View>
      </View>

      <View style={styles.emptyCard}>
        <Text style={styles.emptyTitle}>
          {currentStreak > 0 ? "Keep it going!" : "Your journey starts here"}
        </Text>
        <Text style={styles.emptyText}>
          {currentStreak > 0
            ? `You're on a ${currentStreak}-day streak. Keep checking in to beat your best of ${bestStreak} days.`
            : "Keep checking in. Your weekly reports and achievements will become available as you build your habits."}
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
