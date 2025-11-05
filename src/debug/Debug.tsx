import React, { useEffect, useState } from 'react';
import { wordpressAPI } from '../dashboard/api/wordpress';
import { WordPressPlugin, PluginsResponse } from '../dashboard/types/wordpress';

interface DebugState {
  loading: boolean;
  error: string | null;
  data: PluginsResponse | null;
  rawResponse: string;
  requestTime: number;
}

const Debug: React.FC = () => {
  const [state, setState] = useState<DebugState>({
    loading: false,
    error: null,
    data: null,
    rawResponse: '',
    requestTime: 0,
  });

  const [selectedPlugin, setSelectedPlugin] = useState<string>('');
  const [singlePluginData, setSinglePluginData] = useState<WordPressPlugin | null>(null);
  const [singlePluginError, setSinglePluginError] = useState<string | null>(null);

  const fetchAllPlugins = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    const startTime = performance.now();

    try {
      const data = await wordpressAPI.getPlugins();
      const endTime = performance.now();
      const requestTime = endTime - startTime;

      setState({
        loading: false,
        error: null,
        data,
        rawResponse: JSON.stringify(data, null, 2),
        requestTime,
      });
    } catch (error) {
      const endTime = performance.now();
      const requestTime = endTime - startTime;

      setState({
        loading: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        data: null,
        rawResponse: '',
        requestTime,
      });
    }
  };

  const fetchSinglePlugin = async (slug: string) => {
    if (!slug) return;

    setSinglePluginError(null);
    setSinglePluginData(null);

    try {
      const data = await wordpressAPI.getPluginBySlug(slug);
      setSinglePluginData(data);
    } catch (error) {
      setSinglePluginError(error instanceof Error ? error.message : 'Unknown error');
    }
  };

  const testRawFetch = async () => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    const startTime = performance.now();

    try {
      const response = await fetch(window.fairSecurityDashboard.restUrl + '/plugins', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'X-WP-Nonce': window.fairSecurityDashboard.restNonce,
        },
        credentials: 'same-origin',
      });

      const endTime = performance.now();
      const requestTime = endTime - startTime;

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      setState({
        loading: false,
        error: null,
        data,
        rawResponse: JSON.stringify(data, null, 2),
        requestTime,
      });
    } catch (error) {
      const endTime = performance.now();
      const requestTime = endTime - startTime;

      setState({
        loading: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        data: null,
        rawResponse: '',
        requestTime,
      });
    }
  };

  useEffect(() => {
    // Auto-fetch on mount
    fetchAllPlugins();
  }, []);

  return (
    <div className="fair-debug-container">
      <div className="debug-header">
        <h2>WordPress REST API Debugger</h2>
        <p>Test the <code>/fair-security/v1/plugins</code> endpoint</p>
      </div>

      <div className="debug-info-panel">
        <h3>Configuration</h3>
        <table className="debug-info-table">
          <tbody>
            <tr>
              <td><strong>REST URL:</strong></td>
              <td><code>{window.fairSecurityDashboard?.restUrl || 'Not available'}</code></td>
            </tr>
            <tr>
              <td><strong>AJAX URL:</strong></td>
              <td><code>{window.fairSecurityDashboard?.ajaxUrl || 'Not available'}</code></td>
            </tr>
            <tr>
              <td><strong>Nonce:</strong></td>
              <td><code>{window.fairSecurityDashboard?.restNonce ? '✓ Present' : '✗ Missing'}</code></td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="debug-actions">
        <button
          onClick={fetchAllPlugins}
          disabled={state.loading}
          className="button button-primary"
        >
          {state.loading ? 'Loading...' : 'Fetch All Plugins (API Client)'}
        </button>

        <button
          onClick={testRawFetch}
          disabled={state.loading}
          className="button button-secondary"
        >
          {state.loading ? 'Loading...' : 'Fetch All Plugins (Raw Fetch)'}
        </button>
      </div>

      {state.requestTime > 0 && (
        <div className="debug-timing">
          Request completed in <strong>{state.requestTime.toFixed(2)}ms</strong>
        </div>
      )}

      {state.error && (
        <div className="notice notice-error">
          <p><strong>Error:</strong> {state.error}</p>
        </div>
      )}

      {state.data && (
        <div className="debug-results">
          <div className="debug-summary">
            <h3>Summary</h3>
            <div className="summary-stats">
              <div className="stat-card">
                <div className="stat-value">{state.data.total}</div>
                <div className="stat-label">Total Plugins</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{state.data.active_count}</div>
                <div className="stat-label">Active Plugins</div>
              </div>
              <div className="stat-card">
                <div className="stat-value">{state.data.total - state.data.active_count}</div>
                <div className="stat-label">Inactive Plugins</div>
              </div>
            </div>
          </div>

          <div className="debug-plugin-list">
            <h3>Installed Plugins</h3>
            <table className="wp-list-table widefat fixed striped">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Version</th>
                  <th>Slug</th>
                  <th>Status</th>
                  <th>Author</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {state.data.plugins.map((plugin) => (
                  <tr key={plugin.file}>
                    <td><strong>{plugin.name}</strong></td>
                    <td>{plugin.version}</td>
                    <td><code>{plugin.slug}</code></td>
                    <td>
                      {plugin.is_active ? (
                        <span className="plugin-status active">Active</span>
                      ) : (
                        <span className="plugin-status inactive">Inactive</span>
                      )}
                      {plugin.network_active && (
                        <span className="plugin-status network"> Network</span>
                      )}
                    </td>
                    <td>{plugin.author}</td>
                    <td>
                      <button
                        onClick={() => {
                          setSelectedPlugin(plugin.slug);
                          fetchSinglePlugin(plugin.slug);
                        }}
                        className="button button-small"
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="debug-raw-response">
            <h3>Raw JSON Response</h3>
            <pre>{state.rawResponse}</pre>
          </div>
        </div>
      )}

      {selectedPlugin && (
        <div className="debug-single-plugin">
          <h3>Single Plugin Details: {selectedPlugin}</h3>

          {singlePluginError && (
            <div className="notice notice-error">
              <p><strong>Error:</strong> {singlePluginError}</p>
            </div>
          )}

          {singlePluginData && (
            <div className="plugin-details">
              <table className="form-table">
                <tbody>
                  <tr>
                    <th>Name:</th>
                    <td>{singlePluginData.name}</td>
                  </tr>
                  <tr>
                    <th>Version:</th>
                    <td>{singlePluginData.version}</td>
                  </tr>
                  <tr>
                    <th>File:</th>
                    <td><code>{singlePluginData.file}</code></td>
                  </tr>
                  <tr>
                    <th>Slug:</th>
                    <td><code>{singlePluginData.slug}</code></td>
                  </tr>
                  <tr>
                    <th>Author:</th>
                    <td>{singlePluginData.author}</td>
                  </tr>
                  <tr>
                    <th>Author URI:</th>
                    <td>{singlePluginData.author_uri || 'N/A'}</td>
                  </tr>
                  <tr>
                    <th>Plugin URI:</th>
                    <td>{singlePluginData.plugin_uri || 'N/A'}</td>
                  </tr>
                  <tr>
                    <th>Description:</th>
                    <td dangerouslySetInnerHTML={{ __html: singlePluginData.description }}></td>
                  </tr>
                  <tr>
                    <th>Active:</th>
                    <td>{singlePluginData.is_active ? 'Yes' : 'No'}</td>
                  </tr>
                  <tr>
                    <th>Network Active:</th>
                    <td>{singlePluginData.network_active ? 'Yes' : 'No'}</td>
                  </tr>
                  <tr>
                    <th>Text Domain:</th>
                    <td>{singlePluginData.text_domain}</td>
                  </tr>
                  <tr>
                    <th>Requires WP:</th>
                    <td>{singlePluginData.requires_wp || 'N/A'}</td>
                  </tr>
                  <tr>
                    <th>Requires PHP:</th>
                    <td>{singlePluginData.requires_php || 'N/A'}</td>
                  </tr>
                </tbody>
              </table>

              <h4>Raw JSON:</h4>
              <pre>{JSON.stringify(singlePluginData, null, 2)}</pre>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Debug;
