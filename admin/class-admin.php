<?php
/**
 * Admin area functionality.
 *
 * @package FairSecurityDashboard
 */

/**
 * Admin class.
 */
class Fair_Security_Dashboard_Admin {

    /**
     * The ID of this plugin.
     *
     * @var string
     */
    private $plugin_name;

    /**
     * The version of this plugin.
     *
     * @var string
     */
    private $version;

    /**
     * Initialize the class and set its properties.
     *
     * @param string $plugin_name The name of this plugin.
     * @param string $version     The version of this plugin.
     */
    public function __construct( $plugin_name, $version ) {
        $this->plugin_name = $plugin_name;
        $this->version     = $version;
    }

    /**
     * Register admin menu pages.
     */
    public function add_admin_menu() {
        // Main menu page
        add_menu_page(
            __( 'FAIR Security Dashboard', 'fair-security-dashboard' ),
            __( 'FAIR Security', 'fair-security-dashboard' ),
            'manage_options',
            'fair-security-dashboard',
            array( $this, 'display_dashboard_page' ),
            'dashicons-shield-alt',
            26
        );

        // Dashboard submenu (same as main page)
        add_submenu_page(
            'fair-security-dashboard',
            __( 'Dashboard', 'fair-security-dashboard' ),
            __( 'Dashboard', 'fair-security-dashboard' ),
            'manage_options',
            'fair-security-dashboard',
            array( $this, 'display_dashboard_page' )
        );

        // Vulnerabilities submenu (for future use)
        add_submenu_page(
            'fair-security-dashboard',
            __( 'Vulnerabilities', 'fair-security-dashboard' ),
            __( 'Vulnerabilities', 'fair-security-dashboard' ),
            'manage_options',
            'fair-security-vulnerabilities',
            array( $this, 'display_vulnerabilities_page' )
        );

        // Settings submenu (for future use)
        add_submenu_page(
            'fair-security-dashboard',
            __( 'Settings', 'fair-security-dashboard' ),
            __( 'Settings', 'fair-security-dashboard' ),
            'manage_options',
            'fair-security-settings',
            array( $this, 'display_settings_page' )
        );

        // Debug submenu (for development)
        add_submenu_page(
            'fair-security-dashboard',
            __( 'API Debug', 'fair-security-dashboard' ),
            __( 'API Debug', 'fair-security-dashboard' ),
            'manage_options',
            'fair-security-debug',
            array( $this, 'display_debug_page' )
        );
    }

    /**
     * Enqueue admin styles.
     *
     * @param string $hook The current admin page hook.
     */
    public function enqueue_styles( $hook ) {
        // Only load on our plugin pages
        if ( strpos( $hook, 'fair-security' ) === false ) {
            return;
        }

        wp_enqueue_style(
            $this->plugin_name,
            FAIR_SECURITY_DASHBOARD_URL . 'admin/css/admin.css',
            array(),
            $this->version,
            'all'
        );
    }

    /**
     * Enqueue admin scripts.
     *
     * @param string $hook The current admin page hook.
     */
    public function enqueue_scripts( $hook ) {
        // Only load on our plugin pages
        if ( strpos( $hook, 'fair-security' ) === false ) {
            return;
        }

        // Determine which React bundle to load based on the page
        $bundle_name = '';
        if ( strpos( $hook, 'fair-security-dashboard' ) !== false ) {
            $bundle_name = 'dashboard';
        } elseif ( strpos( $hook, 'fair-security-vulnerabilities' ) !== false ) {
            $bundle_name = 'vulnerabilities';
        } elseif ( strpos( $hook, 'fair-security-settings' ) !== false ) {
            $bundle_name = 'settings';
        } elseif ( strpos( $hook, 'fair-security-debug' ) !== false ) {
            $bundle_name = 'debug';
        }

        // Load React bundle if available
        if ( $bundle_name && file_exists( FAIR_SECURITY_DASHBOARD_PATH . 'build/' . $bundle_name . '.bundle.js' ) ) {
            wp_enqueue_script(
                $this->plugin_name . '-' . $bundle_name,
                FAIR_SECURITY_DASHBOARD_URL . 'build/' . $bundle_name . '.bundle.js',
                array(),
                $this->version,
                true
            );

            // Localize script for AJAX and REST API
            wp_localize_script(
                $this->plugin_name . '-' . $bundle_name,
                'fairSecurityDashboard',
                array(
                    'ajaxUrl'   => admin_url( 'admin-ajax.php' ),
                    'nonce'     => wp_create_nonce( 'fair_security_dashboard_nonce' ),
                    'restUrl'   => rest_url( 'fair-security/v1' ),
                    'restNonce' => wp_create_nonce( 'wp_rest' ),
                )
            );
        }
    }

    /**
     * Display the main dashboard page.
     */
    public function display_dashboard_page() {
        require_once FAIR_SECURITY_DASHBOARD_PATH . 'admin/views/dashboard.php';
    }

    /**
     * Display the vulnerabilities page.
     */
    public function display_vulnerabilities_page() {
        require_once FAIR_SECURITY_DASHBOARD_PATH . 'admin/views/vulnerabilities.php';
    }

    /**
     * Display the settings page.
     */
    public function display_settings_page() {
        require_once FAIR_SECURITY_DASHBOARD_PATH . 'admin/views/settings.php';
    }

    /**
     * Display the debug page.
     */
    public function display_debug_page() {
        require_once FAIR_SECURITY_DASHBOARD_PATH . 'admin/views/debug.php';
    }
}
