<?php
/**
 * Kitstarter Grid & Gap — grid columns and the gaps between things.
 *
 * The editor works out the variables — `--grid-1` … `--grid-12` (equal
 * columns), `--grid-1-2` … `--grid-3-2` (two uneven columns), `--grid-auto-2`
 * … `--grid-auto-12` (up to N columns that wrap by themselves) and the gaps
 * `--container-gap`, `--content-gap`, `--grid-gap` — and saves them here with
 * the settings that made them. Stored and printed as Typography's
 * (class-typography.php): Elementor size variables with Pro, which Elementor
 * 4's Grid element takes in its Columns field, and always this plugin's own
 * `:root` CSS.
 *
 * A variable can't hold a breakpoint, so the uneven grids' one-column version
 * below the chosen Elementor breakpoint is printed here, under a media query
 * at that breakpoint's own width.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Grid
 */
class Grid extends Typography {

	const OPTION   = 'kitstarter_grid';
	const STYLE_ID = 'kitstarter-grid';
	const ACTION   = 'kitstarter_save_grid';

	/** The uneven grids, which stack. */
	const UNEVEN = array( '1-2', '2-1', '1-3', '3-1', '2-3', '3-2' );

	const NAMES = array(
		'grid-1',
		'grid-2',
		'grid-3',
		'grid-4',
		'grid-5',
		'grid-6',
		'grid-7',
		'grid-8',
		'grid-9',
		'grid-10',
		'grid-11',
		'grid-12',
		'grid-1-2',
		'grid-2-1',
		'grid-1-3',
		'grid-3-1',
		'grid-2-3',
		'grid-3-2',
		'grid-auto-2',
		'grid-auto-3',
		'grid-auto-4',
		'grid-auto-5',
		'grid-auto-6',
		'grid-auto-7',
		'grid-auto-8',
		'grid-auto-9',
		'grid-auto-10',
		'grid-auto-11',
		'grid-auto-12',
		'container-gap',
		'content-gap',
		'grid-gap',
	);

	/** What the editor needs: the saved settings, whether sizes can be variables, and the site's breakpoints. */
	public static function editor_data() {
		$saved = get_option( static::OPTION, array() );

		return array(
			'settings'      => isset( $saved['settings'] ) && is_array( $saved['settings'] ) ? $saved['settings'] : null,
			'sizeVariables' => self::size_variables_supported(),
			'breakpoints'   => self::breakpoints(),
		);
	}

	/**
	 * The site's narrower Elementor breakpoints — Tablet, Mobile and any extra
	 * ones turned on — widest first, with the width each applies below.
	 *
	 * @return array<int, array{key: string, label: string, value: int}>
	 */
	public static function breakpoints() {
		$out = array();
		try {
			$active = \Elementor\Plugin::$instance->breakpoints->get_active_breakpoints();
		} catch ( \Throwable $e ) {
			$active = array();
		}
		foreach ( $active as $key => $breakpoint ) {
			if ( 'max' !== $breakpoint->get_direction() ) {
				continue;
			}
			$out[] = array(
				'key'   => (string) $key,
				'label' => (string) $breakpoint->get_label(),
				'value' => (int) $breakpoint->get_value(),
			);
		}
		usort( $out, fn( $a, $b ) => $b['value'] <=> $a['value'] );
		return $out ? $out : array(
			array(
				'key'   => 'tablet',
				'label' => 'Tablet',
				'value' => 1024,
			),
			array(
				'key'   => 'mobile',
				'label' => 'Mobile',
				'value' => 767,
			),
		);
	}

	/** The variables, then the uneven grids stacked below their breakpoint. */
	public static function css() {
		return parent::css() . self::stack_css();
	}

	/**
	 * The uneven grids as one column below the chosen breakpoint. `:root:root`,
	 * so it wins over Elementor's own `:root` print of the same variables.
	 */
	public static function stack_css() {
		$saved = get_option( static::OPTION, array() );
		$vars  = isset( $saved['vars'] ) && is_array( $saved['vars'] ) ? $saved['vars'] : array();
		$key   = isset( $saved['settings']['stack'] ) ? (string) $saved['settings']['stack'] : 'tablet';
		if ( 'none' === $key ) {
			return '';
		}
		$width = 0;
		foreach ( self::breakpoints() as $breakpoint ) {
			if ( $breakpoint['key'] === $key ) {
				$width = $breakpoint['value'];
			}
		}
		$lines = array();
		foreach ( self::UNEVEN as $name ) {
			if ( isset( $vars[ 'grid-' . $name ] ) ) {
				$lines[] = '--grid-' . $name . ':minmax(0,1fr)';
			}
		}
		if ( ! $width || ! $lines ) {
			return '';
		}
		return '@media (max-width:' . $width . 'px){:root:root{' . implode( ';', $lines ) . '}}';
	}

	/**
	 * A grid value — `repeat()`, `minmax()`, `min()`, `max()`, `calc()` and
	 * variables, nothing else — or a gap's `var(--space-…)`.
	 *
	 * @param mixed $value As sent.
	 * @return string The value, or '' when it isn't one.
	 */
	protected static function size( $value ) {
		$value = is_scalar( $value ) ? trim( (string) $value ) : '';
		if ( '' === $value || strlen( $value ) > 400 ) {
			return '';
		}
		if ( preg_match( '/^[a-z0-9\s.,%*\/+\-()]+$/i', $value )
			&& substr_count( $value, '(' ) === substr_count( $value, ')' )
			&& preg_match( '/^(repeat|minmax|var)\(/i', $value ) ) {
			return $value;
		}
		return '';
	}
}
