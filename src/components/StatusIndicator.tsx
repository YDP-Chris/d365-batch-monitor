import React from 'react';
import { BatchJob } from '../types/BatchJob';

interface StatusIndicatorProps {
  status: BatchJob['status'];
  size?: 'small' | 'medium' | 'large';
}

export const StatusIndicator: React.FC<StatusIndicatorProps> = ({ status, size = 'medium' }) => {
  const sizeClasses = {
    small: 'w-3 h-3',
    medium: 'w-4 h-4',
    large: 'w-6 h-6'
  };

  const statusConfig = {
    healthy: {
      className: 'bg-status-healthy',
      label: 'Healthy - Running on schedule'
    },
    warning: {
      className: 'bg-status-warning',
      label: 'Warning - Delayed but not failed'
    },
    failed: {
      className: 'bg-status-failed',
      label: 'Failed - Requires immediate attention'
    },
    unknown: {
      className: 'bg-gray-400',
      label: 'Unknown - Status cannot be determined'
    }
  };

  const config = statusConfig[status];

  return (
    <div
      className={`${sizeClasses[size]} ${config.className} rounded-full flex-shrink-0`}
      title={config.label}
      role="img"
      aria-label={config.label}
    />
  );
};