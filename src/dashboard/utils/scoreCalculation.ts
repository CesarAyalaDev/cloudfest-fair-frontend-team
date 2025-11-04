/**
 * Security score calculation utilities
 */

import { Vulnerability, SeverityDistribution } from '../types/vulnerability';

/**
 * Calculate overall security score based on vulnerability severity
 *
 * Uses weighted scoring algorithm:
 * - Critical: 10 points penalty
 * - High: 5 points penalty
 * - Medium: 2 points penalty
 * - Low: 1 point penalty
 *
 * @param vulnerabilities - Array of vulnerabilities
 * @returns Security score from 0-100 (higher is better)
 *
 * @example
 * const score = calculateSecurityScore(vulnerabilities);
 * // Returns: 68 (for 5 Critical, 5 High, 2 Medium vulnerabilities)
 */
export function calculateSecurityScore(vulnerabilities: Vulnerability[]): number {
  if (vulnerabilities.length === 0) {
    return 100;
  }

  const weights = {
    Critical: 10,
    High: 5,
    Medium: 2,
    Low: 1
  };

  const totalPenalty = vulnerabilities.reduce((sum, vuln) => {
    return sum + weights[vuln.severity];
  }, 0);

  // Base score of 100, subtract weighted penalties
  const score = Math.max(0, Math.min(100, 100 - totalPenalty));

  return Math.round(score);
}

/**
 * Get rating label based on security score
 *
 * @param score - Security score (0-100)
 * @returns Rating label
 *
 * @example
 * getScoreRating(68) // Returns: "Good"
 * getScoreRating(45) // Returns: "Fair"
 */
export function getScoreRating(score: number): string {
  if (score >= 80) return 'Excellent';
  if (score >= 60) return 'Good';
  if (score >= 40) return 'Fair';
  return 'Poor';
}

/**
 * Calculate severity distribution with counts and percentages
 *
 * @param vulnerabilities - Array of vulnerabilities
 * @returns Distribution object with counts and percentages
 *
 * @example
 * const distribution = calculateSeverityDistribution(vulnerabilities);
 * // Returns: { critical: 5, criticalPercent: 41.67, ... }
 */
export function calculateSeverityDistribution(
  vulnerabilities: Vulnerability[]
): SeverityDistribution {
  const counts = {
    critical: 0,
    high: 0,
    medium: 0,
    low: 0
  };

  vulnerabilities.forEach(vuln => {
    const severity = vuln.severity.toLowerCase() as keyof typeof counts;
    counts[severity]++;
  });

  const total = vulnerabilities.length || 1; // Avoid division by zero

  return {
    ...counts,
    criticalPercent: Math.round((counts.critical / total) * 100),
    highPercent: Math.round((counts.high / total) * 100),
    mediumPercent: Math.round((counts.medium / total) * 100),
    lowPercent: Math.round((counts.low / total) * 100)
  };
}

/**
 * Calculate number of unique plugins affected by vulnerabilities
 *
 * @param vulnerabilities - Array of vulnerabilities
 * @returns Count of unique plugins
 *
 * @example
 * calculateAffectedPlugins(vulnerabilities) // Returns: 12
 */
export function calculateAffectedPlugins(vulnerabilities: Vulnerability[]): number {
  const uniquePlugins = new Set(vulnerabilities.map(v => v.plugin));
  return uniquePlugins.size;
}

/**
 * Count vulnerabilities with active exploits
 *
 * @param vulnerabilities - Array of vulnerabilities
 * @returns Count of vulnerabilities with Critical or Active exploit status
 *
 * @example
 * countActiveExploits(vulnerabilities) // Returns: 3
 */
export function countActiveExploits(vulnerabilities: Vulnerability[]): number {
  return vulnerabilities.filter(
    vuln => vuln.exploit === 'Active' || vuln.exploit === 'Critical'
  ).length;
}

/**
 * Get color based on CVSS score
 *
 * @param cvss - CVSS score (0-10)
 * @returns CSS color value
 */
export function getCvssColor(cvss: number): string {
  if (cvss >= 9.0) return '#ef4444'; // Red
  if (cvss >= 7.0) return '#f97316'; // Orange
  if (cvss >= 4.0) return '#eab308'; // Yellow
  return '#22c55e'; // Green
}

/**
 * Get color based on severity level
 *
 * @param severity - Severity level
 * @returns CSS color value
 */
export function getSeverityColor(severity: string): string {
  switch (severity.toLowerCase()) {
    case 'critical':
      return '#ef4444'; // Red
    case 'high':
      return '#f97316'; // Orange
    case 'medium':
      return '#eab308'; // Yellow
    case 'low':
      return '#22c55e'; // Green
    default:
      return '#6b7280'; // Gray
  }
}

/**
 * Format date string to readable format
 *
 * @param dateString - ISO date string
 * @returns Formatted date (e.g., "Jan 15, 2025")
 */
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });
}
