
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";

// Get all reminders belonging to the logged-in user
export const getReminders = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      throw new Error("User not authenticated");
    }

    return await ctx.db
      .query("reminders")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .collect();
  },
});

// Create a reminder for one of the user's habits
export const createReminder = mutation({
  args: {
    habitId: v.id("habits"),
    time: v.string(),
    timezone: v.string(),
    enabled: v.optional(v.boolean()),
    quietHours: v.optional(
      v.object({
        start: v.string(),
        end: v.string(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      throw new Error("User not authenticated");
    }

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
export const updateReminder = mutation({
  args: {
    reminderId: v.id("reminders"),
    time: v.string(),
    timezone: v.string(),
    enabled: v.boolean(),
    quietHours: v.optional(
      v.object({
        start: v.string(),
        end: v.string(),
      })
    ),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      throw new Error("User not authenticated");
    }

    const reminder = await ctx.db.get(args.reminderId);

    if (!reminder || reminder.userId !== userId) {
      throw new Error("Reminder not found");
    }

    const updates: {
      time: string;
      timezone: string;
      enabled: boolean;
      quietHours?: { start: string; end: string };
    } = {
      time: args.time,
      timezone: args.timezone,
      enabled: args.enabled,
    };

    if (args.quietHours !== undefined) {
      updates.quietHours = args.quietHours;
    }

    await ctx.db.patch(args.reminderId, updates);
  },
});

// Delete an existing reminder
export const deleteReminder = mutation({
  args: {
    reminderId: v.id("reminders"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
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

    if (userId === null) {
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
