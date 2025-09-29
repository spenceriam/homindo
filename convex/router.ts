import { httpRouter } from "convex/server";
import { httpAction } from "./_generated/server";

const http = httpRouter();

// Better-Auth integration routes
http.route({
  path: "/api/auth/*",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    // Import auth dynamically to avoid circular dependencies
    const { auth } = await import("../src/lib/auth.js");
    return auth.handler(request);
  }),
});

http.route({
  path: "/api/auth/*",
  method: "POST", 
  handler: httpAction(async (ctx, request) => {
    // Import auth dynamically to avoid circular dependencies
    const { auth } = await import("../src/lib/auth.js");
    return auth.handler(request);
  }),
});

// Magic link specific routes
http.route({
  path: "/api/auth/magic-link/send",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const { auth } = await import("../src/lib/auth.js");
    return auth.handler(request);
  }),
});

http.route({
  path: "/api/auth/magic-link/verify",
  method: "POST",
  handler: httpAction(async (ctx, request) => {
    const { auth } = await import("../src/lib/auth.js");
    return auth.handler(request);
  }),
});

// Google OAuth routes
http.route({
  path: "/api/auth/signin/google",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    const { auth } = await import("../src/lib/auth.js");
    return auth.handler(request);
  }),
});

http.route({
  path: "/api/auth/callback/google",
  method: "GET",
  handler: httpAction(async (ctx, request) => {
    const { auth } = await import("../src/lib/auth.js");
    return auth.handler(request);
  }),
});

export default http;
