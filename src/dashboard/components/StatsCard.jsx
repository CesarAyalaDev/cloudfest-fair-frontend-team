const StatsCard = ({ stats, loading }) => {
  return (
    <div className="fair-security-stats">
      <div className="fair-stat-card">
        <h2>Overview</h2>
        <div className={`stat-grid ${loading ? 'loading' : ''}`}>
          <div className="stat-item">
            <span className="stat-label">Total Packages</span>
            <span className="stat-value">{stats.totalPackages}</span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Vulnerable Packages</span>
            <span className="stat-value stat-warning">
              {stats.vulnerablePackages}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Critical Issues</span>
            <span className="stat-value stat-danger">
              {stats.criticalIssues}
            </span>
          </div>
          <div className="stat-item">
            <span className="stat-label">Last Scan</span>
            <span className="stat-value">{stats.lastScan}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
