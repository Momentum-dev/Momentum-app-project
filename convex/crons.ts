
import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";
import { internalMutation } from "./_generated/server";

const crons = cronJobs();

// Check reminders every minute
crons.interval(
  "process reminders every minute",
  { minutes: 1 },
  internal.crons.processReminders,
);

// Find enabled reminders that are due
export const processReminders = internalMutation({
  args: {},
  handler: async (ctx) => {
    const reminders = await ctx.db
      .query("reminders")
      .collect();

    const now = Date.now();
    const currentTime = new Date(now);
    const currentHour = String(currentTime.getHours()).padStart(2, "0");
    const currentMinute = String(currentTime.getMinutes()).padStart(2, "0");
    const time = `${currentHour}:${currentMinute}`;

    let processed = 0;

    for (const reminder of reminders) {
      if (!reminder.enabled || reminder.time !== time) {
        continue;
      }

      if (
        reminder.snoozedUntil !== undefined &&
        reminder.snoozedUntil > now
      ) {
        continue;
      }

      const existingLog = await ctx.db
        .query("notificationLogs")
        .withIndex("by_reminderId", (q) =>
          q.eq("reminderId", reminder._id)
        )
        .filter((q) => q.eq(q.field("scheduledAt"), now))
        .first();

      if (existingLog) {
        continue;
      }

      await ctx.db.insert("notificationLogs", {
        userId: reminder.userId,
        reminderId: reminder._id,
        scheduledAt: now,
        status: "pending",
      });

      processed++;
    }

    return { processed };
  },
});

export default crons;
