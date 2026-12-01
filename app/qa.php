<?php
/**
 * Kitstarter QA reviews on the real site.
 *
 * Master copy: kitstarter-next/wordpress/plugins/kitstarter-qa.php. The same file goes in every
 * Kitstarter plugin (Etch: includes/qa.php, Bricks: includes/qa.php, Elementor: app/qa.php); the
 * first plugin that loads it wins, so two Kitstarter plugins on one site don't clash.
 *
 * A review on Kitstarter (/qa) opens the site in a frame. With this file it opens the site itself
 * instead of a copy through Kitstarter's proxy, so forms, logins, scripts and unpublished pages work.
 * A page opened as ?ks-qa=1&ks-qa-parent=<Kitstarter's origin> may be framed by that origin only, and
 * loads the review's script from it (qa-frame.js). The script only answers that origin's window, so
 * the parameters alone do nothing anywhere else. The review asks GET /wp-json/kitstarter/v1/qa first
 * to know a plugin is here.
 *
 * Kitstarter's origin is KITSTARTER_SITE_URL's (kitstarter.io; the kitstarter-env mu-plugin points
 * local and staging sites at theirs), or any https *.kitstarter.io, or localhost on a local site.
 * Turn reviews off with: add_filter( 'kitstarter_qa_enabled', '__return_false' );
 * Allow another origin with the 'kitstarter_qa_parents' filter (an array of origins).
 *
 * @package Kitstarter
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

// Another Kitstarter plugin loaded it already.
if ( defined( 'KITSTARTER_QA_LOADED' ) ) {
	return;
}
define( 'KITSTARTER_QA_LOADED', __FILE__ );

/** Whether reviews may open this site. */
function kitstarter_qa_enabled() {
	return (bool) apply_filters( 'kitstarter_qa_enabled', true );
}

/** An address's origin (scheme://host[:port]), lowercase, or '' when it isn't one. */
function kitstarter_qa_origin( $url ) {
	$parts = wp_parse_url( (string) $url );
	if ( empty( $parts['scheme'] ) || empty( $parts['host'] ) || ! in_array( $parts['scheme'], array( 'http', 'https' ), true ) ) {
		return '';
	}
	return strtolower( $parts['scheme'] . '://' . $parts['host'] . ( isset( $parts['port'] ) ? ':' . (int) $parts['port'] : '' ) );
}

/**
 * The review's origin from ?ks-qa-parent, when it may open the site, else ''.
 */
function kitstarter_qa_parent() {
	static $parent = null;
	if ( null !== $parent ) {
		return $parent;
	}
	$parent = '';
	if ( is_admin() || ! kitstarter_qa_enabled() || empty( $_GET['ks-qa'] ) || empty( $_GET['ks-qa-parent'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- a read-only display mode.
		return $parent;
	}
	$value  = sanitize_text_field( wp_unslash( $_GET['ks-qa-parent'] ) ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended
	$origin = kitstarter_qa_origin( $value );
	if ( ! $origin || untrailingslashit( strtolower( $value ) ) !== $origin ) {
		return $parent;
	}
	$host    = (string) wp_parse_url( $origin, PHP_URL_HOST );
	$allowed = array_filter(
		(array) apply_filters(
			'kitstarter_qa_parents',
			array( kitstarter_qa_origin( defined( 'KITSTARTER_SITE_URL' ) ? KITSTARTER_SITE_URL : 'https://kitstarter.io' ) )
		)
	);
	$ok = in_array( $origin, $allowed, true )
		|| ( 0 === strpos( $origin, 'https://' ) && preg_match( '/(^|\.)kitstarter\.io$/', $host ) )
		|| ( in_array( wp_get_environment_type(), array( 'local', 'development' ), true ) && in_array( $host, array( 'localhost', '127.0.0.1' ), true ) );

	$parent = $ok ? $origin : '';
	return $parent;
}

/** The page's own address, without the review's parameters (what the review shows and stores). */
function kitstarter_qa_page_url() {
	$host = isset( $_SERVER['HTTP_HOST'] ) ? sanitize_text_field( wp_unslash( $_SERVER['HTTP_HOST'] ) ) : (string) wp_parse_url( home_url(), PHP_URL_HOST );
	$uri  = isset( $_SERVER['REQUEST_URI'] ) ? esc_url_raw( wp_unslash( $_SERVER['REQUEST_URI'] ) ) : '/';
	return remove_query_arg( array( 'ks-qa', 'ks-qa-parent', 'ks-qa-v' ), ( is_ssl() ? 'https' : 'http' ) . '://' . $host . $uri );
}

// The review may frame the page: only its origin. Some security plugins send X-Frame-Options too.
add_action(
	'send_headers',
	function () {
		$parent = kitstarter_qa_parent();
		if ( ! $parent ) {
			return;
		}
		header_remove( 'X-Frame-Options' );
		header( "Content-Security-Policy: frame-ancestors 'self' " . $parent );
		header( 'Cache-Control: no-store' );
	},
	99
);

// No admin bar over the page under review, and no full-page caching of it.
add_action(
	'init',
	function () {
		if ( ! kitstarter_qa_parent() ) {
			return;
		}
		add_filter( 'show_admin_bar', '__return_false' );
		if ( ! defined( 'DONOTCACHEPAGE' ) ) {
			define( 'DONOTCACHEPAGE', true );
		}
	}
);

// The review's script, first in <head>, from Kitstarter itself.
add_action(
	'wp_head',
	function () {
		$parent = kitstarter_qa_parent();
		if ( ! $parent ) {
			return;
		}
		printf(
			'<script src="%1$s" data-parent="%2$s" data-page="%3$s" data-mode="direct"></script>' . "\n", // phpcs:ignore WordPress.WP.EnqueuedResources.NonEnqueuedScript -- must run before the page's own scripts.
			esc_url( $parent . '/qa-frame.js' ),
			esc_attr( $parent ),
			esc_url( kitstarter_qa_page_url() )
		);
	},
	0
);

// The review asks this to know it can open the site itself.
add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'kitstarter/v1',
			'/qa',
			array(
				'methods'             => 'GET',
				'permission_callback' => '__return_true',
				'callback'            => function () {
					return rest_ensure_response(
						array(
							'qa'     => kitstarter_qa_enabled(),
							// The plugin whose copy answered (its folder).
							'plugin' => basename( dirname( KITSTARTER_QA_LOADED, 2 ) ),
						)
					);
				},
			)
		);
	}
);
