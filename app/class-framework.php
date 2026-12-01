<?php
/**
 * Kitstarter Framework — the one switch over every section.
 *
 * Off until it is turned on: the editor then creates each part picked —
 * Colors, Layout, Typography, Spacing, Buttons & links, Forms — in that order,
 * through each section's own save, and records here which parts it made.
 *
 * Off stops only what Kitstarter itself prints on the page: Spacing's section
 * and content rules and smart spacing, Layout's anchor and page offsets, boxed
 * layout and boxed section content. Variables and tag styles live in
 * Elementor, and pages use them, so they stay — unless the editor removes
 * them, when this deletes the sections' saved settings too.
 *
 * A site that saved sections before this switch existed counts as on, so
 * nothing it already shows disappears.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Framework
 */
class Framework {

	const OPTION = 'kitstarter_framework';
	const ACTION = 'kitstarter_framework';

	/** In the order they are created: each needs what comes before it. */
	const PARTS = array( 'colors', 'layout', 'typography', 'spacing', 'grid', 'radius', 'buttons', 'forms', 'classes' );

	/** The sections that keep their settings as a site option. */
	const SECTION_OPTIONS = array(
		'layout'     => 'kitstarter_layout',
		'typography' => 'kitstarter_typography',
		'spacing'    => 'kitstarter_spacing',
		'grid'       => 'kitstarter_grid',
		'radius'     => 'kitstarter_radius',
		'buttons'    => 'kitstarter_buttons',
		'forms'      => 'kitstarter_forms',
	);

	public function __construct() {
		add_action( 'wp_ajax_' . self::ACTION, array( $this, 'ajax' ) );
	}

	/** On, which parts it made, and when. */
	public static function state() {
		$saved = get_option( self::OPTION, null );

		if ( ! is_array( $saved ) ) {
			// Before the switch: sections already saved mean it was in use.
			$parts = array();
			foreach ( self::SECTION_OPTIONS as $part => $option ) {
				if ( false !== get_option( $option, false ) ) {
					$parts[] = $part;
				}
			}
			return array(
				'on'    => (bool) $parts,
				'parts' => $parts,
				'at'    => '',
				'saved' => false,
			);
		}

		return array(
			'on'    => ! empty( $saved['on'] ),
			'parts' => isset( $saved['parts'] ) && is_array( $saved['parts'] ) ? array_values( array_intersect( self::PARTS, $saved['parts'] ) ) : array(),
			'at'    => isset( $saved['at'] ) && is_string( $saved['at'] ) ? $saved['at'] : '',
			'saved' => true,
		);
	}

	/** Whether Kitstarter prints the framework's page rules. */
	public static function is_on() {
		return self::state()['on'];
	}

	public static function editor_data() {
		return array_merge(
			self::state(),
			array(
				'leftovers'  => count( self::unused_deleted_variables() ),
				'relinkable' => count( self::relink_pairs() ),
			)
		);
	}

	/* ---------------------------------------------------- deleted variables */

	/**
	 * Elementor never really deletes a variable: it marks it deleted and keeps
	 * printing it under its id, so an element still pointing at it keeps its
	 * value. Elementor has no way to clear them out.
	 *
	 * These are the deleted ones nothing points at any more — no page,
	 * template, revision, global class or tag style mentions their id — so
	 * they can go for good.
	 *
	 * @return string[] Variable ids.
	 */
	public static function unused_deleted_variables() {
		$kit = self::kit();
		if ( ! $kit ) {
			return array();
		}
		$record  = $kit->get_json_meta( '_elementor_global_variables' );
		$deleted = array();
		foreach ( ( is_array( $record ) && isset( $record['data'] ) && is_array( $record['data'] ) ) ? $record['data'] : array() as $id => $variable ) {
			if ( ! empty( $variable['deleted'] ) || isset( $variable['deleted_at'] ) ) {
				$deleted[] = (string) $id;
			}
		}
		if ( ! $deleted ) {
			return array();
		}

		$used = self::referenced_variable_ids();
		return array_values( array_filter( $deleted, fn( $id ) => ! isset( $used[ $id ] ) ) );
	}

	/** Old id => new id, from the last reconnect: the editor swaps them in the page it has open too. */
	private static $last_pairs = array();

	/** Variable ids the pages open in the editor use, unsaved changes included (sent by the editor). */
	private static $open_ids = array();

