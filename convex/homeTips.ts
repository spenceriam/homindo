import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

export const getRandomTip = query({
  args: {
    sessionId: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;

    // Get user's current session
    const userSession = await ctx.db
      .query("userTipSessions")
      .withIndex("by_user_session", (q) => q.eq("userId", userId).eq("sessionId", args.sessionId))
      .unique();

    // Get all active tips
    const allTips = await ctx.db
      .query("homeTips")
      .withIndex("by_active", (q) => q.eq("isActive", true))
      .collect();

    if (allTips.length === 0) return null;

    // If no session exists, return a random tip
    if (!userSession) {
      return allTips[Math.floor(Math.random() * allTips.length)];
    }

    // Filter out already shown tips
    const availableTips = allTips.filter(tip => 
      !userSession.shownTips.includes(tip._id)
    );

    // If all tips have been shown, return a random tip from all tips
    if (availableTips.length === 0) {
      return allTips[Math.floor(Math.random() * allTips.length)];
    }

    // Return random tip from available ones
    return availableTips[Math.floor(Math.random() * availableTips.length)];
  },
});

export const createTipSession = mutation({
  args: {
    sessionId: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    // Check if session already exists
    const existingSession = await ctx.db
      .query("userTipSessions")
      .withIndex("by_user_session", (q) => q.eq("userId", userId).eq("sessionId", args.sessionId))
      .unique();

    if (existingSession) return existingSession._id;

    // Create new session
    return await ctx.db.insert("userTipSessions", {
      userId,
      sessionId: args.sessionId,
      shownTips: [],
      createdAt: Date.now(),
    });
  },
});

export const markTipAsShown = mutation({
  args: {
    sessionId: v.string(),
    tipId: v.id("homeTips"),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const userSession = await ctx.db
      .query("userTipSessions")
      .withIndex("by_user_session", (q) => q.eq("userId", userId).eq("sessionId", args.sessionId))
      .unique();

    if (!userSession) {
      // Create session if it doesn't exist
      await ctx.db.insert("userTipSessions", {
        userId,
        sessionId: args.sessionId,
        shownTips: [args.tipId],
        createdAt: Date.now(),
      });
    } else {
      // Update existing session
      if (!userSession.shownTips.includes(args.tipId)) {
        await ctx.db.patch(userSession._id, {
          shownTips: [...userSession.shownTips, args.tipId],
        });
      }
    }
  },
});

export const resetTipSession = mutation({
  args: {
    sessionId: v.string(),
  },
  handler: async (ctx, args) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) throw new Error("Not authenticated");

    const userSession = await ctx.db
      .query("userTipSessions")
      .withIndex("by_user_session", (q) => q.eq("userId", userId).eq("sessionId", args.sessionId))
      .unique();

    if (userSession) {
      await ctx.db.patch(userSession._id, {
        shownTips: [],
      });
    }
  },
});

