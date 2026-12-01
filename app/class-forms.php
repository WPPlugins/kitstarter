<?php
/**
 * Kitstarter Forms — the Kitstarter Framework's look for Elementor 4 forms.
 *
 * The look is saved as Elementor 4.3's own tag styles for form, input,
 * textarea, select, label and button — the classes every Elementor 4 form
 * field carries (`e-default-input`…) — so it styles every form on the site,
 * shows in Elementor's Tag styles panel, and the editor draws it live in the
 * right order: after the widgets' base styles, before global classes and each
 * element's own styles, so anything styled in Elementor still wins. (Our own
 * stylesheet came before the base styles the editor draws, so the editor
 * showed Elementor's plain defaults instead.)
 *
 * This builds each tag's CSS from the checked settings and hands it to the
 * editor, which writes the tag styles through Elementor's REST route. Inside
 * `input`, checkboxes, radios and file fields keep their own look; `button`
 * touches submit buttons only.
 *
 * The submit button takes the Buttons & links look (class-buttons.php), so a
 * form's button matches the site's buttons.
 *
 * The CSS is built here from values checked one by one; colours, text sizes
 * and spaces are references to the site's own variables — each colour with a
 * built-in fallback, so a site without `--base-light` or `--white` still gets
 * a coloured form. Nothing applies until the section is saved.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Forms
 */
class Forms {

	const OPTION     = 'kitstarter_forms';
	const ACTION     = 'kitstarter_save_forms';
	const STYLES_KEY = 'kitstarter-forms';


	/**
	 * The one place with a built-in colour: invalid fields and the success / error
	 * messages. Success and Danger are optional in Colors, so without these a
	 * form would show no red border and bare messages until they're made.
	 */
	const STATUS_FALLBACKS = array(
		'danger'              => '#ef4444',
		'danger-ultra-light'  => '#fee2e2',
		'danger-dark'         => '#991b1b',
		'success'             => '#22c55e',
		'success-ultra-light' => '#dcfce7',
		'success-dark'        => '#166534',
	);

	/** The form box's shadows. */
	const SHADOWS = array(
		'none'   => 'none',
		'soft'   => '0 6px 18px rgb(15 23 42 / 0.08)',
		'medium' => '0 12px 32px rgb(15 23 42 / 0.12)',
		'strong' => '0 20px 48px rgb(15 23 42 / 0.2)',
	);

	/** A variable's name, as a setting holds it: `primary`, `text-m`. */
	const VAR_NAME = '/^[a-z][a-z0-9-]{0,49}$/';

	/**
	 * A colour or size setting as CSS: a variable's name is the variable, no
	 * fallback; `transparent` and a value of your own are written as they are.
	 *
	 * @param string $value As saved.
	 * @return string
	 */
	public static function value( $value ) {
		if ( 'transparent' === $value || ! preg_match( self::VAR_NAME, (string) $value ) ) {
			return (string) $value;
		}
		return 'var(--' . $value . ')';
	}

	/**
	 * A length setting: a number is px, anything else was typed with its unit.
	 *
	 * @param int|float|string $value As saved.
	 * @return string
	 */
	private static function len( $value ) {
		return is_numeric( $value ) ? ( 0 + $value ) . 'px' : (string) $value;
	}

	/**
	 * A length times a factor: worked out when it's a number, else left to calc().
	 *
	 * @param int|float|string $value As saved.
	 * @param float            $by    Factor.
	 * @return string
	 */
	private static function times( $value, $by ) {
		return is_numeric( $value ) ? round( $value * $by ) . 'px' : 'calc(' . $value . ' * ' . $by . ')';
	}

	/**
	 * A colour of your own: hex, or one colour function with plain arguments.
	 *
	 * @param mixed $value As sent.
	 * @return bool
	 */
	private static function own_colour( $value ) {
		return is_string( $value ) && strlen( $value ) <= 80 && (
			preg_match( '/^#([0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/i', $value )
			|| preg_match( '/^(rgb|rgba|hsl|hsla|oklch|oklab|lab|lch)\([0-9a-z.,%\s\/+-]*\)$/i', $value )
		);
	}

