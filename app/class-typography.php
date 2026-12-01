<?php
/**
 * Kitstarter Typography — the Kitstarter Framework's type scale.
 *
 * The editor works out the scale — `--h1` … `--h6` and `--text-xs` …
 * `--text-xxl`, each a fluid `clamp()` from its desktop size down to its phone
 * size — and saves it here, with the settings that made it (one site option).
 *
 * With Elementor Pro, the sizes are also Elementor size variables, shown in
 * every size picker; without Pro, Elementor can't hold them, so this prints
 * them as CSS variables itself. It always prints them, first thing in the
 * head: where Elementor prints the same names it comes later and wins, so an
 * edit in Elementor's Variables panel still takes effect.
 *
 * Every name and value is checked here before it is stored or printed —
 * nothing the browser sends is printed as it came. Spacing (class-spacing.php)
 * is built on this: the same storing, checking and printing, its own names.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Typography
 */
class Typography {

	const OPTION = 'kitstarter_typography';
	const STYLE_ID = 'kitstarter-typography';
	const ACTION = 'kitstarter_save_typography';

	/** The variables this makes, in order. */
	const NAMES = array( 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'text-xxl', 'text-xl', 'text-l', 'text-m', 'text-s', 'text-xs' );

	public function __construct() {
		// Before Elementor's styles, so its variables of the same names win.
		add_action( 'wp_head', array( $this, 'print_variables' ), 1 );
		add_action( 'wp_ajax_' . static::ACTION, array( $this, 'ajax_save' ) );
	}

	/**
	 * What the editor needs: the saved settings, whether sizes can be variables, and Elementor's
	 * fonts — each with its type (system, googlefonts, custom…), so the Font list groups them the way
	 * Elementor's own font control does and the panel knows how to load the one picked — with the
	 * groups' labels in Elementor's order (Elementor Pro adds Custom Fonts and Adobe Fonts to them).
	 */
	public static function editor_data() {
		$saved = get_option( static::OPTION, array() );
		$fonts = class_exists( '\\Elementor\\Fonts' );

		return array(
			'settings'      => isset( $saved['settings'] ) && is_array( $saved['settings'] ) ? $saved['settings'] : null,
			'sizeVariables' => self::size_variables_supported(),
			'fonts'         => $fonts ? \Elementor\Fonts::get_fonts() : array(),
			'fontGroups'    => $fonts ? \Elementor\Fonts::get_font_groups() : array(),
		);
	}

	/** Elementor Pro registers the size variable that holds a `clamp()`. */
	public static function size_variables_supported() {
		if ( ! class_exists( '\\Elementor\\Modules\\Variables\\Module' ) ) {
			return false;
		}
		try {
			$types = \Elementor\Modules\Variables\Module::instance()->get_variable_types_registry()->all();
		} catch ( \Throwable $e ) {
			return false;
		}
		return isset( $types['global-custom-size-variable'] );
	}

	/**
	 * A section's page rules as one stylesheet, the way Elementor's pipeline
	 * prints them — so the editor can swap them into the preview straight after
	 * a save, without reloading it. None here; Layout has some.
	 *
	 * @return string
	 */
	public static function live_rules() {
		return '';
	}

	/** `:root{--h1:…}` — on the site and in the editor's canvas. */
	public function print_variables() {
		$css = static::css();
		if ( '' === $css ) {
			return;
		}
		printf( '<style id="%s">%s</style>' . "\n", esc_attr( static::STYLE_ID ), $css ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- built from checked names and values only.
	}

	/** The stylesheet, or nothing before Typography has been saved. */
	public static function css() {
		$saved = get_option( static::OPTION, array() );
		$vars  = isset( $saved['vars'] ) && is_array( $saved['vars'] ) ? $saved['vars'] : array();
		$lines = array();
		foreach ( static::NAMES as $name ) {
			if ( isset( $vars[ $name ] ) && '' !== $vars[ $name ] ) {
				$lines[] = '--' . $name . ':' . $vars[ $name ];
			}
		}
		$css = $lines ? ':root{' . implode( ';', $lines ) . '}' : '';
		// Typography's own stylesheet also sets the root font size, as Automatic.css does.
		return self::OPTION === static::OPTION ? self::root_css() . $css : $css;
	}

	/**
	 * The root font size, when it isn't the browser's 100%: every rem on the
	 * site is measured from it, and Kitstarter's sizes were worked out for it.
	 * Important, as in Automatic.css, so a theme's own root size doesn't win.
	 */
	public static function root_css() {
		$saved = get_option( self::OPTION, array() );
		$root  = isset( $saved['settings']['rootSize'] ) && is_numeric( $saved['settings']['rootSize'] ) ? (float) $saved['settings']['rootSize'] : 100;
		if ( $root < 50 || $root > 200 || abs( $root - 100 ) < 0.01 ) {
			return '';
		}
		return 'html{font-size:' . round( $root, 2 ) . '% !important}';
	}

	/** Save from the editor: the variables, and the settings that made them. */
	public function ajax_save() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Your session expired. Reload the editor and try again.', 'kitstarter' ), 403 );
		}