export const seedHomeTips = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if tips already exist
    const existingTips = await ctx.db
      .query("homeTips")
      .collect();

    if (existingTips.length > 0) return "Tips already seeded";

    const tips = [
      // HVAC Tips
      { tip: "Change your HVAC air filter every 1-3 months, or more frequently if you have pets or allergies.", source: "This Old House", category: "HVAC" },
      { tip: "Clean your air conditioning condenser coils annually to maintain efficiency and prevent breakdowns.", source: "Home Depot", category: "HVAC" },
      { tip: "Schedule professional HVAC maintenance twice a year - once before heating season and once before cooling season.", source: "Lowe's", category: "HVAC" },
      { tip: "Check and clean your dryer vent annually to prevent fire hazards and improve efficiency.", source: "Menard's", category: "HVAC" },
      { tip: "Seal air leaks around windows and doors with weatherstripping to reduce energy costs.", source: "This Old House", category: "HVAC" },
      
      // Water System Tips
      { tip: "Test your water softener salt levels monthly and refill when the salt level drops below the water level.", source: "Home Depot", category: "Water" },
      { tip: "Flush your water heater annually to remove sediment buildup and maintain efficiency.", source: "Lowe's", category: "Water" },
      { tip: "Replace your reverse osmosis filters according to manufacturer recommendations, typically every 6-12 months.", source: "Menard's", category: "Water" },
      { tip: "Check for water leaks under sinks and around toilets monthly to prevent water damage.", source: "This Old House", category: "Water" },
      { tip: "Clean your faucet aerators and showerheads quarterly to maintain good water flow.", source: "Home Depot", category: "Water" },
      
      // Sump Pump Tips
      { tip: "Test your sump pump before heavy rain seasons by pouring water into the pit until the pump activates.", source: "Lowe's", category: "Sump Pump" },
      { tip: "Clean debris from your sump pump pit and check the discharge pipe for clogs twice a year.", source: "Menard's", category: "Sump Pump" },
      { tip: "Consider installing a battery backup for your sump pump to ensure operation during power outages.", source: "This Old House", category: "Sump Pump" },
      { tip: "Check your sump pump's float switch regularly to ensure it moves freely and isn't stuck.", source: "Home Depot", category: "Sump Pump" },
      
      // Septic System Tips
      { tip: "Have your septic tank pumped every 3-5 years, depending on household size and usage.", source: "Lowe's", category: "Septic" },
      { tip: "Avoid flushing non-biodegradable items like wipes, feminine products, or cat litter down the toilet.", source: "Menard's", category: "Septic" },
      { tip: "Use septic-safe toilet paper and cleaning products to maintain healthy bacteria in your system.", source: "This Old House", category: "Septic" },
      { tip: "Keep detailed records of septic maintenance, including pumping dates and any repairs.", source: "Home Depot", category: "Septic" },
      
      // General Home Maintenance
      { tip: "Clean your gutters twice a year - in spring and fall - to prevent water damage and ice dams.", source: "This Old House", category: "General" },
      { tip: "Test smoke and carbon monoxide detectors monthly and replace batteries annually.", source: "Home Depot", category: "Safety" },
      { tip: "Caulk around bathtubs, showers, and sinks annually to prevent water damage.", source: "Lowe's", category: "General" },
      { tip: "Trim tree branches that hang over your roof to prevent damage during storms.", source: "Menard's", category: "Exterior" },
      { tip: "Check and clean your range hood filter monthly to maintain proper ventilation.", source: "This Old House", category: "Kitchen" },
      { tip: "Inspect your roof for missing or damaged shingles after severe weather.", source: "Home Depot", category: "Exterior" },
      { tip: "Clean your garbage disposal by grinding ice cubes and citrus peels monthly.", source: "Lowe's", category: "Kitchen" },
      { tip: "Check caulking around windows and doors annually and re-caulk as needed.", source: "Menard's", category: "General" },
      { tip: "Clean your dishwasher filter monthly to prevent odors and maintain cleaning performance.", source: "This Old House", category: "Kitchen" },
      { tip: "Inspect and clean your washing machine hoses annually to prevent leaks and flooding.", source: "Home Depot", category: "Laundry" },
      
      // Seasonal Tips
      { tip: "Winterize outdoor faucets and sprinkler systems before the first freeze to prevent pipe damage.", source: "Lowe's", category: "Seasonal" },
      { tip: "Clean and store patio furniture properly during winter months to extend its lifespan.", source: "Menard's", category: "Seasonal" },
      { tip: "Check your home's insulation levels in the attic and add more if needed to improve energy efficiency.", source: "This Old House", category: "Seasonal" },
      { tip: "Service your lawn mower and outdoor power equipment before each season.", source: "Home Depot", category: "Seasonal" },
      { tip: "Clean and inspect your fireplace and chimney annually before using it.", source: "Lowe's", category: "Seasonal" },
      
      // Energy Efficiency
      { tip: "Replace incandescent bulbs with LED bulbs to reduce energy consumption and heat generation.", source: "Menard's", category: "Energy" },
      { tip: "Install a programmable thermostat to automatically adjust temperature settings and save energy.", source: "This Old House", category: "Energy" },
      { tip: "Add insulation to your water heater and hot water pipes to reduce heat loss.", source: "Home Depot", category: "Energy" },
      { tip: "Use ceiling fans to circulate air and reduce reliance on air conditioning.", source: "Lowe's", category: "Energy" },
      
      // Safety & Security
      { tip: "Test your home security system monthly and replace backup batteries as needed.", source: "Menard's", category: "Security" },
      { tip: "Keep a fire extinguisher in your kitchen and check the pressure gauge annually.", source: "This Old House", category: "Safety" },
      { tip: "Install motion-sensor lights around your home's exterior for security and convenience.", source: "Home Depot", category: "Security" },
      { tip: "Check that all windows and doors lock properly and repair any issues immediately.", source: "Lowe's", category: "Security" },
      
      // Appliance Maintenance
      { tip: "Clean your refrigerator coils every six months to improve efficiency and extend appliance life.", source: "Menard's", category: "Appliances" },
      { tip: "Replace your oven's air filter if it has one, typically every 6 months.", source: "This Old House", category: "Appliances" },
      { tip: "Clean lint from your dryer's exhaust vent annually to prevent fire hazards.", source: "Home Depot", category: "Appliances" },
      { tip: "Descale your coffee maker monthly with vinegar to remove mineral buildup.", source: "Lowe's", category: "Appliances" },
      
      // Plumbing
      { tip: "Know where your main water shutoff valve is located and test it annually.", source: "Menard's", category: "Plumbing" },
      { tip: "Pour a gallon of water down floor drains monthly to keep the trap seal from drying out.", source: "This Old House", category: "Plumbing" },
      { tip: "Check toilet bolts and tighten if loose to prevent leaks and damage.", source: "Home Depot", category: "Plumbing" },
      { tip: "Replace toilet flappers every few years or when they become warped or cracked.", source: "Lowe's", category: "Plumbing" },
      
      // Electrical
      { tip: "Test GFCI outlets monthly by pressing the test and reset buttons.", source: "Menard's", category: "Electrical" },
      { tip: "Check extension cords for damage and replace any with frayed or exposed wires.", source: "This Old House", category: "Electrical" },
      { tip: "Avoid overloading electrical outlets and use power strips with surge protection.", source: "Home Depot", category: "Electrical" },
      { tip: "Have your electrical panel inspected by a professional every 10 years.", source: "Lowe's", category: "Electrical" },
      
      // Exterior Maintenance
      { tip: "Power wash your home's exterior annually to remove dirt, mildew, and stains.", source: "Menard's", category: "Exterior" },
      { tip: "Inspect and repair deck railings and stairs annually for safety.", source: "This Old House", category: "Exterior" },
      { tip: "Clean and seal your deck or patio every 2-3 years to protect the wood.", source: "Home Depot", category: "Exterior" },
      { tip: "Check your home's foundation for cracks and seal small ones with appropriate caulk.", source: "Lowe's", category: "Exterior" },
      
      // Indoor Air Quality
      { tip: "Open windows regularly to improve indoor air circulation and reduce humidity.", source: "Menard's", category: "Air Quality" },
      { tip: "Use exhaust fans in bathrooms and kitchens to remove moisture and odors.", source: "This Old House", category: "Air Quality" },
      { tip: "Consider adding houseplants to naturally improve indoor air quality.", source: "Home Depot", category: "Air Quality" },
      { tip: "Clean air vents and registers monthly to maintain good airflow.", source: "Lowe's", category: "Air Quality" },
      
      // Pest Control
      { tip: "Seal cracks and gaps around your home's exterior to prevent pest entry.", source: "Menard's", category: "Pest Control" },
      { tip: "Keep your home clean and store food in sealed containers to deter pests.", source: "This Old House", category: "Pest Control" },
      { tip: "Trim vegetation away from your home's foundation to reduce pest habitats.", source: "Home Depot", category: "Pest Control" },
      { tip: "Check for signs of termites or other wood-destroying insects annually.", source: "Lowe's", category: "Pest Control" },
      
      // Water Conservation
      { tip: "Fix leaky faucets promptly - a single drip can waste over 3,000 gallons per year.", source: "Menard's", category: "Water Conservation" },
      { tip: "Install low-flow showerheads and faucet aerators to reduce water usage.", source: "This Old House", category: "Water Conservation" },
      { tip: "Collect rainwater in barrels for watering plants and gardens.", source: "Home Depot", category: "Water Conservation" },
      { tip: "Run dishwashers and washing machines only with full loads to maximize efficiency.", source: "Lowe's", category: "Water Conservation" },
      
      // Garage & Storage
      { tip: "Lubricate garage door hinges, rollers, and tracks every six months.", source: "Menard's", category: "Garage" },
      { tip: "Test your garage door's auto-reverse safety feature monthly.", source: "This Old House", category: "Garage" },
      { tip: "Organize your garage with proper storage solutions to prevent clutter and hazards.", source: "Home Depot", category: "Garage" },
      { tip: "Check garage door weather stripping annually and replace if damaged.", source: "Lowe's", category: "Garage" },
      
      // Landscaping
      { tip: "Mulch around trees and plants to retain moisture and suppress weeds.", source: "Menard's", category: "Landscaping" },
      { tip: "Prune dead or diseased branches from trees and shrubs to promote healthy growth.", source: "This Old House", category: "Landscaping" },
      { tip: "Water your lawn deeply but less frequently to encourage deep root growth.", source: "Home Depot", category: "Landscaping" },
      { tip: "Apply pre-emergent herbicide in early spring to prevent crabgrass and weeds.", source: "Lowe's", category: "Landscaping" },
      
      // Emergency Preparedness
      { tip: "Keep a basic emergency kit with flashlights, batteries, and first aid supplies.", source: "Menard's", category: "Emergency" },
      { tip: "Know how to shut off your home's gas, water, and electricity in case of emergency.", source: "This Old House", category: "Emergency" },
      { tip: "Keep important documents in a waterproof, fireproof safe or safety deposit box.", source: "Home Depot", category: "Emergency" },
      { tip: "Create and practice a family emergency evacuation plan.", source: "Lowe's", category: "Emergency" },
      
      // Technology & Smart Home
      { tip: "Update your smart home devices' firmware regularly for security and performance.", source: "Menard's", category: "Technology" },
      { tip: "Use smart thermostats and timers to optimize energy usage throughout your home.", source: "This Old House", category: "Technology" },
      { tip: "Install smart smoke detectors that can alert you remotely of potential issues.", source: "Home Depot", category: "Technology" },
      { tip: "Consider smart water leak detectors near appliances and in basements.", source: "Lowe's", category: "Technology" },
      
      // Maintenance Records
      { tip: "Keep detailed records of all home maintenance and repairs for warranty and resale purposes.", source: "Menard's", category: "Records" },
      { tip: "Take photos of completed projects and repairs for future reference.", source: "This Old House", category: "Records" },
      { tip: "Create a home maintenance calendar to track recurring tasks and schedules.", source: "Home Depot", category: "Records" },
      { tip: "Save receipts and warranties for all home improvement purchases and repairs.", source: "Lowe's", category: "Records" },
    ];

    // Insert all tips
    for (const tip of tips) {
      await ctx.db.insert("homeTips", {
        tip: tip.tip,
        source: tip.source,
        category: tip.category,
        isActive: true,
      });
    }

    return `Seeded ${tips.length} home tips`;
  },
});