	/** Every variable id anything on the site mentions, as keys — and what the open editor holds. */
	private static function referenced_variable_ids() {
		global $wpdb;
		$used = array_fill_keys( self::$open_ids, true );
		// phpcs:disable WordPress.DB.DirectDatabaseQuery -- a one-off scan, run on request.
		$values = array_merge(
			$wpdb->get_col( $wpdb->prepare( "SELECT meta_value FROM {$wpdb->postmeta} WHERE meta_key <> %s AND meta_value LIKE %s", '_elementor_global_variables', '%e-gv-%' ) ),
			$wpdb->get_col( $wpdb->prepare( "SELECT option_value FROM {$wpdb->options} WHERE option_value LIKE %s", '%e-gv-%' ) )
		);
		// phpcs:enable
		foreach ( $values as $value ) {
			if ( preg_match_all( '/e-gv-[a-z0-9]+/i', (string) $value, $found ) ) {
				foreach ( $found[0] as $id ) {
					$used[ $id ] = true;
				}
			}
		}
		return $used;
	}

	/**
	 * Deleted variables still used somewhere that have a live variable of the
	 * same name and kind — removed, then made again with a new id, as Remove
	 * and Create do. Old id => new id.
	 *
	 * Ids are the same length, so swapping one for the other also keeps
	 * serialized data (tag styles are stored that way) valid.
	 *
	 * @return array<string,string>
	 */
	public static function relink_pairs() {
		$kit = self::kit();
		if ( ! $kit ) {
			return array();
		}
		$record = $kit->get_json_meta( '_elementor_global_variables' );
		$data   = is_array( $record ) && isset( $record['data'] ) && is_array( $record['data'] ) ? $record['data'] : array();

		$live = array();
		foreach ( $data as $id => $variable ) {
			if ( empty( $variable['deleted'] ) && ! isset( $variable['deleted_at'] ) && isset( $variable['label'], $variable['type'] ) ) {
				$live[ strtolower( $variable['label'] ) . '|' . $variable['type'] ] = (string) $id;
			}
		}

		$used  = null;
		$pairs = array();
		foreach ( $data as $id => $variable ) {
			if ( ( empty( $variable['deleted'] ) && ! isset( $variable['deleted_at'] ) ) || ! isset( $variable['label'], $variable['type'] ) ) {
				continue;
			}
			$key = strtolower( $variable['label'] ) . '|' . $variable['type'];
			if ( ! isset( $live[ $key ] ) || strlen( $live[ $key ] ) !== strlen( (string) $id ) ) {
				continue;
			}
			$used = null === $used ? self::referenced_variable_ids() : $used;
			if ( isset( $used[ (string) $id ] ) ) {
				$pairs[ (string) $id ] = $live[ $key ];
			}
		}
		return $pairs;
	}

