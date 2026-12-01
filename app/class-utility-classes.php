<?php
/**
 * Kitstarter Classes — utility classes made from the framework's variables.
 *
 * The Classes section picks groups (Width, Section padding, Section bridges,
 * Text size, Heading size, Text colour, Background, Radius) and, for the two
 * colour groups, which colours. The editor builds each class from the site's
 * variables (`section--m` is padding-block var(--section-space-m) and
 * padding-inline var(--gutter)) and sends them here, where they're written
 * as Elementor global classes, so they're in every element's Classes field.
 *
 * Only classes this made are ever changed or removed: their ids are kept in
 * the option. A class of the same name the site already has is left alone
 * and reported.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Utility_Classes
 */
class Utility_Classes {

	const OPTION = 'kitstarter_classes';
	const ACTION = 'kitstarter_save_utility_classes';

	/** A name this makes — nothing else is accepted. */
	const PATTERN = '/^(width--(10|20|30|40|50|60|70|80|90)|section--(xs|s|m|l|xl|xxl)(-to-(s|m|l|xl|xs))?|text--(xs|s|m|l|xl|xxl)|h[1-6]|(text|bg)--[a-z][a-z0-9-]{0,40}|radius--(xs|s|m|l|xl|xxl|none|50|full))$/';

	public function __construct() {
		add_action( 'wp_ajax_' . self::ACTION, array( $this, 'ajax_save' ) );
	}

	/** What the editor needs: the saved choices. */
	public static function editor_data() {
		$saved = get_option( self::OPTION, array() );
		return array(
			'settings' => isset( $saved['settings'] ) && is_array( $saved['settings'] ) ? $saved['settings'] : null,
		);
	}

