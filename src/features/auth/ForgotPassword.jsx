import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ForgotPassword({
  defaultEmail = "",
  onRequestReset,
  onBackToLogin,
  onNotify,
  submitting,
}) {
  const [stage, setStage] = useState("request"); // "request" | "inbox"
  const [email, setEmail] = useState(defaultEmail);

  const handleSend = async () => {
    const cleanEmail = email.trim();
    if (!cleanEmail) {
      onNotify?.("Please enter your email address.");
      return;
    }
    await onRequestReset?.(cleanEmail);
    setStage("inbox");
  };

  if (stage === "inbox") {
    return (
      <View style={styles.authCard}>
        <View style={styles.welcomeBadge}>
          <Text style={styles.welcomeFlower}>✉️</Text>
        </View>
        <Text style={styles.authTitle}>Check your inbox</Text>
        <Text style={styles.verifySubtitle}>
          We sent password reset instructions to{" "}
          <Text style={styles.boldInline}>{email || "your email"}</Text>.
        </Text>

        <TouchableOpacity
          onPress={onBackToLogin}
          style={styles.orangeSubmitBtn}
        >
          <Text style={styles.orangeSubmitText}>Back to Log in</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.authCard}>
      <Text style={styles.authTitle}>Reset password</Text>
      <Text style={styles.verifySubtitle}>
        Enter your email address and we will send you a link to reset your
        password.
      </Text>

      <Text style={styles.inputLabel}>Email</Text>
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.inputBox}
      />

      <TouchableOpacity
        onPress={handleSend}
        disabled={submitting}
        style={styles.orangeSubmitBtn}
      >
        <Text style={styles.orangeSubmitText}>
          {submitting ? "Sending..." : "Send reset link"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={onBackToLogin} style={styles.secondaryBtn}>
        <Text style={styles.secondaryBtnText}>Back to Log in</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  authCard: {
    backgroundColor: "#ffffff",
    borderRadius: 22,
    padding: 20,
    marginTop: 14,
    shadowColor: "#000000",
    shadowOpacity: 0.04,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  welcomeBadge: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#fae8d9",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 16,
  },
  welcomeFlower: {
    fontSize: 32,
  },
  authTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: "#1e1b18",
    marginBottom: 16,
  },
  verifySubtitle: {
    fontSize: 14,
    color: "#6e6862",
    lineHeight: 20,
    marginBottom: 18,
  },
  boldInline: {
    fontWeight: "700",
    color: "#2b211b",
  },
  inputLabel: {
    fontSize: 13,
    fontWeight: "600",
    color: "#2b2520",
    marginBottom: 6,
  },
  inputBox: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e6dfd7",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#1e1b18",
    marginBottom: 14,
  },
  orangeSubmitBtn: {
    backgroundColor: "#e87a2e",
    borderRadius: 999,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 10,
  },
  orangeSubmitText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },
  secondaryBtn: {
    backgroundColor: "#f5efe9",
    borderRadius: 999,
    paddingVertical: 13,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 4,
  },
  secondaryBtnText: {
    color: "#2b211b",
    fontSize: 14,
    fontWeight: "600",
  },
});
