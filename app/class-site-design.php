<?php
/**
 * Kitstarter Design on the site.
 *
 * A Kitstarter item in the WordPress toolbar, on the site's own pages, that
 * opens Kitstarter Design over the page being looked at — to change a colour
 * or a font size and see it on the real page without opening Elementor.
 *
 * Nothing loads until it's clicked: the toolbar gets the item and a small
 * script, and the first click loads React, the builder bundle and its styles
 * (the same build/builder.js as the editor, which sees `site: true` and mounts
 * only the Design panel — src/builder/site.tsx). Later clicks show and hide it.
 *
 * Saving needs what the editor needs: the variables and tag styles are written
 * through Elementor's REST API, which asks for manage_options, and the rest
 * through Kitstarter's own requests (edit_theme_options).
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Site_Design
 */
class Site_Design {

	const NODE = 'kitstarter-design';

	public function __construct() {
		add_action( 'admin_bar_menu', array( $this, 'toolbar' ), 81 );
		add_action( 'wp_enqueue_scripts', array( $this, 'loader' ) );
	}

	/** On a page of the site, for someone who may change the design, with Elementor 4. */
	private static function available() {
		if ( is_admin() || ! is_admin_bar_showing() ) {
			return false;
		}
		// Not inside Elementor's own preview: the editor has its own button.
		if ( isset( $_GET['elementor-preview'] ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- only reads where it is.
			return false;
		}
		if ( ! current_user_can( 'manage_options' ) || ! current_user_can( 'edit_theme_options' ) ) {
			return false;
		}
		return function_exists( 'kitstarter_is_v4_compatible' ) && kitstarter_is_v4_compatible();
	}

	/**
	 * The toolbar item, after Edit with Elementor.
	 *
	 * @param \WP_Admin_Bar $bar The toolbar.
	 */
	public function toolbar( $bar ) {
		if ( ! self::available() ) {
			return;
		}
		$icon = '<svg width="16" height="16" viewBox="-1 -1 48 48" fill="currentColor" aria-hidden="true" style="vertical-align:-3px;margin-right:6px"><path d="M15 0H5C2.239 0 0 2.239 0 5v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5Z"/><path d="M36 20c5.523 0 10-4.477 10-10S41.523 0 36 0 26 4.477 26 10s4.477 10 10 10Z"/><path d="M0 26h20v20c-6.667 0-11.667-1.667-15-5S0 32.667 0 26Z"/><path d="M36 26l10 10-10 10-10-10 10-10Z"/></svg>';
		$bar->add_node(
			array(
				'id'    => self::NODE,
				'title' => $icon . esc_html__( 'Kitstarter', 'kitstarter' ),
				'href'  => '#kitstarter-design',
				'meta'  => array( 'title' => esc_attr__( 'Open Kitstarter Framework on this page', 'kitstarter' ) ),
			)
		);
	}

	/** A script's URL as WordPress would print it. */
	private static function script_url( $handle ) {
		$scripts = wp_scripts();
		$script  = $scripts->registered[ $handle ] ?? null;
		if ( ! $script || ! $script->src ) {
			return '';
		}
		$src = $script->src;
		if ( ! preg_match( '|^(https?:)?//|', $src ) ) {
			$src = $scripts->base_url . $src;
		}
		return add_query_arg( 'ver', $script->ver ? $script->ver : get_bloginfo( 'version' ), $src );
	}

	/** The click handler, and what it needs to load the panel. */
	public function loader() {
		if ( ! self::available() ) {
			return;
		}
		$built = KITSTARTER_PATH . 'build/builder.js';
		$asset = require KITSTARTER_PATH . 'build/builder.asset.php';
		$ver   = $asset['version'] . '.' . (int) @filemtime( $built ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- a missing build just loses the cache-busting part.

		$data         = apply_filters( 'kitstarter/data/scripts', Builder::get_localize_data() );
		$data['site'] = true;

		$config = array(
			'data'    => $data,
			// In order: the bundle expects React and ReactDOM as globals.
			'scripts' => array_values(
				array_filter(
					array(
						self::script_url( 'react' ),
						self::script_url( 'react-dom' ),
						add_query_arg( 'ver', $ver, KITSTARTER_URL . 'build/builder.js' ),
					)
				)
			),
			'style'   => add_query_arg( 'ver', $ver, KITSTARTER_URL . 'build/style.css' ),
		);

		wp_add_inline_script( 'admin-bar', 'window.kitstarterSiteDesign=' . wp_json_encode( $config ) . ';' . self::script() );
	}

	/** Load once on the first click, toggle after; mark the item while the panel is open. */
	private static function script() {
		return <<<'JS'
(function () {
	var cfg = window.kitstarterSiteDesign, state = 0, reopen = "kitstarter-design-reopen";
	function item() { return document.getElementById("wp-admin-bar-kitstarter-design"); }
	function add(src) {
		return new Promise(function (done, fail) {
			var s = document.createElement("script");
			s.src = src; s.async = false; s.onload = done; s.onerror = fail;
			document.body.appendChild(s);
		});
	}
	function load() {
		state = 1;
		window.kitstarter = cfg.data;
		var css = document.createElement("link");
		css.rel = "stylesheet"; css.id = "kitstarter-builder-site-css"; css.href = cfg.style;
		document.head.appendChild(css);
		var list = cfg.scripts.filter(function (src, i) { return !(i === 0 && window.React) && !(i === 1 && window.ReactDOM); });
		list.reduce(function (p, src) { return p.then(function () { return add(src); }); }, Promise.resolve())
			.then(function () { state = 2; })
			.catch(function () { state = 0; alert("Kitstarter Framework couldn't load. Reload the page and try again."); });
	}
	function open(event) {
		if (event) event.preventDefault();
		if (state === 2) window.dispatchEvent(new CustomEvent("kitstarter:design-toggle"));
		else if (state === 0) load();
	}
	document.addEventListener("click", function (event) {
		var link = event.target.closest && event.target.closest("#wp-admin-bar-kitstarter-design > .ab-item");
		if (link) open(event);
	});
	window.addEventListener("kitstarter:design-state", function (event) {
		var li = item();
		if (li) li.classList.toggle("hover", Boolean(event.detail && event.detail.open));
	});
	// Opened again after a reload it asked for (turning the framework on or off),
	// or from the settings page's "Open Kitstarter Design" (?kitstarter-design=open).
	var asked = false;
	try { asked = Boolean(sessionStorage.getItem(reopen)); } catch (e) {}
	try {
		var url = new URL(window.location.href);
		if (url.searchParams.get("kitstarter-design") === "open") {
			asked = true;
			url.searchParams.delete("kitstarter-design");
			window.history.replaceState(null, "", url);
		}
	} catch (e) {}
	if (asked) { if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { open(); }); else open(); }
})();
JS;
	}
}