	/**
	 * Save: write the classes sent, remove the ones of ours no longer wanted.
	 */
	public function ajax_save() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Your session expired. Reload the editor and try again.', 'kitstarter' ), 403 );
		}
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_send_json_error( esc_html__( 'You need permission to change the site design.', 'kitstarter' ), 403 );
		}

		// phpcs:disable WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- every class goes through Elementor's own parser; names are checked against PATTERN.
		$given    = isset( $_POST['classes'] ) ? json_decode( wp_unslash( $_POST['classes'] ), true ) : array();
		$remove   = isset( $_POST['remove'] ) ? json_decode( wp_unslash( $_POST['remove'] ), true ) : array();
		$settings = isset( $_POST['settings'] ) ? json_decode( wp_unslash( $_POST['settings'] ), true ) : array();
		// phpcs:enable

		$result = self::write( is_array( $given ) ? $given : array(), is_array( $remove ) ? $remove : array() );
		if ( is_string( $result ) ) {
			wp_send_json_error( $result, 500 );
		}

		$saved             = get_option( self::OPTION, array() );
		$saved['settings'] = is_array( $settings ) ? self::clean( $settings ) : array();
		$saved['ids']      = $result['ids'];
		update_option( self::OPTION, $saved, false );

		wp_send_json_success(
			array(
				'modified' => $result['modified'],
				'deleted'  => $result['deleted'],
				'taken'    => $result['taken'],
				'order'    => Buttons::class_order(),
			)
		);
	}

	/**
	 * Write the classes into Elementor's global classes.
	 *
	 * @param array $given  label => variants, built by the editor.
	 * @param array $remove Labels of ours to take out.
	 * @return array|string The result, or why it failed.
	 */
	private static function write( $given, $remove ) {
		$repo_class   = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		$parser_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Parser';
		if ( ! class_exists( $repo_class ) || ! class_exists( $parser_class ) ) {
			return 'Classes need Elementor 4.';
		}

		try {
			$repo   = $repo_class::make();
			$labels = $repo->all_labels(); // id => label, in order.
			$by     = array();
			foreach ( $labels as $id => $label ) {
				$by[ strtolower( (string) $label ) ] = (string) $id;
			}
			// Ours: what this made before and is still on the site under the same name.
			$saved = get_option( self::OPTION, array() );
			$ours  = array();
			foreach ( (array) ( $saved['ids'] ?? array() ) as $label => $id ) {
				if ( isset( $labels[ $id ] ) && strtolower( (string) $labels[ $id ] ) === strtolower( (string) $label ) ) {
					$ours[ (string) $label ] = (string) $id;
				}
			}

			$items   = array();
			$taken   = array();
			$changes = array(
				'added'    => array(),
				'deleted'  => array(),
				'modified' => array(),
				'order'    => true,
			);
			$ids     = array_keys( $labels );

			foreach ( $given as $label => $variants ) {
				$label = (string) $label;
				if ( ! preg_match( self::PATTERN, $label ) || ! is_array( $variants ) ) {
					continue;
				}
				$id = $ours[ $label ] ?? null;
				if ( ! $id && isset( $by[ strtolower( $label ) ] ) ) {
					// The site has its own class by this name: leave it.
					$taken[] = $label;
					continue;
				}
				if ( ! $id ) {
					do {
						$id = 'g-' . substr( md5( wp_generate_uuid4() ), 0, 7 );
					} while ( in_array( $id, $ids, true ) );
					$ids[]              = $id;
					$changes['added'][] = $id;
				} else {
					$changes['modified'][] = $id;
				}
				$ours[ $label ] = $id;
				$items[ $id ]   = array(
					'id'       => $id,
					'type'     => 'class',
					'label'    => $label,
					'variants' => array_values( $variants ),
				);
			}

			foreach ( $remove as $label ) {
				$label = (string) $label;
				if ( isset( $ours[ $label ] ) && ! isset( $given[ $label ] ) ) {
					$changes['deleted'][] = $ours[ $label ];
					unset( $ours[ $label ] );
				}
			}

			$touched = array();
			if ( $items ) {
				$parsed = $parser_class::make()->parse_items( $items );
				if ( ! $parsed->is_valid() ) {
					return 'Elementor refused the classes: ' . $parsed->errors()->to_string();
				}
				$touched = $parsed->unwrap();
			}

			if ( $touched || $changes['deleted'] ) {
				// Ours first, so a utility wins over a class of the site's on the same element.
				$mine  = array_values( $ours );
				$order = array_merge( $mine, array_values( array_diff( array_keys( $labels ), $mine, $changes['deleted'] ) ) );
				$repo->apply_changes( $touched, $changes, $order );
				self::mirror_to_preview( $repo_class, $touched, $changes, $mine );
			}

			return array(
				'ids'      => $ours,
				'modified' => array_values( $touched ),
				'deleted'  => $changes['deleted'],
				'taken'    => $taken,
			);
		} catch ( \Throwable $e ) {
			return $e->getMessage();
		}
	}

	/**
	 * The same change in Elementor's preview copy, which the editor reads a new
	 * class from — without it a class made now only shows after a reload.
	 *
	 * @param string $repo_class The repository class.
	 * @param array  $touched    id => definition written.
	 * @param array  $changes    added / modified / deleted ids.
	 * @param array  $mine       Our ids, first in the order.
	 */
	private static function mirror_to_preview( $repo_class, $touched, $changes, $mine ) {
		try {
			$preview = $repo_class::make();
			if ( ! method_exists( $preview, 'set_preview' ) ) {
				return;
			}
			$preview->set_preview( true );
			$labels = $preview->all_labels();
			$held   = array_keys( $labels );
			$p      = array(
				'added'    => array(),
				'modified' => array(),
				'deleted'  => array_values( array_intersect( $changes['deleted'], $held ) ),
				'order'    => true,
			);
			foreach ( array_keys( $touched ) as $id ) {
				if ( in_array( $id, $held, true ) ) {
					$p['modified'][] = $id;
				} else {
					$p['added'][] = $id;
				}
			}
			$order = array_merge( $mine, array_values( array_diff( $held, $mine, $p['deleted'] ) ) );
			$preview->apply_changes( $touched, $p, $order );
		} catch ( \Throwable $e ) {
			// The frontend copy is saved; the editor shows new classes after a reload.
			return;
		}
	}

	/**
	 * Take every class this made out — for removing the framework.
	 *
	 * @return string[] The deleted ids.
	 */
	public static function remove_all() {
		$saved  = get_option( self::OPTION, array() );
		$labels = array_keys( (array) ( $saved['ids'] ?? array() ) );
		if ( ! $labels ) {
			return array();
		}
		$result = self::write( array(), $labels );
		delete_option( self::OPTION );
		return is_array( $result ) ? $result['deleted'] : array();
	}

	/**
	 * The choices as sent: booleans by name, two levels deep.
	 *
	 * @param array $data As sent.
	 * @param int   $depth How deep.
	 * @return array
	 */
	private static function clean( $data, $depth = 0 ) {
		$out = array();
		foreach ( $data as $key => $value ) {
			$key = preg_replace( '/[^A-Za-z0-9_-]/', '', (string) $key );
			if ( '' === $key ) {
				continue;
			}
			if ( is_array( $value ) && $depth < 2 ) {
				$out[ $key ] = self::clean( $value, $depth + 1 );
			} elseif ( is_bool( $value ) ) {
				$out[ $key ] = $value;
			}
		}
		return $out;
	}
}
