import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

const applicationTables = {
  // Magic link tokens table
  magicLinks: defineTable({
    email: v.string(),
    token: v.string(),
    expiresAt: v.number(),
    used: v.boolean(),
  })
    .index("by_email", ["email"])
    .index("by_token", ["token"]),

  reminders: defineTable({
    userId: v.id("users"),
    title: v.string(),
    description: v.optional(v.string()),
    category: v.string(), // "hvac", "water", "sump", "septic", "ro"
    frequency: v.string(), // "monthly", "quarterly", "biannually", "annually", "custom"
    customFrequencyDays: v.optional(v.number()),
    nextDueDate: v.number(),
    lastCompletedDate: v.optional(v.number()),
    reminderModes: v.array(v.string()), // ["calendar", "email", "notification"]
    photos: v.optional(v.array(v.id("_storage"))),
    notes: v.optional(v.string()),
    isActive: v.boolean(),
    isTemplate: v.boolean(),
    createdAt: v.number(),
  })
    .index("by_user", ["userId"])
    .index("by_user_active", ["userId", "isActive"])
    .index("by_template", ["isTemplate"])
    .index("by_due_date", ["nextDueDate"]),

  userProfiles: defineTable({
    userId: v.id("users"),
    isPro: v.boolean(),
    stripeCustomerId: v.optional(v.string()),
    subscriptionId: v.optional(v.string()),
    subscriptionStatus: v.optional(v.string()),
    lifetimeAccess: v.boolean(),
    onboardingCompleted: v.boolean(),
    reminderCount: v.number(),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),

  homeTips: defineTable({
    tip: v.string(),
    source: v.string(), // "This Old House", "Home Depot", "Lowe's", "Menard's"
    category: v.string(),
    isActive: v.boolean(),
  }).index("by_active", ["isActive"]),

  userTipSessions: defineTable({
    userId: v.id("users"),
    sessionId: v.string(),
    shownTips: v.array(v.id("homeTips")),
    createdAt: v.number(),
  }).index("by_user_session", ["userId", "sessionId"]),
};

export default defineSchema({
  ...authTables,
  ...applicationTables,
});
