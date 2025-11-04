<?php
/**
 * Fired when the plugin is uninstalled.
 *
 * @package FairSecurityDashboard
 */

// If uninstall not called from WordPress, then exit.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
    exit;
}

/**
 * Clean up plugin options on uninstall.
 */
function fair_security_dashboard_uninstall() {
    // Delete plugin options
    delete_option( 'fair_security_dashboard_version' );
    delete_option( 'fair_security_patchstack_api_key' );
    delete_option( 'fair_security_aspirecloud_url' );
    delete_option( 'fair_security_policy_mode' );
    delete_option( 'fair_security_min_severity' );
    delete_option( 'fair_security_scan_frequency' );

    // Drop custom tables if they were created
    global $wpdb;

    // Example: Uncomment if custom tables are used
    // $wpdb->query( "DROP TABLE IF EXISTS {$wpdb->prefix}fair_security_scans" );
    // $wpdb->query( "DROP TABLE IF EXISTS {$wpdb->prefix}fair_security_vulnerabilities" );

    // Clear any cached data
    wp_cache_flush();
}

fair_security_dashboard_uninstall();
