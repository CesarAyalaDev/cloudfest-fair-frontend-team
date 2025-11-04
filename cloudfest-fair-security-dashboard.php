<?php
/**
 * Plugin Name: FAIR Security Dashboard
 * Plugin URI: https://github.com/your-org/cloudfest-fair-frontend-team
 * Description: Security dashboard for monitoring FAIR package vulnerabilities and enforcing security policies for WordPress hosting providers.
 * Version: 0.1.0
 * Author: CloudFest USA 2025 - Frontend Team
 * Author URI: https://cloudfest.com
 * License: GPL-3.0+
 * License URI: http://www.gnu.org/licenses/gpl-3.0.txt
 * Text Domain: fair-security-dashboard
 * Domain Path: /languages
 * Requires at least: 6.0
 * Requires PHP: 7.4
 *
 * @package FairSecurityDashboard
 */

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
    die;
}

/**
 * Plugin version.
 */
define( 'FAIR_SECURITY_DASHBOARD_VERSION', '0.1.0' );

/**
 * Plugin directory path.
 */
define( 'FAIR_SECURITY_DASHBOARD_PATH', plugin_dir_path( __FILE__ ) );

/**
 * Plugin directory URL.
 */
define( 'FAIR_SECURITY_DASHBOARD_URL', plugin_dir_url( __FILE__ ) );

/**
 * The code that runs during plugin activation.
 */
function activate_fair_security_dashboard() {
    require_once FAIR_SECURITY_DASHBOARD_PATH . 'includes/class-activator.php';
    Fair_Security_Dashboard_Activator::activate();
}

/**
 * The code that runs during plugin deactivation.
 */
function deactivate_fair_security_dashboard() {
    require_once FAIR_SECURITY_DASHBOARD_PATH . 'includes/class-deactivator.php';
    Fair_Security_Dashboard_Deactivator::deactivate();
}

register_activation_hook( __FILE__, 'activate_fair_security_dashboard' );
register_deactivation_hook( __FILE__, 'deactivate_fair_security_dashboard' );

/**
 * The core plugin class.
 */
require FAIR_SECURITY_DASHBOARD_PATH . 'includes/class-fair-security-dashboard.php';

/**
 * Begins execution of the plugin.
 */
function run_fair_security_dashboard() {
    $plugin = new Fair_Security_Dashboard();
    $plugin->run();
}
run_fair_security_dashboard();
