import { useState } from "react";
import { toast } from "sonner";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export function MagicLinkForm() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  const [flow, setFlow] = useState<"signIn" | "signUp">("signIn");
  const createMagicLink = useMutation(api.magicLink.createMagicLink);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    
    try {
      const result = await createMagicLink({ email });
      const magicLinkUrl = `${window.location.origin}?token=${result.token}`;
      
      // In production, you would send this via email service
      // For now, we'll log it to console and show in UI
      console.log(`Magic Link for ${email}: ${magicLinkUrl}`);
      
      setEmailSent(true);
      toast.success("Magic link created! Check console for the link.");
    } catch (error) {
      toast.error("Failed to create magic link. Please try again.");
      console.error("Magic link error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  if (emailSent) {
    return (
      <div className="text-center space-y-4">
        <div className="text-4xl mb-4">📧</div>
        <h3 className="text-lg font-semibold text-gray-900">Check your email</h3>
        <p className="text-sm text-gray-600">
          We've sent a magic link to <strong>{email}</strong>
        </p>
        <p className="text-xs text-gray-500">
          Click the link in your email to {flow === "signIn" ? "sign in" : "complete registration"} instantly
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-xs text-blue-700">
          <strong>Development Mode:</strong> Check your browser console for the magic link URL
        </div>
        <button
          onClick={() => {
            setEmailSent(false);
            setEmail("");
          }}
          className="text-primary hover:text-primary-hover text-sm font-medium"
        >
          Try a different email
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="email" className="sr-only">
          Email address
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email address"
          className="auth-input-field"
          required
          disabled={isLoading}
        />
      </div>
      <button
        type="submit"
        disabled={isLoading || !email}
        className="auth-button"
      >
        {isLoading ? (
          <div className="flex items-center justify-center gap-2">
            <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            Sending magic link...
          </div>
        ) : (
          flow === "signIn" ? "Send magic link" : "Send registration link"
        )}
      </button>
      
      <div className="text-center text-sm text-secondary">
        <span>
          {flow === "signIn"
            ? "Don't have an account? "
            : "Already have an account? "}
        </span>
        <button
          type="button"
          className="text-primary hover:text-primary-hover hover:underline font-medium cursor-pointer"
          onClick={() => setFlow(flow === "signIn" ? "signUp" : "signIn")}
        >
          {flow === "signIn" ? "Sign up instead" : "Sign in instead"}
        </button>
      </div>
    </form>
  );
}
