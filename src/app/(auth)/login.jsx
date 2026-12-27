import { useState } from "react";
import {
  Alert,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from "react-native";

import { useRouter } from "expo-router";
import { useSignInWithUsernamePassword } from "@convex-dev/auth/methods/username-password/react";
import { api } from "../../../convex/_generated/api";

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

export default function Login() {
  const router = useRouter();
  const { signIn } = useSignInWithUsernamePassword(api.auth);

  const [submitting, setSubmitting] = useState(false);
  const [loginValue, setLoginValue] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [authTab, setAuthTab] = useState("email");

  const onNotify = (message) => {
    Alert.alert("Momentum", message);
  };

  const handleSubmit = async () => {
    const clean = loginValue.trim();

    if (authTab === "phone") {
      onNotify("Phone login is not available yet. Please use email.");
      return;
    }

    if (!clean || !loginPassword) {
      onNotify("Please enter your email and password.");
      return;
    }

    try {
      setSubmitting(true);

      const result = await signIn({
        username: clean.toLowerCase(),
        password: loginPassword,
      });

      console.log("Login result:", JSON.stringify(result));
      if (result.status === "complete") {
        router.replace("/(auth)/Profile");
      } else {
        onNotify(
          result?.userError?.error ||
            result?.error ||
            "Login failed. Check terminal logs."
        );
      }
    } catch (error) {
      onNotify(error.message || "Login failed. Please check your details.");
    } finally {
      setSubmitting(false);
    }
  };

  const onGoRegister = () => {
    router.push("/(auth)/register");
  };

  const onGoForgot = () => {
    onNotify("Password recovery is not configured yet.");
  };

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
        autoCorrect={false}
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
              autoCapitalize="none"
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

          <TouchableOpacity
            onPress={onGoForgot}
            style={styles.forgotBottomRow}
          >
            <Text style={styles.forgotLink}>Forgot password?</Text>
          </TouchableOpacity>
        </>
      ) : (
        <Text style={styles.helperHint}>
          Phone login is not available yet. Please use email to log in.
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
        style={[
          styles.orangeSubmitBtn,
          submitting && styles.disabledBtn,
        ]}
      >
        <Text style={styles.orangeSubmitText}>
          {submitting ? "Connecting..." : "Log in"}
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

  disabledBtn: {
    opacity: 0.6,
  },

  orangeSubmitText: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "700",
  },
});