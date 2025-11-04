/**
 * MetricCard Component
 *
 * Displays a single metric with value, label, and optional badge
 */

import React from 'react';

interface Badge {
  text: string;
  color: 'critical' | 'high' | 'medium' | 'low';
}

interface MetricCardProps {
  /** Numeric value to display */
  value: number;

  /** Descriptive label */
  label: string;

  /** Optional badge (e.g., "Critical" count) */
  badge?: Badge;

  /** Optional icon */
  icon?: React.ReactNode;
}

/**
 * MetricCard displays a key dashboard metric
 */
export function MetricCard({ value, label, badge, icon }: MetricCardProps) {
  return (
    <div className="metric-card">
      {icon && <div className="metric-card__icon">{icon}</div>}
      <div className="metric-card__content">
        <div className="metric-card__value">{value}</div>
        <div className="metric-card__label">{label}</div>
        {badge && (
          <span className={`metric-card__badge metric-card__badge--${badge.color}`}>
            {badge.text}
          </span>
        )}
      </div>
    </div>
  );
}
