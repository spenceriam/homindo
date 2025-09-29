import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getUserReminders = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return [];

    return await ctx.db
      .query("reminders")
      .withIndex("by_user_active", (q) => q.eq("userId", userId).eq("isActive", true))
      .collect();
  },
});

export const getReminderTemplates = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("reminders")
      .withIndex("by_template", (q) => q.eq("isTemplate", true))
      .collect();
  },
});

export const createReminder = mutation({
  args: {
    title: v.string(),
    description: v.optional(v.string()),
    category: v.string(),
    frequency: v.string(),
    customFrequencyDays: v.optional(v.number()),
    nextDueDate: v.number(),
    reminderModes: v.array(v.string()),
    notes: v.optional(v.string()),
    isTemplate: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    // Check if user is pro or within free limit
    const profile = await ctx.db
      .query("userProfiles")
      .withIndex("by_user", (q) => q.eq("userId", userId))
      .unique();

    if (!profile?.isPro && !profile?.lifetimeAccess) {
      const userReminders = await ctx.db
        .query("reminders")
        .withIndex("by_user_active", (q) => q.eq("userId", userId).eq("isActive", true))
        .collect();
      
      if (userReminders.length >= 5) {
        throw new Error("Free users are limited to 5 reminders. Upgrade to Pro for unlimited reminders.");
      }
    }

    return await ctx.db.insert("reminders", {
      userId,
      title: args.title,
      description: args.description,
      category: args.category,
      frequency: args.frequency,
      customFrequencyDays: args.customFrequencyDays,
      nextDueDate: args.nextDueDate,
      reminderModes: args.reminderModes,
      notes: args.notes,
      isActive: true,
      isTemplate: args.isTemplate ?? false,
      createdAt: Date.now(),
    });
  },
});

export const updateReminder = mutation({
  args: {
    id: v.id("reminders"),
    title: v.optional(v.string()),
    description: v.optional(v.string()),
    frequency: v.optional(v.string()),
    customFrequencyDays: v.optional(v.number()),
    nextDueDate: v.optional(v.number()),
    reminderModes: v.optional(v.array(v.string())),
    notes: v.optional(v.string()),
    isActive: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const reminder = await ctx.db.get(args.id);
    if (!reminder || reminder.userId !== userId) {
      throw new Error("Reminder not found or access denied");
    }

    const updates: any = {};
    if (args.title !== undefined) updates.title = args.title;
    if (args.description !== undefined) updates.description = args.description;
    if (args.frequency !== undefined) updates.frequency = args.frequency;
    if (args.customFrequencyDays !== undefined) updates.customFrequencyDays = args.customFrequencyDays;
    if (args.nextDueDate !== undefined) updates.nextDueDate = args.nextDueDate;
    if (args.reminderModes !== undefined) updates.reminderModes = args.reminderModes;
    if (args.notes !== undefined) updates.notes = args.notes;
    if (args.isActive !== undefined) updates.isActive = args.isActive;

    return await ctx.db.patch(args.id, updates);
  },
});

export const completeReminder = mutation({
  args: {
    id: v.id("reminders"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const reminder = await ctx.db.get(args.id);
    if (!reminder || reminder.userId !== userId) {
      throw new Error("Reminder not found or access denied");
    }

    // Calculate next due date based on frequency
    let nextDueDate = Date.now();
    const now = new Date();
    
    switch (reminder.frequency) {
      case "monthly":
        nextDueDate = new Date(now.setMonth(now.getMonth() + 1)).getTime();
        break;
      case "quarterly":
        nextDueDate = new Date(now.setMonth(now.getMonth() + 3)).getTime();
        break;
      case "biannually":
        nextDueDate = new Date(now.setMonth(now.getMonth() + 6)).getTime();
        break;
      case "annually":
        nextDueDate = new Date(now.setFullYear(now.getFullYear() + 1)).getTime();
        break;
      case "custom":
        if (reminder.customFrequencyDays) {
          nextDueDate = new Date(now.getTime() + (reminder.customFrequencyDays * 24 * 60 * 60 * 1000)).getTime();
        }
        break;
    }

    return await ctx.db.patch(args.id, {
      lastCompletedDate: Date.now(),
      nextDueDate,
    });
  },
});

export const deleteReminder = mutation({
  args: {
    id: v.id("reminders"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const reminder = await ctx.db.get(args.id);
    if (!reminder || reminder.userId !== userId) {
      throw new Error("Reminder not found or access denied");
    }

    return await ctx.db.delete(args.id);
  },
});
