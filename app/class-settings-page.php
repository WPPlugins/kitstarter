<?php
/**
 * Kitstarter's settings page — every setting on one page that grows.
 *
 * Sections on the left (General, Licence, Design, AI tools), each a list of
 * rows: the setting's name and a line of help on the left, its control on the
 * right. A new setting is one more row; a new topic one more section. Changes
 * save as they're made (public/js/settings.js); the licence, which talks to the
 * licence server, posts and comes back.
 *
 * The licence is Kitstarter Pro's: it is activated and deactivated through Pro's
 * own licence client (`\KitStarterPro\License`). Pro and the licence kit it uses
 * add pages of their own under "Kitstarter" (License, Settings); this page takes
 * the menu over after them, so there is one Kitstarter page whatever Pro version
 * is installed. The old address, admin.php?page=kitstarter-settings, comes here.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Settings_Page
 */
class Settings_Page {

	const SLUG     = 'kitstarter';
	const OLD_SLUG = 'kitstarter-settings';
	const LICENCE  = 'kitstarter_licence';
	const CONNECT  = 'kitstarter_connect';
	const PRICING  = 'https://kitstarter.io/pricing/';
	const HELP     = 'https://kitstarter.io/contact/';

	public function __construct() {
		add_action( 'admin_menu', array( $this, 'menu' ), 5 );
		// After Kitstarter Pro (6, 100) and its licence kit (99).
		add_action( 'admin_menu', array( $this, 'take_over_menu' ), 999 );
		add_action( 'load-admin_page_' . self::OLD_SLUG, array( $this, 'redirect_old' ) );
		add_action( 'admin_enqueue_scripts', array( $this, 'assets' ) );
		// After Kitstarter Pro's own (10), which loads on every admin page.
		add_action( 'admin_enqueue_scripts', array( $this, 'drop_pro_styles' ), 100 );
		add_action( 'admin_post_' . self::LICENCE, array( $this, 'licence' ) );
		add_action( 'admin_post_' . self::CONNECT, array( $this, 'connect' ) );
		add_action( 'admin_post_' . self::CONNECT . '_back', array( $this, 'connect_back' ) );
	}

	public function menu() {
		add_menu_page( __( 'Kitstarter', 'kitstarter' ), 'Kitstarter', 'manage_options', self::SLUG, array( __CLASS__, 'render' ), kitstarter_menu_icon(), 51 );
		add_submenu_page( '', __( 'Kitstarter', 'kitstarter' ), '', 'manage_options', self::OLD_SLUG, array( __CLASS__, 'render' ) );
	}

	/**
	 * One Kitstarter page: Pro's own top-level page and its License / Settings
	 * items go, and only this page draws at admin.php?page=kitstarter.
	 */
	public function take_over_menu() {
		global $menu, $submenu;
		$hook = 'toplevel_page_' . self::SLUG;
		remove_all_actions( $hook );
		add_action( $hook, array( __CLASS__, 'render' ) );
		$seen = false;
		foreach ( (array) $menu as $index => $item ) {
			if ( isset( $item[2] ) && self::SLUG === $item[2] ) {
				if ( $seen ) {
					unset( $menu[ $index ] ); // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- removing a duplicate of this page.
					continue;
				}
				$seen = true;
				$menu[ $index ][6] = kitstarter_menu_icon(); // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- the paintable icon.
			}
		}
		unset( $submenu[ self::SLUG ] ); // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- the page has its own sections.
	}

	public function redirect_old() {
		wp_safe_redirect( admin_url( 'admin.php?page=' . self::SLUG ) );
		exit;
	}

	private static function is_page( $hook ) {
		return in_array( $hook, array( 'toplevel_page_' . self::SLUG, 'admin_page_' . self::OLD_SLUG ), true );
	}

