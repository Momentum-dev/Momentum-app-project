import React, { useMemo, useState } from "react";
import { useRouter } from "expo-router";
import { SafeAreaView, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getWeekDates() {
  const now = new Date();
  const day = now.getDay();
  const diffToMon = day === 0 ? -6 : 1 - day;
  const monday = new Date(now);
  monday.setDate(now.getDate() + diffToMon);

  return DAYS.map((label, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    return {
      label,
      dateNum: d.getDate(),
      full: d.toLocaleDateString("en-US", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
      isToday: d.toDateString() === now.toDateString(),
    };
  });
}

export default function Profile({ user, onLogout, onBackHome }) {
  const router = useRouter();
  const displayName = user?.name || "Saboor";
  const contactText = user?.email || user?.phone || "No contact added";

  const defaultPeriod = new Date().getHours() < 12 ? "Morning" : "Evening";
  const [period, setPeriod] = useState(defaultPeriod);

  const week = useMemo(() => getWeekDates(), []);
  const todayIdx = Math.max(0, week.findIndex((d) => d.isToday));
  const [selectedIdx, setSelectedIdx] = useState(todayIdx);
  const activeDay = week[selectedIdx] || week[0];

  const initials =
    displayName
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "S";

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.topRow}>
        <View style={styles.headerTextWrap}>
          <TouchableOpacity onPress={() => setPeriod(period === "Morning" ? "Evening" : "Morning")} activeOpacity={0.7}><Text style={styles.greetingText}>{period}, {displayName}</Text></TouchableOpacity>
          <Text style={styles.dateText}>{activeDay.full}</Text>
        </View>
        <View style={styles.avatarCircle}>
          <Text style={styles.avatarInitials}>{initials}</Text>
        </View>
      </View>

      <View style={styles.calendarCard}>
        <View style={styles.weekRow}>
          {week.map((item, idx) => {
            const isSelected = idx === selectedIdx;
            return (
              <TouchableOpacity key={item.label} onPress={() => setSelectedIdx(idx)} style={styles.dayCol}>
                <Text style={styles.dayLabel}>{item.label}</Text>
                <View style={[styles.dateBubble, isSelected && styles.dateBubbleActive]}>
                  <Text style={[styles.dateNum, isSelected && styles.dateNumActive]}>{item.dateNum}</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Profile Details</Text>
        <Text style={styles.nameText}>{displayName}</Text>
        <Text style={styles.subText}>{contactText}</Text>
        <TouchableOpacity onPress={() => (onBackHome ? onBackHome() : router.replace("/(tabs)"))} style={styles.secondaryBtn}>
          <Text style={styles.secondaryBtnText}>Back to Today (Team Tabs)</Text>
        </TouchableOpacity>
        {onLogout ? (
          <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
            <Text style={styles.logoutBtnText}>Log out ({displayName})</Text>
          </TouchableOpacity>
        ) : null}
      </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: "#fbf6f1" },
  scroll: { flex: 1, backgroundColor: "#fbf6f1" },
  container: { padding: 18, paddingTop: 28, paddingBottom: 36, backgroundColor: "#fbf6f1" },
  topRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", marginTop: 8, marginBottom: 14 },
  headerTextWrap: { flex: 1, paddingRight: 12 },
  greetingText: { fontSize: 28, fontWeight: "800", color: "#1e1b18", letterSpacing: -0.5 },
  dateText: { fontSize: 13, color: "#6e6862", marginTop: 3 },
  avatarCircle: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#f3e3d6", alignItems: "center", justifyContent: "center", borderWidth: 1.5, borderColor: "#e68a3e" },
  avatarInitials: { fontSize: 16, fontWeight: "700", color: "#2b211b" },
  toggleRow: { flexDirection: "row", gap: 10, marginBottom: 14 },
  toggleBtn: { flex: 1, paddingVertical: 10, borderRadius: 14, backgroundColor: "#ffffff", alignItems: "center", borderWidth: 1, borderColor: "#eadfd5" },
  toggleBtnActive: { backgroundColor: "#e68a3e", borderColor: "#e68a3e" },
  toggleText: { fontSize: 13, fontWeight: "700", color: "#2b211b" },
  toggleTextActive: { color: "#ffffff" },
  calendarCard: { backgroundColor: "#ffffff", borderRadius: 20, paddingVertical: 14, paddingHorizontal: 10, marginBottom: 14, shadowColor: "#000000", shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  weekRow: { flexDirection: "row", justifyContent: "space-between" },
  dayCol: { alignItems: "center", flex: 1 },
  dayLabel: { fontSize: 12, color: "#6e6862", marginBottom: 8, fontWeight: "600" },
  dateBubble: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center" },
  dateBubbleActive: { backgroundColor: "#2b211b" },
  dateNum: { fontSize: 14, fontWeight: "700", color: "#1e1b18" },
  dateNumActive: { color: "#ffffff" },
  card: { backgroundColor: "#ffffff", borderRadius: 22, padding: 22, alignItems: "center", shadowColor: "#000000", shadowOpacity: 0.04, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
  cardTitle: { fontSize: 12, fontWeight: "700", textTransform: "uppercase", letterSpacing: 0.8, color: "#e68a3e", marginBottom: 8 },
  nameText: { fontSize: 22, fontWeight: "700", color: "#1e1b18", marginBottom: 4 },
  subText: { fontSize: 14, color: "#6e6862", marginBottom: 22 },
  secondaryBtn: { width: "100%", backgroundColor: "#f5efe9", borderRadius: 12, paddingVertical: 13, alignItems: "center", marginBottom: 10 },
  secondaryBtnText: { color: "#2b211b", fontSize: 14, fontWeight: "600" },
  logoutBtn: { width: "100%", backgroundColor: "#fbe9e8", borderRadius: 12, paddingVertical: 13, alignItems: "center" },
  logoutBtnText: { color: "#b42318", fontSize: 14, fontWeight: "700" },
});