	/**
	 * A size of your own: a number with its unit, a variable, or calc() / clamp()
	 * / min() / max() of those.
	 *
	 * @param mixed $value As sent.
	 * @return bool
	 */
	private static function own_length( $value ) {
		if ( ! is_string( $value ) || strlen( $value ) > 80 || false !== stripos( $value, 'url' ) ) {
			return false;
		}
		if ( preg_match( '/^-?\d*\.?\d+(px|rem|em|%|vw|vh|vmin|vmax|svh|dvh|ch|ex)$/i', $value ) || preg_match( '/^var\(--[a-z0-9-]+\)$/i', $value ) ) {
			return true;
		}
		return (bool) preg_match( '/^(calc|clamp|min|max)\([0-9a-z.,%\s()+*\/-]+\)$/i', $value )
			&& substr_count( $value, '(' ) === substr_count( $value, ')' );
	}

	/**
	 * A status colour: the variable, with its built-in colour when it has one.
	 *
	 * @param string $name Variable name.
	 * @return string
	 */
	private static function status( $name ) {
		if ( 'transparent' === $name || ! preg_match( self::VAR_NAME, (string) $name ) ) {
			return (string) $name;
		}
		return 'var(--' . $name . ( isset( self::STATUS_FALLBACKS[ $name ] ) ? ', ' . self::STATUS_FALLBACKS[ $name ] : '' ) . ')';
	}

	/**
	 * A row holding a checkbox or radio: Elementor's own checkbox row, or any
	 * flexbox (not the form) with one as a child — the editor wraps each widget
	 * in a div, hence the second level.
	 */
	const CHOICE_ROW = ':where(.e-form-checkbox-row,.e-con:not(form):has(>input:is([type=checkbox],[type=radio]),>*>input:is([type=checkbox],[type=radio])))';

	/** Field types the field rules leave alone: they have their own look. */
	const NOT_FIELDS = '[type=checkbox],[type=radio],[type=file],[type=submit],[type=button],[type=hidden],[type=range],[type=color]';

	/** Each class every form field carries, and the tag style that styles it. */
	const TAGS = array(
		'e-default-form'     => 'form',
		'e-default-input'    => 'input',
		'e-default-textarea' => 'textarea',
		'e-default-select'   => 'select',
		'e-default-label'    => 'label',
		'e-default-button'   => 'button',
	);

	public function __construct() {
		add_action( 'wp_ajax_' . self::ACTION, array( $this, 'ajax_save' ) );
		// An earlier build printed its own stylesheet; drop its cached file.
		add_action( 'elementor/core/files/clear_cache', array( __CLASS__, 'clear_cache' ) );
	}

	public static function defaults() {
		return array(
			'fields'  => array(
				'look'        => 'outlined',
				'height'      => 44,
				'padX'        => 14,
				'radius'      => 8,
				'border'      => 1,
				'size'        => 'text-m',
				'bg'          => 'white',
				'fill'        => 'neutral-ultra-light',
				'text'        => 'neutral-ultra-dark',
				'placeholder' => 'neutral-semi-light',
				'line'        => 'neutral-light',
				'focus'       => 'primary',
				'ring'        => true,
				'invalid'     => 'danger',
			),
			'labels'  => array(
				'size'   => 'text-s',
				'weight' => '500',
				'color'  => 'neutral-dark',
				'gap'    => 6,
				'hide'   => false,
			),
			'choices' => array(
				'accent' => 'primary',
				'tick'   => 'white',
				'size'   => 18,
				'radius' => 4,
				// The tick and the radio's dot, in % of the box — Elementor's own is 65.
				'mark'   => 65,
			),
			'file'    => array(
				// The file field takes the fields' look; its Choose file button its own colours.
				'field'   => true,
				'btnBg'   => 'primary-ultra-light',
				'btnText' => 'primary',
			),
			'button'  => array(
				'style'      => 'primary',
				'outline'    => false,
				'full'       => false,
				// Empty: the Buttons & links line height; else a number (1.4) or a size.
				'lineHeight' => '',
			),
			'form'    => array(
				'gap'     => 'space-s',
				// Empty keeps Elementor's own 20px; '0' is none; else a space variable or a size.
				'padding' => '',
				// The form as a box: off to start, so a form stays see-through.
				'box'     => false,
				'bg'      => 'white',
				'border'  => 1,
				'line'    => 'neutral-light',
				'radius'  => 12,
				'shadow'  => 'soft',
			),
			'messages' => array(
				'successBg'   => 'success-ultra-light',
				'successText' => 'success-dark',
				'errorBg'     => 'danger-ultra-light',
				'errorText'   => 'danger-dark',
				'padding'     => 14,
				'radius'      => 8,
				'size'        => 'text-s',
				'align'       => 'left',
			),
		);
	}

