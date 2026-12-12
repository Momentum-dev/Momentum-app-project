import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function Login({
  onSuccess,
  onSwitchToRegister,
  onForgotPassword,
  onSignIn,
}) {
  // "welcome" | "email" | "phone"
  const [step, setStep] = useState("welcome");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleEmailLogin = async () => {
    setError("");

    const cleanEmail = email.trim();
    if (!cleanEmail || !password) {
      setError("Please enter your email and password.");
      return;
    }

    setLoading(true);
    try {
      if (onSignIn) {
        await onSignIn({
          method: "email",
          email: cleanEmail,
          password,
        });
      }
      onSuccess?.({ method: "email", email: cleanEmail });
    } catch (err) {
      setError(err?.message || "Log in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneLogin = async () => {
    setError("");

    const cleanPhone = phone.trim();
    if (!cleanPhone) {
      setError("Please enter your phone number.");
      return;
    }

    setLoading(true);
    try {
      if (onSignIn) {
        await onSignIn({
          method: "phone",
          phone: cleanPhone,
          password,
        });
      }
      onSuccess?.({ method: "phone", phone: cleanPhone });
    } catch (err) {
      setError(
        err?.message ||
          "Phone login is unavailable right now. Please use email or check your backend."
      );
    } finally {
      setLoading(false);
    }
  };

  if (step === "welcome") {
    return (
      <View style={styles.card}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>MOMENTUM</Text>
        </View>
        <Text style={styles.title}>Grow better habits, one day at a time</Text>
        <Text style={styles.subtitle}>
          Start your daily journey — sign in to your account or create a new one.
        </Text>

        <View style={styles.stackActions}>
          <TouchableOpacity
            onPress={() => {
              setError("");
              setStep("email");
            }}
            style={styles.submitButton}
          >
            <Text style={styles.submitButtonText}>Continue with Email</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              setError("");
              setStep("phone");
            }}
            style={styles.secondaryButton}
          >
            <Text style={styles.secondaryButtonText}>Continue with Phone</Text>
          </TouchableOpacity>
        </View>

        {onSwitchToRegister ? (
          <View style={styles.footerRow}>
            <Text style={styles.footerText}>Don&apos;t have an account? </Text>
            <TouchableOpacity onPress={onSwitchToRegister}>
              <Text style={styles.linkTextBold}>Create account</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </View>
    );
  }

  return (
    <View style={styles.card}>
      <View style={styles.topBar}>
        <TouchableOpacity
          onPress={() => {
            setError("");
            setStep("welcome");
          }}
        >
          <Text style={styles.backText}>← Welcome</Text>
        </TouchableOpacity>

        <View style={styles.switchPills}>
          <TouchableOpacity
            onPress={() => {
              setError("");
              setStep("email");
            }}
            style={[styles.pill, step === "email" && styles.pillActive]}
          >
            <Text style={[styles.pillText, step === "email" && styles.pillTextActive]}>
              Email
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => {
              setError("");
              setStep("phone");
            }}
            style={[styles.pill, step === "phone" && styles.pillActive]}
          >
            <Text style={[styles.pillText, step === "phone" && styles.pillTextActive]}>
              Phone
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <Text style={styles.title}>Welcome back</Text>
      <Text style={styles.subtitle}>
        {step === "phone"
          ? "Sign in with your phone number"
          : "Sign in with your email and password"}
      </Text>

      {error ? (
        <View style={styles.errorBox}>
          <Text style={styles.errorText}>{error}</Text>
        </View>
      ) : null}

      {step === "email" ? (
        <View style={styles.form}>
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

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              secureTextEntry
            />
          </View>

          {onForgotPassword ? (
            <TouchableOpacity onPress={onForgotPassword} style={styles.forgotRow}>
              <Text style={styles.linkText}>Forgot password?</Text>
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            onPress={handleEmailLogin}
            disabled={loading}
            style={styles.submitButton}
          >
            <Text style={styles.submitButtonText}>
              {loading ? "Signing in..." : "Log in"}
            </Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.form}>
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

          <View style={styles.fieldGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              placeholder="••••••••"
              value={password}
              onChangeText={setPassword}
              style={styles.input}
              secureTextEntry
            />
          </View>

          {onForgotPassword ? (
            <TouchableOpacity onPress={onForgotPassword} style={styles.forgotRow}>
              <Text style={styles.linkText}>Forgot password?</Text>
            </TouchableOpacity>
          ) : null}

          <TouchableOpacity
            onPress={handlePhoneLogin}
            disabled={loading}
            style={styles.submitButton}
          >
            <Text style={styles.submitButtonText}>
              {loading ? "Signing in..." : "Log in with Phone"}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      {onSwitchToRegister ? (
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Don&apos;t have an account? </Text>
          <TouchableOpacity onPress={onSwitchToRegister}>
            <Text style={styles.linkTextBold}>Sign up</Text>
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
  badge: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "#FFF2E8",
    marginBottom: 12,
  },
  badgeText: {
    color: "#EA580C",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 0.8,
  },
  topBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 14,
  },
  backText: {
    color: "#6E6A66",
    fontSize: 13,
    fontWeight: "600",
  },
  switchPills: {
    flexDirection: "row",
    gap: 6,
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
    marginBottom: 6,
    fontSize: 24,
    fontWeight: "700",
    color: "#171717",
  },
  subtitle: {
    marginBottom: 20,
    fontSize: 14,
    color: "#6E6A66",
    lineHeight: 20,
  },
  stackActions: {
    gap: 10,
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
  forgotRow: {
    alignItems: "flex-end",
  },
  submitButton: {
    marginTop: 4,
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
  secondaryButton: {
    padding: 12,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#D4D4D4",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#171717",
    fontSize: 14,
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
  linkText: {
    color: "#6E6A66",
    fontSize: 12,
    textDecorationLine: "underline",
  },
  linkTextBold: {
    color: "#EA580C",
    fontSize: 13,
    fontWeight: "600",
  },
});