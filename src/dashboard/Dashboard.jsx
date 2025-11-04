import { useState, useEffect } from 'react';
import StatsCard from './components/StatsCard';
import QuickActions from './components/QuickActions';
import RecentActivity from './components/RecentActivity';
import InfoSection from './components/InfoSection';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalPackages: 0,
    vulnerablePackages: 0,
    criticalIssues: 0,
    lastScan: 'Never',
  });

  const [loading, setLoading] = useState(false);
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    setLoading(true);

    try {
      // TODO: Replace with actual AJAX call to WordPress backend
      // const response = await fetchDashboardData();
      // setStats(response.stats);
      // setActivities(response.activities);

      // Placeholder data for now
      console.log('Loading dashboard data...');
    } catch (error) {
      console.error('Error loading dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleScanRepositories = async () => {
    console.log('Scanning FAIR repositories...');

    try {
      // TODO: Implement AJAX call to scan repositories
      showNotice('Scan started...', 'info');

      // Simulate scan
      await new Promise(resolve => setTimeout(resolve, 2000));

      showNotice('Scan completed successfully!', 'success');
      loadDashboardData();
    } catch (error) {
      console.error('Scan error:', error);
      showNotice('Scan failed. Please try again.', 'error');
    }
  };

  const handleCheckVulnerabilities = async () => {
    console.log('Checking for vulnerabilities...');

    try {
      // TODO: Implement AJAX call to check vulnerabilities
      showNotice('Checking vulnerabilities...', 'info');

      // Simulate check
      await new Promise(resolve => setTimeout(resolve, 2000));

      showNotice('Vulnerability check completed!', 'success');
      loadDashboardData();
    } catch (error) {
      console.error('Vulnerability check error:', error);
      showNotice('Check failed. Please try again.', 'error');
    }
  };

  const handleRefreshData = async () => {
    console.log('Refreshing data...');
    await loadDashboardData();
    showNotice('Data refreshed!', 'success');
  };

  const showNotice = (message, type = 'info') => {
    // Use WordPress admin notices
    const noticeDiv = document.createElement('div');
    noticeDiv.className = `notice notice-${type} is-dismissible`;
    noticeDiv.innerHTML = `<p>${message}</p>`;

    const heading = document.querySelector('.wrap h1');
    if (heading) {
      heading.after(noticeDiv);

      // Auto-dismiss after 5 seconds
      setTimeout(() => {
        noticeDiv.remove();
      }, 5000);
    }
  };

  return (
    <div className="fair-security-dashboard-app">
      <div className="fair-security-intro">
        <p>
          Monitor FAIR package vulnerabilities and enforce security policies for
          your WordPress hosting environment.
        </p>
      </div>

      <StatsCard stats={stats} loading={loading} />

      <QuickActions
        onScan={handleScanRepositories}
        onCheck={handleCheckVulnerabilities}
        onRefresh={handleRefreshData}
      />

      <RecentActivity activities={activities} />

      <InfoSection />
    </div>
  );
};

export default Dashboard;