	/**
	 * Point everything that uses a deleted variable at the live one of the same
	 * name: pages, templates, revisions, global classes and tag styles. Answers
	 * how many variables were reconnected.
	 */
	public static function relink_deleted_variables() {
		global $wpdb;
		$pairs            = self::relink_pairs();
		self::$last_pairs = $pairs;
		if ( ! $pairs ) {
			return 0;
		}
		// phpcs:disable WordPress.DB.DirectDatabaseQuery -- one REPLACE per variable, run on request.
		foreach ( $pairs as $old => $new ) {
			$like = '%' . $wpdb->esc_like( $old ) . '%';
			$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->postmeta} SET meta_value = REPLACE(meta_value, %s, %s) WHERE meta_key <> %s AND meta_value LIKE %s", $old, $new, '_elementor_global_variables', $like ) );
			$wpdb->query( $wpdb->prepare( "UPDATE {$wpdb->options} SET option_value = REPLACE(option_value, %s, %s) WHERE option_value LIKE %s", $old, $new, $like ) );
		}
		// phpcs:enable
		wp_cache_flush();
		// The old ones stay (deleted) until Clean up: a page open in the editor still holds
		// their ids and writes them back on its next save — kept, they can be reconnected
		// again; erased, that page would point at nothing.
		\Elementor\Plugin::$instance->files_manager->clear_cache();
		return count( $pairs );
	}

	/** Delete the unused deleted variables for good; answers how many went. */
	public static function purge_deleted_variables() {
		$kit = self::kit();
		$ids = self::unused_deleted_variables();
		if ( ! $kit || ! $ids ) {
			return 0;
		}
		$record = $kit->get_json_meta( '_elementor_global_variables' );
		foreach ( $ids as $id ) {
			unset( $record['data'][ $id ] );
		}
		// As Elementor's own saves do, so an editor holding the old list reloads it.
		$record['watermark'] = isset( $record['watermark'] ) && PHP_INT_MAX !== $record['watermark'] ? (int) $record['watermark'] + 1 : 1;
		$kit->update_json_meta( '_elementor_global_variables', $record );
		// The kit's stylesheet printed them: rebuild it.
		\Elementor\Plugin::$instance->files_manager->clear_cache();
		return count( $ids );
	}

	private static function kit() {
		if ( ! class_exists( '\\Elementor\\Plugin' ) || empty( \Elementor\Plugin::$instance->kits_manager ) ) {
			return null;
		}
		return \Elementor\Plugin::$instance->kits_manager->get_active_kit();
	}

	/**
	 * From the editor: `on` with the parts made, `part` when a section saves on
	 * its own (which turns the framework on), `off`, and `remove`, which also
	 * forgets every section's settings.
	 */
	public function ajax() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Your session expired. Reload the editor and try again.', 'kitstarter' ), 403 );
		}
		if ( ! current_user_can( 'edit_theme_options' ) ) {
			wp_send_json_error( esc_html__( 'You need permission to change the site design.', 'kitstarter' ), 403 );
		}

		$op    = isset( $_POST['op'] ) ? sanitize_key( wp_unslash( $_POST['op'] ) ) : '';
		$open  = isset( $_POST['open'] ) ? json_decode( wp_unslash( $_POST['open'] ), true ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- only variable ids are kept.
		self::$open_ids = array_values( array_filter( is_array( $open ) ? $open : array(), fn( $id ) => is_string( $id ) && preg_match( '/^e-gv-[a-z0-9]+$/i', $id ) ) );
		$state = self::state();

		// First write from a site that used the sections before the switch: the
		// editor knows parts this can't see (Colors keeps no option).
		if ( ! $state['saved'] && isset( $_POST['known'] ) ) {
			$known          = json_decode( wp_unslash( $_POST['known'] ), true ); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- kept only where it matches PARTS.
			$state['parts'] = array_values( array_intersect( self::PARTS, array_merge( $state['parts'], is_array( $known ) ? $known : array() ) ) );
		}

		if ( 'on' === $op ) {
			$raw            = isset( $_POST['parts'] ) ? json_decode( wp_unslash( $_POST['parts'] ), true ) : array(); // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- kept only where it matches PARTS.
			$state['on']    = true;
			$state['parts'] = array_values( array_intersect( self::PARTS, is_array( $raw ) ? $raw : array() ) );
			$state['at']    = gmdate( 'Y-m-d' );
		} elseif ( 'part' === $op ) {
			$part = isset( $_POST['part'] ) ? sanitize_key( wp_unslash( $_POST['part'] ) ) : '';
			if ( in_array( $part, self::PARTS, true ) && ! in_array( $part, $state['parts'], true ) ) {
				$state['parts'] = array_values( array_intersect( self::PARTS, array_merge( $state['parts'], array( $part ) ) ) );
			}
			// Saving a section by hand is using the framework.
			$state['on'] = true;
			$state['at'] = '' !== $state['at'] ? $state['at'] : gmdate( 'Y-m-d' );
		} elseif ( 'off' === $op ) {
			$state['on'] = false;
		} elseif ( 'relink' === $op ) {
			$relinked = self::relink_deleted_variables();
			wp_send_json_success( array_merge( $state, array( 'saved' => true, 'relinked' => $relinked, 'pairs' => (object) self::$last_pairs, 'relinkable' => 0, 'leftovers' => count( self::unused_deleted_variables() ) ) ) );
		} elseif ( 'purge' === $op ) {
			$removed = self::purge_deleted_variables();
			wp_send_json_success( array_merge( $state, array( 'saved' => true, 'purged' => $removed, 'leftovers' => count( self::unused_deleted_variables() ) ) ) );
		} elseif ( 'remove' === $op ) {
			// The utility classes it made, before their option goes.
			$utility = Utility_Classes::remove_all();
			foreach ( self::SECTION_OPTIONS as $option ) {
				delete_option( $option );
			}
			// The button classes in Elementor: Kitstarter's part comes out, empty ones go.
			$classes            = Buttons::remove_global_classes();
			$classes['deleted'] = array_merge( $classes['deleted'] ?? array(), $utility );
			$state = array(
				'on'    => false,
				'parts' => array(),
				'at'    => '',
			);
		} else {
			wp_send_json_error( esc_html__( 'Unknown request.', 'kitstarter' ), 400 );
		}
		unset( $state['saved'] );

		update_option( self::OPTION, $state, true );

		// Layout's and Buttons' rules go through Elementor's style pipeline: rebuild them.
		Layout::clear_cache();
		Buttons::clear_cache();

		// Made again by Create or a section's save: reconnect what used the old ones.
		$relinked = in_array( $op, array( 'on', 'part' ), true ) ? self::relink_deleted_variables() : 0;

		$state['saved']      = true;
		$state['relinked']   = $relinked;
		$state['pairs']      = (object) self::$last_pairs;
		$state['relinkable'] = count( self::relink_pairs() );
		$state['leftovers']  = count( self::unused_deleted_variables() );
		if ( isset( $classes ) ) {
			$state['classes'] = $classes;
		}
		wp_send_json_success( $state );
	}
}
