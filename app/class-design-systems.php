<?php
/**
 * Kitstarter design systems — several complete designs kept on one site.
 *
 * Elementor has one set of global variables per site, so one system is live
 * at a time: the live one is the site itself (what every section has saved).
 * The others are kept here, each as a design file — the same file Kitstarter
 * Design exports (src/utils/designFramework.ts `exportDesign`), with every
 * part's settings.
 *
 * Making another system live happens in the editor (src/utils/designSystems.ts):
 * it first saves the live system's settings here, so nothing is lost, then
 * writes the new one through the same steps an import uses, then marks it
 * live here. All systems use the same variable names with their own values,
 * so pages follow without pointing at anything that's gone.
 *
 * Stored in one option: the live system's id, and each system's name, when it
 * was saved, a few colours to show it by, and its file (empty for the live
 * one, which is the site).
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Design_Systems
 */
class Design_Systems {

	const ACTION = 'kitstarter_design_systems';
	const OPTION = 'kitstarter_design_systems';
	/** Plenty for trying directions on one site, and keeps the option small. */
	const MAX = 20;
	/** A design file is a few kilobytes; anything far bigger isn't one. */
	const MAX_FILE = 200000;

	public function __construct() {
		add_action( 'wp_ajax_' . self::ACTION, array( $this, 'ajax' ) );
	}

	/** The stored systems; the first time, one: the site as it is, named Main. */
	private static function stored() {
		$data = get_option( self::OPTION, array() );
		if ( ! is_array( $data ) || empty( $data['systems'] ) || ! is_array( $data['systems'] ) ) {
			$data = array(
				'live'    => 'main',
				'systems' => array(
					'main' => array(
						'name'     => __( 'Main', 'kitstarter' ),
						'updated'  => '',
						'swatches' => array(),
						'file'     => '',
					),
				),
			);
		}
		if ( empty( $data['live'] ) || ! isset( $data['systems'][ $data['live'] ] ) ) {
			$data['live'] = (string) array_key_first( $data['systems'] );
		}
		return $data;
	}

	private static function store( array $data ) {
		update_option( self::OPTION, $data, false );
	}

	/** For the editor: the list without the files, which it asks for when it needs one. */
	public static function editor_data() {
		$data = self::stored();
		$list = array();
		foreach ( $data['systems'] as $id => $system ) {
			$list[] = array(
				'id'       => (string) $id,
				'name'     => (string) $system['name'],
				'updated'  => (string) $system['updated'],
				'swatches' => array_values( array_filter( (array) $system['swatches'], 'is_string' ) ),
			);
		}
		return array(
			'live'    => (string) $data['live'],
			'systems' => $list,
		);
	}

	/** A name as typed, trimmed and short. */
	private static function clean_name( $raw ) {
		$name = trim( sanitize_text_field( wp_unslash( (string) $raw ) ) );
		return function_exists( 'mb_substr' ) ? mb_substr( $name, 0, 60 ) : substr( $name, 0, 60 );
	}

	/** Colours to show a system by: #rgb, #rrggbb, rgb()/oklch() and the like, a few at most. */
	private static function clean_swatches( $raw ) {
		$list = json_decode( wp_unslash( (string) $raw ), true );
		$out  = array();
		foreach ( is_array( $list ) ? $list : array() as $colour ) {
			if ( is_string( $colour ) && preg_match( '/^(#[0-9a-f]{3,8}|(rgb|rgba|hsl|hsla|oklch|oklab)\([0-9a-z.,%\s\/+-]+\))$/i', trim( $colour ) ) ) {
				$out[] = trim( $colour );
			}
			if ( count( $out ) >= 4 ) {
				break;
			}
		}
		return $out;
	}

	/** A design file as sent, checked to be one: JSON, `kitstarter: design`, parts. */
	private static function clean_file( $raw ) {
		$text = wp_unslash( (string) $raw );
		if ( '' === $text || strlen( $text ) > self::MAX_FILE ) {
			return null;
		}
		$file = json_decode( $text, true );
		if ( ! is_array( $file ) || 'design' !== ( $file['kitstarter'] ?? '' ) || empty( $file['parts'] ) || ! is_array( $file['parts'] ) ) {
			return null;
		}
		return wp_json_encode( $file );
	}

