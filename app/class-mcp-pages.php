<?php
/**
 * kitstarter/insert-template: insert a library template into a page.
 *
 * insert-template is the panel's import without the panel: the template goes
 * through the same server-side pipeline (Traits\Elementor::prepare_template():
 * licence gate, permissions, loop cards, images, components, Elementor's own
 * class and variable merge) and its elements are added to the page with
 * Elementor's document API, so the save is Elementor's own (CSS, revisions).
 *
 * Where it goes is always the agent's call to make with the user: a page by
 * id, or a new draft page only when asked for one. A published page is left as
 * it is: the section goes into its autosave, the draft Elementor offers when
 * the page is opened, until someone clicks Update.
 *
 * A page open in Elementor gets Elementor's own "changed elsewhere, reload"
 * window: Elementor's MCP keeps the editor in step through Heartbeat
 * (Modules\Mcp\Utils\Editor_Sync_State: the editor reports unsaved changes,
 * a mutation marker asks it to reload). The same transients are used here, and
 * the same hooks registered in case Elementor's MCP module isn't on. Only an
 * editor with unsaved changes is refused: a reload would lose them.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

use Elementor\Plugin;

defined( 'ABSPATH' ) || exit;

/**
 * Inserting templates for an agent.
 */
class Mcp_Pages {

	/** Post types an agent may insert into. */
	const TYPES = array( 'page', 'post' );
	/** Seconds an editor lock counts as someone having the page open (Heartbeat renews it). */
	const LOCK_WINDOW = 150;

	/** Elementor's own keys (Editor_Sync_State), so its editor and ours agree. */
	const UNSAVED_TTL  = 300;
	const MUTATION_TTL = 3600;

	public function __construct() {
		add_action( 'elementor/heartbeat/unsaved_signal', array( __CLASS__, 'unsaved_signal' ), 20, 2 );
		add_filter( 'elementor/heartbeat/mutation_marker', array( __CLASS__, 'mutation_marker' ), 20, 2 );
		add_action( 'elementor/document/after_save', array( __CLASS__, 'saved' ), 20 );
	}

	/** The open editor says whether it has unsaved changes (every Heartbeat). */
	public static function unsaved_signal( $post_id, $unsaved ) {
		$post_id = (int) $post_id;
		if ( $post_id <= 0 || ! current_user_can( 'edit_post', $post_id ) ) {
			return;
		}
		if ( $unsaved ) {
			set_transient( '_elementor_editor_unsaved_' . $post_id, get_current_user_id(), self::UNSAVED_TTL );
		} elseif ( (int) get_transient( '_elementor_editor_unsaved_' . $post_id ) === get_current_user_id() ) {
			delete_transient( '_elementor_editor_unsaved_' . $post_id );
		}
	}

	/** Tell the open editor the page changed under it: Elementor shows its reload window. */
	public static function mutation_marker( $marker, $post_id ) {
		if ( $marker ) {
			return $marker;
		}
		$at = (int) get_transient( '_elementor_mcp_mutation_' . (int) $post_id );
		return $at ? array(
			'post_id'    => (int) $post_id,
			'mutated_at' => $at,
		) : $marker;
	}

	/** Saved in the editor: in step again. */
	public static function saved( $document ) {
		$post_id = (int) $document->get_post()->ID;
		if ( (int) get_transient( '_elementor_editor_unsaved_' . $post_id ) === get_current_user_id() ) {
			delete_transient( '_elementor_editor_unsaved_' . $post_id );
		}
		delete_transient( '_elementor_mcp_mutation_' . $post_id );
	}

	private static function has_unsaved( $post_id ) {
		return (bool) get_transient( '_elementor_editor_unsaved_' . (int) $post_id );
	}

	/** Statuses that aren't on the site for visitors. */
	private static function is_live( $status ) {
		return in_array( $status, array( 'publish', 'future', 'private' ), true );
	}

	/* ------------------------------------------------------- insert-template */

