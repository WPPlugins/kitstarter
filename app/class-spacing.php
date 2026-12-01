<?php
/**
 * Kitstarter Spacing — the Kitstarter Framework's spacing system.
 *
 * Built on Typography: the same storing, checking and `:root` printing, with
 * its own names — `--space-xs` … `--space-xxl`, `--section-space-xs` …
 * `--section-space-xxl`, `--gutter`, the gaps by role (`--container-gap`,
 * `--content-gap`, `--grid-gap`, each pointing at a space size), and, when
 * switched on, the bridges (`--space-xl-to-m`, `--section-space-l-to-s` …).
 *
 * Its two switches — Remove Elementor's 10px and Space sections — are kept
 * here, but the editor writes them as Elementor's own tag styles (the Flexbox
 * and Div block's padding, the section tag's), so a class or a Style-tab
 * change still wins. A gap on every Flexbox and Div block ("Space content")
 * was dropped: it spaced containers that shouldn't be.
 *
 * Smart spacing — even spacing inside long text — is printed with the
 * variables, as Automatic.css's `--paragraph-spacing`, `--heading-spacing` …
 * and rules for Text Editor widgets, post content, the `smart-spacing` class
 * and any selectors added. The rules touch text elements only (p, headings,
 * lists, quotes, figures…), never Elementor's own containers, since post
 * content can itself be an Elementor layout. They clear those elements'
 * margins, then space each from the one before it; one class's weight, so
 * a theme's plain `p { margin… }` gives way but its class rules still win.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Spacing
 */
class Spacing extends Typography {

	const OPTION   = 'kitstarter_spacing';
	const STYLE_ID = 'kitstarter-spacing';
	const ACTION   = 'kitstarter_save_spacing';

	const NAMES = array(
		'space-none',
		'space-xxl',
		'space-xl',
		'space-l',
		'space-m',
		'space-s',
		'space-xs',
		'section-space-xxl',
		'section-space-xl',
		'section-space-l',
		'section-space-m',
		'section-space-s',
		'section-space-xs',
		// Bridges, made only when switched on: a bigger size on desktop down to a smaller one on phone.
		'space-xxl-to-xl',
		'space-xxl-to-l',
		'space-xxl-to-m',
		'space-xxl-to-s',
		'space-xxl-to-xs',
		'space-xl-to-l',
		'space-xl-to-m',
		'space-xl-to-s',
		'space-xl-to-xs',
		'space-l-to-m',
		'space-l-to-s',
		'space-l-to-xs',
		'space-m-to-s',
		'space-m-to-xs',
		'space-s-to-xs',
		'section-space-xxl-to-xl',
		'section-space-xxl-to-l',
		'section-space-xxl-to-m',
		'section-space-xxl-to-s',
		'section-space-xxl-to-xs',
		'section-space-xl-to-l',
		'section-space-xl-to-m',
		'section-space-xl-to-s',
		'section-space-xl-to-xs',
		'section-space-l-to-m',
		'section-space-l-to-s',
		'section-space-l-to-xs',
		'section-space-m-to-s',
		'section-space-m-to-xs',
		'section-space-s-to-xs',
		'gutter',
		'container-gap',
		'content-gap',
		'grid-gap',
	);

	/** What the editor needs: the saved settings and whether sizes can be variables. */
	public static function editor_data() {
		$saved = get_option( static::OPTION, array() );

		return array(
			'settings'      => isset( $saved['settings'] ) && is_array( $saved['settings'] ) ? $saved['settings'] : null,
			'apply'         => self::apply(),
			'sizeVariables' => self::size_variables_supported(),
		);
	}

	/** The switches and the section padding, as saved — checked. */
	public static function apply() {
		$saved = get_option( static::OPTION, array() );
		$apply = isset( $saved['apply'] ) && is_array( $saved['apply'] ) ? $saved['apply'] : array();

		return array(
			'sections' => ! empty( $apply['sections'] ),
			'padding'  => isset( $apply['padding'] ) && in_array( $apply['padding'], self::NAMES, true ) ? $apply['padding'] : 'section-space-m',
		);
	}

