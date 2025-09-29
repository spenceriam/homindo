import { useState } from "react";

export function HelpButton() {
  const [showHelp, setShowHelp] = useState(false);

  return (
    <>
      <button
        onClick={() => setShowHelp(true)}
        className="p-2 text-gray-600 hover:text-amber-800 transition-colors"
        title="Help & Support"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </button>

      {showHelp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-gray-900">Help & Support</h2>
                <button
                  onClick={() => setShowHelp(false)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Getting Started</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Create reminders for your home maintenance tasks</li>
                  <li>• Set custom frequencies and reminder methods</li>
                  <li>• Mark tasks complete to update next due dates</li>
                  <li>• Get daily home care tips on your dashboard</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Reminder Categories</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• <strong>HVAC:</strong> Air filters, system maintenance</li>
                  <li>• <strong>Water:</strong> Softener salt, heater flushing</li>
                  <li>• <strong>Sump Pump:</strong> Testing, cleaning</li>
                  <li>• <strong>Septic:</strong> Pumping, inspections</li>
                  <li>• <strong>RO Filter:</strong> Filter replacements</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Free vs Pro</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>Free:</strong> Up to 5 reminders</p>
                  <p><strong>Pro:</strong> Unlimited reminders, advanced features</p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-500 text-center">
                  Need more help? Contact support at help@homindo.com
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
