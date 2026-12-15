
import { query, mutation } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import { v } from "convex/values";

// Get notification history for the logged-in user
export const getNotificationLogs = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      throw new Error("User not authenticated");
    }

    return await ctx.db
      .query("notificationLogs")
      .withIndex("by_userId", (q) => q.eq("userId", userId))
      .order("desc")
      .collect();
  },
});

// Create a notification history record
export const createNotificationLog = mutation({
  args: {
    reminderId: v.id("reminders"),
    scheduledAt: v.number(),
    status: v.union(
      v.literal("pending"),
      v.literal("sent"),
      v.literal("failed"),
      v.literal("snoozed")
    ),
    sentAt: v.optional(v.number()),
    error: v.optional(v.string()),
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

    return await ctx.db.insert("notificationLogs", {
      userId,
      reminderId: args.reminderId,
      scheduledAt: args.scheduledAt,
      status: args.status,
      sentAt: args.sentAt,
      error: args.error,
    });
  },
});

// Update a notification's delivery status
export const updateNotificationStatus = mutation({
  args: {
    logId: v.id("notificationLogs"),
    status: v.union(
      v.literal("pending"),
      v.literal("sent"),
      v.literal("failed"),
      v.literal("snoozed")
    ),
    sentAt: v.optional(v.number()),
    error: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      throw new Error("User not authenticated");
    }

    const log = await ctx.db.get(args.logId);

    if (!log || log.userId !== userId) {
      throw new Error("Notification log not found");
    }

    await ctx.db.patch(args.logId, {
      status: args.status,
      sentAt: args.sentAt,
      error: args.error,
    });
  },
});
