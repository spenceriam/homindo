import { useState } from "react";
import { MagicLinkForm } from "./MagicLinkForm";
import { SignInForm } from "../SignInForm";
import { GoogleSignInButton } from "./GoogleSignInButton";

export function AuthForm() {
  const [authMethod, setAuthMethod] = useState<"magic" | "password">("magic");

  return (
    <div className="space-y-6">
      <GoogleSignInButton />
      
      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-300" />
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-2 bg-white text-gray-500">or</span>
        </div>
      </div>

      {/* Auth Method Tabs */}
      <div className="flex rounded-lg bg-gray-100 p-1">
        <button
          onClick={() => setAuthMethod("magic")}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
            authMethod === "magic"
              ? "bg-white text-primary shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Magic Link
        </button>
        <button
          onClick={() => setAuthMethod("password")}
          className={`flex-1 py-2 px-4 text-sm font-medium rounded-md transition-colors ${
            authMethod === "password"
              ? "bg-white text-primary shadow-sm"
              : "text-gray-600 hover:text-gray-900"
          }`}
        >
          Password
        </button>
      </div>

      {/* Auth Forms */}
      <div className="min-h-[200px]">
        {authMethod === "magic" ? (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sign in with Magic Link
              </h3>
              <p className="text-sm text-gray-600">
                No password needed. We'll send you a secure link to sign in instantly.
              </p>
            </div>
            <MagicLinkForm />
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Sign in with Password
              </h3>
              <p className="text-sm text-gray-600">
                Use your email and password to sign in or create an account.
              </p>
            </div>
            <SignInForm />
          </div>
        )}
      </div>

      {/* Benefits - only show for magic link */}
      {authMethod === "magic" && (
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 text-xs text-gray-500">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Secure
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Fast
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              No passwords to remember
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
