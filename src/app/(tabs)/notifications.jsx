import { useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function NotificationsScreen() {
  const notifications = useQuery(
    api.notificationLogs.getNotificationLogs
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Notification History</Text>

        <Text style={styles.subtitle}>
          Keep track of your reminder activity.
        </Text>

        {notifications === undefined ? (
          <Text style={styles.message}>Loading notifications...</Text>
        ) : notifications.length === 0 ? (
          <Text style={styles.message}>
            No notification history yet.
          </Text>
        ) : (
          notifications.map((item) => (
            <View key={item._id} style={styles.card}>
              <View style={styles.details}>
                <Text style={styles.title}>Reminder notification</Text>
                <Text style={styles.time}>
                  {new Date(item.scheduledAt).toLocaleString()}
                </Text>
              </View>

              <Text style={styles.status}>{item.status}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#FFF8F3" },
  content: { padding: 22, paddingBottom: 40 },
  heading: {
    fontSize: 28,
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
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  details: { flex: 1 },
  title: { fontSize: 16, fontWeight: "600", color: "#352D2A" },
  time: { fontSize: 13, color: "#887B75", marginTop: 5 },
  status: { fontSize: 13, fontWeight: "600", color: "#C56E48" },
  message: { fontSize: 15, color: "#887B75", marginTop: 20 },
});