import React from 'react';
import type { ComplianceStatus } from '@/types';

interface StatusIndicatorProps {
  status: ComplianceStatus;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function StatusIndicator({ status, showLabel = false, size = 'md' }: StatusIndicatorProps) {
  const sizeClasses = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4',
  };

  const statusConfig = {
    compliant: {
      color: 'bg-status-success',
      label: 'Compliant',
      textColor: 'text-status-success',
    },
    action_required: {
      color: 'bg-status-warning',
      label: 'Action Required',
      textColor: 'text-status-warning',
    },
    overdue: {
      color: 'bg-status-error',
      label: 'Overdue',
      textColor: 'text-status-error',
    },
  };

  const config = statusConfig[status];

  return (
    <div className="flex items-center gap-2">
      <span
        className={`${sizeClasses[size]} ${config.color} rounded-full inline-block shadow-sm`}
        aria-label={config.label}
      />
      {showLabel && <span className={`text-sm font-medium ${config.textColor}`}>{config.label}</span>}
    </div>
  );
}
