/**
 * SeverityChart Component
 *
 * Displays severity distribution as a donut chart
 */

import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { SeverityDistribution } from '../types/vulnerability';
import { getSeverityColor } from '../utils/scoreCalculation';

interface SeverityChartProps {
  /** Severity distribution data */
  distribution: SeverityDistribution;
}

/**
 * SeverityChart displays vulnerability distribution by severity
 */
export function SeverityChart({ distribution }: SeverityChartProps) {
  // Transform data for Recharts
  const chartData = [
    {
      name: 'Critical',
      value: distribution.critical,
      percent: distribution.criticalPercent,
      fill: getSeverityColor('Critical')
    },
    {
      name: 'High',
      value: distribution.high,
      percent: distribution.highPercent,
      fill: getSeverityColor('High')
    },
    {
      name: 'Medium',
      value: distribution.medium,
      percent: distribution.mediumPercent,
      fill: getSeverityColor('Medium')
    },
    {
      name: 'Low',
      value: distribution.low,
      percent: distribution.lowPercent,
      fill: getSeverityColor('Low')
    }
  ].filter(item => item.value > 0); // Only show non-zero values

  const renderCustomLabel = (entry: any) => {
    return `${entry.percent}%`;
  };

  return (
    <div className="severity-chart">
      <div className="severity-chart__header">
        <h3>Severity Distribution</h3>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={100}
            dataKey="value"
            label={renderCustomLabel}
            labelLine={false}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value: number, name: string, props: any) => [
              `${value} vulnerabilities (${props.payload.percent}%)`,
              name
            ]}
            contentStyle={{
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--border-color)',
              borderRadius: '4px'
            }}
          />
          <Legend
            verticalAlign="bottom"
            height={36}
            formatter={(value: string, entry: any) => (
              `${value}: ${entry.payload.value} (${entry.payload.percent}%)`
            )}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
