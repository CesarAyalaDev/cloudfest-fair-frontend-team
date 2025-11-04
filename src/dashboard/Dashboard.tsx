/**
 * Main Dashboard Component
 *
 * Comprehensive security dashboard for FAIR package vulnerabilities
 */

import React, { useState, useEffect } from 'react';
import { Vulnerability, DashboardMetrics } from './types/vulnerability';
import { mockVulnerabilities, mock30DayTrendData, mockRemediationGuidance } from './data/mockData';
import {
  calculateSecurityScore,
  getScoreRating,
  calculateSeverityDistribution,
  calculateAffectedPlugins,
  countActiveExploits
} from './utils/scoreCalculation';

// Components
import { SecurityScoreCard } from './components/SecurityScoreCard';
import { MetricCard } from './components/MetricCard';
import { VulnerabilityTable } from './components/VulnerabilityTable';
import { SeverityChart } from './components/SeverityChart';
import { CVSSHeatmap } from './components/CVSSHeatmap';
import { VulnerabilityTrend } from './components/VulnerabilityTrend';
import { RemediationGuidance } from './components/RemediationGuidance';
import { ActionButtons } from './components/ActionButtons';

// Styles
import './styles/dashboard.css';

/**
 * Main Dashboard component
 */
export default function Dashboard() {
  const [vulnerabilities, setVulnerabilities] = useState<Vulnerability[]>([]);
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, []);

  /**
   * Load and calculate dashboard data
   * Future: Replace mock data with real API calls
   */
  const loadDashboardData = async () => {
    setLoading(true);

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 500));

      // Set vulnerabilities from mock data
      setVulnerabilities(mockVulnerabilities);

      // Calculate metrics
      const securityScore = calculateSecurityScore(mockVulnerabilities);
      const severityDistribution = calculateSeverityDistribution(mockVulnerabilities);

      const calculatedMetrics: DashboardMetrics = {
        securityScore,
        scoreRating: getScoreRating(securityScore),
        totalVulnerabilities: mockVulnerabilities.length,
        criticalCount: severityDistribution.critical,
        affectedPlugins: calculateAffectedPlugins(mockVulnerabilities),
        activeExploits: countActiveExploits(mockVulnerabilities),
        trendData: mock30DayTrendData,
        severityDistribution
      };

      setMetrics(calculatedMetrics);
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="fair-security-dashboard">
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading security dashboard...</p>
        </div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="fair-security-dashboard">
        <div className="dashboard-error">
          <p>Error loading dashboard data. Please refresh the page.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fair-security-dashboard dark-mode">
      {/* Header */}
      <div className="dashboard-header">
        <h2 className="dashboard-title">WordPress Plugin Security</h2>
        <p className="dashboard-intro">
          Monitor FAIR package vulnerabilities and enforce security policies for
          your WordPress hosting environment.
        </p>
      </div>

      {/* Top Row: Security Score + Metric Cards */}
      <div className="dashboard-metrics">
        <SecurityScoreCard
          score={metrics.securityScore}
          rating={metrics.scoreRating}
          trendData={metrics.trendData}
        />

        <MetricCard
          value={metrics.totalVulnerabilities}
          label="Total Vulnerabilities"
          badge={{ text: `${metrics.criticalCount} Critical`, color: 'critical' }}
        />

        <MetricCard
          value={metrics.affectedPlugins}
          label="Affected Plugins"
        />

        <MetricCard
          value={metrics.activeExploits}
          label="Active Exploits"
          badge={{ text: 'Immediate Action', color: 'critical' }}
        />
      </div>

      {/* Middle Row: Table + Charts */}
      <div className="dashboard-main">
        <div className="dashboard-main__left">
          <VulnerabilityTable vulnerabilities={vulnerabilities} />
        </div>

        <div className="dashboard-main__right">
          <VulnerabilityTrend trendData={metrics.trendData} />
          <SeverityChart distribution={metrics.severityDistribution} />
          <CVSSHeatmap vulnerabilities={vulnerabilities} />
        </div>
      </div>

      {/* Bottom Row: Remediation Guidance */}
      <RemediationGuidance remediationCards={mockRemediationGuidance} />

      {/* Action Buttons */}
      <ActionButtons />
    </div>
  );
}