	/** What the editor needs: the saved settings, or nothing before the first save. */
	public static function editor_data() {
		$saved = get_option( self::OPTION, null );
		return array( 'settings' => is_array( $saved ) ? $saved : null );
	}

	/* --------------------------------------------------------------- saving */

	public function ajax_save() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Your session expired. Reload the editor and try again.', 'kitstarter' ), 403 );
		}
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_send_json_error( esc_html__( 'You need permission to change the site design.', 'kitstarter' ), 403 );
		}

		$raw = isset( $_POST['settings'] ) ? json_decode( wp_unslash( $_POST['settings'] ), true ) : null; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- checked field by field in sanitize().
		if ( ! is_array( $raw ) ) {
			wp_send_json_error( esc_html__( 'Nothing to save.', 'kitstarter' ), 400 );
		}

		$settings = self::sanitize( $raw );
		update_option( self::OPTION, $settings, true );
		self::clear_cache();

		// Each tag style's CSS, for the editor to save as Elementor's own tag styles.
		$tags = array();
		foreach ( self::bodies( $settings ) as $class => $body ) {
			// Elementor ends custom CSS with a literal "\n"; the ";" keeps it from sticking to the last rule.
			$tags[ self::TAGS[ $class ] ] = $body . ';';
		}

		wp_send_json_success( array( 'settings' => $settings, 'tags' => $tags ) );
	}

	/**
	 * Every field checked against what it can be; anything else takes its default.
	 *
	 * @param array $raw As sent.
	 * @return array
	 */
	public static function sanitize( $raw ) {
		$d   = self::defaults();
		$get = fn( $group, $key ) => isset( $raw[ $group ][ $key ] ) ? $raw[ $group ][ $key ] : null;
		// A length: a number of px up to $max, or a size typed with its unit.
		$num = fn( $value, $fallback, $max ) => is_numeric( $value )
			? ( $value >= 0 && $value <= $max ? round( (float) $value, 2 ) : $fallback )
			: ( self::own_length( $value ) ? $value : $fallback );
		// A colour: a variable's name, transparent, or a colour of your own.
		$var = fn( $value, $fallback ) => is_string( $value ) && ( preg_match( self::VAR_NAME, $value ) || self::own_colour( $value ) ) ? $value : $fallback;
		// A text size or space: a variable's name or a size of your own.
		$size = fn( $value, $fallback ) => is_string( $value ) && ( preg_match( self::VAR_NAME, $value ) || self::own_length( $value ) ) ? $value : $fallback;
		$one = fn( $value, $allowed, $fallback ) => in_array( $value, $allowed, true ) ? $value : $fallback;

		$f = $d['fields'];
		$l = $d['labels'];
		$c = $d['choices'];
		$b = $d['button'];

		return array(
			'fields'  => array(
				'look'        => $one( $get( 'fields', 'look' ), array( 'outlined', 'filled', 'underline' ), $f['look'] ),
				'height'      => $num( $get( 'fields', 'height' ), $f['height'], 200 ),
				'padX'        => $num( $get( 'fields', 'padX' ), $f['padX'], 100 ),
				'radius'      => $num( $get( 'fields', 'radius' ), $f['radius'], 100 ),
				'border'      => $num( $get( 'fields', 'border' ), $f['border'], 10 ),
				'size'        => $size( $get( 'fields', 'size' ), $f['size'] ),
				'bg'          => $var( $get( 'fields', 'bg' ), $f['bg'] ),
				'fill'        => $var( $get( 'fields', 'fill' ), $f['fill'] ),
				'text'        => $var( $get( 'fields', 'text' ), $f['text'] ),
				'placeholder' => $var( $get( 'fields', 'placeholder' ), $f['placeholder'] ),
				'line'        => $var( $get( 'fields', 'line' ), $f['line'] ),
				'focus'       => $var( $get( 'fields', 'focus' ), $f['focus'] ),
				'ring'        => (bool) $get( 'fields', 'ring' ),
				'invalid'     => $var( $get( 'fields', 'invalid' ), $f['invalid'] ),
			),
			'labels'  => array(
				'size'   => $size( $get( 'labels', 'size' ), $l['size'] ),
				'weight' => $one( (string) $get( 'labels', 'weight' ), array( '300', '400', '500', '600', '700', '800' ), $l['weight'] ),
				'color'  => $var( $get( 'labels', 'color' ), $l['color'] ),
				'gap'    => $num( $get( 'labels', 'gap' ), $l['gap'], 100 ),
				'hide'   => (bool) $get( 'labels', 'hide' ),
			),
			'choices' => array(
				'accent' => $var( $get( 'choices', 'accent' ), $c['accent'] ),
				'tick'   => $var( $get( 'choices', 'tick' ), $c['tick'] ),
				'size'   => $num( $get( 'choices', 'size' ), $c['size'], 60 ),
				'radius' => $num( $get( 'choices', 'radius' ), $c['radius'], 30 ),
				'mark'   => is_numeric( $get( 'choices', 'mark' ) ) && $get( 'choices', 'mark' ) >= 10 && $get( 'choices', 'mark' ) <= 100 ? round( (float) $get( 'choices', 'mark' ) ) : $c['mark'],
			),
			'file'    => array(
				'field'   => null === $get( 'file', 'field' ) ? $d['file']['field'] : (bool) $get( 'file', 'field' ),
				'btnBg'   => $var( $get( 'file', 'btnBg' ), $d['file']['btnBg'] ),
				'btnText' => $var( $get( 'file', 'btnText' ), $d['file']['btnText'] ),
			),
			'button'  => array(
				'style'   => $one( $get( 'button', 'style' ), Button_Style::styles(), $b['style'] ),
				'outline' => (bool) $get( 'button', 'outline' ),
				'full'    => (bool) $get( 'button', 'full' ),
				'lineHeight' => is_numeric( $get( 'button', 'lineHeight' ) ) && $get( 'button', 'lineHeight' ) > 0 && $get( 'button', 'lineHeight' ) <= 5
					? round( (float) $get( 'button', 'lineHeight' ), 2 )
					: ( self::own_length( $get( 'button', 'lineHeight' ) ) ? $get( 'button', 'lineHeight' ) : '' ),
			),
			'form'    => array(
				'gap'     => $size( $get( 'form', 'gap' ), $d['form']['gap'] ),
				'padding' => in_array( $get( 'form', 'padding' ), array( '', '0' ), true ) ? $get( 'form', 'padding' ) : $size( $get( 'form', 'padding' ), $d['form']['padding'] ),
				'box'     => (bool) $get( 'form', 'box' ),
				'bg'      => $var( $get( 'form', 'bg' ), $d['form']['bg'] ),
				'border'  => $num( $get( 'form', 'border' ), $d['form']['border'], 20 ),
				'line'    => $var( $get( 'form', 'line' ), $d['form']['line'] ),
				'radius'  => $num( $get( 'form', 'radius' ), $d['form']['radius'], 100 ),
				'shadow'  => $one( $get( 'form', 'shadow' ), array_keys( self::SHADOWS ), $d['form']['shadow'] ),
			),
			'messages' => array(
				'successBg'   => $var( $get( 'messages', 'successBg' ), $d['messages']['successBg'] ),
				'successText' => $var( $get( 'messages', 'successText' ), $d['messages']['successText'] ),
				'errorBg'     => $var( $get( 'messages', 'errorBg' ), $d['messages']['errorBg'] ),
				'errorText'   => $var( $get( 'messages', 'errorText' ), $d['messages']['errorText'] ),
				'padding'     => $num( $get( 'messages', 'padding' ), $d['messages']['padding'], 100 ),
				'radius'      => $num( $get( 'messages', 'radius' ), $d['messages']['radius'], 100 ),
				'size'        => $size( $get( 'messages', 'size' ), $d['messages']['size'] ),
				'align'       => $one( $get( 'messages', 'align' ), array( 'left', 'center' ), $d['messages']['align'] ),
			),
		);
	}

	/* ----------------------------------------------------------- the styles */

	public static function clear_cache() {
		do_action( 'elementor/atomic-widgets/styles/clear', array( self::STYLES_KEY ) );
	}

	/**
	 * The success and error messages a form shows after sending: boxes with
	 * the class `message-success` / `message-error`, holding a paragraph.
	 * They have no tag of their own, so they're styled from inside the form's
	 * tag style — one element's weight above a plain tag style, because the
	 * site's own `div` and `p` tag styles reach them too, and which tag style
	 * comes last differs between the editor and the page. When they appear
	 * stays Elementor's.
	 *
	 * @param array    $s Checked settings.
	 * @param callable $v Variable reference.
	 * @return string
	 */
	private static function message_rules( $s, $v ) {
		$m   = $s['messages'];
		$box = 'padding:' . self::len( $m['padding'] ) . ';border-radius:' . self::len( $m['radius'] ) . ';font-size:' . $v( $m['size'] ) . ';text-align:' . $m['align'] . ';';
		return '& div:where(.message-success){' . $box . 'background-color:' . self::status( $m['successBg'] ) . ';color:' . self::status( $m['successText'] ) . '}'
			. '& div:where(.message-error){' . $box . 'background-color:' . self::status( $m['errorBg'] ) . ';color:' . self::status( $m['errorText'] ) . '}'
			// The paragraph inside takes the box's text.
			. '& :where(.message-success,.message-error) p{margin:0;color:inherit;font-size:inherit;text-align:inherit}';
	}

	/**
	 * Checkboxes and radios. Elementor 4 draws its own (appearance: none): a
	 * bordered box, filled in its `:checked` state, with the tick drawn in
	 * `currentColor` and the radio's dot in a colour of its own, on top. So these style that box — not the browser's
	 * accent-color, which Elementor's own look ignores. At the weight of
	 * Elementor's states, and later, so they win.
	 *
	 * @param array    $s Checked settings.
	 * @param callable $v Variable reference.
	 * @return string
	 */
	private static function choice_rules( $s, $v ) {
		$c      = $s['choices'];
		$f      = $s['fields'];
		$accent = $v( $c['accent'] );
		$ring   = $f['ring'] ? ';box-shadow:0 0 0 3px color-mix(in srgb, ' . $accent . ' 25%, transparent)' : '';
		return '&:where([type=checkbox],[type=radio]){'
			. 'width:' . self::len( $c['size'] ) . ';height:' . self::len( $c['size'] ) . ';margin:0;flex-shrink:0;cursor:pointer;'
			. 'background-color:' . $v( 'white' ) . ';color:' . $v( $c['tick'] ) . ';'
			. 'border:' . ( is_numeric( $f['border'] ) ? max( 1, $f['border'] ) . 'px' : 'max(1px, ' . $f['border'] . ')' ) . ' solid ' . $v( $f['line'] ) . ';'
			. 'transition:background-color .2s ease,border-color .2s ease,box-shadow .2s ease;'
			. '&:hover{border-color:' . $accent . '}'
			. '&:focus-visible{border-color:' . $accent . $ring . '}'
			. '&:checked{background-color:' . $accent . ';border-color:' . $accent . '}'
			. '&:disabled{opacity:.5;cursor:not-allowed}'
			. '}'
			// A checkbox takes the corner radius; a radio stays round.
			. '&:where([type=checkbox]){border-radius:' . self::len( $c['radius'] ) . '}'
			. '&:where([type=radio]){border-radius:50%}'
			// The tick and the dot: Elementor draws both at 65% of the box.
			. '&:where([type=checkbox],[type=radio])::before{width:' . $c['mark'] . '%;height:' . $c['mark'] . '%}'
			// A radio's dot is its own colour in Elementor (#706F6F), not currentColor like the tick.
			. '&:where([type=radio])::before{background-color:' . $v( $c['tick'] ) . '}';
	}

	/**
	 * The file field (Elementor Pro's File upload, an input of type file): the
	 * fields' look when it's on, and its Choose file button in its own colours,
	 * fitted inside the field.
	 *
	 * @param array    $s      Checked settings.
	 * @param callable $v      Variable reference.
	 * @param string   $fill   The fields' background.
	 * @param string   $border The fields' border rules.
	 * @return string
	 */
	private static function file_rules( $s, $v, $fill, $border ) {
		$f     = $s['fields'];
		$file  = $s['file'];
		$box   = $file['field']
			? 'box-sizing:border-box;width:100%;height:' . self::len( $f['height'] ) . ';padding:4px;font-family:inherit;font-size:' . $v( $f['size'] ) . ';'
				. 'color:' . $v( $f['text'] ) . ';background-color:' . $fill . ';' . $border
			: '';
		$inner = 'underline' === $f['look'] ? '0' : ( is_numeric( $f['radius'] ) ? max( 0, $f['radius'] - 4 ) . 'px' : 'max(0px, calc(' . $f['radius'] . ' - 4px))' );
		return '&:where([type=file]){' . $box . 'cursor:pointer;'
			. '&::file-selector-button{height:100%;margin:0 10px 0 0;padding:0 14px;font:inherit;font-weight:500;'
			. 'color:' . $v( $file['btnText'] ) . ';background-color:' . $v( $file['btnBg'] ) . ';border:0;border-radius:' . $inner . ';cursor:pointer}}';
	}

	/**
	 * Each class's rules, as the body of `.elementor .<class>{…}`.
	 *
	 * @param array $s Checked settings.
	 * @return array<string,string> Class => CSS body.
	 */
	public static function bodies( $s ) {
		// A colour, size or space: the site's variable, no fallback (status colours: status()).
		$v = fn( $name ) => self::value( $name );
		$f = $s['fields'];
		$l = $s['labels'];

		// Fields: inputs (not checkboxes, radios, files or buttons), textareas and selects.
		// Plain sides, not padding-inline or margin-block: the editor puts these in
		// Elementor's own controls (designForms.ts), and those are read by side.
		$border = 'underline' === $f['look']
			? 'border:0;border-bottom:' . self::len( $f['border'] ) . ' solid ' . $v( $f['line'] ) . ';border-radius:0;'
			: 'border:' . self::len( $f['border'] ) . ' solid ' . ( 'filled' === $f['look'] ? 'transparent' : $v( $f['line'] ) ) . ';border-radius:' . self::len( $f['radius'] ) . ';';
		$fill   = 'filled' === $f['look'] ? $v( $f['fill'] ) : ( 'underline' === $f['look'] ? 'transparent' : $v( $f['bg'] ) );
		$field  = 'box-sizing:border-box;height:' . self::len( $f['height'] ) . ';padding-left:' . self::len( $f['padX'] ) . ';padding-right:' . self::len( $f['padX'] ) . ';'
			. 'font-family:inherit;font-size:' . $v( $f['size'] ) . ';color:' . $v( $f['text'] ) . ';background-color:' . $fill . ';' . $border
			. 'outline:none;transition:border-color .2s ease,box-shadow .2s ease;'
			. '&::placeholder{color:' . $v( $f['placeholder'] ) . ';opacity:1}'
			. '&:focus{border-color:' . $v( $f['focus'] ) . ( $f['ring'] ? ';box-shadow:0 0 0 3px color-mix(in srgb, ' . $v( $f['focus'] ) . ' 25%, transparent)' : '' ) . '}'
			// Invalid wins over focus too: the editor may print focus as its own rule, after this one.
			. '&:user-invalid,&[aria-invalid=true],&:user-invalid:focus,&[aria-invalid=true]:focus{border-color:' . self::status( $f['invalid'] ) . '}';

		$out = array(
			'e-default-input'    => '&:where(:not(' . self::NOT_FIELDS . ')){' . $field . '}'
				. self::choice_rules( $s, $v )
				. self::file_rules( $s, $v, $fill, $border ),
			'e-default-select'   => $field,
			// A textarea is taller, and its text starts at the top.
			'e-default-textarea' => $field . ';height:auto;min-height:' . self::times( $f['height'], 1.6 ) . ';padding-top:' . self::times( $f['height'], 0.25 ) . ';padding-bottom:' . self::times( $f['height'], 0.25 ),
			'e-default-form'     => 'gap:' . $v( $s['form']['gap'] ) . ';'
				. ( '' === $s['form']['padding'] ? '' : 'padding:' . ( '0' === $s['form']['padding'] ? '0' : $v( $s['form']['padding'] ) ) . ';' )
				// The form as a box.
				. ( $s['form']['box'] ? 'background-color:' . $v( $s['form']['bg'] ) . ';border:' . self::len( $s['form']['border'] ) . ' solid ' . $v( $s['form']['line'] ) . ';'
					. 'border-radius:' . self::len( $s['form']['radius'] ) . ';box-shadow:' . self::SHADOWS[ $s['form']['shadow'] ] . ';' : '' )
				. self::message_rules( $s, $v ),
		);

		// Labels, or hidden on screen and kept for screen readers.
		$out['e-default-label'] = ( $l['hide']
			? 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0'
			: 'display:block;margin-bottom:' . self::len( $l['gap'] ) . ';font-size:' . $v( $l['size'] ) . ';font-weight:' . $l['weight'] . ';color:' . $v( $l['color'] ) )
			// The text beside a checkbox or radio is the choice itself: always shown, on the
			// box's line, in plain text — not a field label above a field.
			// Undoing Hide labels' screen-reader trick is only needed while it's on.
			. ';' . self::CHOICE_ROW . ' &{' . ( $l['hide'] ? 'position:static;width:auto;height:auto;overflow:visible;clip:auto;white-space:normal;' : '' )
			. 'margin:0;font-weight:inherit;font-size:inherit;color:inherit;cursor:pointer}';

		// The submit button: the Buttons & links look, only on submit buttons, and not on one
		// that picked its own Button style in Elementor (it wears btn, which then styles it alone).
		$buttons = Buttons::bodies( Buttons::settings() );
		$style   = $s['button']['style'];
		$submit  = ( $buttons['btn'] ?? '' ) . ';' . ( $buttons[ 'btn--' . $style ] ?? '' ) . ';'
			. ( $s['button']['outline'] ? ( $buttons['btn--outline'] ?? '' ) . ';' : '' )
			. ( $s['button']['full'] ? 'width:100%;' : '' )
			. ( '' !== $s['button']['lineHeight'] ? 'line-height:' . $s['button']['lineHeight'] . ';' : '' );
		$out['e-default-button'] = '&:where([type=submit]:not(.btn)){' . $submit . '}';

		return $out;
	}
}