	public function assets( $hook ) {
		if ( ! self::is_page( $hook ) ) {
			return;
		}
		$ver = static fn( $file ) => KITSTARTER_VERSION . '.' . (int) @filemtime( KITSTARTER_PATH . $file ); // phpcs:ignore WordPress.PHP.NoSilencedErrors.Discouraged -- a missing file just loses the cache-busting part.
		wp_enqueue_style( 'kitstarter-settings', KITSTARTER_URL . 'public/css/settings.css', array(), $ver( 'public/css/settings.css' ) );
		wp_enqueue_script( 'kitstarter-settings', KITSTARTER_URL . 'public/js/settings.js', array(), $ver( 'public/js/settings.js' ), true );
		wp_localize_script(
			'kitstarter-settings',
			'kitstarterSettings',
			array(
				'ajaxUrl'       => admin_url( 'admin-ajax.php' ),
				'settingsNonce' => wp_create_nonce( 'kitstarter_settings' ),
				'nonce'         => wp_create_nonce( 'kitstarter' ),
			)
		);
	}

	/**
	 * Kitstarter Pro's admin stylesheet loads on every admin page and styles
	 * this page's address for its old centred licence card: no padding, no
	 * scrolling (`body { overflow-y: hidden }`), its own background, no footer.
	 * This page draws the licence itself, so it goes here.
	 */
	public function drop_pro_styles( $hook ) {
		if ( self::is_page( $hook ) ) {
			wp_dequeue_style( 'kitstarter-pro-admin' );
		}
	}

	/* ------------------------------------------------------------ licence */

	/** Kitstarter Pro's licence client, or null without Pro. */
	private static function licence_client() {
		if ( ! class_exists( '\\KitStarterPro\\License' ) ) {
			return null;
		}
		$licence = \KitStarterPro\License::instance();
		return method_exists( $licence, 'client' ) ? $licence->client() : null;
	}

	/** Kitstarter Pro's plugin file when it's installed but switched off, or ''. */
	private static function inactive_pro() {
		if ( ! function_exists( 'get_plugins' ) ) {
			require_once ABSPATH . 'wp-admin/includes/plugin.php';
		}
		foreach ( get_plugins() as $file => $plugin ) {
			if ( 'Kitstarter Pro' === trim( (string) ( $plugin['Name'] ?? '' ) ) || 'kitstarter-pro.php' === basename( $file ) ) {
				return is_plugin_active( $file ) ? '' : $file;
			}
		}
		return '';
	}

	/** The licence as the page shows it: is there Pro, is it active, the key's ends. */
	private static function licence_state() {
		$client = self::licence_client();
		if ( ! $client ) {
			return array(
				'pro'      => false,
				'inactive' => self::inactive_pro(),
			);
		}
		$settings = $client->settings();
		$key      = (string) $settings->license_key;
		return array(
			'pro'    => true,
			'active' => '' !== (string) $settings->activation_id,
			'key'    => strlen( $key ) > 8 ? substr( $key, 0, 4 ) . '••••-••••-' . substr( $key, -4 ) : '••••',
		);
	}

