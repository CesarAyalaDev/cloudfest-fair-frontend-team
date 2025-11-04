import { useState } from 'react';

const SettingsForm = ({ settings, onSave, saving }) => {
  const [formData, setFormData] = useState(settings);

  const handleChange = (field, value) => {
    setFormData({
      ...formData,
      [field]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="fair-settings-form">
      <div className="settings-section">
        <h2>PatchStack API Configuration</h2>
        <table className="form-table">
          <tbody>
            <tr>
              <th scope="row">
                <label htmlFor="patchstack-api-key">API Key</label>
              </th>
              <td>
                <input
                  type="password"
                  id="patchstack-api-key"
                  className="regular-text"
                  value={formData.patchstackApiKey}
                  onChange={(e) => handleChange('patchstackApiKey', e.target.value)}
                  placeholder="Enter your PatchStack API key"
                />
                <p className="description">
                  Enter your PatchStack API key for vulnerability scanning.
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="settings-section">
        <h2>AspireCloud Configuration</h2>
        <table className="form-table">
          <tbody>
            <tr>
              <th scope="row">
                <label htmlFor="aspirecloud-url">AspireCloud URL</label>
              </th>
              <td>
                <input
                  type="url"
                  id="aspirecloud-url"
                  className="regular-text"
                  value={formData.aspireCloudUrl}
                  onChange={(e) => handleChange('aspireCloudUrl', e.target.value)}
                  placeholder="http://aspirecloud:80"
                />
                <p className="description">
                  URL for the AspireCloud package API (use container name for
                  Docker: http://aspirecloud:80).
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="settings-section">
        <h2>Security Policy</h2>
        <table className="form-table">
          <tbody>
            <tr>
              <th scope="row">
                <label htmlFor="policy-mode">Policy Mode</label>
              </th>
              <td>
                <select
                  id="policy-mode"
                  value={formData.policyMode}
                  onChange={(e) => handleChange('policyMode', e.target.value)}
                >
                  <option value="monitor">Monitor Only</option>
                  <option value="flag">Flag Vulnerabilities</option>
                  <option value="block">Block Vulnerable Packages</option>
                </select>
                <p className="description">
                  Choose how the system should handle vulnerable packages.
                </p>
              </td>
            </tr>
            <tr>
              <th scope="row">
                <label htmlFor="min-severity">Minimum Severity</label>
              </th>
              <td>
                <select
                  id="min-severity"
                  value={formData.minSeverity}
                  onChange={(e) => handleChange('minSeverity', e.target.value)}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="critical">Critical</option>
                </select>
                <p className="description">
                  Only take action on vulnerabilities at or above this severity
                  level.
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="settings-section">
        <h2>Scan Configuration</h2>
        <table className="form-table">
          <tbody>
            <tr>
              <th scope="row">
                <label htmlFor="scan-frequency">Scan Frequency</label>
              </th>
              <td>
                <select
                  id="scan-frequency"
                  value={formData.scanFrequency}
                  onChange={(e) => handleChange('scanFrequency', e.target.value)}
                >
                  <option value="manual">Manual Only</option>
                  <option value="hourly">Every Hour</option>
                  <option value="daily">Daily</option>
                  <option value="weekly">Weekly</option>
                </select>
                <p className="description">
                  How often to automatically scan for vulnerabilities.
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p className="submit">
        <button
          type="submit"
          className="button button-primary"
          disabled={saving}
        >
          {saving ? 'Saving...' : 'Save Changes'}
        </button>
      </p>
    </form>
  );
};

export default SettingsForm;
