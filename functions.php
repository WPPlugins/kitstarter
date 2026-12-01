<?php
/**
 * Helper Functions
 *
 * @package Kitstarter
 * @since   1.0.0
 */

if ( ! function_exists( 'kitstarter_has_pro' ) ) {
    /**
     * Check whether the plugin is pro or not
     *
     * @return bool
     */
    function kitstarter_has_pro() {
        return defined( 'KITSTARTER_PRO_VERSION' );
    }
}

if ( ! function_exists( 'kitstarter_is_v4_compatible' ) ) {
	/**
	 * Check if Elementor V4 features (variables + classes) are active.
	 *
	 * @since 2.2.0
	 * @return bool
	 */
	function kitstarter_is_v4_compatible() {
		if ( ! class_exists( '\Elementor\Plugin' ) ) {
			return false;
		}

		/*
		 * Elementor 4.3 dropped the `e_variables` and `e_classes` experiments —
		 * both features are gated on atomic elements now, so asking for the old
		 * names reports a v4 site as v3. Look for the feature itself, and keep
		 * the experiment names for 3.x.
		 */
		if ( class_exists( '\Elementor\Modules\GlobalClasses\Global_Classes_Repository' ) ) {
			return true;
		}

		$experiments = \Elementor\Plugin::$instance->experiments;

		if ( $experiments->is_feature_active( 'e_atomic_elements' ) ) {
			return true;
		}

		return $experiments->is_feature_active( 'e_variables' ) && $experiments->is_feature_active( 'e_classes' );
	}
}

if ( ! function_exists( 'kitstarter_editor_version' ) ) {
	/**
	 * The editor version actually in force.
	 *
	 * The setting is a preference, not a promise: a site whose Elementor cannot
	 * do v4 is served v3 whatever is saved, so choosing V4 on an incompatible
	 * site does nothing rather than inserting atomic elements it cannot render.
	 *
	 * @since 2.2.0
	 * @return string One of v3, v4.
	 */
	function kitstarter_editor_version() {
		if ( ! kitstarter_is_v4_compatible() ) {
			return 'v3';
		}

		// Never chosen: Elementor 4, since the site can do it (the Kitstarter Framework,
		// DESIGN.md and an agent through MCP all assume it). A choice of v3 stays v3.
		return 'v3' === get_option( 'kitstarter_editor_version', 'v4' ) ? 'v3' : 'v4';
	}
}

