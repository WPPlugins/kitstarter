<?php
/**
 * Kitstarter Layout — the Kitstarter Framework's layout system.
 *
 * Built on Typography: the same storing, checking and `:root` printing, with
 * its own names — `--site-width`, `--site-width-safe` (the content width, or
 * the screen less the gutter at both sides when that's narrower),
 * `--width-10` … `--width-90` (parts of the content width) and
 * `--header-height`. Not Automatic.css's `--content-width`: Elementor sets a
 * variable of that name on every container, so inside one it reads
 * Elementor's value, not ours.
 *
 * Its switches:
 *
 * - Box section content — the Flexbox or Div block directly inside a section
 *   stops at the content width, in the middle. Through Elementor 4's style
 *   pipeline at priority 17, as Spacing's switches are, in `:where()` so an
 *   element's own Style-tab width still wins.
 * - Offset anchor links — the page scrolls a jumped-to section to below the
 *   header (`scroll-padding-top`).
 * - Offset page content — for a header that sits over the page, as
 *   Automatic.css does it: the first element inside the page's first section
 *   moves down by the header height, so a hero's background still runs under
 *   a see-through header and only its content clears it. Header, footer and
 *   popup templates are never moved, nor a header built into the page itself
 *   (a `<header>` or `<nav>` element): the first section after it is the one
 *   offset. The class `content-offset--off` on that section (or on the body)
 *   turns it off for that page.
 * - Boxed layout — the whole site in a box on the page's background.
 *
 * The last three are printed with the variables, in the head — as `:root` and `:root body`, so they outrank the
 * plain `html` and `body` rules of WordPress's admin bar and of themes. Every
 * value is checked here before it's printed.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Layout
 */
class Layout extends Typography {

	const OPTION     = 'kitstarter_layout';
	const STYLE_ID   = 'kitstarter-layout';
	const ACTION     = 'kitstarter_save_layout';
	const STYLES_KEY = 'kitstarter-layout';

	const NAMES = array(
		'site-width',
		'site-width-safe',
		'width-90',
		'width-80',
		'width-70',
		'width-60',
		'width-50',
		'width-40',
		'width-30',
		'width-20',
		'width-10',
		'header-height',
	);

	/** The boxed layout's shadows, by name. */
	const SHADOWS = array(
		'none'   => 'none',
		'soft'   => '0 0 60px 0 rgb(0 0 0 / 0.12)',
		'strong' => '0 0 80px 0 rgb(0 0 0 / 0.28)',
	);

	public function __construct() {
		parent::__construct();
		add_action( 'elementor/atomic-widgets/styles/register', array( $this, 'register_styles' ), 17, 1 );
		add_action( 'elementor/core/files/clear_cache', array( __CLASS__, 'clear_cache' ) );
	}

	/** What the editor needs: the saved settings and whether sizes can be variables. */
	public static function editor_data() {
		$saved = get_option( static::OPTION, array() );

		return array(
			'settings'      => isset( $saved['settings'] ) && is_array( $saved['settings'] ) ? $saved['settings'] : null,
			'sizeVariables' => self::size_variables_supported(),
		);
	}

	/** The switches, as saved — checked. */
	public static function apply() {
		$saved = get_option( static::OPTION, array() );
		return self::check_apply( isset( $saved['apply'] ) && is_array( $saved['apply'] ) ? $saved['apply'] : array() );
	}

	/**
	 * Every switch and boxed value checked against what it can be.
	 *
	 * @param array $raw As sent or stored.
	 * @return array
	 */
	private static function check_apply( $raw ) {
		$boxed  = isset( $raw['boxed'] ) && is_array( $raw['boxed'] ) ? $raw['boxed'] : array();
		$number = fn( $value, $fallback, $max ) => is_numeric( $value ) && $value >= 0 && $value <= $max ? (float) $value : $fallback;
		$shadow = isset( $boxed['shadow'] ) && isset( self::SHADOWS[ $boxed['shadow'] ] ) ? $boxed['shadow'] : 'soft';
		$bg     = isset( $boxed['bg'] ) && is_string( $boxed['bg'] ) && preg_match( '/^[a-z][a-z0-9-]{0,49}$/', $boxed['bg'] ) ? $boxed['bg'] : '';

		return array(
			'boxSections' => ! empty( $raw['boxSections'] ),
			'anchors'     => ! empty( $raw['anchors'] ),
			'offset'      => ! empty( $raw['offset'] ),
			'boxed'       => array(
				'on'     => ! empty( $boxed['on'] ),
				'width'  => $number( $boxed['width'] ?? null, 1440, 4000 ),
				'top'    => $number( $boxed['top'] ?? null, 0, 400 ),
				'radius' => $number( $boxed['radius'] ?? null, 0, 200 ),
				'shadow' => $shadow,
				'bg'     => $bg,
			),
		);
	}

