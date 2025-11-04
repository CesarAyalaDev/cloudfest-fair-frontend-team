const VulnerabilitiesTable = ({ vulnerabilities, loading }) => {
  if (loading) {
    return (
      <div className="fair-security-table">
        <p className="no-data">Loading vulnerabilities...</p>
      </div>
    );
  }

  if (vulnerabilities.length === 0) {
    return (
      <div className="fair-security-table">
        <p className="no-data">
          No vulnerabilities found. This is good news!
        </p>
      </div>
    );
  }

  return (
    <div className="fair-security-table">
      <table className="wp-list-table widefat fixed striped">
        <thead>
          <tr>
            <th>Package</th>
            <th>Version</th>
            <th>Severity</th>
            <th>CVE ID</th>
            <th>Status</th>
            <th>Detected</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {vulnerabilities.map((vuln, index) => (
            <tr key={index}>
              <td>
                <strong>{vuln.package}</strong>
              </td>
              <td>{vuln.version}</td>
              <td>
                <span className={`severity-badge severity-${vuln.severity}`}>
                  {vuln.severity}
                </span>
              </td>
              <td>{vuln.cveId}</td>
              <td>
                <span className={`status-badge status-${vuln.status}`}>
                  {vuln.status}
                </span>
              </td>
              <td>{vuln.detectedAt}</td>
              <td>
                <button className="button button-small">View Details</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default VulnerabilitiesTable;
