/**
 * Mock vulnerability data for dashboard development and testing
 *
 * This data structure mirrors the expected format from the PatchStack API
 * and can be easily replaced with real API calls in the future.
 */

import { Vulnerability, RemediationCard } from '../types/vulnerability';

/**
 * Mock vulnerabilities representing realistic security issues
 */
export const mockVulnerabilities: Vulnerability[] = [
  {
    id: 'vuln-001',
    plugin: 'Contact Form 7',
    version: '5.7.0',
    title: 'SQL Injection vulnerability',
    cvss: 9.1,
    severity: 'Critical',
    exploit: 'Critical',
    date: '2025-01-15',
    status: 'Unpatched',
    description: 'SQL injection vulnerability allows attackers to execute arbitrary SQL commands through form submissions.',
    affectedVersions: '< 5.8',
    patchedVersion: '5.8',
    cveId: 'CVE-2025-0001',
    patchDetails: 'Update to version 5.8 immediately. Apply input sanitization and use prepared statements.'
  },
  {
    id: 'vuln-002',
    plugin: 'Jetpack',
    version: '12.0.0',
    title: 'Authentication Bypass',
    cvss: 8.2,
    severity: 'High',
    exploit: 'Active',
    date: '2025-01-10',
    status: 'Unpatched',
    description: 'Authentication bypass allows unauthorized access to protected content through manipulated requests.',
    affectedVersions: '< 12.1',
    patchedVersion: '12.1',
    cveId: 'CVE-2025-0002',
    patchDetails: 'Update to version 12.1. Enable two-factor authentication as additional protection.'
  },
  {
    id: 'vuln-003',
    plugin: 'WooCommerce',
    version: '8.2.0',
    title: 'Cross-Site Scripting (XSS)',
    cvss: 7.6,
    severity: 'High',
    exploit: 'High',
    date: '2025-01-08',
    status: 'Unpatched',
    description: 'Stored XSS vulnerability in product descriptions allows injection of malicious scripts.',
    affectedVersions: '< 8.3',
    patchedVersion: '8.3',
    cveId: 'CVE-2025-0003',
    patchDetails: 'Update to version 8.3. Review and sanitize all product descriptions.'
  },
  {
    id: 'vuln-004',
    plugin: 'Wordfence Security',
    version: '7.9.0',
    title: 'Information Disclosure',
    cvss: 4.1,
    severity: 'Medium',
    exploit: 'None',
    date: '2025-01-05',
    status: 'Patched',
    description: 'Information disclosure through error messages reveals server configuration details.',
    affectedVersions: '< 7.9.1',
    patchedVersion: '7.9.1',
    cveId: 'CVE-2025-0004',
    patchDetails: 'Already patched in version 7.9.1. Verify installation is up to date.'
  },
  {
    id: 'vuln-005',
    plugin: 'Yoast SEO',
    version: '21.0.0',
    title: 'Cross-Site Request Forgery (CSRF)',
    cvss: 4.1,
    severity: 'Medium',
    exploit: 'Medium',
    date: '2024-12-28',
    status: 'Unpatched',
    description: 'CSRF vulnerability allows attackers to perform unauthorized actions on behalf of authenticated users.',
    affectedVersions: '< 21.1',
    patchedVersion: '21.1',
    cveId: 'CVE-2024-0005',
    patchDetails: 'Update to version 21.1. Implement CSRF token validation.'
  },
  {
    id: 'vuln-006',
    plugin: 'Elementor',
    version: '3.18.0',
    title: 'Privilege Escalation',
    cvss: 3.1,
    severity: 'Low',
    exploit: 'None',
    date: '2024-12-20',
    status: 'Patched',
    description: 'Low severity privilege escalation under specific configuration scenarios.',
    affectedVersions: '< 3.18.1',
    patchedVersion: '3.18.1',
    cveId: 'CVE-2024-0006',
    patchDetails: 'Already patched in version 3.18.1. Verify installation is up to date.'
  },
  {
    id: 'vuln-007',
    plugin: 'WPForms',
    version: '1.8.0',
    title: 'SQL Injection in Form Processor',
    cvss: 8.8,
    severity: 'High',
    exploit: 'High',
    date: '2025-01-12',
    status: 'Unpatched',
    description: 'SQL injection vulnerability in form processing allows database manipulation.',
    affectedVersions: '< 1.8.1',
    patchedVersion: '1.8.1',
    cveId: 'CVE-2025-0007',
    patchDetails: 'Update to version 1.8.1 immediately. Review database for unauthorized changes.'
  },
  {
    id: 'vuln-008',
    plugin: 'Akismet',
    version: '5.2.0',
    title: 'Insecure Direct Object Reference',
    cvss: 5.3,
    severity: 'Medium',
    exploit: 'Medium',
    date: '2024-12-30',
    status: 'Unpatched',
    description: 'IDOR vulnerability allows unauthorized access to spam records.',
    affectedVersions: '< 5.3',
    patchedVersion: '5.3',
    cveId: 'CVE-2024-0008',
    patchDetails: 'Update to version 5.3. Implement proper authorization checks.'
  },
  {
    id: 'vuln-009',
    plugin: 'All in One SEO',
    version: '4.5.0',
    title: 'Path Traversal',
    cvss: 6.5,
    severity: 'Medium',
    exploit: 'None',
    date: '2024-12-25',
    status: 'Patched',
    description: 'Path traversal vulnerability allows access to files outside intended directory.',
    affectedVersions: '< 4.5.1',
    patchedVersion: '4.5.1',
    cveId: 'CVE-2024-0009',
    patchDetails: 'Already patched in version 4.5.1. Verify file permissions.'
  },
  {
    id: 'vuln-010',
    plugin: 'WP Rocket',
    version: '3.14.0',
    title: 'Cache Poisoning',
    cvss: 5.8,
    severity: 'Medium',
    exploit: 'Medium',
    date: '2025-01-02',
    status: 'Unpatched',
    description: 'Cache poisoning vulnerability allows serving malicious content to users.',
    affectedVersions: '< 3.14.1',
    patchedVersion: '3.14.1',
    cveId: 'CVE-2025-0010',
    patchDetails: 'Update to version 3.14.1. Clear cache and review cache configuration.'
  },
  {
    id: 'vuln-011',
    plugin: 'MonsterInsights',
    version: '8.20.0',
    title: 'XSS in Analytics Dashboard',
    cvss: 6.1,
    severity: 'Medium',
    exploit: 'Low',
    date: '2024-12-18',
    status: 'Patched',
    description: 'Reflected XSS vulnerability in analytics dashboard interface.',
    affectedVersions: '< 8.20.1',
    patchedVersion: '8.20.1',
    cveId: 'CVE-2024-0011',
    patchDetails: 'Already patched in version 8.20.1. Verify installation is up to date.'
  },
  {
    id: 'vuln-012',
    plugin: 'Smush',
    version: '3.15.0',
    title: 'Arbitrary File Upload',
    cvss: 9.3,
    severity: 'Critical',
    exploit: 'Active',
    date: '2025-01-18',
    status: 'Unpatched',
    description: 'Arbitrary file upload vulnerability allows uploading and executing malicious files.',
    affectedVersions: '< 3.15.1',
    patchedVersion: '3.15.1',
    cveId: 'CVE-2025-0012',
    patchDetails: 'Update to version 3.15.1 immediately. Check for unauthorized files in uploads directory.'
  }
];

