import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { AuthForm } from "./components/AuthForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { useState, useEffect } from "react";
import { HomeScreen } from "./components/HomeScreen";
import { OnboardingScreen } from "./components/OnboardingScreen";
import { RemindersScreen } from "./components/RemindersScreen";
import { HelpButton } from "./components/HelpButton";
import { AboutSection } from "./components/AboutSection";
import { HouseIcon } from "./components/HouseIcon";
import { MagicLinkVerification } from "./components/MagicLinkVerification";
import { AuthBridge } from "./components/AuthBridge";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<'home' | 'reminders' | 'about'>('home');
  
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-amber-50 to-green-50">
      <header className="sticky top-0 z-10 bg-white/90 backdrop-blur-sm h-16 flex justify-between items-center border-b border-amber-200 shadow-sm px-4">
        <div className="flex items-center gap-4">
          <div 
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => setCurrentScreen('home')}
          >
            <HouseIcon className="w-8 h-8 text-amber-800" />
            <h1 
              className="text-2xl font-bold text-amber-800"
              style={{ fontFamily: 'serif', fontStyle: 'italic' }}
            >
              homindo
            </h1>
          </div>
          <Authenticated>
            <nav className="flex gap-4">
              <button
                onClick={() => setCurrentScreen('home')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  currentScreen === 'home' 
                    ? 'bg-amber-100 text-amber-800' 
                    : 'text-gray-600 hover:text-amber-800'
                }`}
              >
                Home
              </button>
              <button
                onClick={() => setCurrentScreen('reminders')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  currentScreen === 'reminders' 
                    ? 'bg-amber-100 text-amber-800' 
                    : 'text-gray-600 hover:text-amber-800'
                }`}
              >
                Reminders
              </button>
              <button
                onClick={() => setCurrentScreen('about')}
                className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                  currentScreen === 'about' 
                    ? 'bg-amber-100 text-amber-800' 
                    : 'text-gray-600 hover:text-amber-800'
                }`}
              >
                About
              </button>
            </nav>
          </Authenticated>
        </div>
        <div className="flex items-center gap-2">
          <HelpButton />
          <Authenticated>
            <SignOutButton />
          </Authenticated>
        </div>
      </header>
      
      <main className="flex-1">
        <Content currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
      </main>
      
      <MagicLinkVerification />
      <AuthBridge />
      <Toaster position="top-center" />
    </div>
  );
}

function Content({ 
  currentScreen, 
  setCurrentScreen 
}: { 
  currentScreen: 'home' | 'reminders' | 'about';
  setCurrentScreen: (screen: 'home' | 'reminders' | 'about') => void;
}) {
  const loggedInUser = useQuery(api.auth.loggedInUser);
  const userProfile = useQuery(api.users.getUserProfile);

  if (loggedInUser === undefined || userProfile === undefined) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Unauthenticated>
        <LandingPage />
      </Unauthenticated>
      
      <Authenticated>
        {userProfile && !userProfile.onboardingCompleted ? (
          <OnboardingScreen onComplete={() => setCurrentScreen('home')} />
        ) : (
          <>
            {currentScreen === 'home' && <HomeScreen />}
            {currentScreen === 'reminders' && <RemindersScreen />}
            {currentScreen === 'about' && <AboutSection />}
          </>
        )}
      </Authenticated>
    </div>
  );
}

function LandingPage() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center p-8">
      <div className="max-w-md mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="flex flex-col items-center gap-4">
            <HouseIcon className="w-16 h-16 text-amber-800" />
            <h1 
              className="text-6xl font-bold text-amber-800"
              style={{ fontFamily: 'serif', fontStyle: 'italic' }}
            >
              homindo
            </h1>
          </div>
          <p className="text-xl text-gray-700 leading-relaxed">
            Never forget important home maintenance again. Create smart reminders for HVAC filters, water systems, and more.
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Smart Reminders
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Expert Tips
            </span>
            <span className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              Easy Setup
            </span>
          </div>
        </div>
        
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-amber-200 shadow-lg">
          <AuthForm />
        </div>
        
        <p className="text-sm text-gray-500">
          Start with 5 free reminders. Upgrade to Pro for unlimited reminders and advanced features.
        </p>
      </div>
    </div>
  );
}
