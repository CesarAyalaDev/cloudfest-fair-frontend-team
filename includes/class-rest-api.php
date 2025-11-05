<?php
/**
 * REST API functionality.
 *
 * @package FairSecurityDashboard
 */

/**
 * REST API class for exposing plugin data endpoints.
 */
class Fair_Security_Dashboard_REST_API {

	/**
	 * The namespace for the REST API.
	 *
	 * @var string
	 */
	private $namespace = 'fair-security/v1';

	/**
	 * Register REST API routes.
	 */
	public function register_routes() {
		// Get all installed plugins
		register_rest_route(
			$this->namespace,
			'/plugins',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'get_plugins' ),
				'permission_callback' => array( $this, 'check_permission' ),
			)
		);

		// Get a single plugin by slug
		register_rest_route(
			$this->namespace,
			'/plugins/(?P<slug>[a-zA-Z0-9_-]+)',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => array( $this, 'get_plugin_by_slug' ),
				'permission_callback' => array( $this, 'check_permission' ),
				'args'                => array(
					'slug' => array(
						'required'          => true,
						'validate_callback' => function( $param ) {
							return is_string( $param );
						},
					),
				),
			)
		);
	}

	/**
	 * Check if the current user has permission to access the endpoints.
	 *
	 * @return bool|WP_Error
	 */
	public function check_permission() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return new WP_Error(
				'rest_forbidden',
				__( 'You do not have permission to access this endpoint.', 'fair-security-dashboard' ),
				array( 'status' => 403 )
			);
		}
		return true;
	}

	/**
	 * Get all installed plugins.
	 *
	 * @param WP_REST_Request $request The request object.
	 * @return WP_REST_Response|WP_Error
	 */
	public function get_plugins( $request ) {
		// Include the plugin.php file if not already loaded
		if ( ! function_exists( 'get_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}

		// Get all plugins
		$all_plugins    = get_plugins();
		$active_plugins = get_option( 'active_plugins', array() );

		// Format the data
		$formatted_plugins = array();
		foreach ( $all_plugins as $plugin_file => $plugin_data ) {
			$formatted_plugins[] = $this->format_plugin_data( $plugin_file, $plugin_data, $active_plugins );
		}

		// Return response
		return new WP_REST_Response(
			array(
				'plugins'      => $formatted_plugins,
				'total'        => count( $formatted_plugins ),
				'active_count' => count( $active_plugins ),
			),
			200
		);
	}

	/**
	 * Get a single plugin by slug.
	 *
	 * @param WP_REST_Request $request The request object.
	 * @return WP_REST_Response|WP_Error
	 */
	public function get_plugin_by_slug( $request ) {
		$slug = $request->get_param( 'slug' );

		// Include the plugin.php file if not already loaded
		if ( ! function_exists( 'get_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}

		// Get all plugins
		$all_plugins    = get_plugins();
		$active_plugins = get_option( 'active_plugins', array() );

		// Find the plugin by slug
		foreach ( $all_plugins as $plugin_file => $plugin_data ) {
			$plugin_slug = dirname( $plugin_file );
			if ( $plugin_slug === $slug || $plugin_file === $slug || $plugin_file === $slug . '/' . $slug . '.php' ) {
				$formatted_plugin = $this->format_plugin_data( $plugin_file, $plugin_data, $active_plugins );
				return new WP_REST_Response( $formatted_plugin, 200 );
			}
		}

		// Plugin not found
		return new WP_Error(
			'plugin_not_found',
			__( 'Plugin not found.', 'fair-security-dashboard' ),
			array( 'status' => 404 )
		);
	}

	/**
	 * Format plugin data for API response.
	 *
	 * @param string $plugin_file    The plugin file path.
	 * @param array  $plugin_data    The plugin data from get_plugins().
	 * @param array  $active_plugins The list of active plugins.
	 * @return array Formatted plugin data.
	 */
	private function format_plugin_data( $plugin_file, $plugin_data, $active_plugins ) {
		$plugin_slug = dirname( $plugin_file );
		if ( '.' === $plugin_slug ) {
			$plugin_slug = basename( $plugin_file, '.php' );
		}

		return array(
			'file'           => $plugin_file,
			'name'           => $plugin_data['Name'],
			'version'        => $plugin_data['Version'],
			'author'         => $plugin_data['Author'],
			'author_uri'     => $plugin_data['AuthorURI'],
			'description'    => $plugin_data['Description'],
			'plugin_uri'     => $plugin_data['PluginURI'],
			'slug'           => $plugin_slug,
			'is_active'      => in_array( $plugin_file, $active_plugins, true ),
			'network_active' => is_plugin_active_for_network( $plugin_file ),
			'text_domain'    => $plugin_data['TextDomain'],
			'requires_wp'    => $plugin_data['RequiresWP'],
			'requires_php'   => $plugin_data['RequiresPHP'],
		);
	}
}
