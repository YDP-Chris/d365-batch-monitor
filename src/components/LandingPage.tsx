import React, { useState } from 'react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted }) => {
  const [showDetailedSetup, setShowDetailedSetup] = useState(false);

  const jobs = [
    { name: 'Ledger Journal Posting', frequency: 'Daily', description: 'Posts pending ledger entries' },
    { name: 'Inventory Closing', frequency: 'Daily', description: 'Closes periods, calculates costs' },
    { name: 'Customer Invoicing', frequency: 'Every 4 hours', description: 'Processes AR invoices' },
    { name: 'Vendor Invoice Processing', frequency: 'Every 8 hours', description: 'Processes AP invoices' },
    { name: 'Payroll Calculation', frequency: 'Weekly', description: 'Calculates employee payroll' },
    { name: 'Financial Reporting', frequency: 'Daily', description: 'Generates financial statements' },
    { name: 'Data Export to DW', frequency: 'Every 12 hours', description: 'Exports to data warehouse' },
    { name: 'Master Planning Run', frequency: 'Daily', description: 'Optimizes inventory/production' },
    { name: 'Financial Consolidation', frequency: 'Daily', description: 'Consolidates across entities' },
    { name: 'Bank Reconciliation', frequency: 'Daily', description: 'Reconciles bank statements' },
  ];

  const faqs = [
    {
      question: 'Is my data secure?',
      answer: 'Yes. Your credentials are stored only in your browser\'s localStorage. PulseWatch never sends your credentials to any external server.',
    },
    {
      question: 'How often does it refresh?',
      answer: 'Data is fetched on-demand when you click the Refresh button. This gives you control over when API calls are made to your D365 environment.',
    },
    {
      question: 'Can I customize which jobs to monitor?',
      answer: 'Coming soon. Currently, PulseWatch monitors the 10 most critical batch jobs common to D365 F&O implementations.',
    },
  ];

  return (
    <div className="min-h-screen bg-light-bg">
      {/* Hero Section */}
      <section className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-16 sm:py-24 text-center">
          <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-charcoal mb-4">
            Never Miss a Critical D365 Batch Job Failure Again
          </h1>
          <p className="text-lg text-soft-gray mb-8 max-w-2xl mx-auto">
            Real-time monitoring for your Dynamics 365 Finance & Operations batch jobs with instant status visibility and color-coded alerts.
          </p>
          <button
            onClick={onGetStarted}
            className="btn-primary text-lg px-8 py-3 inline-flex items-center space-x-2"
          >
            <span>Get Started</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-charcoal text-center mb-12">How It Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-primary">1</span>
              </div>
              <h3 className="font-semibold text-charcoal mb-2">Connect</h3>
              <p className="text-soft-gray text-sm">
                Enter your D365 environment URL and access token to establish a secure connection.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-primary">2</span>
              </div>
              <h3 className="font-semibold text-charcoal mb-2">Monitor</h3>
              <p className="text-soft-gray text-sm">
                See all 10 critical batch jobs at a glance with real-time status updates.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-xl font-bold text-primary">3</span>
              </div>
              <h3 className="font-semibold text-charcoal mb-2">Act</h3>
              <p className="text-soft-gray text-sm">
                Failed jobs surface immediately with color-coded alerts so you can respond fast.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Need */}
      <section className="py-16 px-4 bg-white border-y border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-charcoal text-center mb-8">What You'll Need</h2>

          {/* Brief View */}
          <div className="bg-gray-50 rounded-lg p-6 mb-4">
            <ul className="space-y-3">
              <li className="flex items-start">
                <svg className="w-5 h-5 text-primary mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-charcoal">D365 Finance & Operations environment URL</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-primary mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-charcoal">OAuth bearer token or service account credentials</span>
              </li>
              <li className="flex items-start">
                <svg className="w-5 h-5 text-primary mt-0.5 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-charcoal">Network access to your D365 instance</span>
              </li>
            </ul>
          </div>

          {/* Toggle for Detailed Instructions */}
          <button
            onClick={() => setShowDetailedSetup(!showDetailedSetup)}
            className="flex items-center text-primary hover:text-primary-hover transition-colors mx-auto"
          >
            <span className="text-sm font-medium">
              {showDetailedSetup ? 'Hide' : 'Show'} detailed setup instructions
            </span>
            <svg
              className={`w-4 h-4 ml-1 transition-transform ${showDetailedSetup ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </button>

          {/* Detailed Instructions (Expandable) */}
          {showDetailedSetup && (
            <div className="mt-6 space-y-6">
              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-charcoal mb-3">1. Get your D365 Environment URL</h4>
                <ul className="text-soft-gray text-sm space-y-2">
                  <li>Format: <code className="bg-gray-200 px-1.5 py-0.5 rounded text-charcoal">https://[your-org].operations.dynamics.com</code></li>
                  <li>Found in your D365 browser address bar or Lifecycle Services (LCS)</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-charcoal mb-3">2. Create an Azure AD App Registration</h4>
                <ul className="text-soft-gray text-sm space-y-2">
                  <li>Go to Azure Portal &rarr; Azure Active Directory &rarr; App registrations</li>
                  <li>Click "New registration"</li>
                  <li>Name it (e.g., "PulseWatch Monitor")</li>
                  <li>Set redirect URI (optional for this use case)</li>
                  <li>Copy the Application (client) ID</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-charcoal mb-3">3. Grant D365 API Permissions</h4>
                <ul className="text-soft-gray text-sm space-y-2">
                  <li>In your app registration, go to "API permissions"</li>
                  <li>Add permission &rarr; APIs my organization uses &rarr; Dynamics 365</li>
                  <li>Add "user_impersonation" delegated permission</li>
                  <li>Grant admin consent</li>
                </ul>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <h4 className="font-semibold text-charcoal mb-3">4. Generate an Access Token</h4>
                <ul className="text-soft-gray text-sm space-y-2">
                  <li>
                    Using Azure CLI:
                    <code className="block bg-gray-200 px-2 py-1 rounded text-charcoal mt-1 text-xs">
                      az account get-access-token --resource https://[your-org].operations.dynamics.com
                    </code>
                  </li>
                  <li>Or use Postman/curl with OAuth2 client credentials flow</li>
                  <li>Token is valid for ~1 hour; refresh as needed</li>
                </ul>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Jobs Monitored */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-charcoal text-center mb-8">What Gets Monitored</h2>
          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">Job</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">Frequency</th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-charcoal">Description</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {jobs.map((job, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-sm text-charcoal font-medium">{job.name}</td>
                      <td className="px-4 py-3 text-sm text-soft-gray">{job.frequency}</td>
                      <td className="px-4 py-3 text-sm text-soft-gray">{job.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Status Indicators */}
      <section className="py-16 px-4 bg-white border-y border-gray-200">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-charcoal text-center mb-8">Status Indicators</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <div className="w-4 h-4 bg-status-healthy rounded-full mr-3"></div>
                <h3 className="font-semibold text-charcoal">Healthy</h3>
              </div>
              <p className="text-soft-gray text-sm">
                Job ran within its expected frequency. Everything is operating normally.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <div className="w-4 h-4 bg-status-warning rounded-full mr-3"></div>
                <h3 className="font-semibold text-charcoal">Warning</h3>
              </div>
              <p className="text-soft-gray text-sm">
                Job is delayed 1.5-2x its expected frequency. May need attention soon.
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="flex items-center mb-3">
                <div className="w-4 h-4 bg-status-failed rounded-full mr-3"></div>
                <h3 className="font-semibold text-charcoal">Failed</h3>
              </div>
              <p className="text-soft-gray text-sm">
                Job not run in 2x expected frequency OR execution error occurred. Requires immediate attention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-charcoal text-center mb-8">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
                <h3 className="font-semibold text-charcoal mb-2">{faq.question}</h3>
                <p className="text-soft-gray text-sm">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 px-4 bg-primary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Ready to Monitor Your D365 Batch Jobs?</h2>
          <p className="text-white/80 mb-8">
            Set up takes just a few minutes. Start monitoring your critical jobs today.
          </p>
          <button
            onClick={onGetStarted}
            className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-flex items-center space-x-2"
          >
            <span>Get Started</span>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto text-center text-sm text-soft-gray">
          <p>PulseWatch - D365 Batch Job Monitor</p>
        </div>
      </footer>
    </div>
  );
};
