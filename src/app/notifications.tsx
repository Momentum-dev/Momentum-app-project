import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const notifications = [
  { id: 1, title: "Morning reminder", time: "7:00 AM", status: "Sent" },
  { id: 2, title: "Afternoon reminder", time: "1:00 PM", status: "Pending" },
  { id: 3, title: "Evening reminder", time: "8:00 PM", status: "Failed" },
];

export default function NotificationsScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>Notification History</Text>
        <Text style={styles.subtitle}>
          Keep track of your reminder activity.
        </Text>

        {notifications.map((item) => (
          <View key={item.id} style={styles.card}>
            <View style={styles.details}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.time}>{item.time}</Text>
            </View>
            <Text style={styles.status}>{item.status}</Text>
          </View>
        ))}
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
});