import { getAuthUserId } from "@convex-dev/auth/server";
import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Get check-ins for a specific date
export const getDailyCheckins = query({
  args: {
    dateKey: v.string(),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("Not authenticated");
    }

    return await ctx.db
      .query("checkins")
      .withIndex("by_userId_dateKey", (q) =>
        q.eq("userId", userId).eq("dateKey", args.dateKey)
      )
      .collect();
  },
});

// Get check-in history for one habit
export const getCheckInHistory = query({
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

    return await ctx.db
      .query("checkins")
      .withIndex("by_habitId_dateKey", (q) =>
        q.eq("habitId", args.habitId)
      )
      .order("desc")
      .collect();
  },
});

// Create or update a check-in
export const saveCheckIn = mutation({
  args: {
    habitId: v.id("habits"),
    dateKey: v.string(),
    status: v.union(
      v.literal("completed"),
      v.literal("skipped"),
      v.literal("late")
    ),
    note: v.optional(v.string()),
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

    const existingCheckin = await ctx.db
      .query("checkins")
      .withIndex("by_habitId_dateKey", (q) =>
        q.eq("habitId", args.habitId).eq("dateKey", args.dateKey)
      )
      .first();

    const now = Date.now();

    const checkinData = {
      userId,
      habitId: args.habitId,
      dateKey: args.dateKey,
      status: args.status,
      completedAt:
        args.status === "completed" || args.status === "late"
          ? now
          : undefined,
      note: args.note?.trim() || undefined,
    };

    if (existingCheckin) {
      await ctx.db.patch(existingCheckin._id, checkinData);
      return existingCheckin._id;
    }

    return await ctx.db.insert("checkins", checkinData);
  },
});