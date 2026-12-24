import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Validate habit information before saving
function validateHabit(args: {
  title: string;
  target: number;
  unit: string;
  frequency: "daily" | "selectedDays";
  daysOfWeek?: number[];
}) {
  if (!args.title.trim()) {
    throw new Error("Habit title cannot be empty.");
  }

  if (args.title.trim().length > 80) {
    throw new Error("Habit title cannot exceed 80 characters.");
  }

  if (!Number.isFinite(args.target) || args.target <= 0) {
    throw new Error("Goal target must be greater than zero.");
  }

  if (!args.unit.trim()) {
    throw new Error("Goal unit cannot be empty.");
  }

  if (args.frequency === "selectedDays") {
    const days = args.daysOfWeek ?? [];

    if (days.length === 0) {
      throw new Error("Select at least one day.");
    }

    if (
      days.some(
        (day) => !Number.isInteger(day) || day < 0 || day > 6
      )
    ) {
      throw new Error("Invalid weekday. Use values from 0 to 6.");
    }

    if (new Set(days).size !== days.length) {
      throw new Error("Duplicate weekdays are not allowed.");
    }
  }
}

// Get active habits belonging to the current user
export const getHabits = query({
  args: {
    includeInactive: v.optional(v.boolean()),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("Not authenticated");
    }

    const habits = args.includeInactive
      ? await ctx.db
          .query("habits")
          .withIndex("by_userId", (q) => q.eq("userId", userId))
          .collect()
      : await ctx.db
          .query("habits")
          .withIndex("by_userId_isActive", (q) =>
            q.eq("userId", userId).eq("isActive", true)
          )
          .collect();

    return habits.sort((a, b) => b.createdAt - a.createdAt);
  },
});

// Create a new habit
export const createHabit = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    target: v.number(),
    unit: v.string(),
    frequency: v.union(
      v.literal("daily"),
      v.literal("selectedDays")
    ),
    daysOfWeek: v.optional(v.array(v.number())),
    timezone: v.string(),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("Not authenticated");
    }

    validateHabit(args);

    if (!args.timezone.trim()) {
      throw new Error("Timezone cannot be empty.");
    }

    const now = Date.now();

    return await ctx.db.insert("habits", {
      userId,
      title: args.title.trim(),
      description: args.description?.trim() || undefined,
      goal: {
        target: args.target,
        unit: args.unit.trim(),
      },
      frequency: args.frequency,
      daysOfWeek:
        args.frequency === "selectedDays"
          ? args.daysOfWeek
          : undefined,
      timezone: args.timezone.trim(),
      isActive: true,
      createdAt: now,
      updatedAt: now,
    });
  },
});

// Update an existing habit
export const updateHabit = mutation({
  args: {
    habitId: v.id("habits"),
    title: v.string(),
    description: v.optional(v.string()),
    target: v.number(),
    unit: v.string(),
    frequency: v.union(
      v.literal("daily"),
      v.literal("selectedDays")
    ),
    daysOfWeek: v.optional(v.array(v.number())),
    timezone: v.string(),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("Not authenticated");
    }

    const habit = await ctx.db.get(args.habitId);

    if (!habit || habit.userId !== userId) {
      throw new Error("Habit not found");
    }

    validateHabit(args);

    if (!args.timezone.trim()) {
      throw new Error("Timezone cannot be empty.");
    }

    await ctx.db.patch(args.habitId, {
      title: args.title.trim(),
      description: args.description?.trim() || undefined,
      goal: {
        target: args.target,
        unit: args.unit.trim(),
      },
      frequency: args.frequency,
      daysOfWeek:
        args.frequency === "selectedDays"
          ? args.daysOfWeek
          : undefined,
      timezone: args.timezone.trim(),
      updatedAt: Date.now(),
    });

    return args.habitId;
  },
});

// Deactivate a habit without deleting its history
export const deactivateHabit = mutation({
  args: {
    habitId: v.id("habits"),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("Not authenticated");
    }

    const habit = await ctx.db.get(args.habitId);

    if (!habit || habit.userId !== userId) {
      throw new Error("Habit not found");
    }

    await ctx.db.patch(args.habitId, {
      isActive: false,
      updatedAt: Date.now(),
    });

    return args.habitId;
  },
});