
import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  // MEMBER 1: Authentication and users
  // Keep this empty for Convex Auth compatibility.
 users: defineTable({
    name: v.optional(v.string()),
    email: v.optional(v.string()),
    phone: v.optional(v.string()),
    bio: v.optional(v.string()),
  }),
  // MEMBER 2: Habits
  habits: defineTable({
    userId: v.id("users"),
    title: v.string(),
    description: v.optional(v.string()),
    goal: v.object({
      target: v.number(),
      unit: v.string(),
    }),
    frequency: v.union(
      v.literal("daily"),
      v.literal("selectedDays")
    ),
    daysOfWeek: v.optional(v.array(v.number())),
    timezone: v.string(),
    isActive: v.boolean(),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_userId_isActive", ["userId", "isActive"]),

  // MEMBER 2: Daily check-ins
  checkins: defineTable({
    userId: v.id("users"),
    habitId: v.id("habits"),
    dateKey: v.string(),
    status: v.union(
      v.literal("completed"),
      v.literal("skipped"),
      v.literal("late")
    ),
    completedAt: v.optional(v.number()),
    note: v.optional(v.string()),
  })
    .index("by_userId_dateKey", ["userId", "dateKey"])
    .index("by_habitId_dateKey", ["habitId", "dateKey"]),

  // MEMBER 3: Reminders
  reminders: defineTable({
    userId: v.id("users"),
    habitId: v.id("habits"),
    time: v.string(),
    timezone: v.string(),
    enabled: v.boolean(),
    quietHours: v.optional(
      v.object({
        start: v.string(),
        end: v.string(),
      })
    ),
    snoozedUntil: v.optional(v.number()),
  })
    .index("by_userId", ["userId"])
    .index("by_habitId", ["habitId"]),

  // MEMBER 3: Notification history
  notificationLogs: defineTable({
    userId: v.id("users"),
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
  })
    .index("by_userId", ["userId"])
    .index("by_reminderId", ["reminderId"]),
// this is new schema
 // MEMBER 3: Expo push notification tokens
  pushTokens: defineTable({
    userId: v.id("users"),
    token: v.string(),
    platform: v.union(
      v.literal("ios"),
      v.literal("android")
    ),
    createdAt: v.number(),
    updatedAt: v.number(),
  })
    .index("by_userId", ["userId"])
    .index("by_token", ["token"]),
});