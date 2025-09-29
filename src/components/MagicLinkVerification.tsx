import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useMutation } from "convex/react";
import { useAuthActions } from "@convex-dev/auth/react";
import { api } from "../../convex/_generated/api";

export function MagicLinkVerification() {
  const [isVerifying, setIsVerifying] = useState(false);
  const verifyMagicLink = useMutation(api.magicLink.verifyMagicLink);
  const createUserFromMagicLink = useMutation(api.magicLink.createUserFromMagicLink);
  const { signIn } = useAuthActions();

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const token = urlParams.get('token');
    
    if (token && !isVerifying) {
      setIsVerifying(true);
      
      const handleVerification = async () => {
        try {
          const result = await verifyMagicLink({ token });
          await createUserFromMagicLink({ email: result.email });
          await signIn("password", { 
            email: result.email, 
            password: "temp-password",
            flow: "signUp"
          });
          toast.success("Successfully signed in!");
          window.history.replaceState({}, document.title, window.location.pathname);
        } catch (error: any) {
          toast.error(error.message || "Magic link verification failed.");
        } finally {
          setIsVerifying(false);
        }
      };
      
      handleVerification();
    }
  }, [verifyMagicLink, createUserFromMagicLink, signIn, isVerifying]);

  if (isVerifying) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6 text-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-gray-700">Verifying your magic link...</p>
        </div>
      </div>
    );
  }

  return null;
}