	public static function insert( $input = array() ) {
		$input = is_array( $input ) ? $input : array();
		$id    = (int) ( $input['id'] ?? 0 );
		$kind  = isset( Mcp::KINDS[ $input['kind'] ?? '' ] ) ? $input['kind'] : 'section';
		$mode  = in_array( $input['classes'] ?? '', array( 'keep', 'copy' ), true ) ? $input['classes'] : 'keep';
		if ( $id <= 0 ) {
			return new \WP_Error( 'kitstarter_invalid', 'id is required: the template id from the Kitstarter MCP\'s get_item.' );
		}
		if ( ! class_exists( '\\Elementor\\Plugin' ) ) {
			return new \WP_Error( 'kitstarter_no_elementor', 'Elementor is not active on this site.' );
		}

		// Where: a page by id, or a new draft page when the user asked for one.
		$post_id = (int) ( $input['post_id'] ?? 0 );
		$title   = trim( sanitize_text_field( (string) ( $input['new_page_title'] ?? '' ) ) );
		if ( $post_id <= 0 && '' === $title ) {
			return new \WP_Error( 'kitstarter_where', 'Say where: post_id of a page the user picked (Elementor\'s MCP lists the pages), or new_page_title when the user asked for a new page. Ask the user if they didn\'t say.' );
		}
		if ( $post_id > 0 ) {
			$problem = self::target_problem( $post_id );
			if ( $problem ) {
				return $problem;
			}
		}

		// The template, made ready for this site as the panel's import does.
		$library = in_array( $input['library'] ?? '', array( 'v3', 'v4' ), true ) ? $input['library'] : kitstarter_editor_version();
		$fetched = kitstarter_fetch_template( Mcp::KINDS[ $kind ], $id, $library );
		if ( is_wp_error( $fetched ) ) {
			return $fetched;
		}
		$name     = Mcp::name_of( $kind, $id, $library );
		$name     = '' !== $name ? $name : '#' . $id;
		$importer = new class() {
			use Traits\Elementor;
		};
		$prepared = $importer->prepare_template( $fetched, array(), $mode );
		if ( is_wp_error( $prepared ) ) {
			return $prepared;
		}
		$content = isset( $prepared['content'] ) && is_array( $prepared['content'] ) ? array_values( $prepared['content'] ) : array();
		if ( ! $content ) {
			return new \WP_Error( 'kitstarter_empty', 'The template has no content to insert.' );
		}

		if ( $post_id <= 0 ) {
			$post_id = self::new_page( $title );
			if ( is_wp_error( $post_id ) ) {
				return $post_id;
			}
		}

		// A published page keeps its live content: the section goes into its autosave.
		$post     = get_post( $post_id );
		$document = self::document( $post_id );
		$live     = self::is_live( $post->post_status );
		$target   = $document;
		$where    = 'page';
		if ( $live ) {
			$target = $document->get_autosave( get_current_user_id(), true );
			$where  = 'draft';
			if ( ! $target ) {
				return new \WP_Error( 'kitstarter_autosave', 'Could not make a draft of this published page to insert into.' );
			}
		}

		$elements = (array) $target->get_elements_data();
		$position = (string) ( $input['position'] ?? 'end' );
		$at       = count( $elements );
		if ( 'start' === $position ) {
			$at = 0;
		} elseif ( 'end' !== $position ) {
			$found = array_search( $position, array_map( static fn( $e ) => (string) ( $e['id'] ?? '' ), $elements ), true );
			if ( false === $found ) {
				return new \WP_Error( 'kitstarter_position', 'position must be "start", "end" or the id of one of the page\'s top-level elements.' );
			}
			$at = $found + 1;
		}
		array_splice( $elements, $at, 0, $content );

		if ( ! $document->is_built_with_elementor() ) {
			$document->set_is_built_with_elementor( true );
		}
		$saved = $target->save( array( 'elements' => $elements ) );
		if ( ! $saved ) {
			return new \WP_Error( 'kitstarter_save', 'Elementor did not save the page. Check that this user may edit it.' );
		}
		if ( 'draft' === $where ) {
			self::newer_than_page( $target->get_post()->ID, $post_id );
		}
		// After the save (which clears it): an editor open on the page now offers a reload.
		$open = self::editing( $post_id );
		set_transient( '_elementor_mcp_mutation_' . $post_id, time(), self::MUTATION_TTL );

		$added = array(
			'classes'    => count( (array) ( $fetched['data']['metadata']['classes']['items'] ?? array() ) ),
			'components' => ! empty( $prepared['metadata']['components_added'] ),
		);
		return array(
			'inserted'    => $name,
			'template_id' => $id,
			'library'     => $library,
			'post_id'     => $post_id,
			'page'        => get_the_title( $post_id ),
			'status'      => get_post_status( $post_id ),
			'saved_to'    => 'draft' === $where
				? 'This page is published, so the section went into its draft (autosave): the live page is unchanged. Opening the page in Elementor offers the draft; Update publishes it.'
				: ( $live ? 'Saved to the published page: it is live now.' : 'Saved to the page (not published).' ),
			'elements'    => array_map( static fn( $e ) => (string) ( $e['id'] ?? '' ), $content ),
			'position'    => $at,
			'class_mode'  => $mode,
			'brings'      => $added,
			'open_editor' => '' !== $open
				? 'The page is open in Elementor (' . $open . '): it now shows a window asking to reload. Tell the user to reload to see the section.'
				: '',
			'edit_url'    => $document->get_edit_url(),
			'preview_url' => $live && 'draft' !== $where ? get_permalink( $post_id ) : get_preview_post_link( $post_id ),
		);
	}

