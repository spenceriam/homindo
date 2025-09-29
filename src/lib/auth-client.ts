import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  baseURL: window.location.origin,
});

export const {
  signIn,
  signUp,
  signOut,
  useSession,
} = authClient;

// Proper Google sign in implementation
export const signInSocial = async (provider: string) => {
  if (provider === "google") {
    // Redirect to Google OAuth
    window.location.href = `/api/auth/signin/google`;
  } else {
    throw new Error(`Provider ${provider} not supported`);
  }
};
