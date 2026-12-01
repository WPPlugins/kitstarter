<?php
/**
 * Kitstarter Buttons — the button classes' look.
 *
 * The Kitstarter Framework's Buttons & links section saves its choices here (one
 * site option). They become one shared set of classes — btn, btn--primary,
 * btn--secondary, btn--accent, btn--base, btn--light, btn--dark,
 * btn--outline, btn--pill, btn--sm, btn--lg — that Elementor's own Button
 * wears from its Button style choices (class-button-style.php), and that any
 * other element can wear too (a link, a div): the editor adds classes of the
 * same names so they can be picked in Elementor's class selector.
 *
 * The styles go through Elementor 4's own style pipeline, registered at
 * priority 17: after widget base styles (10) and tag styles (15), so a btn
 * beats Elementor Button's own blue look, and before global classes (20) and
 * each element's own styles (30), so a class or a Style-tab change on one
 * button still wins. Before anything is saved the defaults below apply.
 *
 * The CSS is built here, from values checked one by one, never taken as CSS
 * from the browser — a value that isn't a length, a number or a variable
 * reference is replaced by its default.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Buttons
 */
class Buttons {

	const OPTION = 'kitstarter_buttons';
	const HANDLE = 'kitstarter-buttons';
	const COLOURS = array( 'primary', 'secondary', 'accent', 'base', 'light', 'dark' );


	/**
	 * The settings before anything is saved — the same as the panel's defaults.
	 *
	 * @return array
	 */
	public static function defaults() {
		$variants = array();
		foreach ( self::COLOURS as $name ) {
			$variants[ $name ] = array(
				'on'     => true,
				// Text in the colour's own ultra-light — white with a hint of the button's colour.
				'normal' => array( 'bg' => $name, 'fg' => $name . '-ultra-light', 'border' => $name ),
				'hover'  => array( 'bg' => $name . '-hover', 'fg' => $name . '-ultra-light', 'border' => $name . '-hover' ),
				// The keyboard focus ring.
				'focus'   => $name . '-light',
				// The outline version: the colour for text and border; filled with it on hover, with ultra-light text.
				'outline' => array( 'fg' => $name, 'hoverFg' => $name . '-ultra-light', 'border' => $name ),
				// Its light and dark buttons (btn--primary-light, btn--primary-dark), off to start.
				'versions' => self::version_defaults( $name ),
			);
		}
		// A white button with dark text, and a black one with white text; Neutral's shades for hover and focus.
		$variants['light'] = array(
			'on'     => true,
			'normal' => array( 'bg' => 'white', 'fg' => 'black', 'border' => 'white' ),
			'hover'   => array( 'bg' => 'neutral-ultra-light', 'fg' => 'black', 'border' => 'neutral-ultra-light' ),
			'focus'   => 'neutral-light',
			'outline' => array( 'fg' => 'white', 'hoverFg' => 'black', 'border' => 'white' ),
		);
		$variants['dark']  = array(
			'on'     => true,
			'normal' => array( 'bg' => 'black', 'fg' => 'white', 'border' => 'black' ),
			'hover'   => array( 'bg' => 'neutral-ultra-dark', 'fg' => 'white', 'border' => 'neutral-ultra-dark' ),
			'focus'   => 'neutral',
			'outline' => array( 'fg' => 'black', 'hoverFg' => 'white', 'border' => 'black' ),
		);

		return array(
			'base'     => array(
				// Automatic.css's button: padding and corners in em, so they follow the text size.
				'radius'        => '.5em',
				'borderWidth'   => '1.5px',
				'fontSize'      => 'var(--text-m)',
				'paddingBlock'  => '.75em',
				'paddingInline' => '1.25em',
				'minWidth'      => '140px',
				'width'         => 'max-content',
				'mobileFull'    => false,
				'fontWeight'    => '400',
				'textTransform' => 'none',
				'letterSpacing' => '0',
				'lineHeight'    => '1',
				'fontFamily'    => 'inherit',
			),
			// Small and large buttons, each set on its own; Medium is the base.
			'sizes'    => array(
				// As in Automatic.css, a size is only a text size: the em padding follows it.
				'sm' => array( 'fontSize' => 'var(--text-s)' ),
				'lg' => array( 'fontSize' => 'var(--text-l)' ),
			),
			'variants' => $variants,
			'outline'  => true,
		);
	}

