# WordPress REST API Client

This directory contains the TypeScript API client for fetching WordPress plugin data via the custom REST API.

## Usage

### Basic Example

```typescript
import { wordpressAPI } from './api/wordpress';
import { WordPressPlugin } from './types/wordpress';

// Get all installed plugins
async function loadPlugins() {
  try {
    const data = await wordpressAPI.getPlugins();
    console.log(`Found ${data.total} plugins`);
    console.log(`${data.active_count} are active`);
    console.log(data.plugins);
  } catch (error) {
    console.error('Failed to fetch plugins:', error);
  }
}

// Get a specific plugin by slug
async function loadPlugin(slug: string) {
  try {
    const plugin = await wordpressAPI.getPluginBySlug(slug);
    console.log(`Plugin: ${plugin.name} v${plugin.version}`);
    console.log(`Active: ${plugin.is_active}`);
  } catch (error) {
    console.error(`Failed to fetch plugin ${slug}:`, error);
  }
}
```

### React Component Example

```typescript
import React, { useEffect, useState } from 'react';
import { wordpressAPI } from './api/wordpress';
import { WordPressPlugin } from './types/wordpress';

function PluginList() {
  const [plugins, setPlugins] = useState<WordPressPlugin[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchPlugins() {
      try {
        const data = await wordpressAPI.getPlugins();
        setPlugins(data.plugins);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Unknown error');
      } finally {
        setLoading(false);
      }
    }

    fetchPlugins();
  }, []);

  if (loading) return <div>Loading plugins...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {plugins.map(plugin => (
        <li key={plugin.file}>
          {plugin.name} v{plugin.version}
          {plugin.is_active && <span> (Active)</span>}
        </li>
      ))}
    </ul>
  );
}
```

## API Endpoints

### GET /fair-security/v1/plugins

Returns all installed WordPress plugins.

**Response:**
```json
{
  "plugins": [
    {
      "file": "plugin-name/plugin-name.php",
      "name": "Plugin Name",
      "version": "1.0.0",
      "author": "Author Name",
      "author_uri": "https://example.com",
      "description": "Plugin description",
      "plugin_uri": "https://example.com/plugin",
      "slug": "plugin-name",
      "is_active": true,
      "network_active": false,
      "text_domain": "plugin-name",
      "requires_wp": "5.0",
      "requires_php": "7.4"
    }
  ],
  "total": 15,
  "active_count": 8
}
```

### GET /fair-security/v1/plugins/{slug}

Returns a single plugin by slug.

**Parameters:**
- `slug` (string, required): Plugin slug or file path

**Response:**
```json
{
  "file": "plugin-name/plugin-name.php",
  "name": "Plugin Name",
  "version": "1.0.0",
  ...
}
```

**Error Response (404):**
```json
{
  "code": "plugin_not_found",
  "message": "Plugin not found.",
  "data": {
    "status": 404
  }
}
```

## Authentication

The API uses WordPress REST API authentication with the `X-WP-Nonce` header. The nonce is automatically provided by WordPress via `wp_localize_script()` and is included in all requests by the API client.

**Required Capability:** `manage_options` (typically Administrator role)

## Error Handling

The API client throws errors for:
- Network failures
- HTTP error responses (4xx, 5xx)
- Invalid JSON responses
- Missing `fairSecurityDashboard` global object

Always wrap API calls in try-catch blocks:

```typescript
try {
  const data = await wordpressAPI.getPlugins();
  // Handle success
} catch (error) {
  if (error instanceof Error) {
    console.error('API Error:', error.message);
  }
  // Handle error (show user message, etc.)
}
```

## Testing

To test the REST API endpoint directly:

```bash
# Get all plugins (requires authentication)
curl -X GET 'http://localhost:8888/wp-json/fair-security/v1/plugins' \
  -H 'X-WP-Nonce: YOUR_NONCE_HERE' \
  --cookie 'wordpress_logged_in_xxx=...'

# Get specific plugin
curl -X GET 'http://localhost:8888/wp-json/fair-security/v1/plugins/akismet' \
  -H 'X-WP-Nonce: YOUR_NONCE_HERE' \
  --cookie 'wordpress_logged_in_xxx=...'
```

Or test in the browser console (when logged into WordPress admin):

```javascript
// Test the API endpoint
fetch(fairSecurityDashboard.restUrl + '/plugins', {
  headers: {
    'X-WP-Nonce': fairSecurityDashboard.restNonce
  }
})
  .then(res => res.json())
  .then(data => console.log(data));
```