if ( ! function_exists( 'kitstarter_content_url' ) ) {
	/**
 * The licence, for the content server to check.
 *
 * Kitstarter Pro activates through SureCart and keeps the licence key and the
 * activation id in `kitstarterpro_license_options`. They go to the content
 * server with each template request — from PHP, server to server, never
 * through the browser — and it asks SureCart whether they are valid before it
 * hands over a Pro template. `kitstarter/license/headers` can supply them for
 * a licence kept anywhere else.
 *
 * @return array Request headers.
 */
function kitstarter_license_headers() {
	$options = get_option( 'kitstarterpro_license_options' );
	$headers = array();

	if ( is_array( $options ) ) {
		if ( ! empty( $options['sc_license_key'] ) ) {
			$headers['X-Kitstarter-License'] = (string) $options['sc_license_key'];
		}
		if ( ! empty( $options['sc_activation_id'] ) ) {
			$headers['X-Kitstarter-Activation'] = (string) $options['sc_activation_id'];
		}
	}

	return (array) apply_filters( 'kitstarter/license/headers', $headers );
}

/**
 * Whether this site may insert Pro templates.
 *
 * Kitstarter Pro is active and its licence is activated: a key and an
 * activation id in `kitstarterpro_license_options`, the same pair
 * kitstarter_license_headers() sends. Read from the option, once a request,
 * never through `kitstarter/data/scripts`: Pro answers that filter with a live
 * SureCart request, and its licence kit erases the saved licence on any error
 * from it, a rate limit included. An agent's MCP calls (a check per template
 * listed) wiped a licence that way. Whether the licence is still good is the
 * content server's call (pro_access_allowed, cached). The panel reads the
 * filter once per editor load. `kitstarter/has_pro_access` has the last word.
 *
 * @return bool
 */
function kitstarter_has_pro_access() {
	static $activated = null;
	if ( null === $activated ) {
		$options   = get_option( 'kitstarterpro_license_options' );
		$activated = class_exists( '\\KitStarterPro\\License' ) && is_array( $options )
			&& ! empty( $options['sc_license_key'] ) && ! empty( $options['sc_activation_id'] );
	}
	return (bool) apply_filters( 'kitstarter/has_pro_access', $activated );
}

/**
	 * The content server the library is read from.
	 *
	 * Each editor version has its own library, so the Editor Version setting
	 * picks the host: v4 templates are built from atomic elements and carry
	 * global classes and variables, which a 3.x editor cannot place.
	 *
	 * Two constants override it, for pointing a site at a local or staging
	 * server. `KITSTARTER_SERVER_URL` stands in for whichever version is
	 * selected; `KITSTARTER_V4_SERVER_URL` overrides the v4 library alone and
	 * wins over it, so one site can run a local server per version:
	 *
	 *     define( 'KITSTARTER_SERVER_URL', 'https://el-staging.wp.local' );
	 *     define( 'KITSTARTER_V4_SERVER_URL', 'https://v4-elementor.wp.local' );
	 *
	 * @since 2.2.0
	 * @return string Host, without a trailing slash.
	 */
	function kitstarter_content_url( $version = null ) {
		/*
		 * The panel can browse the other library without changing the site
		 * setting, so it sends the version it is showing with each request.
		 * Both halves have to agree: the panel lists from one host and the
		 * import fetches the template body from another, and a mismatch is a
		 * silent one — the layout arrives from the wrong library.
		 */
		if ( 'v4' === $version && ! kitstarter_is_v4_compatible() ) {
			$version = 'v3';
		}

		$is_v4 = $version
			? 'v4' === $version
			: 'v4' === kitstarter_editor_version();

		if ( $is_v4 && defined( 'KITSTARTER_V4_SERVER_URL' ) ) {
			return untrailingslashit( KITSTARTER_V4_SERVER_URL );
		}

		if ( defined( 'KITSTARTER_SERVER_URL' ) ) {
			return untrailingslashit( KITSTARTER_SERVER_URL );
		}

		return $is_v4
			? untrailingslashit( KITSTARTER_V4_RESOURCE_URL )
			: untrailingslashit( KITSTARTER_RESOURCE_URL );
	}
}

if ( ! function_exists( 'kitstarter_content_sslverify' ) ) {
	/**
	 * Whether a request to the content server checks its certificate.
	 *
	 * Always, except for a local server set with the constants above — on a
	 * .local, .test or localhost address. Those sign their own certificates,
	 * which another local site's PHP doesn't trust ("cURL error 60: unable to
	 * get local issuer certificate"), so every import from them fails. The
	 * real servers, and any other host, are always checked.
	 *
	 * @param string $url The URL being requested.
	 * @return bool
	 */
	function kitstarter_content_sslverify( $url ) {
		$host = strtolower( (string) wp_parse_url( $url, PHP_URL_HOST ) );
		if ( '' === $host || ! preg_match( '/(\.local|\.test|\.localhost|^localhost)$/', $host ) ) {
			return true;
		}
		foreach ( array( 'KITSTARTER_SERVER_URL', 'KITSTARTER_V4_SERVER_URL' ) as $constant ) {
			if ( defined( $constant ) && strtolower( (string) wp_parse_url( constant( $constant ), PHP_URL_HOST ) ) === $host ) {
				return false;
			}
		}
		return true;
	}
}

