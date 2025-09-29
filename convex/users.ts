import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getUserProfile = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    return profile;
  },
});

export const createUserProfile = mutation({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    // Check if profile already exists
    const existingProfile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (existingProfile) return existingProfile._id;

    // Create default profile for new user
    return await ctx.db.insert("userProfiles", {
      userId,
      isPro: false,
      lifetimeAccess: false,
      onboardingCompleted: false,
      reminderCount: 0,
      createdAt: Date.now(),
    });
  },
});

export const completeOnboarding = mutation({
  args: {
    selectedTemplates: v.array(v.id("reminders")),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!profile) throw new Error("Profile not found");

    // Create reminders from selected templates
    for (const templateId of args.selectedTemplates) {
      const template = await ctx.db.get(templateId);
      if (template && template.isTemplate) {
        await ctx.db.insert("reminders", {
          userId,
          title: template.title,
          description: template.description,
          category: template.category,
          frequency: template.frequency,
          customFrequencyDays: template.customFrequencyDays,
          nextDueDate: template.nextDueDate,
          reminderModes: template.reminderModes,
          notes: template.notes,
          isActive: true,
          isTemplate: false,
          createdAt: Date.now(),
        });
      }
    }

    // Mark onboarding as completed
    await ctx.db.patch(profile._id, {
      onboardingCompleted: true,
      reminderCount: args.selectedTemplates.length,
    });

    return true;
  },
});

export const updateSubscription = mutation({
  args: {
    isPro: v.boolean(),
    stripeCustomerId: v.optional(v.string()),
    subscriptionId: v.optional(v.string()),
    subscriptionStatus: v.optional(v.string()),
    lifetimeAccess: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!profile) throw new Error("Profile not found");

    const updates: any = {
      isPro: args.isPro,
    };

    if (args.stripeCustomerId !== undefined) updates.stripeCustomerId = args.stripeCustomerId;
    if (args.subscriptionId !== undefined) updates.subscriptionId = args.subscriptionId;
    if (args.subscriptionStatus !== undefined) updates.subscriptionStatus = args.subscriptionStatus;
    if (args.lifetimeAccess !== undefined) updates.lifetimeAccess = args.lifetimeAccess;

    return await ctx.db.patch(profile._id, updates);
  },
});
