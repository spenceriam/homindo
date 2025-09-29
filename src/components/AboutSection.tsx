export function AboutSection() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-green-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 
            className="text-4xl font-bold text-amber-800 mb-4"
            style={{ fontFamily: 'serif', fontStyle: 'italic' }}
          >
            About homindo
          </h1>
          <p className="text-xl text-gray-700">
            Your smart home maintenance companion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-white rounded-2xl shadow-lg border border-amber-200 p-6">
            <div className="text-3xl mb-4">🏠</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              We believe that proper home maintenance shouldn't be overwhelming. homindo helps homeowners 
              stay on top of essential maintenance tasks with smart reminders and expert guidance.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-amber-200 p-6">
            <div className="text-3xl mb-4">⚡</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-3">Why It Matters</h2>
            <p className="text-gray-600 leading-relaxed">
              Regular maintenance prevents costly repairs, improves energy efficiency, and keeps your 
              home safe and comfortable. A simple reminder can save you thousands in the long run.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-amber-200 p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Key Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-green-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Smart Reminders</h3>
              <p className="text-sm text-gray-600">
                Customizable frequencies with multiple notification methods
              </p>
            </div>

            <div className="text-center">
              <div className="bg-blue-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Expert Tips</h3>
              <p className="text-sm text-gray-600">
                Daily home care tips from trusted sources
              </p>
            </div>

            <div className="text-center">
              <div className="bg-amber-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Easy Templates</h3>
              <p className="text-sm text-gray-600">
                Pre-built templates for common maintenance tasks
              </p>
            </div>

            <div className="text-center">
              <div className="bg-purple-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Auto-Scheduling</h3>
              <p className="text-sm text-gray-600">
                Automatically calculates next due dates when tasks are completed
              </p>
            </div>

            <div className="text-center">
              <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Priority Alerts</h3>
              <p className="text-sm text-gray-600">
                Visual indicators for overdue and urgent tasks
              </p>
            </div>

            <div className="text-center">
              <div className="bg-indigo-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Progress Tracking</h3>
              <p className="text-sm text-gray-600">
                Track completion history and maintenance patterns
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-amber-200 p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Pricing</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="border border-gray-200 rounded-xl p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Free</h3>
              <div className="text-3xl font-bold text-gray-900 mb-4">$0</div>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>✓ Up to 5 reminders</li>
                <li>✓ Basic notification methods</li>
                <li>✓ Daily home tips</li>
                <li>✓ Template library</li>
              </ul>
              <div className="text-sm text-green-600 font-medium">Perfect for getting started</div>
            </div>

            <div className="border-2 border-green-500 rounded-xl p-6 text-center relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                Most Popular
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Pro</h3>
              <div className="text-3xl font-bold text-gray-900 mb-1">$12</div>
              <div className="text-sm text-gray-500 mb-4">per month</div>
              <ul className="text-sm text-gray-600 space-y-2 mb-6">
                <li>✓ Unlimited reminders</li>
                <li>✓ All notification methods</li>
                <li>✓ Priority support</li>
                <li>✓ Advanced scheduling</li>
                <li>✓ Photo attachments</li>
                <li>✓ Detailed notes</li>
              </ul>
              <div className="text-sm text-green-600 font-medium">For serious homeowners</div>
            </div>
          </div>

          <div className="text-center mt-6">
            <p className="text-sm text-gray-500">
              💎 <strong>Lifetime Access:</strong> $199 one-time payment for unlimited access forever
            </p>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg opacity-90 mb-6">
            Join thousands of homeowners who never miss important maintenance tasks
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold">10,000+</div>
              <div className="text-sm opacity-80">Active Users</div>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold">50,000+</div>
              <div className="text-sm opacity-80">Reminders Created</div>
            </div>
            <div className="bg-white/20 rounded-lg p-4">
              <div className="text-2xl font-bold">$2M+</div>
              <div className="text-sm opacity-80">In Repairs Prevented</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
