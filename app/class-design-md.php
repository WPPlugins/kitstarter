<?php
/**
 * Kitstarter DESIGN.md — the site's design system, written for an AI tool.
 *
 * An AI building pages in Elementor (through MCP or a chat) knows nothing of
 * this site's framework: it types 24px and #3293fc where var(--space-m) and
 * var(--primary) belong, and restyles headings the tag styles already style.
 * This writes what it needs as Markdown, from what the site has saved now:
 * how to build with it, the variables by name with their sizes, the classes to
 * add, what's styled automatically, and the variables that aren't the
 * framework's.
 *
 * Settings › For AI tools copies or downloads it (AJAX), and can share it at a
 * link an agent reads any time: /wp-json/kitstarter/v1/design.md?key=… — off
 * to start, and only with the key, which "New link" replaces.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Design_Md
 */
class Design_Md {

	const ACTION     = 'kitstarter_design_md';
	const KEY_OPTION = 'kitstarter_design_md_key';
	const ROUTE_NS   = 'kitstarter/v1';
	const ROUTE      = '/design.md';

	/** Colour families the Colors section makes. */
	const FAMILIES = array( 'primary', 'secondary', 'accent', 'base', 'neutral', 'success', 'warning', 'info', 'danger' );

	/** A family's shades, lightest to darkest; '' is the colour itself. */
	const SHADES = array( 'ultra-light', 'light', 'semi-light', '', 'semi-dark', 'dark', 'ultra-dark' );

	const STEPS = array( 'xs', 's', 'm', 'l', 'xl', 'xxl' );

	public function __construct() {
		add_action( 'wp_ajax_' . self::ACTION, array( $this, 'ajax' ) );
		add_action( 'rest_api_init', array( $this, 'routes' ) );
	}

