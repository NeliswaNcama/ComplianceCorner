import React, { ReactNode } from 'react';
import type { ComplianceStatus } from '@/types';

interface BadgeProps {
  children: ReactNode;
  status?: ComplianceStatus;
  variant?: 'default' | 'outline';
}

export function Badge({ children, status, variant = 'default' }: BadgeProps) {
  const getStatusStyles = () => {
    if (!status) {
      return variant === 'outline'
        ? 'border border-gray-300 text-gray-700 bg-white'
        : 'bg-gray-100 text-gray-700';
    }

    const statusStyles = {
      compliant:
        variant === 'outline'
          ? 'border border-status-success text-status-success bg-green-50'
          : 'bg-green-100 text-green-800',
      action_required:
        variant === 'outline'
          ? 'border border-status-warning text-orange-700 bg-yellow-50'
          : 'bg-yellow-100 text-orange-700',
      overdue:
        variant === 'outline'
          ? 'border border-status-error text-status-error bg-red-50'
          : 'bg-red-100 text-red-800',
    };

    return statusStyles[status];
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusStyles()}`}
    >
      {children}
    </span>
  );
}
