<?php
/**
 * Kitstarter Radius — the Kitstarter Framework's corner scale.
 *
 * The editor works out the scale — `--radius` and `--radius-xs` … `--radius-xxl`
 * from a base and a scale, any size set by hand — plus the fixed
 * `--radius-none`, `--radius-50` and `--radius-full`, and saves them here with
 * the settings that made them. Stored, checked and printed as Typography's
 * (class-typography.php): Elementor size variables with Pro, and always this
 * plugin's own `:root` CSS. Rounding images is Elementor's own img tag style,
 * which the editor writes. Videos are rounded here: Elementor's Video element
 * leaves out the class its video tag style is printed for (e-default-video),
 * and YouTube is a div, so a tag style never reaches either.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Radius
 */
class Radius extends Typography {

	const OPTION   = 'kitstarter_radius';
	const STYLE_ID = 'kitstarter-radius';
	const ACTION   = 'kitstarter_save_radius';

	const NAMES = array(
		'radius',
		'radius-xs',
		'radius-s',
		'radius-m',
		'radius-l',
		'radius-xl',
		'radius-xxl',
		'radius-none',
		'radius-50',
		'radius-full',
		// Borders: one width and style, a dark border and a light one, and which is --border.
		'border-width',
		'border-style',
		'border-color-dark',
		'border-color-light',
		'border-dark',
		'border-light',
		'border',
	);

	/** Elements that show a video: Elementor 4's Video and YouTube, and the classic Video widget. */
	const VIDEOS = 'video.e-self-hosted-video-base,.e-youtube-base,.elementor-widget-video .elementor-wrapper';

	/** The variables, then the video corners. */
	public static function css() {
		return parent::css() . self::video_css();
	}

	/**
	 * Round videos with the corner picked for them, while Round videos is on and the framework
	 * is. In :where(), so a corner set on the element itself still wins.
	 */
	public static function video_css() {
		$saved = get_option( static::OPTION, array() );
		if ( empty( $saved['settings']['videos'] ) || ! Framework::is_on() ) {
			return '';
		}
		// The corner picked for videos; radius-m when none was, or it isn't one of the scale's.
		$size = isset( $saved['settings']['videoRadius'] ) ? (string) $saved['settings']['videoRadius'] : '';
		if ( ! preg_match( '/^radius-(xs|s|m|l|xl|xxl)$/', $size ) ) {
			$size = 'radius-m';
		}
		return ':where(' . self::VIDEOS . '){border-radius:var(--' . $size . ');overflow:hidden}';
	}

	/** What the editor needs: the saved settings and whether sizes can be variables. */
	public static function editor_data() {
		$saved = get_option( static::OPTION, array() );

		return array(
			'settings'      => isset( $saved['settings'] ) && is_array( $saved['settings'] ) ? $saved['settings'] : null,
			'sizeVariables' => self::size_variables_supported(),
		);
	}

	/**
	 * A corner: a length, or a percentage for --radius-50. And the border
	 * values: a style word, an rgba() colour, or a border made of variables.
	 *
	 * @param mixed $value As sent.
	 * @return string The value, or '' when it isn't one.
	 */
	protected static function size( $value ) {
		$value = is_scalar( $value ) ? trim( (string) $value ) : '';
		if ( preg_match( '/^\d*\.?\d+%$/', $value ) || in_array( $value, array( 'solid', 'dashed', 'dotted' ), true ) ) {
			return $value;
		}
		if ( preg_match( '/^#[0-9a-f]{3,8}$/i', $value ) || preg_match( '/^rgba?\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*(,\s*(0|1|0?\.\d+))?\s*\)$/', $value )
			|| preg_match( '/^(var\(--[a-z0-9-]{1,50}\)\s*){1,3}$/', $value . ' ' ) ) {
			return $value;
		}
		return parent::size( $value );
	}
}
