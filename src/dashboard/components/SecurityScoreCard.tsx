/**
 * SecurityScoreCard Component
 *
 * Displays the overall security score with 30-day trend visualization
 */

import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendPoint } from '../types/vulnerability';

interface SecurityScoreCardProps {
  /** Security score (0-100) */
  score: number;

  /** Rating label (Excellent, Good, Fair, Poor) */
  rating: string;

  /** 30-day trend data */
  trendData: TrendPoint[];
}

/**
 * SecurityScoreCard displays overall security score and trend
 */
export function SecurityScoreCard({ score, rating, trendData }: SecurityScoreCardProps) {
  // Determine color based on score
  const getScoreClass = () => {
    if (score >= 80) return 'security-score-card--excellent';
    if (score >= 60) return 'security-score-card--good';
    if (score >= 40) return 'security-score-card--fair';
    return 'security-score-card--poor';
  };

  return (
    <div className={`security-score-card ${getScoreClass()}`}>
      <div className="security-score-card__header">
        <div className="security-score-card__score">{score}</div>
        <div className="security-score-card__rating">{rating}</div>
      </div>

      <div className="security-score-card__label">Security Score</div>

      <div className="security-score-card__trend">
        <div className="security-score-card__trend-label">30 Days Trend</div>
        <ResponsiveContainer width="100%" height={80}>
          <LineChart data={trendData} margin={{ top: 5, right: 5, left: 5, bottom: 5 }}>
            <XAxis
              dataKey="date"
              tick={false}
              axisLine={false}
            />
            <YAxis hide />
            <Tooltip
              contentStyle={{
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                border: 'none',
                borderRadius: '4px',
                color: '#fff'
              }}
              labelFormatter={(value) => `Date: ${value}`}
              formatter={(value: number) => [`${value} vulnerabilities`, 'Count']}
            />
            <Line
              type="monotone"
              dataKey="vulnerabilities"
              stroke="currentColor"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
