<?php
/**
 * Uninstall script for Kitstarter
 *
 * This file is executed when the plugin is deleted via the WordPress admin.
 * It cleans up any options, transients, or database entries created by the plugin.
 *
 * @package Kitstarter
 * @since   1.0.1
 */

// If uninstall not called from WordPress, exit.
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Clean up plugin options if any exist.
// delete_option( 'kitstarter_option_name' );.

// Clean up any transients.
// delete_transient( 'kitstarter_transient_name' );.

// Clean up user meta if needed.
// delete_metadata( 'user', 0, 'kitstarter_user_meta', '', true );.