if ( ! function_exists( 'kitstarter_fetch_template' ) ) {
	/**
	 * A template's content from the library, as the content server sends it:
	 * the elements, and the classes, variables and components they bring.
	 *
	 * The one place a template is fetched — the panel's insert and the MCP
	 * tools both come here — so the licence headers and the licence gate are
	 * the same for both. Only a known library type and a numeric id go into the
	 * URL, never a path that could reach some other endpoint on that server.
	 *
	 * @since 2.2.0
	 * @param string      $entity  blocks, pages, components, commerce, popups, landing-pages or kits.
	 * @param string|int  $id      The template's id.
	 * @param string|null $library v3 or v4; the site's setting when null.
	 * @return array|WP_Error The server's answer (`success`, `data`), or why not.
	 */
	function kitstarter_fetch_template( $entity, $id, $library = null ) {
		$entities = apply_filters( 'kitstarter/import/entities', array( 'blocks', 'pages', 'components', 'commerce', 'popups', 'landing-pages', 'kits' ) );
		if ( ! ctype_digit( (string) $id ) || ! in_array( $entity, $entities, true ) ) {
			return new WP_Error( 'kitstarter_invalid', __( 'Invalid request', 'kitstarter' ) );
		}
		$library = in_array( $library, array( 'v3', 'v4' ), true ) ? $library : null;

		$url      = kitstarter_content_url( $library ) . '/wp-json/kitstarter/v2/' . $entity . '/' . $id . '/components';
		$response = wp_remote_get(
			$url,
			array(
				'timeout'   => 30,
				'headers'   => kitstarter_license_headers(),
				// A local dev server's own certificate isn't trusted by another local site.
				'sslverify' => kitstarter_content_sslverify( $url ),
			)
		);

		if ( is_wp_error( $response ) ) {
			/* translators: %s: the connection error, e.g. "cURL error 28: Operation timed out". */
			return new WP_Error( 'kitstarter_unreachable', sprintf( __( "Couldn't reach the template library: %s", 'kitstarter' ), $response->get_error_message() ) );
		}
		$code = wp_remote_retrieve_response_code( $response );
		// The content server checks the licence itself and says no with a 403.
		if ( 403 === $code ) {
			return new WP_Error( 'kitstarter_licence', __( 'This template needs a Kitstarter Pro licence.', 'kitstarter' ) );
		}
		// Its hourly download budget for this licence is spent.
		if ( 429 === $code ) {
			return new WP_Error( 'kitstarter_budget', __( 'Too many templates in a short time. Please wait a few minutes and try again.', 'kitstarter' ) );
		}
		if ( 404 === $code ) {
			return new WP_Error( 'kitstarter_not_found', __( 'There is no template with that id in the library.', 'kitstarter' ) );
		}

		$data = json_decode( wp_remote_retrieve_body( $response ), true );
		if ( ! is_array( $data ) || empty( $data['success'] ) ) {
			return new WP_Error( 'kitstarter_failed', __( 'Failed to get template data', 'kitstarter' ) );
		}

		/*
		 * The licence gate, here rather than only in the panel: the server says
		 * whether the template is free; one that doesn't say is treated as Pro,
		 * so an older server fails closed rather than handing Pro content out.
		 */
		$type = isset( $data['data']['metadata']['kitstarter_template_type'] ) ? $data['data']['metadata']['kitstarter_template_type'] : '';
		if ( 'free' !== $type && ! kitstarter_has_pro_access() ) {
			return new WP_Error( 'kitstarter_licence', __( 'This template needs a Kitstarter Pro licence.', 'kitstarter' ) );
		}

		return $data;
	}
}

if ( ! function_exists( 'kitstarter_render_settings_page' ) ) {
	/**
	 * The Kitstarter settings page (app/class-settings-page.php). Kept by this
	 * name for anything that still points at it, such as older Kitstarter Pro.
	 *
	 * @since 2.2.0
	 * @return void
	 */
	function kitstarter_render_settings_page() {
		\Kitstarter\Settings_Page::render();
	}
}

if ( ! function_exists( 'kitstarter_menu_icon' ) ) {
	/**
	 * The Kitstarter mark for the admin menu, as WordPress wants an icon it can
	 * colour: a base64 SVG data URI. WordPress's svg-painter repaints its fill
	 * in the admin colour scheme — grey like the other icons, white on hover and
	 * on the current page. A plain image URL can't be repainted and stays white.
	 *
	 * Kitstarter Pro uses it too for the menu it builds. The view box leaves room
	 * round the mark, as the Dashicons leave inside their 20px square.
	 *
	 * @since 2.2.0
	 * @return string
	 */
	function kitstarter_menu_icon() {
		$svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 58 58" fill="black"><path d="M15 0H5C2.239 0 0 2.239 0 5v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5Z"/><path d="M36 20c5.523 0 10-4.477 10-10S41.523 0 36 0 26 4.477 26 10s4.477 10 10 10Z"/><path d="M0 26h20v20c-6.667 0-11.667-1.667-15-5S0 32.667 0 26Z"/><path d="M36 26l10 10-10 10-10-10 10-10Z"/></svg>';
		return 'data:image/svg+xml;base64,' . base64_encode( $svg ); // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- WordPress reads menu icons this way.
	}
}
