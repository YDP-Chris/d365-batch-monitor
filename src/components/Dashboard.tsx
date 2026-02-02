import React, { useState, useEffect } from 'react';
import { BatchJob, D365Settings } from '../types/BatchJob';
import { JobCard } from './JobCard';
import { d365Api } from '../services/d365Api';

interface DashboardProps {
  settings: D365Settings | null;
  onOpenSettings: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ settings, onOpenSettings }) => {
  const [batchJobs, setBatchJobs] = useState<BatchJob[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState<Date | null>(null);

  const loadBatchJobs = async () => {
    if (!settings?.isConnected) return;

    setLoading(true);
    setError(null);

    try {
      d365Api.setSettings(settings);
      const jobs = await d365Api.fetchBatchJobs();
      setBatchJobs(jobs);
      setLastRefresh(new Date());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load batch jobs');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBatchJobs();
  }, [settings]);

  const getStatusSummary = () => {
    const healthy = batchJobs.filter(job => job.status === 'healthy').length;
    const warning = batchJobs.filter(job => job.status === 'warning').length;
    const failed = batchJobs.filter(job => job.status === 'failed').length;

    return { healthy, warning, failed, total: batchJobs.length };
  };

  const summary = getStatusSummary();

  if (!settings?.isConnected) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <div className="mb-6">
            <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-900 mb-2">D365 Batch Job Monitor</h1>
            <p className="text-gray-600 mb-6">
              Connect to your D365 environment to monitor critical batch jobs with real-time status indicators.
            </p>
          </div>

          <button
            onClick={onOpenSettings}
            className="btn-primary inline-flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Connect to D365</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-900">D365 Batch Monitor</h1>
                <p className="text-sm text-gray-600">
                  {summary.total} jobs monitored • {summary.failed} failed • {summary.warning} warnings
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              {lastRefresh && (
                <span className="text-sm text-gray-500">
                  Last updated: {lastRefresh.toLocaleTimeString()}
                </span>
              )}
              <button
                onClick={loadBatchJobs}
                disabled={loading}
                className="btn-secondary flex items-center space-x-2"
              >
                <svg
                  className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                <span>{loading ? 'Refreshing...' : 'Refresh'}</span>
              </button>
              <button
                onClick={onOpenSettings}
                className="btn-secondary"
              >
                Settings
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Status Summary Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-status-healthy rounded-full"></div>
              <span className="text-sm text-gray-600">{summary.healthy} Healthy</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-status-warning rounded-full"></div>
              <span className="text-sm text-gray-600">{summary.warning} Warning</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-status-failed rounded-full"></div>
              <span className="text-sm text-gray-600">{summary.failed} Failed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <div className="flex">
              <svg className="w-5 h-5 text-red-400 mr-3 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <div>
                <h3 className="text-sm font-medium text-red-800">Error loading batch jobs</h3>
                <p className="text-sm text-red-700 mt-1">{error}</p>
                <button
                  onClick={onOpenSettings}
                  className="text-sm text-red-800 underline mt-2"
                >
                  Check connection settings
                </button>
              </div>
            </div>
          </div>
        )}

        {loading && batchJobs.length === 0 ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-gray-600">Loading batch job data from D365...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {batchJobs
              .sort((a, b) => {
                // Sort by status priority: failed, warning, healthy
                const statusOrder = { failed: 0, warning: 1, healthy: 2, unknown: 3 };
                return statusOrder[a.status] - statusOrder[b.status];
              })
              .map(job => (
                <JobCard key={job.id} job={job} />
              ))}
          </div>
        )}

        {!loading && batchJobs.length === 0 && !error && (
          <div className="text-center py-12">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-gray-600">No batch jobs found. Check your D365 connection.</p>
          </div>
        )}
      </div>
    </div>
  );
};