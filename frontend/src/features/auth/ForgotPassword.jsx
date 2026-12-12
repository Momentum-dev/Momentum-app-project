import React, { useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

export default function ForgotPassword({
  onRequestReset,
  onResetPassword,
  onSuccess,
  onBackToLogin,
}) {
  // "request" | "code" | "reset" | "inbox"
  const [stage, setStage] = useState("request");
  const [email, setEmail] = useState("");
  const [code, setCode] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRequestReset = async () => {
    setError("");

    const cleanEmail = email.trim();
    if (!cleanEmail) {
      setError("Please enter your account email address.");
      return;
    }

    setLoading(true);
    try {
      if (onRequestReset) {
        await onRequestReset({ email: cleanEmail });
      }
      setStage("code");
    } catch (err) {
      setError(
        err?.message || "Failed to send password reset request. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = () => {
    setError("");

    const cleanCode = code.trim();
    if (cleanCode.length < 4) {
      setError("Please enter the verification code.");
      return;
    }

    setStage("reset");
  };

  const handleResetPassword = async () => {
    setError("");

    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters long.");
      return;
    }

    setLoading(true);
    try {
      if (onResetPassword) {
        await onResetPassword({
          email: email.trim(),
          code: code.trim(),
          newPassword,
        });
      }
      setStage("inbox");
      onSuccess?.({ email: email.trim() });
    } catch (err) {
      setError(
        err?.message || "Failed to reset password. Check your code or try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.stepPill}>
        <Text style={styles.stepPillText}>
          {stage === "request" && "1 / 4 • Request"}
          {stage === "code" && "2 / 4 • Enter the code"}
          {stage === "reset" && "3 / 4 • Reset password"}
          {stage === "inbox" && "4 / 4 • Check your inbox"}
        </Text>
      </View>

      {stage === "request" ? (
        <>
          <Text style={styles.title}>Forgot password</Text>
          <Text style={styles.subtitle}>
            Enter your email address and we will send you a verification code.
          </Text>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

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

            <TouchableOpacity
              onPress={handleRequestReset}
              disabled={loading}
              style={styles.submitButton}
            >
              <Text style={styles.submitButtonText}>
                {loading ? "Sending request..." : "Send code"}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}

      {stage === "code" ? (
        <>
          <Text style={styles.title}>Enter the code</Text>
          <Text style={styles.subtitle}>
            Enter the verification code sent to <Text style={styles.bold}>{email}</Text>.
          </Text>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>Verification Code</Text>
              <TextInput
                placeholder="123456"
                value={code}
                onChangeText={setCode}
                style={styles.input}
                keyboardType="number-pad"
              />
            </View>

            <TouchableOpacity onPress={handleVerifyCode} style={styles.submitButton}>
              <Text style={styles.submitButtonText}>Continue</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setStage("request")}
              style={styles.secondaryButton}
            >
              <Text style={styles.secondaryButtonText}>Change email</Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}

      {stage === "reset" ? (
        <>
          <Text style={styles.title}>Reset password</Text>
          <Text style={styles.subtitle}>Enter a new password for your account.</Text>

          {error ? (
            <View style={styles.errorBox}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.form}>
            <View style={styles.fieldGroup}>
              <Text style={styles.label}>New Password</Text>
              <TextInput
                placeholder="At least 6 characters"
                value={newPassword}
                onChangeText={setNewPassword}
                style={styles.input}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              onPress={handleResetPassword}
              disabled={loading}
              style={styles.submitButton}
            >
              <Text style={styles.submitButtonText}>
                {loading ? "Saving..." : "Reset password"}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      ) : null}

      {stage === "inbox" ? (
        <>
          <Text style={styles.title}>Check your inbox</Text>
          <Text style={styles.subtitle}>
            All set. Please check <Text style={styles.bold}>{email}</Text> for confirmation
            details.
          </Text>

          <View style={styles.successBox}>
            <Text style={styles.successText}>
              Your password has been updated or your reset request was sent.
            </Text>
          </View>

          <TouchableOpacity
            onPress={() => {
              setStage("request");
              onBackToLogin?.();
            }}
            style={styles.submitButton}
          >
            <Text style={styles.submitButtonText}>Back to Log in</Text>
          </TouchableOpacity>
        </>
      ) : null}

      {onBackToLogin && stage !== "inbox" ? (
        <View style={styles.footerRow}>
          <Text style={styles.footerText}>Remember your password? </Text>
          <TouchableOpacity onPress={onBackToLogin}>
            <Text style={styles.linkTextBold}>Back to Log in</Text>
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
  stepPill: {
    alignSelf: "flex-start",
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 999,
    backgroundColor: "#FFF2E8",
    marginBottom: 10,
  },
  stepPillText: {
    color: "#EA580C",
    fontSize: 12,
    fontWeight: "600",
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
  bold: {
    fontWeight: "700",
    color: "#171717",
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
  successBox: {
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
    backgroundColor: "#ECFDF3",
  },
  successText: {
    color: "#067647",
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
    padding: 10,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#D4D4D4",
    backgroundColor: "#FFFFFF",
    alignItems: "center",
  },
  secondaryButtonText: {
    color: "#262626",
    fontSize: 13,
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