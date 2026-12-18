
import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";
import { internalMutation } from "./_generated/server";

const crons = cronJobs();

// Process reminders every minute.
crons.interval(
  "process reminders every minute",
  { minutes: 1 },
  internal.crons.processReminders,
);

function getLocalTime(now: number, timezone: string) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date(now));

  const hour = parts.find((part) => part.type === "hour")?.value;
  const minute = parts.find((part) => part.type === "minute")?.value;

  if (!hour || !minute) {
    throw new Error("Could not determine local reminder time");
  }

  return `${hour}:${minute}`;
}

function isQuietTime(
  time: string,
  quietHours?: { start: string; end: string },
) {
  if (!quietHours) return false;

  const { start, end } = quietHours;

  if (start === end) return false;

  // Normal quiet hours, e.g. 22:00–23:00.
  if (start < end) {
    return time >= start && time < end;
  }

  // Overnight quiet hours, e.g. 22:00–07:00.
  return time >= start || time < end;
}

export const processReminders = internalMutation({
  args: {},

  handler: async (ctx) => {
    const reminders = await ctx.db
      .query("reminders")
      .collect();

    const now = Date.now();

    // Stable timestamp for the current minute.
    const minuteTimestamp = Math.floor(now / 60000) * 60000;

    let processed = 0;

    for (const reminder of reminders) {
      if (!reminder.enabled) continue;

      let localTime: string;

      try {
        localTime = getLocalTime(now, reminder.timezone);
      } catch {
        // Skip reminders with invalid timezones.
        continue;
      }

      const snoozeDue =
        reminder.snoozedUntil !== undefined &&
        reminder.snoozedUntil <= now;

      const reminderDue = reminder.time === localTime;

      if (!reminderDue && !snoozeDue) continue;

      if (isQuietTime(localTime, reminder.quietHours)) {
        continue;
      }

      const existingLog = await ctx.db
        .query("notificationLogs")
        .withIndex("by_reminderId", (q) =>
          q.eq("reminderId", reminder._id),
        )
        .filter((q) =>
          q.eq(q.field("scheduledAt"), minuteTimestamp),
        )
        .first();

      if (existingLog) continue;

      await ctx.db.insert("notificationLogs", {
        userId: reminder.userId,
        reminderId: reminder._id,
        scheduledAt: minuteTimestamp,
        status: "pending",
      });

      // Clear the snooze after successfully queuing its reminder.
      if (snoozeDue) {
        await ctx.db.patch(reminder._id, {
          snoozedUntil: undefined,
        });
      }

      processed++;
    }

    return { processed };
  },
});

export default crons;
