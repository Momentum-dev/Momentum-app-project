import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Profile({ user, onLogout, onBackHome }) {
  const displayName = user?.name || "User";
  const contactText = user?.email || user?.phone || "No contact added";

  return (
    <View style={styles.card}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarIcon}>👤</Text>
      </View>

      <Text style={styles.nameText}>{displayName}</Text>
      <Text style={styles.subText}>{contactText}</Text>

      <TouchableOpacity onPress={onBackHome} style={styles.secondaryBtn}>
        <Text style={styles.secondaryBtnText}>Back to Today</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onLogout} style={styles.logoutBtn}>
        <Text style={styles.logoutBtnText}>Log out ({displayName})</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 22,
    marginTop: 14,
    alignItems: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  avatarCircle: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: "#f3e3d6",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  avatarIcon: {
    fontSize: 28,
  },
  nameText: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1e1b18",
    marginBottom: 4,
  },
  subText: {
    fontSize: 14,
    color: "#6e6862",
    marginBottom: 22,
  },
  secondaryBtn: {
    width: "100%",
    backgroundColor: "#f5efe9",
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
    marginBottom: 10,
  },
  secondaryBtnText: {
    color: "#2b211b",
    fontSize: 14,
    fontWeight: "600",
  },
  logoutBtn: {
    width: "100%",
    backgroundColor: "#fbe9e8",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  logoutBtnText: {
    color: "#b93838",
    fontSize: 15,
    fontWeight: "600",
  },
});