	/** The key Elementor caches the generated CSS file under. */
	const STYLES_KEY = 'kitstarter-buttons';

	public function __construct() {
		add_action( 'elementor/atomic-widgets/styles/register', array( $this, 'register_styles' ), 17, 1 );
		add_action( 'elementor/core/files/clear_cache', array( __CLASS__, 'clear_cache' ) );
		// The canvas renders its page before Elementor's pipeline sees it, so it gets the same CSS inline.
		add_action( 'elementor/preview/enqueue_styles', array( $this, 'enqueue_preview' ) );
		add_action( 'wp_ajax_kitstarter_save_buttons', array( $this, 'ajax_save' ) );
		add_action( 'wp_ajax_kitstarter_save_button_classes', array( $this, 'ajax_save_classes' ) );
	}

	/**
	 * Register with Elementor's style pipeline.
	 *
	 * @param \Elementor\Modules\AtomicWidgets\Styles\Atomic_Styles_Manager $manager Elementor's styles manager.
	 */
	public function register_styles( $manager ) {
		$manager->register( array( self::STYLES_KEY ), fn() => self::printing() ? self::style_defs( self::settings() ) : array() );
	}

	public static function clear_cache() {
		do_action( 'elementor/atomic-widgets/styles/clear', array( self::STYLES_KEY ) );
	}

	public function enqueue_preview() {
		wp_register_style( self::HANDLE, false, array(), KITSTARTER_VERSION );
		wp_enqueue_style( self::HANDLE );
		wp_add_inline_style( self::HANDLE, self::printing() ? self::css( self::settings() ) : '' );
	}

	/** The saved settings, checked, over the defaults. */
	public static function settings() {
		$saved = get_option( self::OPTION, array() );
		return self::sanitize( is_array( $saved ) ? $saved : array() );
	}

