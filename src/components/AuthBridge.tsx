import { useEffect } from "react";
import { useSession } from "../lib/auth-client";
import { useAuthActions } from "@convex-dev/auth/react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function AuthBridge() {
  const betterAuthSession = useSession();
  const { signIn } = useAuthActions();
  const createUserFromMagicLink = useMutation(api.magicLink.createUserFromMagicLink);

  useEffect(() => {
    // If user is signed in with Better-Auth but not Convex Auth, bridge them
    if (betterAuthSession.data?.user && betterAuthSession.data.user.email) {
      const bridgeAuth = async () => {
        try {
          // Create user in Convex if needed
          await createUserFromMagicLink({ email: betterAuthSession.data!.user.email });
          
          // Sign into Convex Auth
          await signIn("password", {
            email: betterAuthSession.data!.user.email,
            password: "better-auth-bridge",
            flow: "signUp"
          });
        } catch (error) {
          console.error("Auth bridge error:", error);
        }
      };

      bridgeAuth();
    }
  }, [betterAuthSession.data, signIn, createUserFromMagicLink]);

  return null; // This is a bridge component, no UI
}