	/** Activate or deactivate, through Pro's client, and come back to the Licence section. */
	public function licence() {
		check_admin_referer( self::LICENCE );
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You can’t manage the Kitstarter licence.', 'kitstarter' ) );
		}
		$back   = admin_url( 'admin.php?page=' . self::SLUG . '&section=licence' );
		$client = self::licence_client();
		if ( ! $client ) {
			wp_safe_redirect( $back );
			exit;
		}
		$op = isset( $_POST['op'] ) ? sanitize_key( wp_unslash( $_POST['op'] ) ) : '';
		if ( 'activate' === $op ) {
			$key    = isset( $_POST['key'] ) ? trim( sanitize_text_field( wp_unslash( $_POST['key'] ) ) ) : '';
			$result = '' === $key
				? new \WP_Error( 'empty', __( 'Paste your licence key first.', 'kitstarter' ) )
				: $client->license()->activate( $key );
		} else {
			$result = $client->license()->deactivate();
		}
		if ( is_wp_error( $result ) ) {
			set_transient( 'kitstarter_licence_error_' . get_current_user_id(), $result->get_error_message(), 120 );
			wp_safe_redirect( add_query_arg( 'licence', 'error', $back ) );
			exit;
		}
		// Pro keeps the licence's details for a day; read them again.
		delete_transient( 'kitstarter_pro_license_data' );
		wp_safe_redirect( add_query_arg( 'licence', 'activate' === $op ? 'activated' : 'deactivated', $back ) );
		exit;
	}

	/*
	 * Connect to Kitstarter: the licence without typing the key. The admin goes to the Kitstarter
	 * site (KITSTARTER_SITE_URL/connect), signs in and approves this site; the site activates the
	 * account's licence here and sends the admin back with a code that works once, for this site,
	 * for ten minutes. The code is traded for the licence and the activation server to server, and
	 * they're saved in Pro's licence client, as a typed key would be. `state` ties the way back to
	 * the admin who left.
	 */

	/** The Kitstarter site (its Connect page and licensing API). */
	private static function site_url() {
		return untrailingslashit( defined( 'KITSTARTER_SITE_URL' ) ? KITSTARTER_SITE_URL : 'https://kitstarter.io' );
	}

	private static function connect_state_key() {
		return 'kitstarter_connect_' . get_current_user_id();
	}

	/** The Connect button: off to the Kitstarter site. */
	public function connect() {
		check_admin_referer( self::CONNECT );
		if ( ! current_user_can( 'manage_options' ) || ! self::licence_client() ) {
			wp_die( esc_html__( 'You can’t manage the Kitstarter licence.', 'kitstarter' ) );
		}
		$state = wp_generate_password( 32, false );
		set_transient( self::connect_state_key(), $state, 15 * MINUTE_IN_SECONDS );
		$url = add_query_arg(
			array(
				'site'   => rawurlencode( esc_url_raw( get_site_url() ) ),
				'name'   => rawurlencode( wp_strip_all_tags( get_bloginfo( 'name' ) ) ),
				'return' => rawurlencode( admin_url( 'admin-post.php?action=' . self::CONNECT . '_back' ) ),
				'state'  => $state,
				'plugin' => 'kitstarter-pro',
			),
			self::site_url() . '/connect'
		);
		// phpcs:ignore WordPress.Security.SafeRedirect.wp_redirect_wp_redirect -- the Kitstarter site, on purpose.
		wp_redirect( $url );
		exit;
	}

	/** Back from the Kitstarter site: the code for the licence, saved in Pro. */
	public function connect_back() {
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_die( esc_html__( 'You can’t manage the Kitstarter licence.', 'kitstarter' ) );
		}
		$back = admin_url( 'admin.php?page=' . self::SLUG . '&section=licence' );
		$fail = function ( $message ) use ( $back ) {
			set_transient( 'kitstarter_licence_error_' . get_current_user_id(), $message, 120 );
			wp_safe_redirect( add_query_arg( 'licence', 'error', $back ) );
			exit;
		};
		// phpcs:disable WordPress.Security.NonceVerification.Recommended -- `state` is this flow's check.
		$state = isset( $_GET['state'] ) ? sanitize_text_field( wp_unslash( $_GET['state'] ) ) : '';
		$code  = isset( $_GET['ks_connect'] ) ? sanitize_text_field( wp_unslash( $_GET['ks_connect'] ) ) : '';
		$gave_up = isset( $_GET['ks_connect_error'] );
		// phpcs:enable
		$expected = get_transient( self::connect_state_key() );
		delete_transient( self::connect_state_key() );
		if ( $gave_up ) {
			wp_safe_redirect( $back );
			exit;
		}
		if ( ! $expected || ! $state || ! hash_equals( (string) $expected, $state ) || ! $code ) {
			$fail( __( 'That connection link has expired. Click Connect to Kitstarter again.', 'kitstarter' ) );
		}
		$client = self::licence_client();
		if ( ! $client ) {
			wp_safe_redirect( $back );
			exit;
		}
		$response = wp_remote_post(
			self::site_url() . '/api/licensing/v1/public/connect/exchange',
			array(
				'timeout' => 20,
				'body'    => array(
					'code' => $code,
					'site' => esc_url_raw( get_site_url() ),
				),
			)
		);
		$body = is_wp_error( $response ) ? null : json_decode( wp_remote_retrieve_body( $response ), true );
		if ( 200 !== wp_remote_retrieve_response_code( $response ) || empty( $body['license']['key'] ) || empty( $body['activation']['id'] ) ) {
			$fail(
				is_array( $body ) && ! empty( $body['message'] )
					? (string) $body['message']
					: __( 'Couldn’t reach Kitstarter. Try again in a minute.', 'kitstarter' )
			);
		}
		$settings                = $client->settings();
		$settings->license_key   = sanitize_text_field( $body['license']['key'] );
		$settings->license_id    = sanitize_text_field( $body['license']['id'] );
		$settings->activation_id = sanitize_text_field( $body['activation']['id'] );
		// Pro keeps the licence's details for a day; read them again.
		delete_transient( 'kitstarter_pro_license_data' );
		wp_safe_redirect( add_query_arg( 'licence', 'activated', $back ) );
		exit;
	}

	/* ------------------------------------------------------------- render */

	private static function icon( $name ) {
		$icons = array(
			'general'  => '<path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="7" r="3"/>',
			'licence'  => '<path d="m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4"/><path d="m21 2-9.6 9.6"/><circle cx="7.5" cy="15.5" r="5.5"/>',
			'design'   => '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z"/>',
			'ai'       => '<path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2"/><path d="M20 14h2"/><path d="M15 13v2"/><path d="M9 13v2"/>',
			'search'   => '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
			'info'     => '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
		);
		return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $icons[ $name ] . '</svg>';
	}

	private static function mark() {
		return '<svg width="20" height="20" viewBox="-1 -1 48 48" fill="currentColor" aria-hidden="true"><path d="M15 0H5C2.239 0 0 2.239 0 5v10c0 2.761 2.239 5 5 5h10c2.761 0 5-2.239 5-5V5c0-2.761-2.239-5-5-5Z"/><path d="M36 20c5.523 0 10-4.477 10-10S41.523 0 36 0 26 4.477 26 10s4.477 10 10 10Z"/><path d="M0 26h20v20c-6.667 0-11.667-1.667-15-5S0 32.667 0 26Z"/><path d="M36 26l10 10-10 10-10-10 10-10Z"/></svg>';
	}

	/** One setting's row: name and help on the left, control on the right. */
	private static function row( $name, $help, $control, $extra = '' ) {
		$text = wp_strip_all_tags( $name . ' ' . $help );
		return '<div class="kss-row" data-search="' . esc_attr( strtolower( $text ) ) . '">'
			. '<div class="kss-row__text"><span class="kss-row__name">' . esc_html( $name ) . '</span><span class="kss-row__help">' . wp_kses_post( $help ) . '</span></div>'
			. '<div class="kss-row__control">' . $control . '</div>' . $extra . '</div>';
	}

	private static function group( $title, $rows ) {
		return '<div class="kss-group"><h3 class="kss-group__title">' . esc_html( $title ) . '</h3>' . implode( '', $rows ) . '</div>';
	}

	private static function toggle( $id, $on, $label, $attrs = '' ) {
		return '<button type="button" class="kss-toggle" role="switch" id="' . esc_attr( $id ) . '" aria-checked="' . ( $on ? 'true' : 'false' ) . '" aria-label="' . esc_attr( $label ) . '" ' . $attrs . '></button>';
	}

	private static function sections() {
		$v4       = kitstarter_is_v4_compatible();
		$version  = kitstarter_editor_version();
		$sections = array();

		/* General */
		$choices = '';
		foreach ( array( 'v3' => __( 'Elementor 3', 'kitstarter' ), 'v4' => __( 'Elementor 4', 'kitstarter' ) ) as $value => $label ) {
			$off      = 'v4' === $value && ! $v4;
			$choices .= '<button type="button" role="radio" data-value="' . esc_attr( $value ) . '" aria-checked="' . ( $value === $version ? 'true' : 'false' ) . '"' . ( $off ? ' disabled' : '' ) . '>' . esc_html( $label ) . '</button>';
		}
		$sections['general'] = array(
			'title' => __( 'General', 'kitstarter' ),
			'about' => __( 'How Kitstarter works in the Elementor editor.', 'kitstarter' ),
			'body'  => self::group(
				__( 'Library', 'kitstarter' ),
				array(
					self::row(
						__( 'Elementor version', 'kitstarter' ),
						$v4
							? __( 'Which templates the library shows. Elementor 4 templates use global variables and classes.', 'kitstarter' )
							: __( 'Which templates the library shows. Elementor 4 needs its variables and classes switched on in Elementor.', 'kitstarter' ),
						'<div class="kss-seg" role="radiogroup" aria-label="' . esc_attr__( 'Elementor version', 'kitstarter' ) . '" data-setting="editor_version">' . $choices . '</div>'
					),
				)
			) . self::group(
				__( 'Editor', 'kitstarter' ),
				array(
					self::row(
						__( 'Open the palette with ⌘K', 'kitstarter' ),
						__( '⌘K opens Kitstarter’s command palette instead of Elementor’s Site Settings. ⌥⌘K always works. Saved for this browser.', 'kitstarter' ),
						self::toggle( 'kss-palette', true, __( 'Open the palette with Command K', 'kitstarter' ), 'data-local="palette"' )
					),
				)
			),
		);

		/* Licence */
		$licence             = self::licence_state();
		$sections['licence'] = array(
			'title' => __( 'Licence', 'kitstarter' ),
			'about' => __( 'Kitstarter Pro unlocks the Pro templates and pages in the library.', 'kitstarter' ),
			'body'  => self::licence_card( $licence ),
			'dot'   => ! $licence['pro'] ? 'none' : ( $licence['active'] ? 'on' : 'off' ),
		);

		/* Design */
		if ( $v4 ) {
			$framework = class_exists( '\\Kitstarter\\Framework' ) && Framework::is_on();
			$systems   = class_exists( '\\Kitstarter\\Design_Systems' ) ? Design_Systems::editor_data() : array( 'systems' => array() );
			$live      = '';
			foreach ( (array) $systems['systems'] as $system ) {
				if ( $system['id'] === ( $systems['live'] ?? '' ) ) {
					$live = $system['name'];
				}
			}
			$others             = max( 0, count( (array) $systems['systems'] ) - 1 );
			$open               = add_query_arg( 'kitstarter-design', 'open', home_url( '/' ) );
			$sections['design'] = array(
				'title' => __( 'Design', 'kitstarter' ),
				'about' => __( 'Kitstarter Framework: the site’s colours, type, spacing and the rest.', 'kitstarter' ),
				'body'  => self::group(
					__( 'Kitstarter Framework', 'kitstarter' ),
					array(
						self::row(
							__( 'Status', 'kitstarter' ),
							__( 'Kitstarter’s variables, classes and page rules on this site. Turn it on or off in Kitstarter Framework → Settings.', 'kitstarter' ),
							'<span class="kss-pill ' . ( $framework ? 'is-on' : 'is-off' ) . '">' . ( $framework ? esc_html__( 'On', 'kitstarter' ) : esc_html__( 'Off', 'kitstarter' ) ) . '</span>'
						),
						self::row(
							__( 'Design systems', 'kitstarter' ),
							'' === $live
								? __( 'Several complete designs on one site. Make them in Kitstarter Framework.', 'kitstarter' )
								/* translators: 1: the live design system, 2: how many others are saved. */
								: sprintf( _n( '<b>%1$s</b> is live; %2$d more is saved. Switch between them in Kitstarter Framework.', '<b>%1$s</b> is live; %2$d more are saved. Switch between them in Kitstarter Framework.', $others, 'kitstarter' ), esc_html( $live ), $others ),
							'<a class="kss-button is-outline" href="' . esc_url( $open ) . '">' . esc_html__( 'Open Kitstarter Framework', 'kitstarter' ) . '</a>'
						),
					)
				),
			);
		}

		/* AI tools */
		if ( class_exists( '\\Kitstarter\\Design_Md' ) ) {
			$link           = Design_Md::link_url();
			$sections['ai'] = array(
				'title' => __( 'AI tools', 'kitstarter' ),
				'about' => __( 'Your design system written for an AI building pages on this site.', 'kitstarter' ),
				'body'  => self::group(
					__( 'DESIGN.md', 'kitstarter' ),
					array(
						self::row(
							__( 'Copy DESIGN.md', 'kitstarter' ),
							__( 'The variables, classes and what’s styled already, as Markdown, to paste into a chat.', 'kitstarter' ),
							'<button type="button" class="kss-button is-outline" data-md="copy">' . esc_html__( 'Copy', 'kitstarter' ) . '</button>'
						),
						self::row(
							__( 'Share at a link', 'kitstarter' ),
							__( 'An address an AI tool can read any time, so it always has your current design. Anyone with the link can read it.', 'kitstarter' ),
							self::toggle( 'kss-md-link', '' !== $link, __( 'Share DESIGN.md at a link', 'kitstarter' ), 'data-md="link"' ),
							'<div class="kss-row__more" data-md-url' . ( '' === $link ? ' hidden' : '' ) . '><code class="kss-url">' . esc_html( $link ) . '</code><button type="button" class="kss-button is-outline is-small" data-md="copy-link">' . esc_html__( 'Copy', 'kitstarter' ) . '</button><button type="button" class="kss-button is-quiet is-small" data-md="new">' . esc_html__( 'New link', 'kitstarter' ) . '</button></div>'
						),
					)
				),
			);
		}

		return $sections;
	}

	private static function licence_card( $licence ) {
		if ( ! $licence['pro'] && $licence['inactive'] ) {
			return '<div class="kss-group kss-licence"><div class="kss-licence__top"><span class="kss-licence__name">Kitstarter Pro</span><span class="kss-pill is-off">' . esc_html__( 'Not active', 'kitstarter' ) . '</span></div>'
				. '<p class="kss-help">' . esc_html__( 'Kitstarter Pro is installed but switched off. Activate it in Plugins, then come back to activate your licence.', 'kitstarter' ) . '</p>'
				. '<div class="kss-licence__row"><a class="kss-button" href="' . esc_url( admin_url( 'plugins.php?plugin_status=inactive' ) ) . '">' . esc_html__( 'Go to Plugins', 'kitstarter' ) . '</a></div></div>';
		}
		if ( ! $licence['pro'] ) {
			return '<div class="kss-group kss-licence"><div class="kss-licence__top"><span class="kss-licence__name">Kitstarter Pro</span><span class="kss-pill is-off">' . esc_html__( 'Not installed', 'kitstarter' ) . '</span></div>'
				. '<p class="kss-help">' . esc_html__( 'Install Kitstarter Pro to unlock the Pro templates and pages, then activate your licence here.', 'kitstarter' ) . '</p>'
				. '<div class="kss-licence__row"><a class="kss-button" href="' . esc_url( self::PRICING ) . '" target="_blank" rel="noopener">' . esc_html__( 'Get Kitstarter Pro', 'kitstarter' ) . '</a></div></div>';
		}

		// phpcs:disable WordPress.Security.NonceVerification.Recommended -- only which message to show after the redirect.
		$result = isset( $_GET['licence'] ) ? sanitize_key( wp_unslash( $_GET['licence'] ) ) : '';
		// phpcs:enable
		$error = '';
		if ( 'error' === $result ) {
			$error = (string) get_transient( 'kitstarter_licence_error_' . get_current_user_id() );
			delete_transient( 'kitstarter_licence_error_' . get_current_user_id() );
		}
		$form = static fn( $op, $inner ) => '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '" class="kss-licence__form">'
			. '<input type="hidden" name="action" value="' . esc_attr( self::LICENCE ) . '"><input type="hidden" name="op" value="' . esc_attr( $op ) . '">'
			. wp_nonce_field( self::LICENCE, '_wpnonce', true, false ) . $inner . '</form>';

		if ( $licence['active'] ) {
			$note = 'activated' === $result ? '<p class="kss-done">' . esc_html__( 'Activated. Pro templates are unlocked on this site.', 'kitstarter' ) . '</p>' : '';
			return '<div class="kss-group kss-licence"><div class="kss-licence__top"><span class="kss-licence__name">Kitstarter Pro</span><span class="kss-pill is-on">' . esc_html__( 'Active', 'kitstarter' ) . '</span></div>' . $note
				. '<div class="kss-key">' . self::icon( 'licence' ) . '<span>' . esc_html( $licence['key'] ) . '</span></div>'
				. ( $error ? '<p class="kss-error" role="alert">' . esc_html( $error ) . '</p>' : '' )
				. $form( 'deactivate', '<div class="kss-licence__row"><span class="kss-help">' . esc_html__( 'Moving to another site? Deactivate here first, then activate there.', 'kitstarter' ) . '</span><button type="submit" class="kss-button is-quiet is-danger">' . esc_html__( 'Deactivate', 'kitstarter' ) . '</button></div>' )
				. '</div>';
		}

		$note    = 'deactivated' === $result ? '<p class="kss-done">' . esc_html__( 'Deactivated on this site.', 'kitstarter' ) . '</p>' : '';
		$connect = '<form method="post" action="' . esc_url( admin_url( 'admin-post.php' ) ) . '" class="kss-licence__form">'
			. '<input type="hidden" name="action" value="' . esc_attr( self::CONNECT ) . '">' . wp_nonce_field( self::CONNECT, '_wpnonce', true, false )
			. '<p class="kss-help">' . esc_html__( 'Sign in to your Kitstarter account and approve this site: the licence is set up for you, no key to copy.', 'kitstarter' ) . '</p>'
			. '<div class="kss-licence__row"><button type="submit" class="kss-button">' . esc_html__( 'Connect to Kitstarter', 'kitstarter' ) . '</button></div></form>';
		return '<div class="kss-group kss-licence"><div class="kss-licence__top"><span class="kss-licence__name">Kitstarter Pro</span><span class="kss-pill ' . ( $error ? 'is-bad' : 'is-off' ) . '">' . esc_html__( 'Not activated', 'kitstarter' ) . '</span></div>' . $note
			. $connect
			. $form(
				'activate',
				'<label class="kss-help" for="kss-key">' . esc_html__( 'Or paste the licence key from your Kitstarter account or the email you got when you bought.', 'kitstarter' ) . '</label>'
				. '<input class="kss-field' . ( $error ? ' is-bad' : '' ) . '" id="kss-key" name="key" type="password" autocomplete="off" spellcheck="false" placeholder="kit_xxxx-xxxx-xxxx"' . ( $error ? ' aria-invalid="true" aria-describedby="kss-key-error"' : '' ) . '>'
				. ( $error ? '<p class="kss-error" id="kss-key-error" role="alert">' . esc_html( $error ) . ' <a href="' . esc_url( self::HELP ) . '" target="_blank" rel="noopener">' . esc_html__( 'Contact us', 'kitstarter' ) . '</a></p>' : '' )
				. '<div class="kss-licence__row"><button type="submit" class="kss-button is-outline">' . esc_html__( 'Activate', 'kitstarter' ) . '</button><span class="kss-help">' . esc_html__( 'No key?', 'kitstarter' ) . ' <a href="' . esc_url( self::PRICING ) . '" target="_blank" rel="noopener">' . esc_html__( 'Get Kitstarter Pro', 'kitstarter' ) . '</a></span></div>'
			)
			. '</div>';
	}

	public static function render() {
		if ( ! current_user_can( 'manage_options' ) ) {
			return;
		}
		$sections = self::sections();
		// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- which section to open.
		$current = isset( $_GET['section'] ) ? sanitize_key( wp_unslash( $_GET['section'] ) ) : 'general';
		if ( ! isset( $sections[ $current ] ) ) {
			$current = 'general';
		}
		$pro = defined( 'KITSTARTER_PRO_VERSION' ) ? ' · Pro ' . KITSTARTER_PRO_VERSION : '';
		?>
		<div class="wrap kss" data-section="<?php echo esc_attr( $current ); ?>">
			<h1 class="screen-reader-text"><?php esc_html_e( 'Kitstarter', 'kitstarter' ); ?></h1>
			<header class="kss-head">
				<span class="kss-mark"><?php echo self::mark(); // phpcs:ignore WordPress.Security.EscapingOutput.OutputNotEscaped -- fixed markup. ?></span>
				<div>
					<p class="kss-head__name">Kitstarter</p>
					<p class="kss-head__version"><?php echo esc_html( sprintf( /* translators: %s: version */ __( 'Version %s', 'kitstarter' ), KITSTARTER_VERSION ) . $pro ); ?></p>
				</div>
				<a class="kss-head__link" href="<?php echo esc_url( self::HELP ); ?>" target="_blank" rel="noopener"><?php esc_html_e( 'Help', 'kitstarter' ); ?></a>
			</header>
			<div class="kss-layout">
				<nav class="kss-nav" aria-label="<?php esc_attr_e( 'Settings sections', 'kitstarter' ); ?>">
					<label class="kss-find">
						<?php echo self::icon( 'search' ); // phpcs:ignore WordPress.Security.EscapingOutput.OutputNotEscaped -- fixed markup. ?>
						<span class="screen-reader-text"><?php esc_html_e( 'Search settings', 'kitstarter' ); ?></span>
						<input type="search" id="kss-find" placeholder="<?php esc_attr_e( 'Search settings', 'kitstarter' ); ?>" autocomplete="off">
					</label>
					<?php foreach ( $sections as $id => $section ) : ?>
						<a class="kss-nav__item" href="<?php echo esc_url( admin_url( 'admin.php?page=' . self::SLUG . '&section=' . $id ) ); ?>" data-section="<?php echo esc_attr( $id ); ?>"<?php echo $id === $current ? ' aria-current="page"' : ''; ?>>
							<?php echo self::icon( $id ); // phpcs:ignore WordPress.Security.EscapingOutput.OutputNotEscaped -- fixed markup. ?>
							<span><?php echo esc_html( $section['title'] ); ?></span>
							<?php if ( ! empty( $section['dot'] ) && 'none' !== $section['dot'] ) : ?>
								<span class="kss-dot is-<?php echo esc_attr( $section['dot'] ); ?>" title="<?php echo 'on' === $section['dot'] ? esc_attr__( 'Active', 'kitstarter' ) : esc_attr__( 'Not activated', 'kitstarter' ); ?>"></span>
							<?php endif; ?>
						</a>
					<?php endforeach; ?>
				</nav>
				<div class="kss-content">
					<?php foreach ( $sections as $id => $section ) : ?>
						<section class="kss-section" data-section="<?php echo esc_attr( $id ); ?>" aria-labelledby="kss-title-<?php echo esc_attr( $id ); ?>"<?php echo $id === $current ? '' : ' hidden'; ?>>
							<h2 class="kss-section__title" id="kss-title-<?php echo esc_attr( $id ); ?>"><?php echo esc_html( $section['title'] ); ?></h2>
							<p class="kss-section__about"><?php echo esc_html( $section['about'] ); ?></p>
							<?php echo $section['body']; // phpcs:ignore WordPress.Security.EscapingOutput.OutputNotEscaped -- built from escaped parts above. ?>
						</section>
					<?php endforeach; ?>
					<p class="kss-empty" hidden></p>
				</div>
			</div>
			<div class="kss-toast" role="status" aria-live="polite"></div>
		</div>
		<?php
	}
}
