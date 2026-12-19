
import { query } from "./_generated/server";
import { getAuthUserId } from "@convex-dev/auth/server";
import type { Doc } from "./_generated/dataModel";

// Get all check-ins belonging to the authenticated user.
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

// Get unique completed days, including late check-ins.
function getCompletedDays(checkins: Doc<"checkins">[]) {
  return Array.from(
    new Set(
      checkins
        .filter(
          (checkin) =>
            checkin.status === "completed" ||
            checkin.status === "late"
        )
        .map((checkin) => checkin.dateKey)
    )
  ).sort();
}

// Calculate the current consecutive streak.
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

    const completedDays = new Set(getCompletedDays(checkins));

    const today = new Date().toISOString().slice(0, 10);
    const yesterdayDate = new Date(`${today}T00:00:00.000Z`);
    yesterdayDate.setUTCDate(yesterdayDate.getUTCDate() - 1);
    const yesterday = yesterdayDate.toISOString().slice(0, 10);

    let currentDate = completedDays.has(today)
      ? today
      : yesterday;

    let streak = 0;

    while (completedDays.has(currentDate)) {
      streak++;

      const previousDate = new Date(`${currentDate}T00:00:00.000Z`);
      previousDate.setUTCDate(previousDate.getUTCDate() - 1);
      currentDate = previousDate.toISOString().slice(0, 10);
    }

    return streak;
  },
});

// Calculate the user's best consecutive streak.
export const getBestStreak = query({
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

    const completedDays = getCompletedDays(checkins);

    let bestStreak = 0;
    let currentStreak = 0;
    let previousDate: Date | null = null;

    for (const dateKey of completedDays) {
      const currentDate = new Date(`${dateKey}T00:00:00.000Z`);

      if (previousDate === null) {
        currentStreak = 1;
      } else {
        const difference =
          (currentDate.getTime() - previousDate.getTime()) /
          86400000;

        currentStreak =
          difference === 1 ? currentStreak + 1 : 1;
      }

      bestStreak = Math.max(bestStreak, currentStreak);
      previousDate = currentDate;
    }

    return bestStreak;
  },
});
