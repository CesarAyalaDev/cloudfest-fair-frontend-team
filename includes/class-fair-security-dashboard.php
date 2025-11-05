<?php
/**
 * The core plugin class.
 *
 * @package FairSecurityDashboard
 */

/**
 * Main plugin class.
 */
class Fair_Security_Dashboard {

    /**
     * The loader that's responsible for maintaining and registering all hooks.
     *
     * @var Fair_Security_Dashboard_Loader
     */
    protected $loader;

    /**
     * The unique identifier of this plugin.
     *
     * @var string
     */
    protected $plugin_name;

    /**
     * The current version of the plugin.
     *
     * @var string
     */
    protected $version;

    /**
     * Initialize the class and set its properties.
     */
    public function __construct() {
        $this->version     = FAIR_SECURITY_DASHBOARD_VERSION;
        $this->plugin_name = 'fair-security-dashboard';

        $this->load_dependencies();
        $this->define_admin_hooks();
        $this->define_rest_api_hooks();
    }

    /**
     * Load the required dependencies for this plugin.
     */
    private function load_dependencies() {
        // Load the loader class
        require_once FAIR_SECURITY_DASHBOARD_PATH . 'includes/class-loader.php';

        // Load admin-specific functionality
        require_once FAIR_SECURITY_DASHBOARD_PATH . 'admin/class-admin.php';

        // Load REST API functionality
        require_once FAIR_SECURITY_DASHBOARD_PATH . 'includes/class-rest-api.php';

        // Load API integration classes (for future use)
        // require_once FAIR_SECURITY_DASHBOARD_PATH . 'includes/class-patchstack-api.php';
        // require_once FAIR_SECURITY_DASHBOARD_PATH . 'includes/class-fair-api.php';

        $this->loader = new Fair_Security_Dashboard_Loader();
    }

    /**
     * Register all hooks related to the admin area functionality.
     */
    private function define_admin_hooks() {
        $plugin_admin = new Fair_Security_Dashboard_Admin( $this->get_plugin_name(), $this->get_version() );

        // Add menu pages
        $this->loader->add_action( 'admin_menu', $plugin_admin, 'add_admin_menu' );

        // Enqueue admin styles and scripts
        $this->loader->add_action( 'admin_enqueue_scripts', $plugin_admin, 'enqueue_styles' );
        $this->loader->add_action( 'admin_enqueue_scripts', $plugin_admin, 'enqueue_scripts' );

        // AJAX handlers (for future use)
        // $this->loader->add_action( 'wp_ajax_fair_check_vulnerabilities', $plugin_admin, 'ajax_check_vulnerabilities' );
    }

    /**
     * Register all hooks related to the REST API functionality.
     */
    private function define_rest_api_hooks() {
        $plugin_rest_api = new Fair_Security_Dashboard_REST_API();

        // Register REST API routes
        $this->loader->add_action( 'rest_api_init', $plugin_rest_api, 'register_routes' );
    }

    /**
     * Run the loader to execute all hooks.
     */
    public function run() {
        $this->loader->run();
    }

    /**
     * Get the plugin name.
     *
     * @return string
     */
    public function get_plugin_name() {
        return $this->plugin_name;
    }

    /**
     * Get the version number.
     *
     * @return string
     */
    public function get_version() {
        return $this->version;
    }
}
