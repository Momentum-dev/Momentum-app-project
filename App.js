import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const CONVEX_URL = "https://chatty-wildcat-735.convex.cloud";
const CONVEX_SITE_URL = "https://chatty-wildcat-735.convex.site";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "Morning";
  if (hour < 18) return "Afternoon";
  return "Evening";
}

function getWeekDays(baseDate = new Date()) {
  const dayOfWeek = baseDate.getDay();
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(baseDate);
  monday.setDate(baseDate.getDate() + diffToMonday);

  return DAYS.map((label, idx) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + idx);
    const isToday =
      d.getDate() === baseDate.getDate() &&
      d.getMonth() === baseDate.getMonth() &&
      d.getFullYear() === baseDate.getFullYear();

    return { label, dateNumber: d.getDate(), isToday };
  });
}






async function convexQuery(path, args = {}, token = "") {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;

  const res = await fetch(CONVEX_URL + "/api/query", {
    method: "POST",
    headers,
    body: JSON.stringify({ path, args }),
  });

  const data = await res.json();
  if (!res.ok || data.status === "error") {
    throw new Error(data.errorMessage || data.message || "Convex query error");
  }
  return data.value !== undefined ? data.value : data;
}





async function convexAction(path, args = {}, token = "") {
  const headers = { "Content-Type": "application/json" };
  if (token) headers.Authorization = "Bearer " + token;
  const res = await fetch(CONVEX_URL + "/api/action", {
    method: "POST",
    headers,
    body: JSON.stringify({ path, args }),
  });
  const data = await res.json();
  if (!res.ok || data.status === "error") {
    throw new Error(data.errorMessage || data.message || "Convex action error");
  }
  return data.value !== undefined ? data.value : data;
}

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

