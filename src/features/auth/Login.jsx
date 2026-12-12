import React, { useRef, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

function MiniEyeIcon({ visible }) {
  return (
    <View style={styles.eyeBox}>
      <View style={styles.eyeTopArc} />
      <View style={styles.eyeBottomArc} />
      <View style={styles.eyeOuterCircle}>
        <View style={styles.eyeInnerDot} />
      </View>
      {!visible ? <View style={styles.eyeStrike} /> : null}
    </View>
  );
}

export default function Login({
  onLoginEmail,
  onLoginPhone,
  onVerifyCode,
  onGoRegister,
  onGoForgot,
  onNotify,
  submitting,
}) {
  const [step, setStep] = useState("form"); // "form" | "verify"
  const [authTab, setAuthTab] = useState("email");
  const [loginValue, setLoginValue] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);

  const [codeDigits, setCodeDigits] = useState(["", "", "", "", "", ""]);
  const codeInputs = useRef([]);

  const handleSubmit = async () => {
    const clean = loginValue.trim();
    if (authTab === "phone") {
      if (!clean) {
        onNotify?.("Please enter your phone number.");
        return;
      }
      onLoginPhone?.(clean);
      setCodeDigits(["", "", "", "", "", ""]);
      onNotify?.("Code sent to " + clean);
      setStep("verify");
      return;
    }

    if (!clean || !loginPassword) {
      onNotify?.("Please enter your email and password.");
      return;
    }

    const ok = await onLoginEmail?.(clean, loginPassword);
    if (ok) {
      setLoginPassword("");
      setShowLoginPass(false);
    }
  };

  const handleDigitChange = (index, value) => {
    const digit = value.replace(/[^0-9]/g, "").slice(-1);
    const next = [...codeDigits];
    next[index] = digit;
    setCodeDigits(next);
    if (digit && index < 5) {
      codeInputs.current[index + 1]?.focus();
    }
  };

  const handleDigitKeyPress = (index, e) => {
    if (e.nativeEvent.key === "Backspace" && !codeDigits[index] && index > 0) {
      codeInputs.current[index - 1]?.focus();
    }
  };

  if (step === "verify") {
    const activeContact = loginValue.trim() || "your phone";
    return (
      <View style={styles.authCard}>
        <Text style={styles.authTitle}>Enter the code</Text>
        <Text style={styles.verifySubtitle}>
          We sent a 6-digit verification code to{" "}
          <Text style={styles.boldInline}>{activeContact}</Text>
        </Text>

        <View style={styles.codeRow}>
          {codeDigits.map((digit, idx) => (
            <TextInput
              key={idx}
              ref={(el) => {
                codeInputs.current[idx] = el;
              }}
              value={digit}
              onChangeText={(val) => handleDigitChange(idx, val)}
              onKeyPress={(e) => handleDigitKeyPress(idx, e)}
              keyboardType="number-pad"
              maxLength={1}
              style={[styles.codeBox, digit ? styles.codeBoxFilled : null]}
            />
          ))}
        </View>

        <View style={styles.resendRow}>
          <Text style={styles.mutedText}>Didn&apos;t receive a code? </Text>
          <TouchableOpacity
            onPress={() => onNotify?.("New code sent to " + activeContact)}
          >
            <Text style={styles.linkBoldText}>Resend</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() => onVerifyCode?.()}
          style={styles.orangeSubmitBtn}
        >
          <Text style={styles.orangeSubmitText}>Verify</Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setStep("form")}
          style={styles.secondaryBtn}
        >
          <Text style={styles.secondaryBtnText}>Back to Log in</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.authCard}>
      <Text style={styles.authTitle}>Welcome back</Text>

      <View style={styles.segmentWrap}>
        <TouchableOpacity
          onPress={() => setAuthTab("email")}
          style={[
            styles.segmentBtn,
            authTab === "email" && styles.segmentBtnActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              authTab === "email" && styles.segmentTextActive,
            ]}
          >
            Email
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setAuthTab("phone")}
          style={[
            styles.segmentBtn,
            authTab === "phone" && styles.segmentBtnActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              authTab === "phone" && styles.segmentTextActive,
            ]}
          >
            Phone
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.inputLabel}>
        {authTab === "email" ? "Email" : "Phone"}
      </Text>
      <TextInput
        value={loginValue}
        onChangeText={setLoginValue}
        placeholder={
          authTab === "email" ? "Enter your email" : "Enter your phone"
        }
        keyboardType={authTab === "email" ? "email-address" : "phone-pad"}
        autoCapitalize="none"
        style={styles.inputBox}
      />

      {authTab === "email" ? (
        <>
          <Text style={styles.inputLabel}>Password</Text>
          <View style={styles.passwordWrap}>
            <TextInput
              value={loginPassword}
              onChangeText={setLoginPassword}
              placeholder="Enter your password"
              secureTextEntry={!showLoginPass}
              style={styles.passwordInput}
            />
            <TouchableOpacity
              onPress={() => setShowLoginPass((prev) => !prev)}
              style={styles.eyeBtn}
              activeOpacity={0.7}
            >
              <MiniEyeIcon visible={showLoginPass} />
            </TouchableOpacity>
          </View>

          <TouchableOpacity onPress={onGoForgot} style={styles.forgotBottomRow}>
            <Text style={styles.forgotLink}>Forgot password?</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text style={styles.helperHint}>
          A 6-digit verification code will be sent when you tap Log in.
        </Text>
      )}

      <View style={styles.switchAuthRow}>
        <Text style={styles.mutedText}>New to Momentum? </Text>
        <TouchableOpacity onPress={onGoRegister}>
          <Text style={styles.linkBoldText}>Create account</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={submitting}
        style={styles.orangeSubmitBtn}
      >
        <Text style={styles.orangeSubmitText}>
          {submitting
            ? "Connecting..."
            : authTab === "phone"
            ? "Send code & Log in"
            : "Log in"}
        </Text>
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
  codeRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 6,
    marginBottom: 16,
  },
  codeBox: {
    flex: 1,
    height: 50,
    borderWidth: 1.5,
    borderColor: "#e6dfd7",
    borderRadius: 12,
    textAlign: "center",
    fontSize: 20,
    fontWeight: "700",
    color: "#1e1b18",
    backgroundColor: "#ffffff",
  },
  codeBoxFilled: {
    borderColor: "#e87a2e",
    backgroundColor: "#fff8f2",
  },
  resendRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 18,
  },
  segmentWrap: {
    flexDirection: "row",
    backgroundColor: "#f5efe9",
    borderRadius: 14,
    padding: 4,
    marginBottom: 18,
  },
  segmentBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 11,
    alignItems: "center",
  },
  segmentBtnActive: {
    backgroundColor: "#2d221c",
  },
  segmentText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4a433d",
  },
  segmentTextActive: {
    color: "#ffffff",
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
  passwordWrap: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e6dfd7",
    borderRadius: 12,
    marginBottom: 10,
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: "#1e1b18",
  },
  eyeBtn: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  eyeBox: {
    width: 20,
    height: 13,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  eyeTopArc: {
    position: "absolute",
    top: 1,
    width: 18,
    height: 9,
    borderTopWidth: 1.35,
    borderLeftWidth: 1.35,
    borderRightWidth: 1.35,
    borderColor: "#8c857e",
    borderTopLeftRadius: 10,
    borderTopRightRadius: 10,
  },
  eyeBottomArc: {
    position: "absolute",
    bottom: 1,
    width: 18,
    height: 9,
    borderBottomWidth: 1.35,
    borderLeftWidth: 1.35,
    borderRightWidth: 1.35,
    borderColor: "#8c857e",
    borderBottomLeftRadius: 10,
    borderBottomRightRadius: 10,
  },
  eyeOuterCircle: {
    width: 7,
    height: 7,
    borderRadius: 3.5,
    borderWidth: 1.25,
    borderColor: "#8c857e",
    alignItems: "center",
    justifyContent: "center",
  },
  eyeInnerDot: {
    width: 2.2,
    height: 2.2,
    borderRadius: 1.1,
    backgroundColor: "#8c857e",
  },
  eyeStrike: {
    position: "absolute",
    width: 18,
    height: 1.3,
    backgroundColor: "#8c857e",
    transform: [{ rotate: "-26deg" }],
  },
  forgotBottomRow: {
    alignItems: "flex-end",
    marginBottom: 14,
  },
  forgotLink: {
    fontSize: 13,
    fontWeight: "600",
    color: "#e87a2e",
  },
  helperHint: {
    fontSize: 12,
    color: "#6e6862",
    marginBottom: 14,
    lineHeight: 18,
  },
  switchAuthRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 2,
    marginBottom: 16,
  },
  mutedText: {
    fontSize: 13,
    color: "#6e6862",
  },
  linkBoldText: {
    fontSize: 13,
    fontWeight: "700",
    color: "#3a322c",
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
