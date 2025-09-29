import { useQuery, useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";
import { useState, useEffect } from "react";
import { toast } from "sonner";

interface OnboardingScreenProps {
  onComplete: () => void;
}

export function OnboardingScreen({ onComplete }: OnboardingScreenProps) {
  const templates = useQuery(api.reminders.getReminderTemplates);
  const completeOnboarding = useMutation(api.users.completeOnboarding);
  const seedTemplates = useMutation(api.templates.seedReminderTemplates);
  const [selectedTemplates, setSelectedTemplates] = useState<string[]>([]);
  const [isCompleting, setIsCompleting] = useState(false);

  useEffect(() => {
    // Seed templates on first load
    seedTemplates().catch(() => {
      // Templates already seeded, ignore error
    });
  }, [seedTemplates]);

  const handleTemplateToggle = (templateId: string) => {
    setSelectedTemplates(prev => {
      if (prev.includes(templateId)) {
        return prev.filter(id => id !== templateId);
      } else if (prev.length < 5) {
        return [...prev, templateId];
      } else {
        toast.error("You can select up to 5 free reminders");
        return prev;
      }
    });
  };

  const handleComplete = async () => {
    if (selectedTemplates.length === 0) {
      toast.error("Please select at least one reminder template");
      return;
    }

    setIsCompleting(true);
    try {
      await completeOnboarding({ selectedTemplates: selectedTemplates as any });
      toast.success("Welcome to homindo! Your reminders have been set up.");
      onComplete();
    } catch (error) {
      toast.error("Failed to complete onboarding");
    } finally {
      setIsCompleting(false);
    }
  };

  if (!templates) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-amber-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-green-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 
            className="text-4xl font-bold text-amber-800 mb-4"
            style={{ fontFamily: 'serif', fontStyle: 'italic' }}
          >
            Welcome to homindo!
          </h1>
          <p className="text-xl text-gray-700 mb-2">
            Let's set up your first home maintenance reminders
          </p>
          <p className="text-gray-600">
            Choose up to 5 reminder templates to get started (free account)
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-amber-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-900">
              Select Your Reminder Templates
            </h2>
            <div className="text-sm text-gray-600">
              {selectedTemplates.length}/5 selected
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {templates.map((template) => {
              const isSelected = selectedTemplates.includes(template._id);
              const canSelect = selectedTemplates.length < 5 || isSelected;

              return (
                <div
                  key={template._id}
                  className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-green-500 bg-green-50'
                      : canSelect
                      ? 'border-gray-200 hover:border-amber-300 hover:bg-amber-50'
                      : 'border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed'
                  }`}
                  onClick={() => canSelect && handleTemplateToggle(template._id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 mb-2">
                        {template.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">
                        {template.description}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="bg-gray-100 px-2 py-1 rounded-full">
                          {template.frequency}
                        </span>
                        <span className="capitalize">
                          {template.category}
                        </span>
                      </div>
                      {template.notes && (
                        <p className="text-xs text-gray-500 mt-2 italic">
                          {template.notes}
                        </p>
                      )}
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                      isSelected
                        ? 'border-green-500 bg-green-500'
                        : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleComplete}
            disabled={selectedTemplates.length === 0 || isCompleting}
            className="bg-green-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {isCompleting ? 'Setting up...' : `Complete Setup (${selectedTemplates.length} reminders)`}
          </button>
          
          <p className="text-sm text-gray-500 mt-4">
            You can add more reminders later or upgrade to Pro for unlimited reminders
          </p>
        </div>
      </div>
    </div>
  );
}
