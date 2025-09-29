import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const seedReminderTemplates = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if templates already exist
    const existingTemplates = await ctx.db
      .query("reminders")
      .withIndex("by_template", (q) => q.eq("isTemplate", true))
      .collect();

    if (existingTemplates.length > 0) return "Templates already seeded";

    const templates = [
      {
        title: "HVAC Air Filter Change",
        description: "Replace your HVAC system's air filter to maintain air quality and system efficiency",
        category: "hvac",
        frequency: "monthly",
        nextDueDate: Date.now() + (30 * 24 * 60 * 60 * 1000), // 30 days from now
        reminderModes: ["notification", "email"],
        notes: "Check filter monthly, replace when dirty or every 1-3 months depending on usage",
      },
      {
        title: "Water Softener Salt Refill",
        description: "Check and refill your water softener salt to maintain water quality",
        category: "water",
        frequency: "monthly",
        nextDueDate: Date.now() + (30 * 24 * 60 * 60 * 1000),
        reminderModes: ["notification"],
        notes: "Add salt when level drops below water level in brine tank",
      },
      {
        title: "Sump Pump Inspection",
        description: "Test and inspect your sump pump to ensure proper operation",
        category: "sump",
        frequency: "quarterly",
        nextDueDate: Date.now() + (90 * 24 * 60 * 60 * 1000), // 90 days from now
        reminderModes: ["notification", "email"],
        notes: "Pour water into pit to test pump activation, check discharge pipe for clogs",
      },
      {
        title: "Septic Tank Cleanout",
        description: "Schedule professional septic tank pumping and inspection",
        category: "septic",
        frequency: "annually",
        nextDueDate: Date.now() + (365 * 24 * 60 * 60 * 1000), // 1 year from now
        reminderModes: ["email", "calendar"],
        notes: "Typical pumping interval is 3-5 years, but annual inspection is recommended",
      },
      {
        title: "RO Water Filter Replacement",
        description: "Replace reverse osmosis system filters to maintain water quality",
        category: "ro",
        frequency: "biannually",
        nextDueDate: Date.now() + (180 * 24 * 60 * 60 * 1000), // 6 months from now
        reminderModes: ["notification", "email"],
        notes: "Replace pre-filters every 6-12 months, RO membrane every 2-3 years",
      },
      {
        title: "Furnace Filter Change",
        description: "Replace furnace air filter for optimal heating efficiency",
        category: "hvac",
        frequency: "quarterly",
        nextDueDate: Date.now() + (90 * 24 * 60 * 60 * 1000),
        reminderModes: ["notification"],
        notes: "Check monthly during heavy use seasons, replace when dirty",
      },
      {
        title: "Water Heater Flush",
        description: "Flush water heater to remove sediment buildup",
        category: "water",
        frequency: "annually",
        nextDueDate: Date.now() + (365 * 24 * 60 * 60 * 1000),
        reminderModes: ["email", "calendar"],
        notes: "Annual flushing helps maintain efficiency and extend heater life",
      },
      {
        title: "Sump Pump Battery Check",
        description: "Test backup battery system for sump pump",
        category: "sump",
        frequency: "biannually",
        nextDueDate: Date.now() + (180 * 24 * 60 * 60 * 1000),
        reminderModes: ["notification"],
        notes: "Ensure battery backup is functional before storm seasons",
      },
      {
        title: "Well Water Testing",
        description: "Test well water quality for bacteria and contaminants",
        category: "water",
        frequency: "annually",
        nextDueDate: Date.now() + (365 * 24 * 60 * 60 * 1000),
        reminderModes: ["email", "calendar"],
        notes: "Annual testing recommended, more frequent if taste/odor changes",
      },
      {
        title: "Whole House Filter Change",
        description: "Replace whole house water filtration system filters",
        category: "water",
        frequency: "quarterly",
        nextDueDate: Date.now() + (90 * 24 * 60 * 60 * 1000),
        reminderModes: ["notification", "email"],
        notes: "Filter lifespan varies by water quality and usage",
      },
    ];

    // Insert all templates
    for (const template of templates) {
      await ctx.db.insert("reminders", {
        userId: "template" as any, // Templates don't belong to specific users
        title: template.title,
        description: template.description,
        category: template.category,
        frequency: template.frequency,
        nextDueDate: template.nextDueDate,
        reminderModes: template.reminderModes,
        notes: template.notes,
        isActive: true,
        isTemplate: true,
        createdAt: Date.now(),
      });
    }

    return `Seeded ${templates.length} reminder templates`;
  },
});