	/**
	 * From Kitstarter Design:
	 * - `get` a system's file (`id`);
	 * - `add` a system (`name`, `file`, `swatches`), not live;
	 * - `keep` the live system's settings (`file`, `swatches`) before another goes live;
	 * - `live` marks `id` as the live system, once its settings are on the site;
	 * - `rename` (`id`, `name`) and `delete` (`id`, not the live one).
	 */
	public function ajax() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Your session expired. Reload the editor and try again.', 'kitstarter' ), 403 );
		}
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_send_json_error( esc_html__( 'You need permission to change the site design.', 'kitstarter' ), 403 );
		}

		$op   = isset( $_POST['op'] ) ? sanitize_key( wp_unslash( $_POST['op'] ) ) : '';
		$id   = isset( $_POST['id'] ) ? sanitize_key( wp_unslash( $_POST['id'] ) ) : '';
		$data = self::stored();

		switch ( $op ) {
			case 'get':
				if ( ! isset( $data['systems'][ $id ] ) ) {
					wp_send_json_error( esc_html__( 'That design system is gone. Reload the editor.', 'kitstarter' ), 404 );
				}
				wp_send_json_success( array( 'file' => (string) $data['systems'][ $id ]['file'] ) );
				break;

			case 'add':
				if ( count( $data['systems'] ) >= self::MAX ) {
					/* translators: %d: how many design systems a site can keep. */
					wp_send_json_error( sprintf( esc_html__( 'A site keeps up to %d design systems. Delete one first.', 'kitstarter' ), self::MAX ), 400 );
				}
				$name = self::clean_name( $_POST['name'] ?? '' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- cleaned in clean_name.
				$file = self::clean_file( $_POST['file'] ?? '' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- checked in clean_file.
				if ( '' === $name || null === $file ) {
					wp_send_json_error( esc_html__( 'Give the design system a name.', 'kitstarter' ), 400 );
				}
				$new = 'ds-' . strtolower( wp_generate_password( 8, false, false ) );
				$data['systems'][ $new ] = array(
					'name'     => $name,
					'updated'  => gmdate( 'c' ),
					'swatches' => self::clean_swatches( $_POST['swatches'] ?? '' ), // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- cleaned in clean_swatches.
					'file'     => $file,
				);
				self::store( $data );
				break;

			case 'keep':
				$file = self::clean_file( $_POST['file'] ?? '' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- checked in clean_file.
				if ( null === $file ) {
					wp_send_json_error( esc_html__( 'The live design system could not be saved.', 'kitstarter' ), 400 );
				}
				$live                                  = $data['live'];
				$data['systems'][ $live ]['file']      = $file;
				$data['systems'][ $live ]['updated']   = gmdate( 'c' );
				$data['systems'][ $live ]['swatches']  = self::clean_swatches( $_POST['swatches'] ?? '' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- cleaned in clean_swatches.
				self::store( $data );
				break;

			case 'live':
				if ( ! isset( $data['systems'][ $id ] ) ) {
					wp_send_json_error( esc_html__( 'That design system is gone. Reload the editor.', 'kitstarter' ), 404 );
				}
				$data['live'] = $id;
				// The site holds it now; its stored copy would only go stale.
				$data['systems'][ $id ]['file'] = '';
				self::store( $data );
				break;

			case 'rename':
				$name = self::clean_name( $_POST['name'] ?? '' ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- cleaned in clean_name.
				if ( ! isset( $data['systems'][ $id ] ) || '' === $name ) {
					wp_send_json_error( esc_html__( 'Give the design system a name.', 'kitstarter' ), 400 );
				}
				$data['systems'][ $id ]['name'] = $name;
				self::store( $data );
				break;

			case 'delete':
				if ( $id === $data['live'] ) {
					wp_send_json_error( esc_html__( 'The live design system can’t be deleted. Make another one live first.', 'kitstarter' ), 400 );
				}
				unset( $data['systems'][ $id ] );
				self::store( $data );
				break;

			default:
				wp_send_json_error( esc_html__( 'Unknown request.', 'kitstarter' ), 400 );
		}

		wp_send_json_success( self::editor_data() );
	}
}
