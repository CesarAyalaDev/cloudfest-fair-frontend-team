/**
 * Type definitions for WordPress plugin data
 */

/**
 * WordPress plugin information returned by the REST API
 */
export interface WordPressPlugin {
  /** Plugin file path (e.g., "plugin-name/plugin-name.php") */
  file: string;

  /** Plugin display name */
  name: string;

  /** Plugin version */
  version: string;

  /** Plugin author name */
  author: string;

  /** Plugin author URI */
  author_uri: string;

  /** Plugin description */
  description: string;

  /** Plugin URI */
  plugin_uri: string;

  /** Plugin slug (directory name) */
  slug: string;

  /** Whether the plugin is currently active */
  is_active: boolean;

  /** Whether the plugin is network active (multisite) */
  network_active: boolean;

  /** Plugin text domain for translations */
  text_domain: string;

  /** Minimum required WordPress version */
  requires_wp: string;

  /** Minimum required PHP version */
  requires_php: string;
}

/**
 * Response from the /plugins endpoint
 */
export interface PluginsResponse {
  /** Array of all installed plugins */
  plugins: WordPressPlugin[];

  /** Total number of plugins */
  total: number;

  /** Number of active plugins */
  active_count: number;
}
