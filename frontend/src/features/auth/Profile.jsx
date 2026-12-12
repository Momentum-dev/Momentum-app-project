import React, { useEffect, useMemo, useState } from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

function getWeekDays(baseDate = new Date()) {
  const dayOfWeek = baseDate.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  const monday = new Date(baseDate);
  monday.setDate(baseDate.getDate() + diffToMonday);

  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return labels.map((label, index) => {
    const d = new Date(monday);
    d.setDate(monday.getDate() + index);
    const isToday =
      d.getDate() === baseDate.getDate() &&
      d.getMonth() === baseDate.getMonth() &&
      d.getFullYear() === baseDate.getFullYear();

    return {
      label,
      dateNumber: d.getDate(),
      isToday,
    };
  });
}

function getGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour < 12) return "Morning";
  if (hour < 18) return "Afternoon";
  return "Evening";
}

export default function Profile({
  user,
  onSaveProfile,
  onLogoutSuccess,
}) {
  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [showProfileForm, setShowProfileForm] = useState(false);
  const [error, setError] = useState("");
  const [statusMessage, setStatusMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const today = useMemo(() => new Date(), []);
  const weekDays = useMemo(() => getWeekDays(today), [today]);

  const formattedDate = useMemo(() => {
    return today.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }, [today]);

  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setBio(user.bio || "");
    }
  }, [user]);

  const handleSave = async () => {
    setError("");
    setStatusMessage("");

    const cleanName = name.trim();
    if (!cleanName) {
      setError("Name cannot be empty.");
      return;
    }

    setSaving(true);
    try {
      if (onSaveProfile) {
        await onSaveProfile({
          name: cleanName,
          bio: bio.trim(),
        });
      }
      setStatusMessage("Profile changes saved successfully.");
    } catch (err) {
      setError(err?.message || "Failed to update profile.");
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    setStatusMessage("");
    setError("");
    onLogoutSuccess?.();
  };

  const firstName = user?.name?.trim()?.split(" ")[0] || "Saboor";
  const avatarInitial = firstName.charAt(0).toUpperCase();

  return (
    <View style={styles.pageWrapper}>
      <View style={styles.screenCard}>
        <View style={styles.headerRow}>
          <View style={{ flex: 1 }}>
            <Text style={styles.greetingTitle}>
              {getGreeting(today)}, {firstName}
            </Text>
            <Text style={styles.dateText}>{formattedDate}</Text>
          </View>

          <TouchableOpacity
            onPress={() => setShowProfileForm((prev) => !prev)}
            style={styles.avatarButton}
          >
            {user?.image ? (
              <Image source={{ uri: user.image }} style={styles.avatarImg} />
            ) : (
              <Text style={styles.avatarText}>{avatarInitial}</Text>
            )}
          </TouchableOpacity>
        </View>

        <View style={styles.calendarRow}>
          {weekDays.map((day) => (
            <View key={day.label} style={styles.dayCol}>
              <Text
                style={[
                  styles.dayName,
                  {
                    color: day.isToday ? "#171717" : "#8E8A84",
                    fontWeight: day.isToday ? "700" : "500",
                  },
                ]}
              >
                {day.label}
              </Text>
              <View
                style={[
                  styles.dateBubble,
                  {
                    backgroundColor: day.isToday ? "#1E1E1E" : "#FFFFFF",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.dateNumberText,
                    { color: day.isToday ? "#FFFFFF" : "#1E1E1E" },
                  ]}
                >
                  {day.dateNumber}
                </Text>
              </View>
            </View>
          ))}
        </View>

        <View style={styles.actionBar}>
          <TouchableOpacity
            onPress={() => setShowProfileForm((prev) => !prev)}
            style={styles.subtleBtn}
          >
            <Text style={styles.subtleBtnText}>
              {showProfileForm ? "Hide Profile Form" : "Edit Profile"}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleLogout} style={styles.subtleBtn}>
            <Text style={styles.subtleBtnText}>Log out</Text>
          </TouchableOpacity>
        </View>

        {showProfileForm ? (
          <View style={styles.profileBox}>
            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}
            {statusMessage ? (
              <View style={styles.successBox}>
                <Text style={styles.successText}>{statusMessage}</Text>
              </View>
            ) : null}

            <View style={styles.form}>
              <View style={styles.field}>
                <Text style={styles.label}>Full Name</Text>
                <TextInput
                  value={name}
                  onChangeText={setName}
                  placeholder="Saboor"
                  style={styles.input}
                />
              </View>

              <View style={styles.field}>
                <Text style={styles.label}>Bio</Text>
                <TextInput
                  multiline
                  numberOfLines={2}
                  value={bio}
                  onChangeText={setBio}
                  placeholder="Short bio..."
                  style={styles.textarea}
                />
              </View>

              <TouchableOpacity
                onPress={handleSave}
                disabled={saving}
                style={styles.saveBtn}
              >
                <Text style={styles.saveBtnText}>
                  {saving ? "Saving..." : "Save changes"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  pageWrapper: {
    flex: 1,
    backgroundColor: "#F6C9A6",
    paddingVertical: 24,
    paddingHorizontal: 14,
  },
  screenCard: {
    width: "100%",
    maxWidth: 410,
    alignSelf: "center",
    backgroundColor: "#FAF6F1",
    borderRadius: 28,
    paddingVertical: 24,
    paddingHorizontal: 20,
    shadowColor: "#000000",
    shadowOpacity: 0.12,
    shadowRadius: 24,
    elevation: 5,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
    marginBottom: 22,
  },
  greetingTitle: {
    marginBottom: 4,
    fontSize: 30,
    fontWeight: "700",
    color: "#171717",
  },
  dateText: {
    fontSize: 14,
    color: "#6E6A66",
  },
  avatarButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#F4A4C0",
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
  },
  avatarImg: {
    width: "100%",
    height: "100%",
  },
  avatarText: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1E1E1E",
  },
  calendarRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 4,
  },
  dayCol: {
    flex: 1,
    alignItems: "center",
    gap: 8,
  },
  dayName: {
    fontSize: 12,
  },
  dateBubble: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  dateNumberText: {
    fontSize: 14,
    fontWeight: "600",
  },
  actionBar: {
    marginTop: 20,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#EAE4DC",
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
  },
  subtleBtn: {
    backgroundColor: "#FFFFFF",
    borderWidth: 1,
    borderColor: "#E2DDD5",
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 14,
  },
  subtleBtnText: {
    fontSize: 12,
    fontWeight: "600",
    color: "#262626",
  },
  profileBox: {
    marginTop: 16,
    padding: 16,
    borderRadius: 18,
    backgroundColor: "#FFFFFF",
    shadowColor: "#000000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  form: {
    gap: 12,
  },
  field: {
    gap: 5,
  },
  label: {
    fontSize: 12,
    fontWeight: "600",
    color: "#262626",
  },
  input: {
    padding: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D4D4D4",
    fontSize: 14,
    color: "#171717",
  },
  textarea: {
    padding: 9,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#D4D4D4",
    fontSize: 14,
    color: "#171717",
    minHeight: 60,
    textAlignVertical: "top",
  },
  saveBtn: {
    marginTop: 4,
    padding: 10,
    borderRadius: 999,
    backgroundColor: "#EA580C",
    alignItems: "center",
  },
  saveBtnText: {
    color: "#FFFFFF",
    fontSize: 14,
    fontWeight: "600",
  },
  errorBox: {
    padding: 8,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: "#FDECEC",
  },
  errorText: {
    color: "#B42318",
    fontSize: 12,
  },
  successBox: {
    padding: 8,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: "#ECFDF3",
  },
  successText: {
    color: "#067647",
    fontSize: 12,
  },
});