import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export function HomeScreen() {
  const userProfile = useQuery(api.users.getUserProfile);
  const reminders = useQuery(api.reminders.getUserReminders);
  const [sessionId] = useState(() => Math.random().toString(36).substring(7));
  const randomTip = useQuery(api.homeTips.getRandomTip, { sessionId });
  const seedTips = useMutation(api.homeTips.seedHomeTips);
  const createUserProfile = useMutation(api.users.createUserProfile);
  const createTipSession = useMutation(api.homeTips.createTipSession);
  const markTipAsShown = useMutation(api.homeTips.markTipAsShown);
  const completeReminder = useMutation(api.reminders.completeReminder);

  useEffect(() => {
    // Seed tips on first load
    seedTips().catch(() => {
      // Tips already seeded, ignore error
    });
    
    // Create user profile if it doesn't exist
    if (userProfile === null) {
      createUserProfile().catch(() => {
        // Profile might already exist, ignore error
      });
    }
    
    // Create tip session
    createTipSession({ sessionId }).catch(() => {
      // Session might already exist, ignore error
    });
  }, [seedTips, createUserProfile, createTipSession, sessionId, userProfile]);

  const handleCompleteReminder = async (reminderId: string) => {
    try {
      await completeReminder({ id: reminderId as any });
      toast.success("Reminder completed! Next due date updated.");
    } catch (error) {
      toast.error("Failed to complete reminder");
    }
  };

  const upcomingReminders = reminders?.filter(reminder => {
    const dueDate = new Date(reminder.nextDueDate);
    const now = new Date();
    const daysDiff = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return daysDiff <= 7; // Show reminders due within 7 days
  }).sort((a, b) => a.nextDueDate - b.nextDueDate) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-green-50">
      {/* Hero Image Section */}
      <div className="relative h-64 md:h-80 bg-gradient-to-r from-green-600 to-green-700 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <img
          src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
          alt="Homeowners working outside"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center text-white px-4">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">
              Welcome back, {userProfile?.isPro ? 'Pro' : 'Free'} user!
            </h2>
            <p className="text-lg opacity-90">
              Keep your home in perfect condition
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto p-4 space-y-6 -mt-16 relative z-10">
        {/* Home Tip Card */}
        <div className="bg-white rounded-2xl shadow-lg border border-amber-200 overflow-hidden">
          <div className="bg-gradient-to-r from-amber-100 to-green-100 p-4 border-b border-amber-200">
            <h3 className="text-lg font-semibold text-amber-800 flex items-center gap-2">
              <span className="text-xl">💡</span>
              Today's Home Care Tip
            </h3>
          </div>
          <div className="p-6">
            {randomTip ? (
              <div className="space-y-3">
                <p className="text-gray-700 leading-relaxed">{randomTip.tip}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-amber-600 font-medium">
                    Source: {randomTip.source}
                  </span>
                  <span className="bg-green-100 text-green-700 px-2 py-1 rounded-full text-xs">
                    {randomTip.category}
                  </span>
                </div>
              </div>
            ) : (
              <div className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              </div>
            )}
          </div>
        </div>

        {/* Upcoming Reminders */}
        <div className="bg-white rounded-2xl shadow-lg border border-amber-200">
          <div className="bg-gradient-to-r from-amber-100 to-green-100 p-4 border-b border-amber-200">
            <h3 className="text-lg font-semibold text-amber-800 flex items-center gap-2">
              <span className="text-xl">⏰</span>
              Upcoming Reminders
            </h3>
          </div>
          <div className="p-6">
            {upcomingReminders.length > 0 ? (
              <div className="space-y-4">
                {upcomingReminders.map((reminder) => {
                  const dueDate = new Date(reminder.nextDueDate);
                  const now = new Date();
                  const daysDiff = Math.ceil((dueDate.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
                  const isOverdue = daysDiff < 0;
                  const isDueToday = daysDiff === 0;
                  
                  return (
                    <div
                      key={reminder._id}
                      className={`p-4 rounded-lg border-l-4 ${
                        isOverdue
                          ? 'bg-red-50 border-red-400'
                          : isDueToday
                          ? 'bg-yellow-50 border-yellow-400'
                          : 'bg-blue-50 border-blue-400'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h4 className="font-semibold text-gray-900">{reminder.title}</h4>
                          {reminder.description && (
                            <p className="text-sm text-gray-600 mt-1">{reminder.description}</p>
                          )}
                          <div className="flex items-center gap-4 mt-2 text-sm">
                            <span className={`font-medium ${
                              isOverdue
                                ? 'text-red-600'
                                : isDueToday
                                ? 'text-yellow-600'
                                : 'text-blue-600'
                            }`}>
                              {isOverdue
                                ? `Overdue by ${Math.abs(daysDiff)} day${Math.abs(daysDiff) !== 1 ? 's' : ''}`
                                : isDueToday
                                ? 'Due today'
                                : `Due in ${daysDiff} day${daysDiff !== 1 ? 's' : ''}`
                              }
                            </span>
                            <span className="text-gray-500">
                              {dueDate.toLocaleDateString()}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => handleCompleteReminder(reminder._id)}
                          className="ml-4 px-3 py-1 bg-green-600 text-white text-sm rounded-md hover:bg-green-700 transition-colors"
                        >
                          Complete
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <span className="text-4xl mb-4 block">✅</span>
                <p>No upcoming reminders in the next 7 days!</p>
                <p className="text-sm mt-2">You're all caught up with your home maintenance.</p>
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl p-6 shadow-lg border border-amber-200 text-center">
            <div className="text-2xl font-bold text-green-600">{reminders?.length || 0}</div>
            <div className="text-sm text-gray-600">Active Reminders</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border border-amber-200 text-center">
            <div className="text-2xl font-bold text-amber-600">
              {userProfile?.isPro || userProfile?.lifetimeAccess ? '∞' : Math.max(0, 5 - (reminders?.length || 0))}
            </div>
            <div className="text-sm text-gray-600">
              {userProfile?.isPro || userProfile?.lifetimeAccess ? 'Unlimited' : 'Reminders Left'}
            </div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg border border-amber-200 text-center">
            <div className="text-2xl font-bold text-blue-600">{upcomingReminders.length}</div>
            <div className="text-sm text-gray-600">Due This Week</div>
          </div>
        </div>

        {/* Upgrade CTA for Free Users */}
        {!userProfile?.isPro && !userProfile?.lifetimeAccess && (
          <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-6 text-white text-center">
            <h3 className="text-xl font-bold mb-2">Upgrade to Pro</h3>
            <p className="mb-4 opacity-90">
              Get unlimited reminders, advanced scheduling, and priority support
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="bg-white/20 rounded-lg p-3">
                <div className="font-bold">$12/month</div>
                <div className="text-sm opacity-80">Monthly Plan</div>
              </div>
              <div className="bg-white/20 rounded-lg p-3 border-2 border-white/40">
                <div className="font-bold">$199 lifetime</div>
                <div className="text-sm opacity-80">One-time payment</div>
              </div>
            </div>
            <button className="mt-4 bg-white text-green-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Upgrade Now
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