	/** The switches from the save request: two yes/nos and one of our own names. */
	protected static function extra_from_request() {
		$raw = isset( $_POST['apply'] ) ? json_decode( wp_unslash( $_POST['apply'] ), true ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized,WordPress.Security.NonceVerification.Missing -- nonce checked in ajax_save(); each field checked here.
		$raw = is_array( $raw ) ? $raw : array();

		return array(
			'apply' => array(
				'sections' => ! empty( $raw['sections'] ),
				'padding'  => isset( $raw['padding'] ) && in_array( $raw['padding'], self::NAMES, true ) ? $raw['padding'] : 'section-space-m',
			),
			'smart' => self::smart_from_request(),
		);
	}

	/** Smart spacing on or paused — the panel hides it while this is false (SHOW_SMART in spacing.tsx). */
	const SMART_ENABLED = false;

	/** The smart-spacing value names, as the editor sends them, and the variables they print as. */
	const SMART = array(
		'h2'      => 'h2-spacing',
		'h3'      => 'h3-spacing',
		'h4'      => 'h4-spacing',
		'h5'      => 'h5-spacing',
		'h6'      => 'h6-spacing',
		'p'       => 'paragraph-spacing',
		'list'    => 'list-spacing',
		'indent'  => 'list-indent-spacing',
		'item'    => 'list-item-spacing',
		'nIndent' => 'nested-list-indent-spacing',
		'flow'    => 'flow-spacing',
		'figure'  => 'figure-spacing',
		'caption' => 'figcaption-spacing',
		'quote'   => 'blockquote-spacing',
	);

	/** Smart spacing from the save request: switches, selectors, and values that are em, rem, px, 0 or one variable. */
	private static function smart_from_request() {
		$raw = isset( $_POST['smart'] ) ? json_decode( wp_unslash( $_POST['smart'] ), true ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized,WordPress.Security.NonceVerification.Missing -- nonce checked in ajax_save(); each field checked here.
		$raw = is_array( $raw ) ? $raw : array();

		$values = array();
		foreach ( array_keys( self::SMART ) as $key ) {
			$value = isset( $raw['values'][ $key ] ) && is_scalar( $raw['values'][ $key ] ) ? trim( (string) $raw['values'][ $key ] ) : '';
			if ( preg_match( '/^(\d*\.?\d+(em|rem|px)|0|var\(--[a-z0-9-]{1,50}\))$/i', $value ) ) {
				$values[ $key ] = $value;
			}
		}

		$where = isset( $raw['where'] ) && is_array( $raw['where'] ) ? $raw['where'] : array();

		return array(
			'on'     => ! empty( $raw['on'] ),
			'where'  => array(
				'editor' => ! empty( $where['editor'] ),
				'post'   => ! empty( $where['post'] ),
				'cls'    => ! empty( $where['cls'] ),
			),
			'extra'  => self::selectors( isset( $raw['extra'] ) ? $raw['extra'] : '' ),
			'values' => $values,
		);
	}

	/**
	 * More selectors, as typed: plain selector characters only — nothing that
	 * can end a rule or open a block.
	 *
	 * @param mixed $value As sent.
	 * @return string The selectors, or ''.
	 */
	private static function selectors( $value ) {
		$value = is_scalar( $value ) ? trim( (string) $value ) : '';
		if ( '' === $value || strlen( $value ) > 300 ) {
			return '';
		}
		return preg_match( '/^[a-z0-9\s.#_\-:>+~,()\[\]="\'*]+$/i', $value ) ? $value : '';
	}

	/** The variables, then smart spacing's variables and rules. */
	public static function css() {
		return parent::css() . self::smart_css();
	}

	/** Smart spacing's variables and rules, or nothing while it's off. */
	public static function smart_css() {
		// Smart spacing is hidden in the panel until it's finished, so it prints nothing for now.
		if ( ! self::SMART_ENABLED ) {
			return '';
		}
		$saved = get_option( static::OPTION, array() );
		$smart = isset( $saved['smart'] ) && is_array( $saved['smart'] ) ? $saved['smart'] : array();
		if ( empty( $smart['on'] ) || ! Framework::is_on() ) {
			return '';
		}

		$where   = isset( $smart['where'] ) && is_array( $smart['where'] ) ? $smart['where'] : array();
		$targets = array();
		if ( ! empty( $where['editor'] ) ) {
			$targets[] = '.elementor-widget-text-editor';
		}
		if ( ! empty( $where['post'] ) ) {
			$targets[] = '.elementor-widget-theme-post-content';
		}
		if ( ! empty( $where['cls'] ) ) {
			$targets[] = '.smart-spacing';
		}
		$extra = isset( $smart['extra'] ) ? self::selectors( $smart['extra'] ) : '';
		if ( '' !== $extra ) {
			$targets[] = $extra;
		}
		if ( ! $targets ) {
			return '';
		}

		$values = isset( $smart['values'] ) && is_array( $smart['values'] ) ? $smart['values'] : array();
		$vars   = array();
		foreach ( self::SMART as $key => $name ) {
			if ( isset( $values[ $key ] ) && preg_match( '/^(\d*\.?\d+(em|rem|px)|0|var\(--[a-z0-9-]{1,50}\))$/i', $values[ $key ] ) ) {
				$vars[] = '--' . $name . ':' . $values[ $key ];
			}
		}

		$in = ':is(' . implode( ',', $targets ) . ')';
		// Text elements only — never Elementor 4's own Heading and Paragraph
		// widgets (they carry data-interaction-id), so an Elementor layout in a
		// post keeps its own gaps. Inside :where(), so the weight stays one class.
		$w    = function ( $tags ) {
			return ':where(' . implode( ',', array_map( fn( $tag ) => $tag . ':not([data-interaction-id])', explode( ',', $tags ) ) ) . ')';
		};
		$text = 'p,ul,ol,blockquote,figure,pre,table,hr,h1,h2,h3,h4,h5,h6';
		// Spaced from whatever comes before it, as Automatic.css's `* + *`.
		$prev = $in . ' :where(*:not([data-interaction-id])) + ';
		$css  = ( $vars ? ':root{' . implode( ';', $vars ) . '}' : '' )
			// Clear the browser's and theme's margins first, so nothing doubles up.
			. $in . ' ' . $w( $text ) . '{margin-block:0}'
			. $prev . $w( 'p' ) . '{margin-block-start:var(--paragraph-spacing)}'
			. $prev . $w( 'ul,ol' ) . '{margin-block-start:var(--list-spacing)}'
			. $in . ' ' . $w( 'ul,ol' ) . '{padding-inline-start:var(--list-indent-spacing)}'
			. $in . ' :where(li) + :where(li){margin-block-start:var(--list-item-spacing)}'
			. $in . ' :where(li) > :where(ul,ol){margin-block-start:var(--list-item-spacing);padding-inline-start:var(--nested-list-indent-spacing)}'
			. $prev . $w( 'blockquote' ) . '{margin-block-start:var(--blockquote-spacing)}'
			. $prev . $w( 'figure' ) . '{margin-block-start:var(--figure-spacing)}'
			. $in . ' :where(figcaption){margin-block-start:var(--figcaption-spacing)}'
			. $prev . $w( 'pre,table,hr,iframe,video' ) . '{margin-block-start:var(--flow-spacing)}';
		foreach ( array( 'h2', 'h3', 'h4', 'h5', 'h6' ) as $h ) {
			$css .= $prev . $w( $h ) . '{margin-block-start:var(--' . $h . '-spacing)}';
		}
		return $css;
	}
}
