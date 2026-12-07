
import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";

// Get all check-ins for the logged-in user
export const getCheckins = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      throw new Error("User not authenticated");
    }

    return await ctx.db
      .query("checkins")
      .withIndex("by_userId_dateKey", (q) =>
        q.eq("userId", userId)
      )
      .collect();
  },
});

// Calculate the user's current streak
export const getCurrentStreak = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (userId === null) {
      throw new Error("User not authenticated");
    }

    const checkins = await ctx.db
      .query("checkins")
      .withIndex("by_userId_dateKey", (q) =>
        q.eq("userId", userId)
      )
      .collect();

    const completedDays = new Set(
      checkins
        .filter(
          (checkin) =>
            checkin.status === "completed" ||
            checkin.status === "late"
        )
        .map((checkin) => checkin.dateKey)
    );

    let streak = 0;

    const today = new Date().toISOString().slice(0, 10);
    const currentDate = new Date(`${today}T00:00:00.000Z`);

    while (
      completedDays.has(
        currentDate.toISOString().slice(0, 10)
      )
    ) {
      streak++;
      currentDate.setUTCDate(currentDate.getUTCDate() - 1);
    }

    return streak;
  },
});