	/**
	 * Save from the editor; answers with the stylesheet so the canvas can show it now.
	 */
	public function ajax_save() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Your session expired. Reload the editor and try again.', 'kitstarter' ), 403 );
		}

		// A site-wide stylesheet, so it takes someone who may change the site's look.
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_send_json_error( esc_html__( 'You need permission to change the site design.', 'kitstarter' ), 403 );
		}

		$raw  = isset( $_POST['settings'] ) ? json_decode( wp_unslash( $_POST['settings'] ), true ) : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- checked field by field in sanitize().
		if ( ! is_array( $raw ) ) {
			wp_send_json_error( esc_html__( 'Nothing to save.', 'kitstarter' ), 400 );
		}

		$settings = self::sanitize( $raw );
		update_option( self::OPTION, $settings, true );
		self::clear_cache();

		wp_send_json_success( array( 'css' => self::css( $settings ), 'settings' => $settings, 'labels' => self::labels() ) );
	}

	/**
	 * Whether Kitstarter prints the button classes itself. Always, except after
	 * the Kitstarter Framework was removed: then nothing of it is left on the page
	 * until Buttons is saved again. (The classes in Elementor carry their own CSS.)
	 */
	private static function printing() {
		if ( false !== get_option( self::OPTION, false ) ) {
			return true;
		}
		return ! ( class_exists( '\\Kitstarter\\Framework' ) && Framework::state()['saved'] );
	}

	/**
	 * Delete the button classes from Elementor — they're Kitstarter's, written
	 * by Buttons & links. Elementor takes them off the elements using them.
	 *
	 * @return array { deleted: string[], modified: array[] } for the editor's store.
	 */
	public static function remove_global_classes() {
		$done       = array(
			'deleted'  => array(),
			'modified' => array(),
		);
		$repo_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		if ( ! class_exists( $repo_class ) ) {
			return $done;
		}
		try {
			$repo   = $repo_class::make();
			$labels = $repo->all_labels();
			$ours   = array_flip( array_map( 'strtolower', self::labels() ) );
			foreach ( $labels as $id => $label ) {
				if ( isset( $ours[ strtolower( (string) $label ) ] ) ) {
					$done['deleted'][] = (string) $id;
				}
			}
			if ( $done['deleted'] ) {
				$repo->apply_changes(
					array(),
					array(
						'added'    => array(),
						'deleted'  => $done['deleted'],
						'modified' => array(),
						'order'    => true,
					),
					array_values( array_diff( array_keys( $labels ), $done['deleted'] ) )
				);
			}
		} catch ( \Throwable $e ) {
			return $done;
		}
		return $done;
	}

	/* ------------------------------------------------------- global classes */

	/**
	 * Save the button classes the editor built — Elementor style fields, states
	 * and all — as Elementor's own global classes.
	 */
	public function ajax_save_classes() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Your session expired. Reload the editor and try again.', 'kitstarter' ), 403 );
		}
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_send_json_error( esc_html__( 'You need permission to change the site design.', 'kitstarter' ), 403 );
		}
		$raw = isset( $_POST['classes'] ) ? json_decode( wp_unslash( $_POST['classes'] ), true ) : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- every class is checked by Elementor's own parser in write_global_classes().
		if ( ! is_array( $raw ) ) {
			wp_send_json_error( esc_html__( 'Nothing to save.', 'kitstarter' ), 400 );
		}
		// Nothing to write when only taking classes out (after Colors switched a colour off).
		$written = $raw ? self::write_global_classes( $raw ) : array();
		if ( is_string( $written ) ) {
			wp_send_json_error( $written, 400 );
		}
		// Colours switched off: their classes come out.
		$remove = isset( $_POST['remove'] ) ? json_decode( wp_unslash( $_POST['remove'] ), true ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- only names from labels() are acted on.
		$deleted = self::delete_global_classes( is_array( $remove ) ? $remove : array() );
		wp_send_json_success(
			array(
				'classes' => $written,
				'deleted' => $deleted,
				// The site's class order now, for the editor to match: a class just made would
				// otherwise sit after btn in the editor and lose to it until a reload.
				'order'   => self::class_order(),
			)
		);
	}

	/** Every global class id, in the site's order. */
	public static function class_order() {
		$repo_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		try {
			return class_exists( $repo_class ) ? array_values( array_map( 'strval', array_keys( $repo_class::make()->all_labels() ) ) ) : array();
		} catch ( \Throwable $e ) {
			return array();
		}
	}

	/**
	 * Take button classes out of Elementor — only names this makes (labels()),
	 * never btn itself — in both the frontend and the preview copy.
	 *
	 * @param string[] $labels Class names.
	 * @return string[] The deleted ids.
	 */
	public static function delete_global_classes( $labels ) {
		$repo_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		$allowed    = array_flip( self::labels() );
		$wanted     = array();
		foreach ( $labels as $label ) {
			$label = strtolower( (string) $label );
			if ( 'btn' !== $label && isset( $allowed[ $label ] ) ) {
				$wanted[ $label ] = true;
			}
		}
		if ( ! $wanted || ! class_exists( $repo_class ) ) {
			return array();
		}
		$deleted = array();
		foreach ( array( false, true ) as $preview ) {
			try {
				$repo = $repo_class::make();
				if ( $preview ) {
					if ( ! method_exists( $repo, 'set_preview' ) ) {
						continue;
					}
					$repo->set_preview( true );
				}
				$all = $repo->all_labels();
				$ids = array();
				foreach ( $all as $id => $label ) {
					if ( isset( $wanted[ strtolower( (string) $label ) ] ) ) {
						$ids[] = (string) $id;
					}
				}
				if ( ! $ids ) {
					continue;
				}
				$repo->apply_changes(
					array(),
					array(
						'added'    => array(),
						'deleted'  => $ids,
						'modified' => array(),
						'order'    => true,
					),
					array_values( array_diff( array_keys( $all ), $ids ) )
				);
				if ( ! $preview ) {
					$deleted = $ids;
				}
			} catch ( \Throwable $e ) {
				continue;
			}
		}
		return $deleted;
	}

	/**
	 * Write the button classes into Elementor's global classes: each class's
	 * style is the editor's — Elementor's own style fields and states — checked
	 * by Elementor's own class parser. Kitstarter owns these classes, so a save
	 * replaces their style; edit them in Buttons & links.
	 *
	 * Elementor prints classes in reverse list order, so the list ends with the
	 * colour classes and btn, the add-ons before them and the site's own classes
	 * first: the user's classes win over the add-ons, the add-ons over colours.
	 *
	 * @param array $given Class name => variants, from the editor.
	 * @return array|string The classes written (id, label, variants), or why not.
	 */
	public static function write_global_classes( $given ) {
		$repo_class   = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		$parser_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Parser';
		if ( ! class_exists( $repo_class ) || ! class_exists( $parser_class ) ) {
			return 'Global classes need Elementor 4.';
		}

		try {
			$repo   = $repo_class::make();
			$labels = $repo->all_labels(); // id => label, in order.
			$by     = array();
			foreach ( $labels as $id => $label ) {
				$by[ strtolower( (string) $label ) ] = (string) $id;
			}

			$allowed = array_flip( self::labels() );
			$items   = array();
			$changes = array(
				'added'    => array(),
				'deleted'  => array(),
				'modified' => array(),
				'order'    => true,
			);
			$taken   = array_keys( $labels );

			foreach ( $given as $label => $variants ) {
				if ( ! isset( $allowed[ $label ] ) || ! is_array( $variants ) ) {
					continue;
				}
				$id = $by[ strtolower( $label ) ] ?? null;
				if ( ! $id ) {
					do {
						$id = 'g-' . substr( md5( wp_generate_uuid4() ), 0, 7 );
					} while ( in_array( $id, $taken, true ) );
					$taken[]            = $id;
					$changes['added'][] = $id;
				} else {
					$changes['modified'][] = $id;
				}
				$items[ $id ] = array(
					'id'       => $id,
					'type'     => 'class',
					'label'    => $label,
					'variants' => array_values( $variants ),
				);
			}

			$parsed = $parser_class::make()->parse_items( $items );
			if ( ! $parsed->is_valid() ) {
				return 'Elementor refused the button classes: ' . $parsed->errors()->to_string();
			}
			$touched = $parsed->unwrap();

			// Order: the site's own classes, then the add-ons, the colours, and btn last.
			$id_of  = array();
			foreach ( $touched as $id => $t ) {
				$id_of[ $t['label'] ] = $id;
			}
			$order  = array_values( array_diff( array_keys( $labels ), array_keys( $touched ) ) );
			$addons = array( 'btn--outline', 'btn--pill', 'btn--sm', 'btn--lg' );
			foreach ( $addons as $label ) {
				if ( isset( $id_of[ $label ] ) ) {
					$order[] = $id_of[ $label ];
				}
			}
			foreach ( $touched as $id => $t ) {
				if ( 'btn' !== $t['label'] && ! in_array( $t['label'], $addons, true ) ) {
					$order[] = $id;
				}
			}
			if ( isset( $id_of['btn'] ) ) {
				$order[] = $id_of['btn'];
			}

			$repo->apply_changes( $touched, $changes, $order );
			return array_values( $touched );
		} catch ( \Throwable $e ) {
			return $e->getMessage();
		}
	}

	/* ------------------------------------------------------------- checking */

	/** A length, number, keyword or one var()/calc() — nothing that can end a rule. */
	private static function length( $value, $fallback ) {
		$value = is_scalar( $value ) ? trim( (string) $value ) : '';
		if ( '' === $value || strlen( $value ) > 60 ) {
			return $fallback;
		}
		if ( preg_match( '/^-?\d*\.?\d+(px|em|rem|%|vw|vh|ch)?$/', $value ) ) {
			return $value;
		}
		if ( preg_match( '/^(var|calc|clamp|min|max)\([a-z0-9\s.,%*\/+\-()]*\)$/i', $value ) && substr_count( $value, '(' ) === substr_count( $value, ')' ) ) {
			return $value;
		}
		if ( in_array( $value, array( 'auto', 'normal', 'inherit', '0', 'max-content', 'min-content', 'fit-content' ), true ) ) {
			return $value;
		}
		return $fallback;
	}

	/**
	 * A font size; one of Typography's text sizes keeps a fallback, so the
	 * button still has a size on a site that hasn't saved Typography.
	 */
	private static function font_size( $value ) {
		$fallback = array( 'xs' => '13px', 's' => '14px', 'm' => '16px', 'l' => '19px', 'xl' => '23px', 'xxl' => '28px' );
		if ( preg_match( '/^var\(--text-(xxl|xl|l|m|s|xs)\)$/', $value, $m ) ) {
			return 'var(--text-' . $m[1] . ', ' . $fallback[ $m[1] ] . ')';
		}
		return $value;
	}

	/** A colour variable name, as the Colors section makes them. */
	private static function colour_name( $value, $fallback ) {
		$value = is_scalar( $value ) ? strtolower( trim( (string) $value ) ) : '';
		return preg_match( '/^[a-z][a-z0-9-]{0,40}$/', $value ) ? $value : $fallback;
	}

	/**
	 * Every field checked against what it can be; anything else takes its default.
	 *
	 * @param array $raw Settings as sent.
	 * @return array
	 */
	public static function sanitize( $raw ) {
		$d    = self::defaults();
		$base = isset( $raw['base'] ) && is_array( $raw['base'] ) ? $raw['base'] : array();
		$b    = $d['base'];

		$out = array(
			'base'     => array(
				'radius'        => self::length( $base['radius'] ?? null, $b['radius'] ),
				'borderWidth'   => self::length( $base['borderWidth'] ?? null, $b['borderWidth'] ),
				'fontSize'      => self::length( $base['fontSize'] ?? null, $b['fontSize'] ),
				'paddingBlock'  => self::length( $base['paddingBlock'] ?? null, $b['paddingBlock'] ),
				'paddingInline' => self::length( $base['paddingInline'] ?? null, $b['paddingInline'] ),
				'minWidth'      => self::length( $base['minWidth'] ?? null, $b['minWidth'] ),
				'width'         => self::length( $base['width'] ?? null, $b['width'] ),
				'mobileFull'    => ! empty( $base['mobileFull'] ),
				'fontWeight'    => preg_match( '/^[1-9]00$/', (string) ( $base['fontWeight'] ?? '' ) ) ? (string) $base['fontWeight'] : $b['fontWeight'],
				'textTransform' => in_array( $base['textTransform'] ?? '', array( 'none', 'uppercase', 'capitalize', 'lowercase' ), true ) ? $base['textTransform'] : $b['textTransform'],
				'letterSpacing' => self::length( $base['letterSpacing'] ?? null, $b['letterSpacing'] ),
				'lineHeight'    => self::length( $base['lineHeight'] ?? null, $b['lineHeight'] ),
				'fontFamily'    => self::font( $base['fontFamily'] ?? null, $b['fontFamily'] ),
			),
			'variants' => array(),
			'outline'  => isset( $raw['outline'] ) ? (bool) $raw['outline'] : $d['outline'],
			'sizes'    => array(),
		);

		foreach ( array( 'sm', 'lg' ) as $size ) {
			$in = isset( $raw['sizes'][ $size ] ) && is_array( $raw['sizes'][ $size ] ) ? $raw['sizes'][ $size ] : null;
			if ( null === $in ) {
				// Saved before sizes had their own values: the scaled base they always were.
				$k   = 'sm' === $size ? '.75' : '1.3';
				$f   = 'sm' === $size ? '.88' : '1.12';
				$mid = $out['base'];
				$out['sizes'][ $size ] = array(
					'fontSize'      => 'calc(' . self::font_size( $mid['fontSize'] ) . ' * ' . $f . ')',
					'paddingBlock'  => 'calc(' . $mid['paddingBlock'] . ' * ' . $k . ')',
					'paddingInline' => 'calc(' . $mid['paddingInline'] . ' * ' . $k . ')',
					'minWidth'      => 'sm' === $size ? '0px' : $mid['minWidth'],
				);
				continue;
			}
			$out['sizes'][ $size ] = array( 'fontSize' => self::length( $in['fontSize'] ?? null, $d['sizes'][ $size ]['fontSize'] ) );
		}

		foreach ( self::COLOURS as $name ) {
			$in  = $raw['variants'][ $name ] ?? array();
			$def = $d['variants'][ $name ];
			$out['variants'][ $name ] = array(
				'on'     => isset( $in['on'] ) ? (bool) $in['on'] : $def['on'],
				'normal' => array(
					'bg'     => self::colour_name( $in['normal']['bg'] ?? null, $def['normal']['bg'] ),
					'fg'     => self::colour_name( $in['normal']['fg'] ?? null, $def['normal']['fg'] ),
					'border' => self::colour_name( $in['normal']['border'] ?? null, $def['normal']['border'] ),
				),
				'hover'  => array(
					'bg'     => self::colour_name( $in['hover']['bg'] ?? null, $def['hover']['bg'] ),
					'fg'     => self::colour_name( $in['hover']['fg'] ?? null, $def['hover']['fg'] ),
					'border' => self::colour_name( $in['hover']['border'] ?? null, $def['hover']['border'] ),
				),
				'focus'  => self::colour_name( $in['focus'] ?? null, $def['focus'] ),
				'versions' => isset( $def['versions'] ) ? self::sanitize_versions( $in['versions'] ?? array(), $def['versions'] ) : null,
				'outline' => array(
					'fg'      => self::colour_name( $in['outline']['fg'] ?? null, $def['outline']['fg'] ),
					'hoverFg' => self::colour_name( $in['outline']['hoverFg'] ?? null, $def['outline']['hoverFg'] ),
					'border'  => self::colour_name( $in['outline']['border'] ?? null, $def['outline']['border'] ),
				),
			);
		}

		return $out;
	}

	/** `inherit`, a font variable, or plain family names. */
	private static function font( $value, $fallback ) {
		$value = is_scalar( $value ) ? trim( (string) $value ) : '';
		if ( preg_match( '/^var\(--[a-z0-9-]+\)$/i', $value ) || preg_match( '/^[a-z0-9\s,-]{1,80}$/i', $value ) ) {
			return $value;
		}
		return $fallback;
	}

	/* ------------------------------------------------------------- the CSS */

	/** `var(--primary)`: the site's colour variable, no fallback. */
	private static function colour( $name ) {
		return 'transparent' === $name ? 'transparent' : 'var(--' . $name . ')';
	}

	/**
	 * Each class's rules, as the body of its rule (nesting for :hover).
	 *
	 * @param array $s Checked settings.
	 * @return array<string,string> Class name => CSS body.
	 */
	public static function bodies( $s ) {
		$b   = $s['base'];
		$out = array();

		$out['btn'] = 'display:inline-flex;align-items:center;justify-content:center;gap:.5em;'
			. 'padding:' . $b['paddingBlock'] . ' ' . $b['paddingInline'] . ';min-width:' . $b['minWidth'] . ';width:' . $b['width'] . ';'
			. 'font-family:' . $b['fontFamily'] . ';font-size:' . self::font_size( $b['fontSize'] ) . ';font-weight:' . $b['fontWeight'] . ';'
			. 'line-height:' . $b['lineHeight'] . ';letter-spacing:' . $b['letterSpacing'] . ';text-transform:' . $b['textTransform'] . ';'
			. 'text-align:center;text-decoration:none;'
			. 'border:' . $b['borderWidth'] . ' solid var(--btn-border, ' . self::colour( 'primary' ) . ');border-radius:' . $b['radius'] . ';'
			. 'background-color:var(--btn-bg, ' . self::colour( 'primary' ) . ');color:var(--btn-fg, ' . self::colour( 'white' ) . ');'
			. 'transition:all .3s;'
			. '&:hover{background-color:var(--btn-hover-bg, var(--btn-bg));color:var(--btn-hover-fg, var(--btn-fg));border-color:var(--btn-hover-border, var(--btn-border))}'
			// Its own focus ring, in the button's focus colour — not the theme's.
			. '&:focus-visible{outline:2px solid var(--btn-focus, var(--btn-border, ' . self::colour( 'primary' ) . '));outline-offset:2px;box-shadow:none}'
			. ( $b['mobileFull'] ? '@media (max-width:480px){width:100%}' : '' );

		foreach ( $s['variants'] as $name => $v ) {
			// A colour switched off in Buttons & links gets no class (primary is btn itself, always on).
			if ( 'primary' !== $name && isset( $v['on'] ) && ! $v['on'] ) {
				continue;
			}
			// Its light and dark buttons, when switched on: complete colour classes of their own.
			if ( ! empty( $v['versions']['on'] ) ) {
				foreach ( array( 'light', 'dark' ) as $which ) {
					$x = $v['versions'][ $which ];
					$out[ 'btn--' . $name . '-' . $which ] = '--btn-bg:' . self::colour( $x['normal']['bg'] ) . ';--btn-fg:' . self::colour( $x['normal']['fg'] ) . ';--btn-border:' . self::colour( $x['normal']['border'] ) . ';'
						. '--btn-hover-bg:' . self::colour( $x['hover']['bg'] ) . ';--btn-hover-fg:' . self::colour( $x['hover']['fg'] ) . ';--btn-hover-border:' . self::colour( $x['hover']['border'] ) . ';'
						. '--btn-focus:' . self::colour( $x['focus'] ) . ';'
						. '--btn-ol:' . self::colour( $x['outline']['border'] ) . ';--btn-ol-fg:' . self::colour( $x['outline']['fg'] ) . ';'
						. '--btn-ol-hover-fg:' . self::colour( $x['outline']['hoverFg'] );
				}
			}
			// A colour class only changes btn's colours: "btn btn--secondary".
			$out[ 'btn--' . $name ] = '--btn-bg:' . self::colour( $v['normal']['bg'] ) . ';--btn-fg:' . self::colour( $v['normal']['fg'] ) . ';--btn-border:' . self::colour( $v['normal']['border'] ) . ';'
				. '--btn-hover-bg:' . self::colour( $v['hover']['bg'] ) . ';--btn-hover-fg:' . self::colour( $v['hover']['fg'] ) . ';--btn-hover-border:' . self::colour( $v['hover']['border'] ) . ';'
				. '--btn-focus:' . self::colour( $v['focus'] ?? $name . '-light' ) . ';'
				// For btn--outline: this colour's outline text, border and hover text.
				. '--btn-ol:' . self::colour( $v['outline']['border'] ?? $name ) . ';--btn-ol-fg:' . self::colour( $v['outline']['fg'] ?? $name ) . ';'
				. '--btn-ol-hover-fg:' . self::colour( $v['outline']['hoverFg'] ?? $name . '-ultra-light' );
		}

		// After .btn in the same file, so at the same weight these win.
		$edge                = 'var(--btn-ol, var(--btn-border, ' . self::colour( 'primary' ) . '))';
		$out['btn--outline'] = 'background-color:transparent;color:var(--btn-ol-fg, ' . $edge . ');border-color:' . $edge . ';'
			. '&:hover{background-color:' . $edge . ';color:var(--btn-ol-hover-fg, var(--btn-fg, ' . self::colour( 'white' ) . '));border-color:' . $edge . '}';
		// Fully rounded ends, with any colour.
		$out['btn--pill'] = 'border-radius:999px';
		foreach ( array( 'sm', 'lg' ) as $size ) {
			$z = $s['sizes'][ $size ];
			// A size is its text size; a save from before sizes had their own keeps its scaled padding too.
			$out[ 'btn--' . $size ] = 'font-size:' . self::font_size( $z['fontSize'] )
				. ( isset( $z['paddingBlock'] ) ? ';padding:' . $z['paddingBlock'] . ' ' . $z['paddingInline'] . ';min-width:' . $z['minWidth'] : '' );
		}

		return $out;
	}

	/** The class names this makes, for the editor's class selector. */
	public static function labels() {
		// Every class it can make — the light and dark versions too, which start off.
		$all = self::defaults();
		foreach ( $all['variants'] as $name => $v ) {
			if ( isset( $v['versions'] ) ) {
				$all['variants'][ $name ]['versions']['on'] = true;
			}
		}
		return array_keys( self::bodies( $all ) );
	}

	/**
	 * A colour's light and dark buttons, from its own shades.
	 *
	 * @param string $name The colour.
	 * @return array
	 */
	public static function version_defaults( $name ) {
		return array(
			'on'    => false,
			'light' => array(
				'normal'  => array( 'bg' => $name . '-ultra-light', 'fg' => $name, 'border' => $name . '-ultra-light' ),
				'hover'   => array( 'bg' => $name . '-light', 'fg' => $name . '-ultra-dark', 'border' => $name . '-light' ),
				'focus'   => $name . '-light',
				'outline' => array( 'fg' => $name . '-ultra-light', 'hoverFg' => $name . '-dark', 'border' => $name . '-ultra-light' ),
			),
			'dark'  => array(
				'normal'  => array( 'bg' => $name . '-dark', 'fg' => $name . '-ultra-light', 'border' => $name . '-dark' ),
				'hover'   => array( 'bg' => $name . '-ultra-dark', 'fg' => $name . '-ultra-light', 'border' => $name . '-ultra-dark' ),
				'focus'   => $name . '-semi-dark',
				'outline' => array( 'fg' => $name . '-dark', 'hoverFg' => $name . '-ultra-light', 'border' => $name . '-dark' ),
			),
		);
	}

	/**
	 * The versions as sent, every colour name checked; anything else takes its default.
	 *
	 * @param mixed $in  As sent.
	 * @param array $def The colour's defaults.
	 * @return array
	 */
	private static function sanitize_versions( $in, $def ) {
		$in  = is_array( $in ) ? $in : array();
		$out = array( 'on' => isset( $in['on'] ) ? (bool) $in['on'] : $def['on'] );
		foreach ( array( 'light', 'dark' ) as $which ) {
			$i = $in[ $which ] ?? array();
			$d = $def[ $which ];
			$out[ $which ] = array(
				'normal'  => array(
					'bg'     => self::colour_name( $i['normal']['bg'] ?? null, $d['normal']['bg'] ),
					'fg'     => self::colour_name( $i['normal']['fg'] ?? null, $d['normal']['fg'] ),
					'border' => self::colour_name( $i['normal']['border'] ?? null, $d['normal']['border'] ),
				),
				'hover'   => array(
					'bg'     => self::colour_name( $i['hover']['bg'] ?? null, $d['hover']['bg'] ),
					'fg'     => self::colour_name( $i['hover']['fg'] ?? null, $d['hover']['fg'] ),
					'border' => self::colour_name( $i['hover']['border'] ?? null, $d['hover']['border'] ),
				),
				'focus'   => self::colour_name( $i['focus'] ?? null, $d['focus'] ),
				'outline' => array(
					'fg'      => self::colour_name( $i['outline']['fg'] ?? null, $d['outline']['fg'] ),
					'hoverFg' => self::colour_name( $i['outline']['hoverFg'] ?? null, $d['outline']['hoverFg'] ),
					'border'  => self::colour_name( $i['outline']['border'] ?? null, $d['outline']['border'] ),
				),
			);
		}
		return $out;
	}

	/**
	 * The classes as style definitions for Elementor's pipeline, which prints
	 * each as `.elementor .btn{…}`.
	 *
	 * @param array $s Checked settings.
	 * @return array
	 */
	public static function style_defs( $s ) {
		$defs = array();
		foreach ( self::bodies( $s ) as $label => $body ) {
			$defs[] = array(
				'id'       => $label,
				'label'    => $label,
				'type'     => 'class',
				'variants' => array(
					array(
						'meta'       => array( 'breakpoint' => 'desktop', 'state' => null ),
						'props'      => array(),
						// Elementor ends custom CSS with a literal "\n"; the ";" keeps it from sticking to the last value.
						'custom_css' => array( 'raw' => base64_encode( $body . ';' ) ), // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode -- Elementor stores custom CSS this way.
					),
				),
			);
		}
		return $defs;
	}

	/** The same rules as one stylesheet, for the canvas. */
	public static function css( $s ) {
		$css = array();
		foreach ( self::bodies( $s ) as $label => $body ) {
			$css[] = '.elementor .' . $label . '{' . $body . '}';
		}
		return implode( "\n", $css );
	}
}