	/** Why the page can't take an insert, or null. */
	private static function target_problem( $post_id ) {
		$post = get_post( $post_id );
		if ( ! $post || ! in_array( $post->post_type, self::TYPES, true ) || 'trash' === $post->post_status ) {
			return new \WP_Error( 'kitstarter_not_found', 'There is no such page or post. Elementor\'s MCP lists the pages.' );
		}
		if ( ! current_user_can( 'edit_post', $post_id ) ) {
			return new \WP_Error( 'kitstarter_permission', 'This user can\'t edit that page.' );
		}
		$document = self::document( $post_id );
		if ( ! $document ) {
			return new \WP_Error( 'kitstarter_not_elementor', 'Elementor can\'t edit this page.' );
		}
		if ( ! $document->is_built_with_elementor() && '' !== trim( (string) $post->post_content ) ) {
			return new \WP_Error( 'kitstarter_not_elementor', 'This page is built with the block editor, not Elementor. Pick an Elementor page, or ask for a new page.' );
		}
		// Open with unsaved changes: the reload Elementor offers afterwards would lose them.
		$editing = self::editing( $post_id );
		if ( '' !== $editing && self::has_unsaved( $post_id ) ) {
			return new \WP_Error( 'kitstarter_unsaved', sprintf( 'The page is open in Elementor (%s) with unsaved changes. Ask the user to save them (or discard them), then try again.', $editing ) );
		}
		return null;
	}

	/**
	 * Elementor offers a draft only when it is strictly newer than the page, to the second
	 * (Utils::get_post_autosave). A page saved this same second would hide it, so the
	 * draft is dated a second after the page when it isn't already later.
	 */
	private static function newer_than_page( $autosave_id, $post_id ) {
		global $wpdb;
		$page  = get_post( $post_id );
		$draft = $autosave_id ? get_post( $autosave_id ) : null;
		if ( ! $page || ! $draft || strtotime( $draft->post_modified_gmt ) > strtotime( $page->post_modified_gmt ) ) {
			return;
		}
		$gmt = strtotime( $page->post_modified_gmt ) + 1;
		$wpdb->update( // phpcs:ignore WordPress.DB.DirectDatabaseQuery -- a revision's date, nothing else.
			$wpdb->posts,
			array(
				'post_modified'     => get_date_from_gmt( gmdate( 'Y-m-d H:i:s', $gmt ) ),
				'post_modified_gmt' => gmdate( 'Y-m-d H:i:s', $gmt ),
			),
			array( 'ID' => $autosave_id )
		);
		clean_post_cache( $autosave_id );
	}

	/** Who has the page open in an editor right now (anyone, this user too), or ''. */
	private static function editing( $post_id ) {
		$lock = explode( ':', (string) get_post_meta( $post_id, '_edit_lock', true ) );
		if ( count( $lock ) < 2 || (int) $lock[0] < time() - self::LOCK_WINDOW ) {
			return '';
		}
		$user = get_userdata( (int) $lock[1] );
		return $user ? $user->display_name : __( 'someone', 'kitstarter' );
	}

	private static function document( $post_id ) {
		if ( ! class_exists( '\\Elementor\\Plugin' ) ) {
			return null;
		}
		$document = Plugin::$instance->documents->get( $post_id, false );
		return $document ? $document : null;
	}

	/** A new draft page, built with Elementor, full width between the header and footer. */
	private static function new_page( $title ) {
		if ( ! current_user_can( 'edit_pages' ) ) {
			return new \WP_Error( 'kitstarter_permission', 'This user can\'t make pages.' );
		}
		$post_id = wp_insert_post(
			array(
				'post_type'   => 'page',
				'post_status' => 'draft',
				'post_title'  => mb_substr( $title, 0, 200 ),
			),
			true
		);
		if ( is_wp_error( $post_id ) ) {
			return $post_id;
		}
		update_post_meta( $post_id, '_elementor_edit_mode', 'builder' );
		update_post_meta( $post_id, '_wp_page_template', 'elementor_header_footer' );
		return $post_id;
	}
}
