/**
 * WordPress REST API client for fetching plugin data
 */

import { WordPressPlugin, PluginsResponse } from '../types/wordpress';

/**
 * Global fairSecurityDashboard object provided by WordPress
 */
declare global {
  interface Window {
    fairSecurityDashboard: {
      ajaxUrl: string;
      nonce: string;
      restUrl: string;
      restNonce: string;
    };
  }
}

/**
 * Base API client class for WordPress REST API
 */
class WordPressAPIClient {
  private baseUrl: string;
  private nonce: string;

  constructor() {
    if (!window.fairSecurityDashboard) {
      throw new Error('fairSecurityDashboard is not defined. Ensure WordPress localized script is loaded.');
    }

    this.baseUrl = window.fairSecurityDashboard.restUrl;
    this.nonce = window.fairSecurityDashboard.restNonce;
  }

  /**
   * Make a GET request to the REST API
   */
  private async get<T>(endpoint: string): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-WP-Nonce': this.nonce,
      },
      credentials: 'same-origin',
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Unknown error' }));
      throw new Error(error.message || `HTTP ${response.status}: ${response.statusText}`);
    }

    return response.json();
  }

  /**
   * Get all installed WordPress plugins
   */
  async getPlugins(): Promise<PluginsResponse> {
    return this.get<PluginsResponse>('/plugins');
  }

  /**
   * Get a specific plugin by slug
   */
  async getPluginBySlug(slug: string): Promise<WordPressPlugin> {
    return this.get<WordPressPlugin>(`/plugins/${slug}`);
  }
}

// Export a singleton instance
export const wordpressAPI = new WordPressAPIClient();

// Export the class for testing
export { WordPressAPIClient };
