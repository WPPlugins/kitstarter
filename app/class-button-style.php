<?php
/**
 * Kitstarter Button style — the Buttons & links look on Elementor's own Button.
 *
 * Adds a Button style section (Style, Outline, Pill, Size) to Elementor 4's
 * Button and to an Elementor Pro form's Submit button, the way Elementor Pro adds its Akismet switch to the Form: a prop
 * through `elementor/atomic-widgets/props-schema`, a control through
 * `elementor/atomic-widgets/controls`.
 *
 * Elementor's Button prints only its own classes, so the choices don't style
 * anything by themselves: the editor (src/utils/buttonStyle.ts) turns them
 * into the global classes Buttons & links makes — `btn`, `btn--secondary`,
 * `btn--outline`, `btn--pill`, `btn--sm` — on that button. The look is then
 * plain classes, in the editor and on the site alike, and stays if Kitstarter
 * is ever switched off.
 *
 * The section shows only once those classes exist, and Style offers only the
 * colours that have one. On a submit button, empty Style is "Form default":
 * the look Forms gives every form (class-forms.php), which steps aside for a
 * submit button wearing `btn`.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Button_Style
 */
class Button_Style {

	const SIZES = array( 'sm', 'md', 'lg' );

	/** The button class labels on this site, read once per request. */
	private static $labels = null;

	public function __construct() {
		add_filter( 'elementor/atomic-widgets/props-schema', array( $this, 'props' ) );
		add_filter( 'elementor/atomic-widgets/controls', array( $this, 'controls' ), 10, 2 );
	}

	/**
	 * The choices as props of Elementor's Button only: its schema is the one
	 * with a `text` prop and a `tag` that starts as `button`.
	 *
	 * @param array $schema A widget's props schema.
	 * @return array
	 */
	public function props( $schema ) {
		if ( ! is_array( $schema ) || ! isset( $schema['text'], $schema['tag'] ) || isset( $schema['ks_style'] ) ) {
			return $schema;
		}
		$tag = method_exists( $schema['tag'], 'get_default' ) ? $schema['tag']->get_default() : null;
		if ( 'button' !== ( is_array( $tag ) ? ( $tag['value'] ?? null ) : $tag ) ) {
			return $schema;
		}
		$string  = '\\Elementor\\Modules\\AtomicWidgets\\PropTypes\\Primitives\\String_Prop_Type';
		$boolean = '\\Elementor\\Modules\\AtomicWidgets\\PropTypes\\Primitives\\Boolean_Prop_Type';
		if ( ! class_exists( $string ) || ! class_exists( $boolean ) ) {
			return $schema;
		}
		$schema['ks_style']   = $string::make()->enum( array_merge( array( '' ), self::styles() ) )->default( '' );
		$schema['ks_outline'] = $boolean::make()->default( false );
		$schema['ks_pill']    = $boolean::make()->default( false );
		$schema['ks_size']    = $string::make()->enum( self::SIZES )->default( 'md' );
		return $schema;
	}

	/** Every Style value: each colour, and the light and dark versions of all but white and black. */
	public static function styles() {
		$out = array();
		foreach ( Buttons::COLOURS as $name ) {
			$out[] = $name;
			if ( 'light' !== $name && 'dark' !== $name ) {
				$out[] = $name . '-light';
				$out[] = $name . '-dark';
			}
		}
		return $out;
	}

