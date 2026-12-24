import { v } from "convex/values";
import {
  query,
  mutation,
  internalMutation,
} from "./_generated/server";

import { getAuthUserId } from "@convex-dev/auth/server";

// Create a user when someone registers.
export const createUserPassword = internalMutation({
  args: {
    method: v.object({
      name: v.literal("usernamePassword"),
      profile: v.object({}),
    }),
  },

  returns: v.id("users"),

  handler: async (ctx) => {
    return await ctx.db.insert("users", {});
  },
});

// Get the currently logged-in user.
export const currentUser = query({
  args: {},

  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) return null;

    return await ctx.db.get(userId);
  },
});

// Update the user's profile.
export const updateProfile = mutation({
  args: {
    name: v.string(),
    bio: v.optional(v.string()),
  },

  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);

    if (!userId) {
      throw new Error("Please log in first.");
    }

    await ctx.db.patch(userId, {
      name: args.name.trim(),
      bio: (args.bio ?? "").trim(),
    });

    return { ok: true };
  },
});