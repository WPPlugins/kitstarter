<?php
/**
 * Kitstarter Configuration
 *
 * @package Kitstarter
 * @since   1.0.0
 */

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$kitstarter_auth_url   = 'https://kitstarter.io';

/*
 * Content servers, one per editor version — the Editor Version setting picks
 * between them (see `kitstarter_content_url()`).
 *
 * Override from wp-config.php to point the editor at a local or staging server.
 * `KITSTARTER_SERVER_URL` stands in for whichever version is selected;
 * `KITSTARTER_V4_SERVER_URL` overrides the v4 library alone and wins over it:
 *
 *     define( 'KITSTARTER_SERVER_URL', 'https://el-staging.wp.local' );
 *     define( 'KITSTARTER_V4_SERVER_URL', 'https://v4-elementor.wp.local' );
 */
$kitstarter_server_url    = 'https://elementor.kitstarter.io';
$kitstarter_v4_server_url = 'https://el-v4.kitstarter.io';
