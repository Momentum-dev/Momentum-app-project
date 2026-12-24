import { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useMutation, useQuery, useConvexAuth } from "convex/react";
import { api } from "../../../convex/_generated/api";

const DAYS = [
  { label: "Sun", value: 0 },
  { label: "Mon", value: 1 },
  { label: "Tue", value: 2 },
  { label: "Wed", value: 3 },
  { label: "Thu", value: 4 },
  { label: "Fri", value: 5 },
  { label: "Sat", value: 6 },
];

export default function HabitsScreen() {
  const { isAuthenticated } = useConvexAuth();

  const habits = useQuery(
    api.habits.getHabits,
    isAuthenticated ? {} : "skip"
  );

  const createHabit = useMutation(api.habits.createHabit);
  const updateHabit = useMutation(api.habits.updateHabit);
  const deactivateHabit = useMutation(api.habits.deactivateHabit);

  const [modalVisible, setModalVisible] = useState(false);
  const [editingHabit, setEditingHabit] = useState(null);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [target, setTarget] = useState("1");
  const [unit, setUnit] = useState("times");
  const [frequency, setFrequency] = useState("daily");
  const [daysOfWeek, setDaysOfWeek] = useState([]);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  function openNewHabit() {
    setEditingHabit(null);
    setTitle("");
    setDescription("");
    setTarget("1");
    setUnit("times");
    setFrequency("daily");
    setDaysOfWeek([]);
    setMessage("");
    setModalVisible(true);
  }

  function openEditHabit(habit) {
    setEditingHabit(habit);
    setTitle(habit.title);
    setDescription(habit.description || "");
    setTarget(String(habit.goal.target));
    setUnit(habit.goal.unit);
    setFrequency(habit.frequency);
    setDaysOfWeek(habit.daysOfWeek || []);
    setMessage("");
    setModalVisible(true);
  }

  function toggleDay(day) {
    setDaysOfWeek((previous) =>
      previous.includes(day)
        ? previous.filter((item) => item !== day)
        : [...previous, day].sort()
    );
  }

  async function saveHabit() {
    const numericTarget = Number(target);

    if (!title.trim()) {
      setMessage("Please enter a habit name.");
      return;
    }

    if (!Number.isFinite(numericTarget) || numericTarget <= 0) {
      setMessage("Please enter a valid goal.");
      return;
    }

    if (!unit.trim()) {
      setMessage("Please enter a goal unit.");
      return;
    }

    if (frequency === "selectedDays" && daysOfWeek.length === 0) {
      setMessage("Please select at least one day.");
      return;
    }

    const habitData = {
      title: title.trim(),
      description: description.trim() || undefined,
      target: numericTarget,
      unit: unit.trim(),
      frequency,
      timezone:
        Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC",
      ...(frequency === "selectedDays" ? { daysOfWeek } : {}),
    };

    setSaving(true);
    setMessage("");

    try {
      if (editingHabit) {
        await updateHabit({
          habitId: editingHabit._id,
          ...habitData,
        });
      } else {
        await createHabit(habitData);
      }

      setModalVisible(false);
    } catch (error) {
      setMessage(error.message || "Could not save your habit.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDeactivate(habitId) {
    try {
      await deactivateHabit({ habitId });
    } catch (error) {
      setMessage(error.message || "Could not deactivate habit.");
    }
  }

  if (!isAuthenticated) {
    return (
      <View style={styles.center}>
        <Text>Please log in to see your habits.</Text>
      </View>
    );
  }

  if (habits === undefined) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#FF7617" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>My Habits</Text>
        <Text style={styles.subtitle}>
          Build routines that move you forward.
        </Text>
      </View>

      <View style={styles.summaryCard}>
        <Text style={styles.summaryNumber}>{habits.length}</Text>
        <Text style={styles.summaryLabel}>Active habits</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>Your daily habits</Text>

        <Pressable style={styles.addButton} onPress={openNewHabit}>
          <Text style={styles.addButtonText}>+ Add Habit</Text>
        </Pressable>
      </View>

      {habits.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyIcon}>✓</Text>
          <Text style={styles.emptyTitle}>No habits yet</Text>
          <Text style={styles.emptyText}>
            Start with one small goal. Create your first habit!
          </Text>
        </View>
      ) : (
        habits.map((habit) => (
          <View key={habit._id} style={styles.habitCard}>
            <View style={styles.habitInfo}>
              <Text style={styles.habitTitle}>{habit.title}</Text>

              {habit.description ? (
                <Text style={styles.habitDescription}>
                  {habit.description}
                </Text>
              ) : null}

              <Text style={styles.habitGoal}>
                Goal: {habit.goal.target} {habit.goal.unit}
              </Text>

              <Text style={styles.frequency}>
                {habit.frequency === "daily"
                  ? "Every day"
                  : `Selected days: ${habit.daysOfWeek
                      ?.map((day) => DAYS[day].label)
                      .join(", ")}`}
              </Text>
            </View>

            <View style={styles.actions}>
              <Pressable onPress={() => openEditHabit(habit)}>
                <Text style={styles.editText}>Edit</Text>
              </Pressable>

              <Pressable onPress={() => handleDeactivate(habit._id)}>
                <Text style={styles.deleteText}>Deactivate</Text>
              </Pressable>
            </View>
          </View>
        ))
      )}

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalBackground}>
          <ScrollView
            style={styles.modalScroll}
            contentContainerStyle={styles.modalContainer}
            keyboardShouldPersistTaps="handled"
          >
            <Text style={styles.modalTitle}>
              {editingHabit ? "Edit Habit" : "Create a Habit"}
            </Text>

            <Text style={styles.label}>Habit name</Text>
            <TextInput
              style={styles.input}
              placeholder="Example: Read a book"
              value={title}
              onChangeText={setTitle}
            />

            <Text style={styles.label}>Description (optional)</Text>
            <TextInput
              style={styles.input}
              placeholder="Describe your habit"
              value={description}
              onChangeText={setDescription}
            />

            <Text style={styles.label}>Goal amount</Text>
            <TextInput
              style={styles.input}
              placeholder="1"
              keyboardType="numeric"
              value={target}
              onChangeText={setTarget}
            />

            <Text style={styles.label}>Goal unit</Text>
            <TextInput
              style={styles.input}
              placeholder="times, pages, minutes..."
              value={unit}
              onChangeText={setUnit}
            />

            <Text style={styles.label}>Frequency</Text>

            <View style={styles.frequencyButtons}>
              <Pressable
                style={[
                  styles.frequencyButton,
                  frequency === "daily" && styles.selectedButton,
                ]}
                onPress={() => setFrequency("daily")}
              >
                <Text
                  style={[
                    styles.frequencyText,
                    frequency === "daily" && styles.selectedText,
                  ]}
                >
                  Every day
                </Text>
              </Pressable>

              <Pressable
                style={[
                  styles.frequencyButton,
                  frequency === "selectedDays" && styles.selectedButton,
                ]}
                onPress={() => setFrequency("selectedDays")}
              >
                <Text
                  style={[
                    styles.frequencyText,
                    frequency === "selectedDays" && styles.selectedText,
                  ]}
                >
                  Selected days
                </Text>
              </Pressable>
            </View>

            {frequency === "selectedDays" && (
              <View style={styles.daysContainer}>
                {DAYS.map((day) => (
                  <Pressable
                    key={day.value}
                    style={[
                      styles.dayButton,
                      daysOfWeek.includes(day.value) &&
                        styles.selectedDay,
                    ]}
                    onPress={() => toggleDay(day.value)}
                  >
                    <Text
                      style={[
                        styles.dayText,
                        daysOfWeek.includes(day.value) &&
                          styles.selectedText,
                      ]}
                    >
                      {day.label}
                    </Text>
                  </Pressable>
                ))}
              </View>
            )}

            {message ? <Text style={styles.error}>{message}</Text> : null}

            <Pressable
              style={styles.saveButton}
              onPress={saveHabit}
              disabled={saving}
            >
              <Text style={styles.saveButtonText}>
                {saving ? "Saving..." : "Save Habit"}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </ScrollView>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8F2EF" },
  content: { padding: 20, paddingBottom: 40 },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8F2EF",
  },
  header: { marginTop: 40, marginBottom: 25 },
  title: { fontSize: 27, fontWeight: "bold", color: "#292D32" },
  subtitle: { color: "#8A7467", fontSize: 13, marginTop: 8 },
  summaryCard: {
    backgroundColor: "#FF7617",
    borderRadius: 18,
    padding: 25,
    alignItems: "center",
    marginBottom: 30,
  },
  summaryNumber: { color: "#FFFFFF", fontSize: 36, fontWeight: "bold" },
  summaryLabel: { color: "#FFD7B9", fontSize: 13, marginTop: 5 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: { fontSize: 18, fontWeight: "bold", color: "#292D32" },
  addButton: {
    backgroundColor: "#FF7617",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  addButtonText: { color: "#FFFFFF", fontWeight: "bold" },
  emptyCard: {
    backgroundColor: "#FFFFFF",
    padding: 30,
    borderRadius: 18,
    alignItems: "center",
  },
  emptyIcon: { fontSize: 35, color: "#FF7617", marginBottom: 15 },
  emptyTitle: { fontSize: 17, fontWeight: "bold", color: "#292D32" },
  emptyText: {
    color: "#8A7467",
    fontSize: 13,
    textAlign: "center",
    lineHeight: 21,
    marginTop: 10,
  },
  habitCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 16,
    padding: 18,
    marginBottom: 14,
  },
  habitInfo: { marginBottom: 15 },
  habitTitle: { fontSize: 17, fontWeight: "bold", color: "#292D32" },
  habitDescription: { color: "#8A7467", marginTop: 5 },
  habitGoal: { color: "#FF7617", fontWeight: "600", marginTop: 10 },
  frequency: { color: "#8A7467", fontSize: 12, marginTop: 5 },
  actions: { flexDirection: "row", gap: 22 },
  editText: { color: "#FF7617", fontWeight: "bold" },
  deleteText: { color: "#C44B36", fontWeight: "600" },
  modalBackground: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    justifyContent: "center",
  },
  modalScroll: { maxHeight: "90%" },
  modalContainer: {
    backgroundColor: "#FFFFFF",
    margin: 20,
    padding: 22,
    borderRadius: 20,
  },
  modalTitle: {
    fontSize: 23,
    fontWeight: "bold",
    color: "#292D32",
    marginBottom: 20,
  },
  label: {
    color: "#292D32",
    fontWeight: "600",
    marginBottom: 8,
    marginTop: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#EADFD8",
    borderRadius: 10,
    padding: 13,
    fontSize: 14,
    backgroundColor: "#FAF8F6",
  },
  frequencyButtons: { flexDirection: "row", gap: 10 },
  frequencyButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#EADFD8",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },
  selectedButton: { backgroundColor: "#FF7617", borderColor: "#FF7617" },
  frequencyText: { color: "#292D32", fontWeight: "600" },
  selectedText: { color: "#FFFFFF" },
  daysContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  dayButton: {
    padding: 10,
    borderRadius: 9,
    backgroundColor: "#F8F2EF",
  },
  selectedDay: { backgroundColor: "#FF7617" },
  dayText: { fontSize: 12, fontWeight: "600", color: "#292D32" },
  error: { color: "#C44B36", marginTop: 12 },
  saveButton: {
    backgroundColor: "#FF7617",
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 22,
  },
  saveButtonText: { color: "#FFFFFF", fontWeight: "bold" },
  cancelButton: { padding: 14, alignItems: "center" },
  cancelText: { color: "#8A7467", fontWeight: "600" },
});