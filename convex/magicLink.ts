import { mutation, query } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// Magic link functionality for Better-Auth integration
export const createMagicLink = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    const expiresAt = Date.now() + 15 * 60 * 1000; // 15 minutes

    await ctx.db.insert("magicLinks", {
      email: args.email,
      token,
      expiresAt,
      used: false,
    });

    return { token };
  },
});

export const verifyMagicLink = mutation({
  args: {
    token: v.string(),
  },
  handler: async (ctx, args) => {
    const magicLink = await ctx.db
      .query("magicLinks")
      .withIndex("by_token", (q) => q.eq("token", args.token))
      .unique();

    if (!magicLink) {
      throw new Error("Invalid magic link");
    }

    if (magicLink.used) {
      throw new Error("Magic link already used");
    }

    if (magicLink.expiresAt < Date.now()) {
      throw new Error("Magic link expired");
    }

    // Mark as used
    await ctx.db.patch(magicLink._id, { used: true });

    return { email: magicLink.email };
  },
});

export const createUserFromMagicLink = mutation({
  args: {
    email: v.string(),
  },
  handler: async (ctx, args) => {
    // Check if user already exists
    const existingUser = await ctx.db
      .query("users")
      .withIndex("email", (q) => q.eq("email", args.email))
      .unique();

    if (existingUser) {
      return existingUser._id;
    }

    // Create new user
    const userId = await ctx.db.insert("users", {
      email: args.email,
      name: args.email,
      emailVerificationTime: Date.now(),
    });
    
    // Create user profile
    await ctx.db.insert("userProfiles", {
      userId,
      isPro: false,
      lifetimeAccess: false,
      onboardingCompleted: false,
      reminderCount: 0,
      createdAt: Date.now(),
    });

    return userId;
  },
});
