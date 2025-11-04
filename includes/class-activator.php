<?php
/**
 * Fired during plugin activation.
 *
 * @package FairSecurityDashboard
 */

/**
 * Activator class.
 */
class Fair_Security_Dashboard_Activator {

    /**
     * Plugin activation logic.
     *
     * @since 0.1.0
     */
    public static function activate() {
        // Set up default options
        add_option( 'fair_security_dashboard_version', FAIR_SECURITY_DASHBOARD_VERSION );

        // Create custom database tables if needed (for future use)
        // self::create_tables();

        // Flush rewrite rules
        flush_rewrite_rules();
    }
}
