import { useState } from 'react';

const QuickActions = ({ onScan, onCheck, onRefresh }) => {
  const [scanning, setScanning] = useState(false);
  const [checking, setChecking] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  const handleScan = async () => {
    setScanning(true);
    try {
      await onScan();
    } finally {
      setScanning(false);
    }
  };

  const handleCheck = async () => {
    setChecking(true);
    try {
      await onCheck();
    } finally {
      setChecking(false);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    try {
      await onRefresh();
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="fair-security-actions">
      <h2>Quick Actions</h2>
      <div className="action-buttons">
        <button
          type="button"
          className="button button-primary"
          onClick={handleScan}
          disabled={scanning}
        >
          {scanning ? 'Scanning...' : 'Scan FAIR Repositories'}
        </button>
        <button
          type="button"
          className="button"
          onClick={handleCheck}
          disabled={checking}
        >
          {checking ? 'Checking...' : 'Check for Vulnerabilities'}
        </button>
        <button
          type="button"
          className="button"
          onClick={handleRefresh}
          disabled={refreshing}
        >
          {refreshing ? 'Refreshing...' : 'Refresh Data'}
        </button>
      </div>
    </div>
  );
};

export default QuickActions;