/**
 * Generate 30 days of vulnerability trend data
 * Simulates increasing discovery of vulnerabilities over time
 */
export const mock30DayTrendData = (() => {
  const trendData = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);

    // Simulate increasing trend with some variation
    const baseCount = 3 + Math.floor((29 - i) / 3);
    const variation = Math.floor(Math.random() * 3) - 1;
    const count = Math.max(1, baseCount + variation);

    trendData.push({
      date: date.toISOString().split('T')[0],
      vulnerabilities: count
    });
  }

  return trendData;
})();

/**
 * Remediation guidance cards grouped by severity
 */
export const mockRemediationGuidance: RemediationCard[] = [
  {
    id: 'rem-001',
    severity: 'Critical',
    title: 'SQL Injection & Arbitrary File Upload',
    affectedVersions: 'Contact Form 7 < 5.8, Smush < 3.15.1',
    recommendation: 'Update Contact Form 7 to version 5.8 and Smush to version 3.15.1 immediately. These critical vulnerabilities allow direct system compromise.',
    patchDetails: 'Contact Form 7: Apply input sanitization and use prepared statements. Smush: Check uploads directory for unauthorized files and update file validation logic.'
  },
  {
    id: 'rem-002',
    severity: 'High',
    title: 'Authentication Bypass & XSS Vulnerabilities',
    affectedVersions: 'Jetpack < 12.1, WooCommerce < 8.3, WPForms < 1.8.1',
    recommendation: 'Update Jetpack, WooCommerce, and WPForms to their latest versions. Enable two-factor authentication and review product descriptions for malicious content.',
    patchDetails: 'Jetpack: Enable 2FA for additional protection. WooCommerce: Sanitize all product descriptions. WPForms: Review database for unauthorized changes.'
  },
  {
    id: 'rem-003',
    severity: 'Medium',
    title: 'CSRF, IDOR, and Cache Poisoning',
    affectedVersions: 'Yoast SEO < 21.1, Akismet < 5.3, WP Rocket < 3.14.1',
    recommendation: 'Update affected plugins to patch CSRF, IDOR, and cache poisoning vulnerabilities. Implement CSRF tokens and review authorization checks.',
    patchDetails: 'Yoast SEO: Implement CSRF token validation. Akismet: Add authorization checks. WP Rocket: Clear cache and review configuration.'
  }
];
