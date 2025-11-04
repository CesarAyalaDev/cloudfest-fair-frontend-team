<?php
/**
 * Fired during plugin deactivation.
 *
 * @package FairSecurityDashboard
 */

/**
 * Deactivator class.
 */
class Fair_Security_Dashboard_Deactivator {

    /**
     * Plugin deactivation logic.
     *
     * @since 0.1.0
     */
    public static function deactivate() {
        // Clean up tasks if needed
        // Note: Don't remove data on deactivation, only on uninstall

        // Flush rewrite rules
        flush_rewrite_rules();
    }
}