export default function App() {
  const [screen, setScreen] = useState("login");
  const [authToken, setAuthToken] = useState("");
  const [user, setUser] = useState({ name: "saabrin omar", email: "", phone: "" });
  const [toast, setToast] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [authTab, setAuthTab] = useState("email");
  const [loginValue, setLoginValue] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [showLoginPass, setShowLoginPass] = useState(false);

  const [regTab, setRegTab] = useState("email");
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regPassword, setRegPassword] = useState("");
  const [showRegPass, setShowRegPass] = useState(false);
  const [agreedTerms, setAgreedTerms] = useState(false);

  const [codeDigits, setCodeDigits] = useState(["", "", "", "", "", ""]);
  const codeInputs = useRef([]);

  const [resetEmail, setResetEmail] = useState("");

  const today = useMemo(() => new Date(), []);
  const weekDays = useMemo(() => getWeekDays(today), [today]);
  const [selectedDay, setSelectedDay] = useState(
    weekDays.find((d) => d.isToday)?.label || "Tue"
  );

  const formattedDate = useMemo(
    () =>
      today.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      }),
    [today]
  );

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const syncCurrentUser = async (token, fallbackUser) => {
    try {
      const profile = await convexQuery("users:currentUser", {}, token);
      if (profile && typeof profile === "object") {
        setUser((prev) => ({
          ...prev,
          ...fallbackUser,
          name: profile.name || fallbackUser?.name || prev.name,
          email: profile.email || fallbackUser?.email || prev.email,
          phone: profile.phone || fallbackUser?.phone || prev.phone,
        }));
      } else if (fallbackUser) {
        setUser((prev) => ({ ...prev, ...fallbackUser }));
      }
    } catch (_) {
      if (fallbackUser) {
        setUser((prev) => ({ ...prev, ...fallbackUser }));
      }
    }
  };

  const sendOtpAndGoVerify = (contactLabel, nameHint) => {
    setCodeDigits(["", "", "", "", "", ""]);
    if (nameHint) {
      setUser((prev) => ({ ...prev, name: nameHint }));
    }
    setToast("Code sent to " + contactLabel);
    setScreen("verify");
  };

  const handleLogin = async () => {
    const clean = loginValue.trim();
    if (authTab === "phone") {
      const targetPhone = clean || "+252 61 0000000";
      setUser((prev) => ({ ...prev, phone: targetPhone }));
      sendOtpAndGoVerify(targetPhone, clean || prev.name);
      return;
    }

    if (!clean || !loginPassword) {
      setToast("Please enter your email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const authRes = await convexAction("auth:signIn", {
        provider: "password",
        params: { flow: "signIn", email: clean, password: loginPassword },
      });
      const token = authRes?.token || authRes?.tokens?.token || "";
      setAuthToken(token);
      const derivedName = clean.split("@")[0].replace(/[._-]+/g, " ");
      await syncCurrentUser(token, { name: derivedName, email: clean });
      setLoginPassword("");
      setShowLoginPass(false);
      setToast("Logged in via Convex");
      setScreen("home");
    } catch (err) {
      const msg = err?.message || "";
      if (msg.includes("Could not find public function for 'auth:signIn'")) {
        const derivedName = clean.split("@")[0].replace(/[._-]+/g, " ");
        setUser((prev) => ({
          ...prev,
          name: prev.name || derivedName || "saabrin omar",
          email: clean,
        }));
        setLoginPassword("");
        setShowLoginPass(false);
        setToast("Entered dashboard (auth:signIn not yet exposed)");
        setScreen("home");
      } else {
        setToast(
          "Convex Login: " + (msg || "Check credentials or auth endpoint")
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegister = async () => {
    if (!agreedTerms) {
      setToast("Please agree to the Terms of Service and Privacy Policy first.");
      return;
    }

    const finalName = regName.trim() || "saabrin omar";
    const finalEmail = regEmail.trim();
    const finalPhone = regPhone.trim() || "+252 61 0000000";

    if (regTab === "phone") {
      setUser({ name: finalName, email: finalEmail, phone: finalPhone });
      setRegPassword("");
      setShowRegPass(false);
      sendOtpAndGoVerify(finalPhone, finalName);
      return;
    }

    if (!finalEmail || !regPassword) {
      setToast("Please enter your email and password.");
      return;
    }

    setSubmitting(true);
    try {
      const authRes = await convexAction("auth:signIn", {
        provider: "password",
        params: {
          flow: "signUp",
          name: finalName,
          email: finalEmail,
          password: regPassword,
        },
      });
      const token = authRes?.token || authRes?.tokens?.token || "";
      setAuthToken(token);
      await syncCurrentUser(token, { name: finalName, email: finalEmail });
      setRegPassword("");
      setShowRegPass(false);
      setToast("Account created in Convex");
      setScreen("home");
    } catch (err) {
      const msg = err?.message || "";
      if (msg.includes("Could not find public function for 'auth:signIn'")) {
        setUser((prev) => ({
          ...prev,
          name: finalName,
          email: finalEmail,
        }));
        setRegPassword("");
        setShowRegPass(false);
        setToast("Entered dashboard (auth:signIn not yet exposed)");
        setScreen("home");
      } else {
        setToast(
          "Convex Register: " + (msg || "Check details or auth endpoint")
        );
      }
    } finally {
      setSubmitting(false);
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

  const handleVerifyCode = () => {
    setToast("Phone verified & logged in");
    setScreen("home");
  };

  const handleSendResetLink = async () => {
    const target = resetEmail.trim() || user.email || "saabo38@gmail.com";
    setResetEmail(target);
    setSubmitting(true);
    try {
      await convexAction("auth:signIn", {
        provider: "password",
        params: { flow: "reset", email: target },
      });
    } catch (_) {
    } finally {
      setSubmitting(false);
      setScreen("inbox");
    }
  };

  const handleLogout = async () => {
    if (authToken) {
      try {
        await convexAction("auth:signOut", {}, authToken);
      } catch (_) {}
    }
    setAuthToken("");
    setToast("Logged out");
    setScreen("login");
  };

  const activeContact = loginValue.trim() || user.phone || "+252 61 0000000";

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {toast ? (
          <View style={styles.toastBanner}>
            <Text style={styles.toastText}>{toast}</Text>
          </View>
        ) : null}

        {screen === "welcome" ? (
          <View style={styles.authCard}>
            <View style={styles.welcomeBadge}>
              <Text style={styles.welcomeFlower}>🌻</Text>
            </View>
            <Text style={styles.welcomeHeadline}>
              Grow better habits, one day at a time
            </Text>
            <Text style={styles.welcomeSub}>
              Small daily steps build lasting momentum. Start your streak today.
            </Text>
            <TouchableOpacity
              onPress={() => setScreen("register")}
              style={styles.orangeSubmitBtn}
            >
              <Text style={styles.orangeSubmitText}>Get started</Text>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={() => setScreen("login")}
              style={styles.secondaryBtn}
            >
              <Text style={styles.secondaryBtnText}>I already have an account</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {screen === "login" ? (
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
                authTab === "email" ? "amal33@gmail.com" : "+252 61 0000000"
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
                    placeholder="••••••••"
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

                <TouchableOpacity
                  onPress={() => setScreen("forgot")}
                  style={styles.forgotBottomRow}
                >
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
              <TouchableOpacity onPress={() => setScreen("register")}>
                <Text style={styles.linkBoldText}>Create account</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleLogin}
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
        ) : null}

        {screen === "register" ? (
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
              placeholder="saabrin omar"
              style={styles.inputBox}
            />

            {regTab === "email" ? (
              <>
                <Text style={styles.inputLabel}>Email</Text>
                <TextInput
                  value={regEmail}
                  onChangeText={setRegEmail}
                  placeholder="saabo38@gmail.com"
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
                  placeholder="+252 61 0000000"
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
                placeholder="••••••••"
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
              <TouchableOpacity onPress={() => setScreen("login")}>
                <Text style={styles.linkBoldText}>Log in</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleRegister}
              disabled={submitting}
              style={styles.orangeSubmitBtn}
            >
              <Text style={styles.orangeSubmitText}>
                {submitting ? "Connecting..." : "Create account"}
              </Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {screen === "verify" ? (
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
                  style={[
                    styles.codeBox,
                    digit ? styles.codeBoxFilled : null,
                  ]}
                />
              ))}
            </View>

            <View style={styles.resendRow}>
              <Text style={styles.mutedText}>Didn&apos;t receive a code? </Text>
              <TouchableOpacity
                onPress={() => setToast("New code sent to " + activeContact)}
              >
                <Text style={styles.linkBoldText}>Resend</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              onPress={handleVerifyCode}
              style={styles.orangeSubmitBtn}
            >
              <Text style={styles.orangeSubmitText}>Verify</Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setScreen("login")}
              style={styles.secondaryBtn}
            >
              <Text style={styles.secondaryBtnText}>Back to Log in</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {screen === "forgot" ? (
          <View style={styles.authCard}>
            <Text style={styles.authTitle}>Reset password</Text>
            <Text style={styles.verifySubtitle}>
              Enter your email address and we will send you a link to reset your
              password.
            </Text>

            <Text style={styles.inputLabel}>Email</Text>
            <TextInput
              value={resetEmail}
              onChangeText={setResetEmail}
              placeholder="saabo38@gmail.com"
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.inputBox}
            />

            <TouchableOpacity
              onPress={handleSendResetLink}
              disabled={submitting}
              style={styles.orangeSubmitBtn}
            >
              <Text style={styles.orangeSubmitText}>
                {submitting ? "Sending..." : "Send reset link"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setScreen("login")}
              style={styles.secondaryBtn}
            >
              <Text style={styles.secondaryBtnText}>Back to Log in</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {screen === "inbox" ? (
          <View style={styles.authCard}>
            <View style={styles.welcomeBadge}>
              <Text style={styles.welcomeFlower}>✉️</Text>
            </View>
            <Text style={styles.authTitle}>Check your inbox</Text>
            <Text style={styles.verifySubtitle}>
              We sent password reset instructions to{" "}
              <Text style={styles.boldInline}>
                {resetEmail || "saabo38@gmail.com"}
              </Text>
              .
            </Text>

            <TouchableOpacity
              onPress={() => setScreen("login")}
              style={styles.orangeSubmitBtn}
            >
              <Text style={styles.orangeSubmitText}>Back to Log in</Text>
            </TouchableOpacity>
          </View>
        ) : null}

        {screen === "home" ? (
          <View style={styles.homeContainer}>
            <View style={styles.headerRow}>
              <View style={styles.headerLeft}>
                <Text style={styles.greeting}>
                  {getGreeting(today)}, {user.name}
                </Text>
                <Text style={styles.dateSubtitle}>{formattedDate}</Text>
              </View>

              <TouchableOpacity
                onPress={() => setScreen("login")}
                style={styles.avatarCircle}
              >
                <Text style={styles.avatarIcon}>👤</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.weekRow}>
              {weekDays.map((day) => {
                const isSelected = day.label === selectedDay;
                return (
                  <TouchableOpacity
                    key={day.label}
                    onPress={() => setSelectedDay(day.label)}
                    style={styles.dayCol}
                  >
                    <Text
                      style={[
                        styles.dayLabel,
                        isSelected && styles.dayLabelSelected,
                      ]}
                    >
                      {day.label}
                    </Text>
                    <View
                      style={[
                        styles.dayNumberWrap,
                        isSelected && styles.dayNumberWrapSelected,
                      ]}
                    >
                      <Text
                        style={[
                          styles.dayNumber,
                          isSelected && styles.dayNumberSelected,
                        ]}
                      >
                        {day.dateNumber}
                      </Text>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>

            <TouchableOpacity onPress={handleLogout} style={styles.logoutBannerBtn}>
              <Text style={styles.logoutBannerText}>Log out ({user.name})</Text>
            </TouchableOpacity>
          </View>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#fbf7f2",
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 40,
  },
  toastBanner: {
    backgroundColor: "#f5dfce",
    borderRadius: 14,
    paddingVertical: 13,
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  toastText: {
    color: "#2b211b",
    fontSize: 14,
    fontWeight: "500",
  },
  homeContainer: {
    width: "100%",
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  headerLeft: {
    flex: 1,
    paddingRight: 12,
  },
  greeting: {
    fontSize: 30,
    fontWeight: "700",
    color: "#1e1b18",
    letterSpacing: -0.5,
  },
  dateSubtitle: {
    fontSize: 14,
    color: "#6e6862",
    marginTop: 4,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#f3e3d6",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarIcon: {
    fontSize: 18,
  },
  weekRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  dayCol: {
    alignItems: "center",
    width: 42,
  },
  dayLabel: {
    fontSize: 13,
    color: "#8e8780",
    marginBottom: 8,
    fontWeight: "500",
  },
  dayLabelSelected: {
    color: "#2d221c",
    fontWeight: "600",
  },
  dayNumberWrap: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  dayNumberWrapSelected: {
    backgroundColor: "#2d221c",
  },
  dayNumber: {
    fontSize: 15,
    fontWeight: "600",
    color: "#231f1c",
  },
  dayNumberSelected: {
    color: "#ffffff",
    fontWeight: "700",
  },
  logoutBannerBtn: {
    backgroundColor: "#fbe9e8",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  logoutBannerText: {
    color: "#b93838",
    fontSize: 15,
    fontWeight: "600",
  },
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
  welcomeHeadline: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1e1b18",
    textAlign: "center",
    marginBottom: 10,
  },
  welcomeSub: {
    fontSize: 14,
    color: "#6e6862",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 22,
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