	/** What the editor needs: the shared link, if there is one, and the site's name. */
	public static function editor_data() {
		return array(
			'url'  => self::link_url(),
			'site' => wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES ),
		);
	}

	/** The shared link, or '' while it's off. */
	public static function link_url() {
		$key = (string) get_option( self::KEY_OPTION, '' );
		return '' === $key ? '' : add_query_arg( 'key', $key, rest_url( self::ROUTE_NS . self::ROUTE ) );
	}

	/* ------------------------------------------------------------- serving */

	public function routes() {
		register_rest_route(
			self::ROUTE_NS,
			self::ROUTE,
			array(
				'methods'             => 'GET',
				'callback'            => array( $this, 'serve' ),
				'permission_callback' => array( $this, 'can_read' ),
				'args'                => array(
					'key' => array(
						'type'     => 'string',
						'required' => true,
					),
				),
			)
		);
	}

	/**
	 * Only with the key: the link is the one way in, and New link or Off ends it.
	 *
	 * @param \WP_REST_Request $request The request.
	 * @return bool
	 */
	public function can_read( $request ) {
		$key = (string) get_option( self::KEY_OPTION, '' );
		return '' !== $key && hash_equals( $key, (string) $request->get_param( 'key' ) );
	}

	/** The file itself, as plain Markdown — not wrapped in JSON. */
	public function serve() {
		nocache_headers();
		header( 'Content-Type: text/markdown; charset=utf-8' );
		header( 'X-Robots-Tag: noindex' );
		echo self::markdown(); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Markdown text, served as text/markdown.
		exit;
	}

	/**
	 * The editor: the file (op get), or the link on, new or off.
	 */
	public function ajax() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Your session expired. Reload the editor and try again.', 'kitstarter' ), 403 );
		}
		$op = isset( $_POST['op'] ) ? sanitize_key( wp_unslash( $_POST['op'] ) ) : 'get';

		if ( 'get' === $op ) {
			if ( ! current_user_can( 'edit_posts' ) ) {
				wp_send_json_error( esc_html__( 'You need permission to edit pages.', 'kitstarter' ), 403 );
			}
			wp_send_json_success( array( 'markdown' => self::markdown() ) );
		}

		// The link reaches the site's design from outside: the people who run its design decide.
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_send_json_error( esc_html__( 'You need permission to change the site design.', 'kitstarter' ), 403 );
		}
		if ( 'off' === $op ) {
			delete_option( self::KEY_OPTION );
		} elseif ( 'new' === $op || ( 'on' === $op && '' === (string) get_option( self::KEY_OPTION, '' ) ) ) {
			update_option( self::KEY_OPTION, wp_generate_password( 24, false, false ), false );
		}
		wp_send_json_success( array( 'url' => self::link_url() ) );
	}

	/* ------------------------------------------------------------ the file */

	/**
	 * The site's design system as Markdown, from what's saved now.
	 *
	 * @return string
	 */
	public static function markdown() {
		$vars  = self::variables();
		$root  = self::root_px();
		$size  = fn( $name ) => isset( $vars[ $name ] ) ? self::px_range( $vars[ $name ]['value'], $root ) : '';
		$has   = fn( $name ) => isset( $vars[ $name ] );
		$parts = array();
		$used  = array();

		$typography = (array) get_option( 'kitstarter_typography', array() );
		$spacing    = (array) get_option( 'kitstarter_spacing', array() );
		$layout     = (array) get_option( 'kitstarter_layout', array() );
		$radius     = (array) get_option( 'kitstarter_radius', array() );
		$forms      = get_option( Forms::OPTION, null );
		$labels     = self::class_labels();
		$styled     = self::tag_styled();

		$name = wp_specialchars_decode( get_bloginfo( 'name' ), ENT_QUOTES );
		$host = wp_parse_url( home_url(), PHP_URL_HOST );
		$out  = array(
			'# Design system — ' . $name,
			'Site: ' . $host . ' · Elementor 4 · generated by Kitstarter, ' . wp_date( 'j M Y, H:i' ) . ', from the saved design.',
		);
		if ( ! Framework::is_on() ) {
			$out[] = '';
			$out[] = '> The Kitstarter Framework is switched off on this site: the variables below exist, but the automatic styling listed at the end is not applied.';
		}

		/* How to build */
		$rules = array(
			'- Use these variables **by name** — `var(--space-m)`, `var(--primary)` — never fixed px, rem or hex. In Elementor, pick them from a control\'s variable list.',
		);
		if ( ! empty( $typography['settings']['tags'] ) && ! empty( $styled['h1'] ) ) {
			$rules[] = '- **Headings and paragraphs are already styled** (tag styles on h1–h6 and p): don\'t set their font, size or line height. Pick the heading level instead.';
		}
		if ( ! empty( $spacing['settings']['apply']['sections'] ) ) {
			$rules[] = '- A Flexbox or Div block with the **tag `section`** gets the gutter and section space on its own.'
				. ( ! empty( $layout['settings']['apply']['boxSections'] ) ? ' Put its content in one Flexbox inside it: that stops at the content width.' : '' );
		}
		if ( isset( $labels['btn'] ) ) {
			$rules[] = '- **Buttons**: add the classes `btn btn--primary` to a Button or any element, rather than styling it.';
		}
		$rules[] = '- Sizes are **fluid**: each one grows from phone to desktop by itself — no breakpoint values needed.';
		$out     = array_merge( $out, array( '', '## How to build with it' ), $rules );

		/* Colours */
		$families = array();
		foreach ( self::FAMILIES as $family ) {
			// Only a whole family is the framework's: a colour with some shades missing came from elsewhere.
			$row   = array();
			$names = array();
			foreach ( self::SHADES as $shade ) {
				$var = '' === $shade ? $family : $family . '-' . $shade;
				if ( ! $has( $var ) ) {
					$row = null;
					break;
				}
				$row[]   = $vars[ $var ]['value'];
				$names[] = $var;
			}
			if ( $row ) {
				$families[ $family ] = $row;
				foreach ( $names as $var ) {
					$used[ $var ] = true;
				}
				foreach ( array( 'hover' ) as $extra ) {
					if ( $has( $family . '-' . $extra ) ) {
						$used[ $family . '-' . $extra ] = true;
					}
				}
				for ( $n = 10; $n <= 90; $n += 10 ) {
					if ( $has( $family . '-' . $n ) ) {
						$used[ $family . '-' . $n ] = true;
					}
				}
			}
		}
		if ( $families ) {
			$out[] = '';
			$out[] = '## Colours';
			$out[] = '| Colour | ultra-light | light | semi-light | colour | semi-dark | dark | ultra-dark |';
			$out[] = '|---|---|---|---|---|---|---|---|';
			foreach ( $families as $family => $row ) {
				$out[] = '| ' . $family . ' | ' . implode( ' | ', $row ) . ' |';
			}
			$first = array_key_first( $families );
			$out[] = 'Names: `--' . $first . '`, `--' . $first . '-ultra-light` … `--' . $first . '-ultra-dark`; each has a hover colour, `--' . $first . '-hover`.';
			if ( isset( $families['neutral'] ) ) {
				$out[] = '**neutral** is the grey scale: text (`--neutral-dark`), lines (`--neutral-light`), soft fills (`--neutral-ultra-light`).';
			}
			$see = array();
			foreach ( array( 'black', 'white' ) as $bw ) {
				if ( $has( $bw ) ) {
					$used[ $bw ] = true;
				}
				if ( $has( $bw . '-10' ) ) {
					$see[] = '`--' . $bw . '-10` … `--' . $bw . '-90`';
					for ( $n = 10; $n <= 90; $n += 10 ) {
						$used[ $bw . '-' . $n ] = true;
					}
				}
			}
			$out[] = 'Also `--white` and `--black`' . ( $see ? '; see-through steps ' . implode( ', ', $see ) : '' ) . '.';
		}

		/* Typography */
		if ( $has( 'h1' ) || $has( 'text-m' ) ) {
			$out[] = '';
			$out[] = '## Typography';
			$fonts = array();
			foreach ( array( 'font-heading', 'font-body' ) as $font ) {
				if ( $has( $font ) ) {
					$fonts[]        = '`--' . $font . '` (' . $vars[ $font ]['value'] . ')';
					$used[ $font ] = true;
				}
			}
			if ( $fonts ) {
				$out[] = 'Fonts: ' . implode( ', ', $fonts ) . '.';
			}
			$out[] = '| Variable | Phone → desktop | |';
			$out[] = '|---|---|---|';
			$tags  = ! empty( $typography['settings']['tags'] ) && ! empty( $styled['h1'] );
			for ( $h = 1; $h <= 6; $h++ ) {
				if ( $has( 'h' . $h ) ) {
					$out[]           = '| `--h' . $h . '` | ' . $size( 'h' . $h ) . ' | ' . ( $tags ? 'h' . $h . ' (already set)' : 'h' . $h ) . ' |';
					$used[ 'h' . $h ] = true;
				}
			}
			foreach ( array_reverse( self::STEPS ) as $step ) {
				if ( $has( 'text-' . $step ) ) {
					$out[]                 = '| `--text-' . $step . '` | ' . $size( 'text-' . $step ) . ' | ' . ( 'm' === $step ? 'body text' . ( $tags ? ' (already set on p)' : '' ) : '' ) . ' |';
					$used[ 'text-' . $step ] = true;
				}
			}
		}

		/* Space */
		if ( $has( 'space-m' ) ) {
			$out[] = '';
			$out[] = '## Space';
			$out[] = '| Variable | Phone → desktop | Section variable | Phone → desktop |';
			$out[] = '|---|---|---|---|';
			foreach ( self::STEPS as $step ) {
				$out[] = '| `--space-' . $step . '` | ' . $size( 'space-' . $step ) . ' | ' . ( $has( 'section-space-' . $step ) ? '`--section-space-' . $step . '` | ' . $size( 'section-space-' . $step ) : '| ' ) . ' |';
				$used[ 'space-' . $step ]         = true;
				$used[ 'section-space-' . $step ] = true;
			}
			$used['space-none'] = true;
			$line               = array();
			foreach ( array( 'container-gap', 'content-gap', 'grid-gap' ) as $gap ) {
				if ( $has( $gap ) ) {
					$line[]       = '`--' . $gap . '` (= ' . self::short( $vars[ $gap ]['value'] ) . ')';
					$used[ $gap ] = true;
				}
			}
			if ( $line ) {
				$out[] = 'Gaps: ' . implode( ', ', $line ) . '.';
			}
			if ( $has( 'gutter' ) ) {
				$out[]          = 'Gutter, the side padding of sections: `--gutter`, ' . $size( 'gutter' ) . '. `--space-none` is 0.';
				$used['gutter'] = true;
			}
			$bridges = array_keys( array_filter( $vars, fn( $v, $k ) => (bool) preg_match( '/^(section-)?space-[a-z]+-to-[a-z]+$/', $k ), ARRAY_FILTER_USE_BOTH ) );
			if ( $bridges ) {
				$out[] = 'Bridges (one size on desktop, another on a phone): `--' . implode( '`, `--', $bridges ) . '`.';
				foreach ( $bridges as $bridge ) {
					$used[ $bridge ] = true;
				}
			}
		}

		/* Layout and grids */
		$grid = array_keys( array_filter( $vars, fn( $v, $k ) => (bool) preg_match( '/^grid-(\d+|\d+-\d+|auto-\d+)$/', $k ), ARRAY_FILTER_USE_BOTH ) );
		if ( $has( 'site-width' ) || $grid ) {
			$out[] = '';
			$out[] = '## Layout and grids';
			if ( $has( 'site-width' ) ) {
				$line                    = '`--site-width` ' . self::px_range( $vars['site-width']['value'], $root ) . ' (the content width)';
				$used['site-width']      = true;
				$used['site-width-safe'] = true;
				if ( $has( 'width-50' ) ) {
					$line .= ' · `--width-90` … `--width-10` (parts of it)';
					for ( $n = 10; $n <= 90; $n += 10 ) {
						$used[ 'width-' . $n ] = true;
					}
				}
				if ( $has( 'header-height' ) ) {
					$line                 .= ' · `--header-height` ' . $size( 'header-height' );
					$used['header-height'] = true;
				}
				$out[] = $line . '.';
			}
			if ( $grid ) {
				foreach ( $grid as $g ) {
					$used[ $g ] = true;
				}
				$equal  = preg_grep( '/^grid-\d+$/', $grid );
				$uneven = preg_grep( '/^grid-\d+-\d+$/', $grid );
				$auto   = preg_grep( '/^grid-auto-\d+$/', $grid );
				$line   = 'In a Grid element\'s Columns:';
				$line  .= $equal ? ' `--' . reset( $equal ) . '` … `--' . end( $equal ) . '` (equal columns);' : '';
				$line  .= $uneven ? ' `--' . implode( '`, `--', $uneven ) . '` (two uneven columns, stacking on smaller screens);' : '';
				$line  .= $auto ? ' `--' . reset( $auto ) . '` … `--' . end( $auto ) . '` (columns that drop one at a time as space runs out — no breakpoints needed).' : '';
				$out[]  = rtrim( $line, ';' );
			}
		}

		/* Radius and borders */
		if ( $has( 'radius-m' ) ) {
			$out[] = '';
			$out[] = '## Radius and borders';
			$line  = array();
			foreach ( array_merge( self::STEPS, array( 'none', '50', 'full' ) ) as $step ) {
				if ( $has( 'radius-' . $step ) ) {
					$line[]                   = '`--radius-' . $step . '` ' . ( '50' === $step ? '(circle)' : ( 'full' === $step ? '(pill)' : self::px_range( $vars[ 'radius-' . $step ]['value'], $root ) ) );
					$used[ 'radius-' . $step ] = true;
				}
			}
			$used['radius'] = true;
			$out[]          = implode( ' · ', $line ) . '. `--radius` is the same as `--radius-m`.';
			if ( $has( 'border' ) ) {
				$out[] = 'Borders: `--border` (dark line), `--border-light` (on dark backgrounds); `--border-width`, `--border-style`.';
				foreach ( array( 'border', 'border-dark', 'border-light', 'border-width', 'border-style', 'border-color-dark', 'border-color-light' ) as $b ) {
					$used[ $b ] = true;
				}
			}
		}

		/* Classes */
		$button_colours = array();
		foreach ( array_keys( $labels ) as $label ) {
			if ( preg_match( '/^btn--([a-z]+(?:-(?:light|dark))?)$/', $label, $m ) && ! in_array( $m[1], array( 'outline', 'pill', 'sm', 'lg' ), true ) ) {
				$button_colours[] = $label;
			}
		}
		$utility = self::utility_classes( $labels );
		if ( isset( $labels['btn'] ) || $utility ) {
			$out[] = '';
			$out[] = '## Classes to add';
			if ( isset( $labels['btn'] ) ) {
				$out[]  = 'Buttons: `btn` plus one colour — `' . implode( '`, `', $button_colours ) . '`.';
				$extras = array_values( array_filter( array( 'btn--outline', 'btn--pill', 'btn--sm', 'btn--lg' ), fn( $c ) => isset( $labels[ $c ] ) ) );
				if ( $extras ) {
					$out[] = 'Add `' . implode( '`, `', $extras ) . '` as needed. Example: `btn btn--primary' . ( isset( $labels['btn--lg'] ) ? ' btn--lg' : '' ) . '`.';
				}
			}
			foreach ( $utility as $line ) {
				$out[] = $line;
			}
		}

		/* Styled automatically */
		$auto = array();
		if ( ! empty( $typography['settings']['tags'] ) && ! empty( $styled['h1'] ) ) {
			$auto[] = '- h1–h6 and p: font, size and line height from Typography.';
		}
		if ( ! empty( $styled['a'] ) ) {
			$auto[] = '- Links in text: colour and underline; buttons are left alone.';
		}
		if ( is_array( $forms ) && ! empty( $styled['input'] ) ) {
			$f      = $forms['fields'] ?? array();
			$auto[] = '- Forms (Elementor Pro\'s form): fields' . ( isset( $f['height'] ) ? ' ' . self::short( is_numeric( $f['height'] ) ? $f['height'] . 'px' : $f['height'] ) . ' high' : '' )
				. ( isset( $f['look'] ) ? ', ' . $f['look'] : '' ) . ( isset( $f['focus'] ) ? ', `--' . $f['focus'] . '` on focus' : '' )
				. '; labels, checkboxes, the submit button and the messages too.';
		}
		if ( ! empty( $spacing['settings']['apply']['sections'] ) ) {
			$pad    = (string) ( $spacing['settings']['apply']['padding'] ?? 'section-space-m' );
			$auto[] = '- Sections (tag `section`): `--gutter` at the sides, `--' . $pad . '` top and bottom.';
		}
		if ( ! empty( $spacing['settings']['apply']['reset'] ) ) {
			$auto[] = '- Flexbox and Div blocks start with no padding (Elementor\'s 10px is removed).';
		}
		if ( ! empty( $layout['settings']['apply']['boxSections'] ) ) {
			$auto[] = '- The Flexbox or Div block directly inside a section stops at `--site-width`, centred.';
		}
		if ( ! empty( $radius['settings']['images'] ) ) {
			$auto[] = '- Images have rounded corners (`--' . ( $radius['settings']['imageRadius'] ?? 'radius-m' ) . '`).';
		}
		if ( ! empty( $radius['settings']['videos'] ) ) {
			$auto[] = '- Videos have rounded corners (`--' . ( $radius['settings']['videoRadius'] ?? 'radius-m' ) . '`).';
		}
		if ( $auto ) {
			$out[] = '';
			$out[] = '## Styled automatically (don\'t restyle)';
			$out   = array_merge( $out, $auto );
		}

		/* The rest */
		$other = array_values( array_diff( array_keys( $vars ), array_keys( $used ) ) );
		if ( $other ) {
			$out[] = '';
			$out[] = '## Other variables on this site (not from the framework)';
			$out[] = '`--' . implode( '`, `--', $other ) . '`';
			$out[] = 'Use these only where the page you\'re editing already does.';
		}

		return implode( "\n", $out ) . "\n";
	}

	/* ------------------------------------------------------------- reading */

	/**
	 * The live variables: name => type and value as text.
	 *
	 * @return array<string, array{type: string, value: string}>
	 */
	public static function variables() {
		$kit    = class_exists( '\\Elementor\\Plugin' ) ? \Elementor\Plugin::$instance->kits_manager->get_active_kit() : null;
		$record = $kit ? $kit->get_json_meta( '_elementor_global_variables' ) : array();
		$out    = array();
		foreach ( (array) ( $record['data'] ?? array() ) as $variable ) {
			// Elementor 4.3 marks a deleted variable with deleted_at; older ones with deleted.
			if ( ! empty( $variable['deleted'] ) || ! empty( $variable['deleted_at'] ) || ! isset( $variable['label'] ) ) {
				continue;
			}
			$out[ (string) $variable['label'] ] = array(
				'type'  => (string) ( $variable['type'] ?? '' ),
				'value' => self::value_text( $variable['value'] ?? '' ),
			);
		}
		ksort( $out, SORT_NATURAL );
		return $out;
	}

	/**
	 * A stored value as CSS text: `#3293fc`, `24px`, `clamp(…)`.
	 *
	 * @param mixed $value Stored value.
	 * @return string
	 */
	private static function value_text( $value ) {
		if ( is_array( $value ) ) {
			if ( array_key_exists( 'size', $value ) ) {
				$unit = (string) ( $value['unit'] ?? '' );
				return $value['size'] . ( 'custom' === $unit ? '' : $unit );
			}
			if ( array_key_exists( 'value', $value ) ) {
				return self::value_text( $value['value'] );
			}
			return '';
		}
		return (string) $value;
	}

	/** What 1rem is here, in px (Typography's root font size). */
	private static function root_px() {
		$typography = (array) get_option( 'kitstarter_typography', array() );
		$percent    = (float) ( $typography['settings']['rootSize'] ?? 100 );
		return 16 * ( $percent > 0 ? $percent : 100 ) / 100;
	}

	/**
	 * A size as a person reads it: `clamp(1.5rem, …, 2rem)` → `24 → 32px`,
	 * `80rem` → `1280px`; anything else as it is.
	 *
	 * @param string $css  The value.
	 * @param float  $root 1rem in px.
	 * @return string
	 */
	private static function px_range( $css, $root ) {
		$css = trim( (string) $css );
		if ( preg_match( '/^clamp\((.*)\)$/i', $css, $m ) ) {
			$args = self::split_args( $m[1] );
			$min  = self::px( $args[0] ?? '', $root );
			$max  = self::px( end( $args ), $root );
			if ( null !== $min && null !== $max ) {
				return $min === $max ? $min . 'px' : $min . ' → ' . $max . 'px';
			}
		}
		$plain = self::px( $css, $root );
		return null === $plain ? self::short( $css ) : $plain . 'px';
	}

	/**
	 * A length in px, rounded, or null.
	 *
	 * @param string $length A length.
	 * @param float  $root   1rem in px.
	 * @return int|float|null
	 */
	private static function px( $length, $root ) {
		if ( ! preg_match( '/^\s*(-?\d*\.?\d+)\s*(px|rem)?\s*$/i', (string) $length, $m ) ) {
			return null;
		}
		$n = (float) $m[1] * ( isset( $m[2] ) && 'rem' === strtolower( $m[2] ) ? $root : 1 );
		return round( $n );
	}

	/**
	 * The arguments of a CSS function, split at its own commas.
	 *
	 * @param string $inner What's between the parentheses.
	 * @return string[]
	 */
	private static function split_args( $inner ) {
		$args  = array();
		$depth = 0;
		$cur   = '';
		foreach ( str_split( $inner ) as $char ) {
			if ( '(' === $char ) {
				++$depth;
			} elseif ( ')' === $char ) {
				--$depth;
			}
			if ( ',' === $char && 0 === $depth ) {
				$args[] = trim( $cur );
				$cur    = '';
				continue;
			}
			$cur .= $char;
		}
		$args[] = trim( $cur );
		return $args;
	}

	/**
	 * `var(--space-xl)` → `space-xl`, for "= space-xl"; long values cut short.
	 *
	 * @param string $css The value.
	 * @return string
	 */
	private static function short( $css ) {
		if ( preg_match( '/^var\(--([a-z0-9-]+)\)$/i', trim( $css ), $m ) ) {
			return $m[1];
		}
		return strlen( $css ) > 60 ? substr( $css, 0, 57 ) . '…' : $css;
	}

	/**
	 * The site's global class labels, lower case, as keys.
	 *
	 * @return array<string, true>
	 */
	public static function class_labels() {
		$repo_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		if ( ! class_exists( $repo_class ) ) {
			return array();
		}
		try {
			$out = array();
			foreach ( $repo_class::make()->set_preview( false )->all_labels() as $label ) {
				$out[ strtolower( (string) $label ) ] = true;
			}
			return $out;
		} catch ( \Throwable $e ) {
			return array();
		}
	}

	/**
	 * The utility classes Classes made, a line per group.
	 *
	 * @param array $labels Class labels on the site.
	 * @return string[]
	 */
	private static function utility_classes( $labels ) {
		$groups = array(
			'Width'           => '/^width--\d+$/',
			'Section padding' => '/^section--(xs|s|m|l|xl|xxl)$/',
			'Section bridges' => '/^section--[a-z]+-to-[a-z]+$/',
			'Text size'       => '/^text--(xs|s|m|l|xl|xxl)$/',
			'Heading size'    => '/^h[1-6]$/',
			'Text colour'     => '/^text--[a-z]+(-[a-z0-9-]+)?$/',
			'Background'      => '/^bg--[a-z0-9-]+$/',
			'Radius'          => '/^radius--[a-z0-9]+$/',
		);
		$saved = get_option( 'kitstarter_classes', array() );
		$mine  = array_map( 'strtolower', array_keys( (array) ( $saved['ids'] ?? array() ) ) );
		$out   = array();
		foreach ( $groups as $title => $pattern ) {
			$found = array_values(
				array_filter(
					$mine,
					fn( $label ) => isset( $labels[ $label ] ) && preg_match( $pattern, $label )
						&& ! ( 'Text colour' === $title && preg_match( '/^text--(xs|s|m|l|xl|xxl)$/', $label ) )
				)
			);
			if ( $found ) {
				$out[] = $title . ': `' . implode( '`, `', array_slice( $found, 0, 8 ) ) . '`' . ( count( $found ) > 8 ? ' … (' . count( $found ) . ' in all)' : '' ) . '.';
			}
		}
		return $out;
	}

	/**
	 * Which tags have a tag style with something in it.
	 *
	 * @return array<string, bool>
	 */
	private static function tag_styled() {
		$kit = class_exists( '\\Elementor\\Plugin' ) ? \Elementor\Plugin::$instance->kits_manager->get_active_kit() : null;
		$ids = $kit ? get_post_meta( $kit->get_id(), '_elementor_default_styles_post_ids', true ) : array();
		$out = array();
		foreach ( is_array( $ids ) ? $ids : array() as $tag => $post_id ) {
			$data          = get_post_meta( (int) $post_id, '_elementor_default_style_data', true );
			$out[ $tag ] = ! empty( $data ) && false !== strpos( is_string( $data ) ? $data : wp_json_encode( $data ), 'variants' );
		}
		return $out;
	}
}
