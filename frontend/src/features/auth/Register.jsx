import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Register({
  onSuccess,
  onSwitchToLogin,
  onSignUp,
}) {
  // "email" | "phone"
  const [mode, setMode] = useState("email");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError("");

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();

    if (!cleanName || !password) {
      setError("Please enter your name and password.");
      return;
    }

    if (mode === "email" && !cleanEmail) {
      setError("Please enter your email address.");
      return;
    }

    if (mode === "phone" && !cleanPhone) {
      setError("Please enter your phone number.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    try {
      const payload =
        mode === "phone"
          ? { name: cleanName, phone: cleanPhone, password }
          : { name: cleanName, email: cleanEmail, password };

      if (onSignUp) {
        await onSignUp(payload);
      }

      onSuccess?.({
        name: cleanName,
        email: cleanEmail || undefined,
        phone: cleanPhone || undefined,
      });
    } catch (err) {
      setError(err?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.topRow}>
        <View style={{ flex: 1 }}>
          <Text style={styles.title}>Create account</Text>
          <Text style={styles.subtitle}>Create a new Momentum account</Text>
        </View>

        <View style={styles.switchPills}>
          <TouchableOpacity
            onPress={() => {
              setError("");
              setMode("email");
            }}
            style={[styles.pill, mode === "email" && styles.pillActive]}
          >
            <Text style={[styles.pillText, mode === "email" && styles.pillTextActive]}>
              Email
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setError("");
              setMode("phone");
            }}
            style={[styles.pill, mode === "phone" && styles.pillActive]}
          >
            <Text style={[styles.pillText, mode === "phone" && styles.pillTextActive]}>
              Phone
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      <View style={styles.form}>
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Full Name</Text>
          <TextInput
            placeholder="Your full name"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
        </View>

        {mode === "email" ? (
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              placeholder="name@example.com"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>
        ) : (
          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Phone Number</Text>
            <TextInput
              placeholder="+252 61 000 0000"
              value={phone}
              onChangeText={setPhone}
              style={styles.input}
              keyboardType="phone-pad"
            />
          </View>
        )}

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Password</Text>
          <TextInput
            placeholder="At least 6 characters"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
          />
        </View>

        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Confirm Password</Text>
          <TextInput
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            style={styles.input}
            secureTextEntry
          />
        </View>

        <TouchableOpacity
          onPress={handleSubmit}
          disabled={loading}
          style={styles.submitButton}
        >
          <Text style={styles.submitButtonText}>
            {loading ? "Creating account..." : "Sign up"}
          </Text>
        </TouchableOpacity>
      </View>

      {onSwitchToLogin ? (
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Already have an account? </Text>
          <TouchableOpacity onPress={onSwitchToLogin}>
            <Text style={styles.linkTextBold}>Log in</Text>
          </TouchableOpacity>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: "100%",
    maxWidth: 400,
    alignSelf: "center",
    marginVertical: 24,
    padding: 24,
    borderRadius: 16,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000000",
    shadowOpacity: 0.08,
    shadowRadius: 16,
    elevation: 4,
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    gap: 8,
    marginBottom: 18,
  },
  switchPills: {
    flexDirection: "row",
    gap: 4,
    backgroundColor: "#F5F3F0",
    padding: 3,
    borderRadius: 999,
  },
  pill: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
  },
  pillActive: {
    backgroundColor: "#262626",
  },
  pillText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#6E6A66",
  },
  pillTextActive: {
    color: "#FFFFFF",
  },
  title: {
    marginBottom: 4,
    fontSize: 24,
    fontWeight: "700",
    color: "#171717",
  },
  subtitle: {
    fontSize: 14,
    color: "#6E6A66",
  },
  errorBox: {
    padding: 10,
    marginBottom: 16,
    borderRadius: 8,
    backgroundColor: "#FDECEC",
  },
  errorText: {
    color: "#B42318",
    fontSize: 13,
  },
  form: {
    gap: 14,
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#262626",
  },
  input: {
    padding: 10,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D4D4D4",
    fontSize: 14,
    color: "#171717",
  },
  submitButton: {
    marginTop: 6,
    padding: 12,
    borderRadius: 999,
    backgroundColor: "#EA580C",
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "600",
  },
  footerRow: {
    marginTop: 18,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  footerText: {
    fontSize: 13,
    color: "#6E6A66",
  },
  linkTextBold: {
    color: "#EA580C",
    fontSize: 13,
    fontWeight: "600",
  },
});