	/** The switches from the save request. */
	protected static function extra_from_request() {
		$raw = isset( $_POST['apply'] ) ? json_decode( wp_unslash( $_POST['apply'] ), true ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized,WordPress.Security.NonceVerification.Missing -- nonce checked in ajax_save(); each field checked in check_apply().
		return array( 'apply' => self::check_apply( is_array( $raw ) ? $raw : array() ) );
	}

	/** The variables, then the rules for `html` and `body`. */
	public static function css() {
		$apply = self::apply();
		$css   = '';
		// The framework off: the variables stay, the page rules stop.
		if ( ! Framework::is_on() ) {
			return parent::css();
		}
		if ( $apply['anchors'] ) {
			// Plus the admin bar, when it's there (0 for visitors).
			$css .= ':root{scroll-padding-top:calc(var(--header-height) + var(--wp-admin--admin-bar--height, 0px))}';
		}
		if ( $apply['offset'] ) {
			// Light on purpose: a top margin set on that element in Elementor still wins.
			$css .= 'body:not(.content-offset--off) :where([data-elementor-type]:not([data-elementor-type=header],[data-elementor-type=footer],[data-elementor-type=popup]))'
				// The first top-level element that isn't the page's own header or nav.
				. ' > :where(.e-con,.elementor-section):nth-child(1 of :not(header,nav)):not(header,nav,.content-offset--off) > :first-child{margin-block-start:var(--header-height)}';
		}
		$boxed = $apply['boxed'];
		if ( $boxed['on'] ) {
			$radius = $boxed['radius'] . 'px';
			$css   .= ( '' !== $boxed['bg'] ? ':root{background-color:var(--' . $boxed['bg'] . ')}' : '' )
				. ':root body{max-width:' . $boxed['width'] . 'px;margin:' . $boxed['top'] . 'px auto 0;'
				. 'border-radius:' . $radius . ' ' . $radius . ' 0 0;box-shadow:' . self::SHADOWS[ $boxed['shadow'] ] . ';'
				. 'background-color:var(--white);overflow-x:clip}';
		}
		return parent::css() . $css;
	}

	/** A save changes the rules: Elementor rebuilds their CSS file. */
	protected static function saved() {
		self::clear_cache();
	}

	public static function clear_cache() {
		do_action( 'elementor/atomic-widgets/styles/clear', array( self::STYLES_KEY ) );
	}

	/**
	 * Register with Elementor's style pipeline.
	 *
	 * @param \Elementor\Modules\AtomicWidgets\Styles\Atomic_Styles_Manager $manager Elementor's styles manager.
	 */
	public function register_styles( $manager ) {
		$manager->register( array( self::STYLES_KEY ), fn() => self::style_defs() );
	}

	/** Box section content's rule, or nothing while it's off. */
	private static function box_rules() {
		if ( ! self::apply()['boxSections'] || ! Framework::is_on() ) {
			return '';
		}
		/*
		 * The cap is max-width, so a Width set in the element's Style tab — 100%
		 * included — still stops at the content width. To go past it, the element
		 * sets its own Max width (none, 100%, 1600px): its style prints after this
		 * one at the same specificity, so it wins. A cap as the width itself
		 * (min(100%, --site-width)) was tried and dropped: Width 100% then ran the
		 * content edge to edge.
		 */
		return '&:where(section.e-con > .e-con){width:100%;max-width:var(--site-width);margin-inline:auto}';
	}

	/** The rules as the pipeline prints them, for the editor's preview. */
	public static function live_rules() {
		$rules = self::box_rules();
		return '' === $rules ? '' : '.elementor .e-atomic-element{' . $rules . '}';
	}

	/** Box section content, printed as `.elementor .e-atomic-element{…}`; nothing while it's off. */
	public static function style_defs() {
		$rules = self::box_rules();
		if ( '' === $rules ) {
			return array();
		}
		return array(
			array(
				'id'       => 'e-atomic-element',
				'label'    => 'kitstarter-layout',
				'type'     => 'class',
				'variants' => array(
					array(
						'meta'       => array(
							'breakpoint' => 'desktop',
							'state'      => null,
						),
						'props'      => array(),
						// Elementor ends custom CSS with a literal "\n"; the ";" keeps it from sticking to the last rule.
						'custom_css' => array( 'raw' => base64_encode( $rules . ';' ) ), // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- Elementor stores custom CSS this way.
					),
				),
			),
		);
	}
}
