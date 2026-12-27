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
import { useMutation } from "convex/react";
import { useSignUpWithUsernamePassword } from "@convex-dev/auth/methods/username-password/react";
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

  export default function Register() {
  const router = useRouter();

  const { signUp } = useSignUpWithUsernamePassword(api.auth);

  const updateProfile = useMutation(api.users.updateProfile);

const [submitting, setSubmitting] = useState(false);
 const [regTab, setRegTab] = useState("email");
const [regName, setRegName] = useState("");
const [regEmail, setRegEmail] = useState("");
const [regPhone, setRegPhone] = useState("");
const [regPassword, setRegPassword] = useState("");
const [showRegPass, setShowRegPass] = useState(false);
const [agreedTerms, setAgreedTerms] = useState(false);

  const onNotify = (message) => {
    Alert.alert("Momentum", message);
  };

  const onRegisterEmail = async ({ name, email, password }) => {
    try {
      setSubmitting(true);
console.log("Starting account creation...");
      const result = await signUp({
        username: email.trim().toLowerCase(),
        password,
      });
   console.log("Sign-up result:", result);
      if (result.status === "complete") {
        await updateProfile({
          name: name.trim(),
        });

        router.replace("/(auth)/Profile");
        return true;
      }

      return false;
    } catch (error) {
      onNotify(error.message || "Registration failed. Please try again.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const onGoLogin = () => {
    router.replace("/(auth)/login");
  };

  const onRegisterPhone = () => {
    onNotify("Phone registration is not configured yet. Please use email.");
  };
  const handleSubmit = async () => {
    if (!agreedTerms) {
      onNotify?.("Please agree to the Terms of Service and Privacy Policy first.");
      return;
    }

    const finalName = regName.trim();
    const finalEmail = regEmail.trim();
    const finalPhone = regPhone.trim();

    if (!finalName) {
      onNotify?.("Please enter your name.");
      return;
    }

    if (regTab === "phone") {
      if (!finalPhone) {
        onNotify?.("Please enter your phone number.");
        return;
      }
      setRegPassword("");
      setShowRegPass(false);
      onRegisterPhone?.({ name: finalName, phone: finalPhone });
      return;
    }

    if (!finalEmail || !regPassword) {
      onNotify?.("Please enter your email and password.");
      return;
    }

    const ok = await onRegisterEmail?.({
      name: finalName,
      email: finalEmail,
      password: regPassword,
    });
    if (ok) {
      setRegPassword("");
      setShowRegPass(false);
    }
  };

  return (
    <View style={styles.authCard}>
      <Text style={styles.authTitle}>Create account</Text>

      <View style={styles.segmentWrap}>
        <TouchableOpacity
          onPress={() => setRegTab("email")}
          style={[
            styles.segmentBtn,
            regTab === "email" && styles.segmentBtnActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              regTab === "email" && styles.segmentTextActive,
            ]}
          >
            Email
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setRegTab("phone")}
          style={[
            styles.segmentBtn,
            regTab === "phone" && styles.segmentBtnActive,
          ]}
        >
          <Text
            style={[
              styles.segmentText,
              regTab === "phone" && styles.segmentTextActive,
            ]}
          >
            Phone
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.inputLabel}>Name</Text>
      <TextInput
        value={regName}
        onChangeText={setRegName}
        placeholder="Enter your name"
        style={styles.inputBox}
      />

      {regTab === "email" ? (
        <>
          <Text style={styles.inputLabel}>Email</Text>
          <TextInput
            value={regEmail}
            onChangeText={setRegEmail}
            placeholder="Enter your email"
            keyboardType="email-address"
            autoCapitalize="none"
            style={styles.inputBox}
          />
        </>
      ) : (
        <>
          <Text style={styles.inputLabel}>Phone</Text>
          <TextInput
            value={regPhone}
            onChangeText={setRegPhone}
            placeholder="Enter your phone"
            keyboardType="phone-pad"
            style={styles.inputBox}
          />
        </>
      )}

      <Text style={styles.inputLabel}>Password</Text>
      <View style={styles.passwordWrap}>
        <TextInput
          value={regPassword}
          onChangeText={setRegPassword}
          placeholder="Enter your password"
          secureTextEntry={!showRegPass}
          style={styles.passwordInput}
        />
        <TouchableOpacity
          onPress={() => setShowRegPass((prev) => !prev)}
          style={styles.eyeBtn}
          activeOpacity={0.7}
        >
          <MiniEyeIcon visible={showRegPass} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => setAgreedTerms((prev) => !prev)}
        style={styles.agreeRow}
        activeOpacity={0.8}
      >
        <View
          style={[
            styles.checkboxBox,
            agreedTerms && styles.checkboxBoxChecked,
          ]}
        >
          {agreedTerms ? <Text style={styles.checkMark}>✓</Text> : null}
        </View>
        <Text style={styles.agreeText}>
          I agree to the{" "}
          <Text style={styles.linkBoldText}>Terms of Service</Text> and{" "}
          <Text style={styles.linkBoldText}>Privacy Policy</Text>
        </Text>
      </TouchableOpacity>

      <View style={styles.switchAuthRow}>
        <Text style={styles.mutedText}>Already have an account? </Text>
        <TouchableOpacity onPress={onGoLogin}>
          <Text style={styles.linkBoldText}>Log in</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={handleSubmit}
        disabled={submitting}
        style={styles.orangeSubmitBtn}
      >
        <Text style={styles.orangeSubmitText}>
          {submitting ? "Connecting..." : "Create account"}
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
  agreeRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    marginTop: 4,
    marginBottom: 14,
  },
  checkboxBox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: "#cfc6bd",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  checkboxBoxChecked: {
    backgroundColor: "#2d221c",
    borderColor: "#2d221c",
  },
  checkMark: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "700",
  },
  agreeText: {
    flex: 1,
    fontSize: 12.5,
    color: "#6e6862",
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
});