	/**
	 * The Button style section, on Elementor's Button and a form's Submit
	 * button — the exact classes, not a widget built on them.
	 *
	 * @param array  $controls The widget's panel sections.
	 * @param object $element  The widget.
	 * @return array
	 */
	public function controls( $controls, $element ) {
		$button = 'Elementor\\Modules\\AtomicWidgets\\Elements\\Atomic_Button\\Atomic_Button';
		$submit = 'ElementorPro\\Modules\\AtomicForm\\Submit_Button\\Submit_Button';
		$class  = is_object( $element ) ? get_class( $element ) : '';
		if ( $button !== $class && $submit !== $class ) {
			return $controls;
		}
		$labels = self::labels();
		if ( ! isset( $labels['btn'] ) ) {
			return $controls;
		}
		$section = '\\Elementor\\Modules\\AtomicWidgets\\Controls\\Section';
		$select  = '\\Elementor\\Modules\\AtomicWidgets\\Controls\\Types\\Select_Control';
		$switch  = '\\Elementor\\Modules\\AtomicWidgets\\Controls\\Types\\Switch_Control';
		if ( ! class_exists( $section ) || ! class_exists( $select ) || ! class_exists( $switch ) ) {
			return $controls;
		}

		$names   = array(
			'primary'   => __( 'Primary', 'kitstarter' ),
			'secondary' => __( 'Secondary', 'kitstarter' ),
			'accent'    => __( 'Accent', 'kitstarter' ),
			'base'      => __( 'Base', 'kitstarter' ),
			'light'     => __( 'Light', 'kitstarter' ),
			'dark'      => __( 'Dark', 'kitstarter' ),
		);
		$options = array(
			array(
				'value' => '',
				'label' => $submit === $class ? __( 'Form default', 'kitstarter' ) : __( 'None', 'kitstarter' ),
			),
		);
		$variants = Buttons::settings()['variants'] ?? array();
		foreach ( $names as $value => $label ) {
			// A colour shows only when its class exists and it's switched on in Buttons & links.
			if ( isset( $labels[ 'btn--' . $value ] ) && ( 'primary' === $value || ! isset( $variants[ $value ]['on'] ) || $variants[ $value ]['on'] ) ) {
				$options[] = array(
					'value' => $value,
					'label' => $label,
				);
				// Its light and dark buttons, when made.
				if ( ! empty( $variants[ $value ]['versions']['on'] ) ) {
					foreach ( array( 'light', 'dark' ) as $which ) {
						if ( isset( $labels[ 'btn--' . $value . '-' . $which ] ) ) {
							$options[] = array(
								'value' => $value . '-' . $which,
								'label' => $label . ' ' . $which,
							);
						}
					}
				}
			}
		}

		$style = $section::make()
			->set_label( __( 'Button style', 'kitstarter' ) )
			->set_id( 'kitstarter-button-style' )
			->set_items(
				array(
					$select::bind_to( 'ks_style' )
						->set_label( __( 'Style', 'kitstarter' ) )
						->set_options( $options ),
					$switch::bind_to( 'ks_outline' )
						->set_label( __( 'Outline', 'kitstarter' ) ),
					$switch::bind_to( 'ks_pill' )
						->set_label( __( 'Pill', 'kitstarter' ) ),
					$select::bind_to( 'ks_size' )
						->set_label( __( 'Size', 'kitstarter' ) )
						->set_options(
							array(
								array(
									'value' => 'sm',
									'label' => __( 'Small', 'kitstarter' ),
								),
								array(
									'value' => 'md',
									'label' => __( 'Medium', 'kitstarter' ),
								),
								array(
									'value' => 'lg',
									'label' => __( 'Large', 'kitstarter' ),
								),
							)
						),
				)
			);

		// Right after Content, above Settings: how the button looks comes before its link and ID.
		$at = count( $controls );
		foreach ( array_values( $controls ) as $i => $existing ) {
			if ( is_object( $existing ) && method_exists( $existing, 'get_id' ) && 'content' === $existing->get_id() ) {
				$at = $i + 1;
				break;
			}
		}
		array_splice( $controls, $at, 0, array( $style ) );
		return $controls;
	}

	/**
	 * The global class labels Buttons & links made that are on the site now,
	 * lower case, as keys.
	 *
	 * @return array<string, true>
	 */
	private static function labels() {
		if ( null !== self::$labels ) {
			return self::$labels;
		}
		self::$labels = array();
		$repo_class   = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		if ( ! class_exists( $repo_class ) ) {
			return self::$labels;
		}
		try {
			foreach ( $repo_class::make()->all_labels() as $label ) {
				$label = strtolower( (string) $label );
				if ( 'btn' === $label || 0 === strpos( $label, 'btn--' ) ) {
					self::$labels[ $label ] = true;
				}
			}
		} catch ( \Throwable $e ) {
			self::$labels = array();
		}
		return self::$labels;
	}
}
