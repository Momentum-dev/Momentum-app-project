import { useConvexAuth, useMutation, useQuery } from "convex/react";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { api } from "../../../convex/_generated/api";

function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function CheckinsScreen() {
  const { isAuthenticated, isLoading: isAuthLoading } = useConvexAuth();
  const skip = isAuthLoading || !isAuthenticated;

  const todayKey = getLocalDateKey();

  const habits = useQuery(api.habits.getHabits, skip ? "skip" : {});
  const dailyCheckins = useQuery(
    api.checkins.getDailyCheckins,
    skip ? "skip" : { dateKey: todayKey }
  );
  const saveCheckIn = useMutation(api.checkins.saveCheckIn);

  const [submittingId, setSubmittingId] = useState(null);

  const handleStatus = async (habitId, status) => {
    try {
      setSubmittingId(habitId);
      await saveCheckIn({
        habitId,
        dateKey: todayKey,
        status,
      });
    } catch (err) {
      Alert.alert(
        "Check-in failed",
        err?.message ?? "Fadlan mar kale tijaabi."
      );
    } finally {
      setSubmittingId(null);
    }
  };

  const activeHabits = (habits ?? []).filter((h) => h.isActive !== false);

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
        <Text style={styles.dateTitle}>Today&apos;s check-ins</Text>
        <Text style={styles.dateDescription}>
          Your completed, skipped and late habits will appear here. ({todayKey})
        </Text>
      </View>

      <Text style={styles.sectionTitle}>Today&apos;s activity</Text>

      {skip || habits === undefined || dailyCheckins === undefined ? (
        <View style={styles.emptyCard}>
          <ActivityIndicator color="#FF7617" />
          <Text style={styles.emptyText}>Loading habits...</Text>
        </View>
      ) : activeHabits.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>◷</Text>
          <Text style={styles.emptyTitle}>Nothing to track yet</Text>
          <Text style={styles.emptyText}>
            Create a habit first. You can then record your daily progress here.
          </Text>
        </View>
      ) : (
        activeHabits.map((habit) => {
          const existing = (dailyCheckins ?? []).find(
            (c) => c.habitId === habit._id
          );
          const isBusy = submittingId === habit._id;

          return (
            <View key={habit._id} style={styles.habitCard}>
              <View style={styles.habitHeader}>
                <View>
                  <Text style={styles.habitName}>
                    {habit.name ?? habit.title ?? "Habit"}
                  </Text>
                  {habit.category ? (
                    <Text style={styles.habitMeta}>{habit.category}</Text>
                  ) : null}
                </View>
                <Text style={styles.statusBadge}>
                  {existing?.status ?? "pending"}
                </Text>
              </View>

              <View style={styles.actionsRow}>
                {["completed", "late", "skipped"].map((status) => {
                  const isSelected = existing?.status === status;
                  return (
                    <Pressable
                      key={status}
                      disabled={isBusy}
                      onPress={() => handleStatus(habit._id, status)}
                      style={[
                        styles.actionBtn,
                        status === "completed" && styles.completeBtn,
                        isSelected && styles.activeBtn,
                      ]}
                    >
                      <Text
                        style={[
                          styles.actionText,
                          status === "completed" && styles.completeText,
                        ]}
                      >
                        {isBusy ? "..." : status}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          );
        })
      )}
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
  habitCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  habitHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  habitName: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#292D32",
  },
  habitMeta: {
    fontSize: 12,
    color: "#8A7467",
    marginTop: 2,
  },
  statusBadge: {
    fontSize: 12,
    color: "#FF7617",
    fontWeight: "600",
    textTransform: "capitalize",
  },
  actionsRow: {
    flexDirection: "row",
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: "#F3ECE8",
    alignItems: "center",
  },
  completeBtn: {
    backgroundColor: "#FF7617",
  },
  activeBtn: {
    borderWidth: 2,
    borderColor: "#292D32",
  },
  actionText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#292D32",
    textTransform: "capitalize",
  },
  completeText: {
    color: "#FFFFFF",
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
