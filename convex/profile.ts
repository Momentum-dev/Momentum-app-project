import { v } from "convex/values";
import { mutation, query } from "./_generated/server";
import type { Id } from "./_generated/dataModel";

export const getProfile = query({
  args: { userId: v.id("users") },
  handler: async (ctx, args) => {
    const user = await ctx.db.get(args.userId);
    if (!user) return null;

    return {
      _id: user._id,
      name: user.name ?? "",
      email: user.email ?? "",
      phone: user.phone ?? "",
      bio: user.bio ?? "",
    };
  },
});

export const updateProfile = mutation({
  args: {
    userId: v.id("users"),
    name: v.string(),
    bio: v.optional(v.string()),
    phone: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const cleanName = args.name.trim();
    if (!cleanName) {
      throw new Error("Name cannot be empty.");
    }

    const patch: {
      name: string;
      bio: string;
      phone?: string;
    } = {
      name: cleanName,
      bio: (args.bio ?? "").trim(),
    };

    if (args.phone !== undefined) {
      patch.phone = args.phone.trim();
    }

    await ctx.db.patch(args.userId as Id<"users">, patch);

    return {
      updated: true,
      userId: args.userId,
    };
  },
});