import React from 'react';
import { BatchJob } from '../types/BatchJob';
import { StatusIndicator } from './StatusIndicator';

interface JobCardProps {
  job: BatchJob;
}

export const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const formatLastRun = (date: Date): string => {
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) {
      const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
      return `${diffInMinutes} minutes ago`;
    } else if (diffInHours < 24) {
      return `${diffInHours} hours ago`;
    } else if (diffInDays === 1) {
      return 'Yesterday ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else {
      return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
  };

  const getStatusText = (status: BatchJob['status']): string => {
    switch (status) {
      case 'healthy': return 'Running normally';
      case 'warning': return 'Delayed execution';
      case 'failed': return 'Execution failed';
      default: return 'Status unknown';
    }
  };

  return (
    <div className="job-card">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <StatusIndicator status={job.status} size="medium" />
          <div>
            <h3 className="font-semibold text-gray-900 text-sm">{job.name}</h3>
            <p className="text-xs text-gray-600">{getStatusText(job.status)}</p>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <div className="text-xs text-gray-600">
          <span className="font-medium">Last run:</span> {formatLastRun(job.lastRunTime)}
        </div>

        {job.executionDuration && (
          <div className="text-xs text-gray-600">
            <span className="font-medium">Duration:</span> {job.executionDuration} minutes
          </div>
        )}

        <div className="text-xs text-gray-600">
          <span className="font-medium">Expected frequency:</span> Every {job.expectedFrequency} hours
        </div>

        {job.errorMessage && (
          <div className="mt-2 p-2 bg-red-50 rounded text-xs text-red-700">
            <span className="font-medium">Error:</span> {job.errorMessage}
          </div>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-gray-100">
        <p className="text-xs text-gray-500">{job.description}</p>
      </div>
    </div>
  );
};