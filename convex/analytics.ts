import {query} from"./_generated/server";
import {getAuthUserId} from "@convex-dev/auth/server";

// Get analytics for the last 7 days
export const getWeeklyAnalytics = query({
    args:{},
    handler:async (ctx) =>{
        const userId = await getAuthUserId(ctx);
        if(userId=== null){
            throw new Error("user not authenticated");

        }
      const checkins = await ctx.db
    .query("checkins")
.withIndex("by_userId_dateKey", (q) =>
  q.eq("userId", userId)
)
    .collect();

    const today =new Date();
    const startDate = new Date(today);
    startDate.setDate(today.getDate() -6);

const startKey = startDate.toISOString().slice(0, 10);
const endKey = today.toISOString().slice(0, 10);


const weeklyCheckins = checkins.filter(
  (checkin) =>
    checkin.dateKey >= startKey &&
    checkin.dateKey <= endKey
);

const completed = weeklyCheckins.filter(
  (checkin) =>
    checkin.status === "completed" ||
    checkin.status === "late"
);

const skipped = weeklyCheckins.filter(
  (checkin) => checkin.status === "skipped"
);

const successRate =
  weeklyCheckins.length === 0
    ? 0
    : Math.round(
        (completed.length / weeklyCheckins.length) * 100
      );


    const timeCounts = {
      morning: 0,
      afternoon: 0,
      evening: 0,
    };
completed.forEach((checkin) => {
  if (checkin.completedAt === undefined) return;

  const hour = new Date(checkin.completedAt).getHours();

  if (hour >= 5 && hour < 12) {
    timeCounts.morning++;
  } else if (hour >= 12 && hour < 17) {
    timeCounts.afternoon++;
  } else {
    timeCounts.evening++;
  }
});
const bestTime = Object.entries(timeCounts).reduce(
  (best, current) =>
    current[1] > best[1] ? current : best
);

return {
  totalCheckins: weeklyCheckins.length,
  completedCheckins: completed.length,
  skippedCheckins: skipped.length,
  successRate,
  bestTime:
    completed.length === 0 || bestTime[1] === 0
      ? "No data yet"
      : bestTime[0],
  timeCounts,
};
  },
});