		// Site-wide type, so it takes someone who may change the site's look.
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_send_json_error( esc_html__( 'You need permission to change the site design.', 'kitstarter' ), 403 );
		}

		$vars     = isset( $_POST['vars'] ) ? json_decode( wp_unslash( $_POST['vars'] ), true ) : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- checked name by name below.
		$settings = isset( $_POST['settings'] ) ? json_decode( wp_unslash( $_POST['settings'] ), true ) : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- cleaned by clean() below.
		if ( ! is_array( $vars ) ) {
			wp_send_json_error( esc_html__( 'Nothing to save.', 'kitstarter' ), 400 );
		}

		$checked = array();
		foreach ( static::NAMES as $name ) {
			$value = isset( $vars[ $name ] ) ? static::size( $vars[ $name ] ) : '';
			if ( '' !== $value ) {
				$checked[ $name ] = $value;
			}
		}

		update_option(
			static::OPTION,
			array_merge(
				array(
					'vars'     => $checked,
					'settings' => is_array( $settings ) ? self::clean( $settings ) : array(),
				),
				static::extra_from_request()
			),
			true
		);
		static::saved();

		wp_send_json_success(
			array(
				'css'   => static::css(),
				// The page rules, for the editor to show without reloading the preview.
				'rules' => static::live_rules(),
			)
		);
	}

	/** More to store from the save request; nothing here. */
	protected static function extra_from_request() {
		return array();
	}

	/** After a save; nothing here. */
	protected static function saved() {
	}

	/**
	 * A size: a length, a reference to one variable — `var(--space-m)` — or
	 * one clamp()/calc()/min()/max() of numbers, units and arithmetic; nothing
	 * that can end the rule.
	 *
	 * @param mixed $value As sent.
	 * @return string The value, or '' when it isn't one.
	 */
	protected static function size( $value ) {
		$value = is_scalar( $value ) ? trim( (string) $value ) : '';
		if ( '' === $value || strlen( $value ) > 120 ) {
			return '';
		}
		if ( preg_match( '/^\d*\.?\d+(px|rem|em)$/', $value ) || preg_match( '/^var\(--[a-z0-9-]{1,50}\)$/', $value ) ) {
			return $value;
		}
		if ( preg_match( '/^(clamp|calc|min|max)\([0-9\s.,%*\/+\-()a-z]*\)$/i', $value )
			&& substr_count( $value, '(' ) === substr_count( $value, ')' )
			&& ! preg_match( '/[;{}<>"\'\\\\]/', $value ) ) {
			return $value;
		}
		return '';
	}

	/**
	 * The editor's settings, kept only to show them again: scalars as text or
	 * numbers, at most four levels deep.
	 *
	 * @param array $data  As sent.
	 * @param int   $depth How deep this is.
	 * @return array
	 */
	protected static function clean( $data, $depth = 0 ) {
		$out = array();
		if ( $depth > 4 ) {
			return $out;
		}
		foreach ( $data as $key => $value ) {
			// Names keep their case (rDesk, vwMin): sanitize_key() would lower-case them.
			$key = is_int( $key ) ? $key : preg_replace( '/[^A-Za-z0-9_-]/', '', (string) $key );
			if ( '' === $key ) {
				continue;
			}
			if ( is_array( $value ) ) {
				$out[ $key ] = self::clean( $value, $depth + 1 );
			} elseif ( is_bool( $value ) || is_int( $value ) || is_float( $value ) ) {
				$out[ $key ] = $value;
			} elseif ( is_scalar( $value ) ) {
				$out[ $key ] = sanitize_text_field( (string) $value );
			}
		}
		return $out;
	}
}
