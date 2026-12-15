
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProgressScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.heading}>Your Progress</Text>
        <Text style={styles.subtitle}>
          Every small step moves you forward.
        </Text>

        <View style={styles.streakCard}>
          <Text style={styles.streakEmoji}>🔥</Text>
          <Text style={styles.streakNumber}>7 Days</Text>
          <Text style={styles.streakLabel}>Current streak</Text>
        </View>

        <Text style={styles.sectionTitle}>This week</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>Success rate</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>17</Text>
            <Text style={styles.statLabel}>Completed</Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>3</Text>
            <Text style={styles.statLabel}>Skipped</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>Morning</Text>
            <Text style={styles.statLabel}>Best time</Text>
          </View>
        </View>

        <View style={styles.messageCard}>
          <Text style={styles.messageTitle}>Keep going!</Text>
          <Text style={styles.message}>
            Progress is not about being perfect. It is about showing up
            again, one day at a time.
          </Text>
        </View>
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
  streakCard: {
    backgroundColor: "#FCE1D3",
    borderRadius: 20,
    padding: 24,
    alignItems: "center",
    marginBottom: 28,
  },
  streakEmoji: {
    fontSize: 35,
  },
  streakNumber: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#C56E48",
    marginTop: 8,
  },
  streakLabel: {
    color: "#795B4D",
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#352D2A",
    marginBottom: 14,
  },
  statsRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: "#F1E9E3",
  },
  statNumber: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#C56E48",
  },
  statLabel: {
    fontSize: 13,
    color: "#887B75",
    marginTop: 7,
  },
  messageCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 20,
    marginTop: 18,
  },
  messageTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#352D2A",
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    lineHeight: 22,
    color: "#887B75",
  },
});
