
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";

const quietHoursValidator = v.object({
  start: v.string(),
  end: v.string(),
});

function validateTime(time: string) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(time)) {
    throw new Error("Time must use HH:mm format (00:00–23:59)");
  }
}

function validateTimezone(timezone: string) {
  try {
    Intl.DateTimeFormat("en-US", { timeZone: timezone });
  } catch {
    throw new Error("Invalid timezone");
  }
}

function validateQuietHours(
  quietHours?: { start: string; end: string }
) {
  if (quietHours) {
    validateTime(quietHours.start);
    validateTime(quietHours.end);
  }
}

// Get all reminders belonging to the logged-in user
export const getReminders = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("User not authenticated");
    }

    return await ctx.db
      .query("reminders")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .collect();
  },
});

// Create a reminder
export const createReminder = mutation({
  args: {
    habitId: v.id("habits"),
    time: v.string(),
    timezone: v.string(),
    enabled: v.optional(v.boolean()),
    quietHours: v.optional(quietHoursValidator),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("User not authenticated");
    }

    validateTime(args.time);
    validateTimezone(args.timezone);
    validateQuietHours(args.quietHours);

    const habit = await ctx.db.get(args.habitId);

    if (!habit || habit.userId !== userId) {
      throw new Error("Habit not found");
    }

    return await ctx.db.insert("reminders", {
      userId,
      habitId: args.habitId,
      time: args.time,
      timezone: args.timezone,
      enabled: args.enabled ?? true,
      quietHours: args.quietHours,
    });
  },
});

// Update an existing reminder
// Pass quietHours: null to remove quiet hours.
export const updateReminder = mutation({
  args: {
    reminderId: v.id("reminders"),
    time: v.string(),
    timezone: v.string(),
    enabled: v.boolean(),
    quietHours: v.optional(
      v.union(quietHoursValidator, v.null())
    ),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("User not authenticated");
    }

    validateTime(args.time);
    validateTimezone(args.timezone);

    if (args.quietHours !== null) {
      validateQuietHours(args.quietHours);
    }

    const reminder = await ctx.db.get(args.reminderId);

    if (!reminder || reminder.userId !== userId) {
      throw new Error("Reminder not found");
    }

    await ctx.db.patch(args.reminderId, {
      time: args.time,
      timezone: args.timezone,
      enabled: args.enabled,
      ...(args.quietHours !== undefined
        ? { quietHours: args.quietHours ?? undefined }
        : {}),
    });
  },
});

// Delete an existing reminder
export const deleteReminder = mutation({
  args: {
    reminderId: v.id("reminders"),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("User not authenticated");
    }

    const reminder = await ctx.db.get(args.reminderId);

    if (!reminder || reminder.userId !== userId) {
      throw new Error("Reminder not found");
    }

    await ctx.db.delete(args.reminderId);
  },
});

// Snooze a reminder until a specified time
export const snoozeReminder = mutation({
  args: {
    reminderId: v.id("reminders"),
    snoozedUntil: v.number(),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("User not authenticated");
    }

    const reminder = await ctx.db.get(args.reminderId);

    if (!reminder || reminder.userId !== userId) {
      throw new Error("Reminder not found");
    }

    if (args.snoozedUntil <= Date.now()) {
      throw new Error("Snooze time must be in the future");
    }

    await ctx.db.patch(args.reminderId, {
      snoozedUntil: args.snoozedUntil,
    });
  },
});
