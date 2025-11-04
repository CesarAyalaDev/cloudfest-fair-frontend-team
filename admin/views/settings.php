<?php
/**
 * Settings page view.
 *
 * @package FairSecurityDashboard
 */

// If this file is called directly, abort.
if ( ! defined( 'WPINC' ) ) {
    die;
}
?>

<div class="wrap fair-security-settings">
    <h1><?php echo esc_html( get_admin_page_title() ); ?></h1>

    <!-- React app mounts here -->
    <div id="fair-security-settings-root"></div>
</div>
