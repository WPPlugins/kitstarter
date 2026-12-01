<?php
/**
 * Elementor trait.
 *
 * @package Kitstarter
 * @since 1.0.0
 */

namespace Kitstarter\Traits;

use Elementor\Plugin;
use Elementor\Utils;
use Elementor\Controls_Stack;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

trait Elementor {

	/**
	 * Get template data.
	 *
	 * @since 1.0.0
	 * @return void
	 */
	/**
	 * Fetch a template from the content server, after checking the request.
	 *
	 * Sends a JSON error and exits when anything is wrong, so callers can treat
	 * the return value as valid.
	 *
	 * @since 1.0.0
	 * @return array The template payload.
	 */
	protected function fetch_requested_template() {
		// Verify nonce.
		if ( ! isset( $_POST['nonce'] ) || ! wp_verify_nonce( sanitize_text_field( wp_unslash( $_POST['nonce'] ) ), 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Invalid nonce', 'kitstarter' ) );
		}

		if ( ! current_user_can( 'edit_posts' ) ) {
			wp_send_json_error( esc_html__( 'Permission denied', 'kitstarter' ) );
		}

		$id     = isset( $_POST['id'] ) ? sanitize_text_field( wp_unslash( $_POST['id'] ) ) : null;
		$entity = isset( $_POST['entity'] ) ? sanitize_text_field( wp_unslash( $_POST['entity'] ) ) : null;

		if ( ! $id || ! $entity ) {
			wp_send_json_error( esc_html__( 'Invalid request', 'kitstarter' ) );
		}

		/*
		 * Fetch from the library the panel is showing, not the site default —
		 * the Settings switch lets a session browse the other one, and this is
		 * the request that brings back the template's actual content.
		 */
		$library = isset( $_POST['library'] ) ? sanitize_text_field( wp_unslash( $_POST['library'] ) ) : '';
		$data    = kitstarter_fetch_template( $entity, $id, in_array( $library, array( 'v3', 'v4' ), true ) ? $library : null );
		if ( is_wp_error( $data ) ) {
			wp_send_json_error( esc_html( $data->get_error_message() ) );
		}

		return $data;
	}

	/**
	 * The global class labels a template brings, for the BEM rename dialog.
	 *
	 * Read-only: nothing is saved and no styles are merged, so the panel can ask
	 * what a template would add before the user commits to inserting it.
	 *
	 * @since 1.0.0
	 * @return void
	 */
	public function get_template_classes() {
		$data = $this->fetch_requested_template();

		$items  = isset( $data['data']['metadata']['classes']['items'] ) ? $data['data']['metadata']['classes']['items'] : array();
		$labels = array();

		/*
		 * Which classes only a component uses (Team 1's "Team Card 1"): the rename
		 * dialog leaves those alone. A component is shared by every section that
		 * shows it, and with more classes than the section its block won the
		 * dialog, so Team 1 offered team-card-1 to rename and hid team-1.
		 */
		$own = array();
		$this->collect_class_ids( $data['data']['content'] ?? array(), $own );
		$in_components = array();
		foreach ( (array) ( $data['data']['metadata']['components'] ?? array() ) as $component ) {
			$this->collect_class_ids( $component['elements'] ?? array(), $in_components );
		}

		foreach ( $items as $class_id => $item ) {
			if ( ! empty( $item['label'] ) ) {
				$labels[] = array(
					'id'        => $class_id,
					'label'     => $item['label'],
					'component' => isset( $in_components[ $class_id ] ) && ! isset( $own[ $class_id ] ),
				);
			}
		}

		// As the import will see it: a component the site has brings no classes.
		$checked = $data['data'];
		$this->split_reused_components( $checked, (array) ( $checked['metadata']['components'] ?? array() ) );
		$conflicts = $this->class_conflicts( $checked, $this->posted_rename_map() );

		/*
		 * Each component the section shows, for the rename sheet: one new to this
		 * site can be renamed with the section; one the site already has keeps its
		 * names (the import uses it as it is), and the sheet says where it's used.
		 */
		$components = array();
		foreach ( (array) ( $data['data']['metadata']['components'] ?? array() ) as $component ) {
			$ids = array();
			$this->collect_class_ids( $component['elements'] ?? array(), $ids );
			$site = $this->existing_component( (string) ( $component['uid'] ?? '' ) );
			$components[] = array(
				'title'   => sanitize_text_field( (string) ( $component['title'] ?? '' ) ),
				'uid'     => (string) ( $component['uid'] ?? '' ),
				'site_id' => $site,
				'pages'   => $site ? self::pages_showing_component( $site ) : 0,
				'shown'   => self::count_component_instances( $data['data']['content'] ?? array(), (int) ( $component['id'] ?? 0 ) ),
				// Its classes the section doesn't use itself: those it can rename.
				'classes' => array_values(
					array_filter(
						array_map(
							static fn( $id ) => isset( $items[ $id ], $in_components[ $id ] ) && ! isset( $own[ $id ] ) ? (string) $items[ $id ]['label'] : '',
							array_keys( $ids )
						)
					)
				),
			);
		}

		wp_send_json_success(
			array(
				'classes'   => $labels,
				'components' => $components,
				// Classes the site already has under the same name, with a different look.
				'conflicts' => array(
					'labels' => array_values( $conflicts['labels'] ),
					'same'   => $conflicts['same'],
					'pages'  => $conflicts['pages'],
				),
			)
		);
	}

	/**
	 * The template's classes the site already has under the same name, and
	 * whether each looks the same.
	 *
	 * Elementor's importer matches classes by label and then keeps the site's
	 * copy whatever the template's looks like, so a class changed in the library
	 * never reaches a site that has the old one. This finds those, so the panel
	 * can ask: keep the site's, update it, or insert the template's as a copy.
	 *
	 * Looks are compared with variables by name — the template's and the site's
	 * ids differ for the same variable — and keys in order.
	 *
	 * @param array $payload Template payload.
	 * @param array $rename  Template label => label it will have (the BEM rename).
	 * @return array{labels: array<string,string>, ids: array<string,string>, same: int, pages: int}
	 *         labels: template label => label on the site, for each that differs;
	 *         ids: label on the site => its class id.
	 */
	protected function class_conflicts( $payload, $rename = array() ) {
		$empty      = array( 'labels' => array(), 'ids' => array(), 'same' => 0, 'pages' => 0 );
		$items      = isset( $payload['metadata']['classes']['items'] ) && is_array( $payload['metadata']['classes']['items'] ) ? $payload['metadata']['classes']['items'] : array();
		$repo_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		if ( ! $items || ! class_exists( $repo_class ) ) {
			return $empty;
		}

		$repo     = $repo_class::make()->set_preview( false );
		$site_ids = array();
		foreach ( $repo->all_labels() as $id => $label ) {
			$site_ids[ (string) $label ] = (string) $id;
		}

		// Variable id => name, for the template's variables and the site's.
		$template_vars = array();
		foreach ( (array) ( $payload['metadata']['variables']['data'] ?? array() ) as $id => $variable ) {
			if ( isset( $variable['label'] ) ) {
				$template_vars[ (string) $id ] = (string) $variable['label'];
			}
		}
		$site_vars = array();
		$kit       = Plugin::$instance->kits_manager->get_active_kit();
		$record    = $kit ? $kit->get_json_meta( '_elementor_global_variables' ) : array();
		foreach ( (array) ( $record['data'] ?? array() ) as $id => $variable ) {
			if ( isset( $variable['label'] ) ) {
				$site_vars[ (string) $id ] = (string) $variable['label'];
			}
		}

		$out = $empty;
		foreach ( $items as $item ) {
			$own   = isset( $item['label'] ) ? (string) $item['label'] : '';
			$label = isset( $rename[ $own ] ) && '' !== $rename[ $own ] ? (string) $rename[ $own ] : $own;
			if ( '' === $label || ! isset( $site_ids[ $label ] ) ) {
				continue;
			}
			$site = $repo->get( $site_ids[ $label ] );
			if ( ! $site ) {
				continue;
			}
			if ( self::style_key( $item['variants'] ?? array(), $template_vars ) === self::style_key( $site['variants'] ?? array(), $site_vars ) ) {
				++$out['same'];
				continue;
			}
			$out['labels'][ $own ] = $label;
			$out['ids'][ $label ]  = $site_ids[ $label ];
		}

		$out['pages'] = self::pages_using_classes( array_values( $out['ids'] ) );
		return $out;
	}

	/**
	 * A class's look, as something to compare: variables by name, keys sorted,
	 * numbers as numbers and empty values left out.
	 *
	 * @param array $variants  The class's variants.
	 * @param array $var_names Variable id => name.
	 * @return string
	 */
	private static function style_key( $variants, $var_names ) {
		$walk = function ( $value ) use ( &$walk, $var_names ) {
			if ( is_array( $value ) ) {
				$out = array();
				foreach ( $value as $key => $item ) {
					if ( null === $item || array() === $item ) {
						continue;
					}
					$out[ $key ] = $walk( $item );
				}
				if ( array_keys( $out ) !== range( 0, count( $out ) - 1 ) ) {
					ksort( $out );
				}
				return $out;
			}
			if ( is_string( $value ) && isset( $var_names[ $value ] ) ) {
				return 'var:' . $var_names[ $value ];
			}
			return is_numeric( $value ) ? (float) $value : $value;
		};
		return md5( (string) wp_json_encode( $walk( is_array( $variants ) ? $variants : array() ) ) );
	}

	/**
	 * How many pages, templates and parts use any of these classes (not
	 * revisions or the bin).
	 *
	 * @param string[] $class_ids Class ids.
	 * @return int
	 */
	private static function pages_using_classes( $class_ids ) {
		global $wpdb;
		$posts = array();
		foreach ( $class_ids as $class_id ) {
			// phpcs:ignore WordPress.DB.DirectDatabaseQuery -- a one-off count, on request.
			$found = $wpdb->get_col(
				$wpdb->prepare(
					"SELECT DISTINCT m.post_id FROM {$wpdb->postmeta} m JOIN {$wpdb->posts} p ON p.ID = m.post_id WHERE m.meta_key = '_elementor_data' AND p.post_type <> 'revision' AND p.post_status NOT IN ('trash', 'auto-draft', 'inherit') AND m.meta_value LIKE %s",
					'%' . $wpdb->esc_like( '"' . $class_id . '"' ) . '%'
				)
			);
			foreach ( $found as $post_id ) {
				$posts[ $post_id ] = true;
			}
		}
		return count( $posts );
	}

	/**
	 * The BEM rename the panel sent: template label => new label.
	 *
	 * @return array<string,string>
	 */
	protected function posted_rename_map() {
		$raw = isset( $_POST['rename'] ) ? wp_unslash( $_POST['rename'] ) : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- decoded and sanitized below.
		$map = '' !== $raw ? json_decode( $raw, true ) : array();
		$out = array();
		foreach ( is_array( $map ) ? $map : array() as $from => $to ) {
			if ( is_string( $from ) && is_string( $to ) && '' !== sanitize_text_field( $to ) ) {
				$out[ $from ] = sanitize_text_field( $to );
			}
		}
		return $out;
	}

	/**
	 * A label for one of the template's classes that neither the site nor the
	 * template uses: hero__image → hero__image-2.
	 *
	 * @param string   $label  Wanted label.
	 * @param string[] $taken  Labels in use.
	 * @param string   $suffix What goes after the dash; empty counts from 2.
	 * @return string
	 */
	private static function free_class_label( $label, $taken, $suffix = '' ) {
		$taken = array_flip( array_map( 'strtolower', $taken ) );
		if ( '' !== $suffix ) {
			$candidate = substr( $label, 0, 40 ) . '-' . $suffix;
			$n         = 2;
			while ( isset( $taken[ strtolower( $candidate ) ] ) ) {
				$candidate = substr( $label, 0, 40 ) . '-' . $suffix . $n++;
			}
			return $candidate;
		}
		$n = 2;
		while ( isset( $taken[ strtolower( $label . '-' . $n ) ] ) ) {
			++$n;
		}
		return $label . '-' . $n;
	}

	/**
	 * Why this user may not import this template, or null when they may.
	 *
	 * An import writes more than the page: a template's global classes and
	 * variables go into the site's kit, and a classic loop card becomes a
	 * published library template. Elementor only lets some users do those
	 * things itself, so the import asks for the same capabilities rather than
	 * letting anyone who can edit a post do them through the back door:
	 *
	 * - global classes: `elementor_global_classes_update_class` (Elementor
	 *   gives it to administrators only),
	 * - variables: `manage_options` (Elementor's variables REST write check),
	 * - loop cards: editing Elementor's library post type.
	 *
	 * @param array $template The template payload.
	 * @return string|null
	 */
	protected function import_permission_problem( $template ) {
		$metadata = isset( $template['metadata'] ) && is_array( $template['metadata'] ) ? $template['metadata'] : array();

		if ( ! empty( $metadata['classes']['items'] ) && ! current_user_can( 'elementor_global_classes_update_class' ) && ! current_user_can( 'manage_options' ) ) {
			return esc_html__( 'This template brings global classes, which only an administrator can add to the site.', 'kitstarter' );
		}

		if ( ! empty( $metadata['variables']['data'] ) && ! current_user_can( 'manage_options' ) ) {
			return esc_html__( 'This template brings global variables, which only an administrator can add to the site.', 'kitstarter' );
		}

		if ( ! empty( $metadata['loop_templates'] ) ) {
			$can_edit_library = class_exists( '\\Elementor\\User' )
				? \Elementor\User::is_current_user_can_edit_post_type( 'elementor_library' )
				: current_user_can( 'edit_others_posts' );

			if ( ! $can_edit_library ) {
				return esc_html__( 'This template brings a loop card, which needs permission to add Elementor templates.', 'kitstarter' );
			}
		}

		return null;
	}

	public function get_template_data() {
		$data     = $this->fetch_requested_template();
		$prepared = $this->prepare_template( $data, $this->posted_rename_map() );
		if ( is_wp_error( $prepared ) ) {
			wp_send_json_error( $prepared->get_error_message() );
		}
		wp_send_json_success( $prepared );
	}

	/**
	 * A template made ready for this site: its loop cards, images and components
	 * made here, its classes and variables merged into the site's, the content's
	 * ids pointing at what they became. The panel's import (get_template_data)
	 * and MCP's insert-template (Mcp_Pages) both go through it.
	 *
	 * @param array       $data       What kitstarter_fetch_template() returned.
	 * @param array       $rename     Template class label => label to give it (the BEM rename).
	 * @param string|null $class_mode keep / copy / update; null reads the panel's request.
	 * @return array|\WP_Error The payload: `content` (elements) and `metadata`.
	 */
	public function prepare_template( $data, $rename = array(), $class_mode = null ) {
		$problem = $this->import_permission_problem( $data['data'] );
		if ( $problem ) {
			return new \WP_Error( 'kitstarter_permission', $problem );
		}

		// Set the Request's state as an Elementor upload request, in order to support unfiltered file uploads.
		Plugin::$instance->uploads_manager->set_elementor_upload_state( true );

		/*
		 * A local library signs its own certificate, which another local site's PHP
		 * may not trust (WordPress Studio's doesn't: cURL error 60), so its images
		 * (v3 and v4, loop cards' too) and SVG icons failed to copy and the section
		 * showed none. The same rule as the template's own request: no check for a
		 * local server set in wp-config, and only for it (kitstarter_content_sslverify).
		 */
		$local_ssl = static function ( $args, $url ) {
			if ( function_exists( 'kitstarter_content_sslverify' ) && ! kitstarter_content_sslverify( $url ) ) {
				$args['sslverify'] = false;
			}
			return $args;
		};
		add_filter( 'http_request_args', $local_ssl, 10, 2 );

		/*
		 * The card a classic loop widget shows is a document of its own, named
		 * by an id that means nothing here. Rebuild those first: the map they
		 * return is what repoints the widget at this site's copy.
		 */
		$loop_map = $this->import_loop_templates( $data['data'] );

		if ( ! empty( $data['data']['content'] ) ) {
			$data['data']['content'] = $this->replace_elements_ids(
				$data['data']['content']
			);
			$data['data']['content'] = $this->process_export_import_content(
				$data['data']['content'],
				'on_import'
			);
			$data['data']['content'] = $this->remap_loop_template_ids(
				$data['data']['content'],
				$loop_map
			);
		}

		/*
		 * Elementor 4.3 owns this problem properly: one filter merges the
		 * template's classes and variables into the site's, rewrites the
		 * content's ids to whatever they became, and persists the result. It is
		 * what Elementor's own "Choose how to apply styles" dialog runs.
		 *
		 * In "match_site" mode a class whose label the site already has is
		 * reused rather than duplicated, so an import usually adds nothing and
		 * needs no editor reload.
		 */
		/*
		 * Elementor 4 components travel beside the content (kitserver sends each
		 * one a section uses). Their images come over first, and their elements
		 * go through the style merge with the section's, so their classes and
		 * variables are this site's too.
		 */
		$components = isset( $data['data']['metadata']['components'] ) && is_array( $data['data']['metadata']['components'] ) ? $data['data']['metadata']['components'] : array();
		unset( $data['data']['metadata']['components'] );
		// The ones the site already has stay out of the import: used as they are.
		list( $components, $reused ) = $this->split_reused_components( $data['data'], $components );
		/*
		 * The files come from the content server, the same one the template
		 * itself was read from. WordPress refuses to fetch from a private
		 * address (a local or staging library), so trust that host — and only
		 * that host — while they're copied.
		 */
		$trust = static function ( $external, $host ) {
			foreach ( array( 'v3', 'v4' ) as $library ) {
				if ( strtolower( (string) wp_parse_url( kitstarter_content_url( $library ), PHP_URL_HOST ) ) === strtolower( (string) $host ) ) {
					return true;
				}
			}
			return $external;
		};
		add_filter( 'http_request_host_is_external', $trust, 10, 2 );
		if ( ! empty( $data['data']['content'] ) ) {
			$data['data']['content'] = $this->import_atomic_images( $data['data']['content'] );
		}
		$components = $this->import_atomic_images( $components );
		remove_filter( 'http_request_host_is_external', $trust, 10 );
		$this->repair_template_styles( $data['data'], $components );
		$this->park_components( $data['data'], $components );

		$updates = $this->resolve_class_conflicts( $data['data'], $rename, $class_mode );
		$this->rename_template_classes( $data['data'], $rename );

		$handled_by_elementor = $this->process_styles_with_elementor( $data['data'] );
		if ( $handled_by_elementor && $updates ) {
			$this->apply_class_updates( $data['data'], $updates );
		}

		$components = $this->unpark_components( $data['data'], $components );
		// The site's components first: a new one may show one of them inside.
		$made = $this->import_components( array_merge( $reused, $components ) );
		if ( $made['map'] && ! empty( $data['data']['content'] ) ) {
			$data['data']['content'] = $this->remap_component_ids( $data['data']['content'], $made['map'] );
		}
		/*
		 * The editor reads its list of components once, at init: say a new one
		 * was made, for it to fetch the list and load the component before the
		 * section lands (importTemplate.ts), without reloading the editor.
		 */
		$data['data']['metadata']['components_added'] = (bool) $made['created'];

		/*
		 * Every global class the section uses, its components' included, for the
		 * editor to load before the section lands: it holds most classes as a
		 * name only — styles come for the ones on the page it opened — and draws
		 * nothing for those until a reload.
		 */
		$used = array();
		$this->collect_class_ids( $data['data']['content'] ?? array(), $used );
		foreach ( $components as $component ) {
			$this->collect_class_ids( $component['elements'] ?? array(), $used );
		}
		// A component the site had: its classes as they are on the site.
		foreach ( $reused as $component ) {
			$site = (int) ( $made['map'][ (int) ( $component['id'] ?? 0 ) ] ?? 0 );
			if ( $site ) {
				$this->collect_class_ids( json_decode( (string) get_post_meta( $site, '_elementor_data', true ), true ), $used );
			}
		}
		$data['data']['metadata']['kitstarter_class_ids'] = array_keys( $used );

		// Save and transform global variables.
		if ( ! $handled_by_elementor && isset( $data['data']['metadata']['variables'] ) && ! empty( $data['data']['metadata']['variables']['data'] ) ) {
			$this->save_global_variables_to_kit( $data['data']['metadata']['variables']['data'] );
			$data['data']['metadata']['variables'] = $this->transform_global_variables(
				$data['data']['metadata']['variables']['data']
			);
		}

		// Save and transform global classes.
		if ( ! $handled_by_elementor && isset( $data['data']['metadata']['classes'] ) && ! empty( $data['data']['metadata']['classes']['items'] ) ) {
			$classes_added = $this->save_global_classes_to_kit( $data['data']['metadata']['classes'] );

			$data['data']['metadata']['classes'] = $this->transform_global_classes(
				$data['data']['metadata']['classes']
			);

			/*
			 * Only a class this site did not already have needs the editor to
			 * reload — it reads global classes once, at init. Importing the same
			 * template again, or one whose classes are already here, does not.
			 */
			$data['data']['metadata']['classes_added'] = $classes_added;
		}

		// After the upload complete, set the elementor upload state back to false.
		Plugin::$instance->uploads_manager->set_elementor_upload_state( false );
		remove_filter( 'http_request_args', $local_ssl, 10 );
		return $data['data'];
	}


	/**
	 * Rebuild the loop item templates a section refers to, on this site.
	 *
	 * A classic loop widget stores `template_id` — the post id of the card it
	 * repeats. That id belongs to the content server, so a section imported on
	 * its own brings the grid and not the card, and the user has to build the
	 * card again and remember which design belonged to which section.
	 *
	 * Each card the server sent is created here as a real `loop-item` document
	 * and stamped with where it came from, so importing the same section twice
	 * reuses the first card instead of piling up copies. Elementor 4's atomic
	 * loop keeps its item inline and sends nothing, so this is a no-op there.
	 *
	 * Never fatal to the import: a card that cannot be rebuilt — no Elementor
	 * Pro, a document type that is not registered — leaves the section to
	 * import as it does today.
	 *
	 * @since 1.0.0
	 * @param array $payload The template payload, by reference.
	 * @return array Map of the server's template id to this site's.
	 */
	protected function import_loop_templates( &$payload ) {
		$templates = isset( $payload['metadata']['loop_templates'] ) ? $payload['metadata']['loop_templates'] : array();

		// The client never sees these; it only needs the rewritten content.
		unset( $payload['metadata']['loop_templates'] );

		if ( empty( $templates ) || ! is_array( $templates ) ) {
			return array();
		}

		$documents = Plugin::$instance->documents;
		$map       = array();
		$created   = array();
		$rebuilt   = array();

		foreach ( $templates as $template ) {
			if ( empty( $template['id'] ) ) {
				continue;
			}

			$type = ! empty( $template['type'] ) ? $template['type'] : 'loop-item';

			// Loop items are an Elementor Pro document type. Without it the
			// widget could not render the card anyway.
			if ( ! $documents->get_document_type( $type, false ) ) {
				continue;
			}

			$source_key = $this->loop_template_source_key( $template['id'] );
			$existing   = $this->find_imported_loop_template( $source_key );

			if ( $existing ) {
				$map[ (int) $template['id'] ] = $existing;
				continue;
			}

			$content = isset( $template['content'] ) ? $template['content'] : array();
			$content = $this->replace_elements_ids( $content );
			$content = $this->process_export_import_content( $content, 'on_import' );
			$content = $this->import_loop_template_styles( $content, $template );

			$document = $documents->create(
				$type,
				array(
					'post_title'  => ! empty( $template['title'] ) ? $template['title'] : __( 'Loop item', 'kitstarter' ),
					'post_status' => 'publish',
				)
			);

			if ( is_wp_error( $document ) ) {
				continue;
			}

			$post_id = $document->get_main_id();

			$document->save(
				array(
					'elements' => $content,
					'settings' => isset( $template['settings'] ) && is_array( $template['settings'] ) ? $template['settings'] : array(),
				)
			);

			/*
			 * The loop's content source is meta rather than a document setting,
			 * so `save()` does not carry it. Without it the card previews
			 * against the wrong post type when the user opens it.
			 */
			if ( ! empty( $template['source'] ) ) {
				update_post_meta( $post_id, '_elementor_source', sanitize_text_field( $template['source'] ) );
			}

			update_post_meta( $post_id, '_kitstarter_loop_source', $source_key );

			$map[ (int) $template['id'] ] = $post_id;
			$created[]                    = $post_id;
			$rebuilt[]                    = array(
				'id'    => $post_id,
				'title' => get_the_title( $post_id ),
			);
		}

		/*
		 * A card can itself hold a loop, so the cards just created may still
		 * name server ids. Rewrite them now that every id in this import is
		 * known.
		 */
		foreach ( $created as $post_id ) {
			$this->remap_document_loop_ids( $post_id, $map );
		}

		// So the panel can say what it added besides the section itself.
		if ( ! empty( $rebuilt ) ) {
			$payload['loop_templates'] = $rebuilt;
		}

		return $map;
	}

	/**
	 * Where a loop template came from, for reuse on the next import.
	 *
	 * Keyed by server host as well as id, so the two libraries cannot collide
	 * on a shared id.
	 *
	 * @since 1.0.0
	 * @param int $id The server's template id.
	 * @return string
	 */
	protected function loop_template_source_key( $id ) {
		$library = isset( $_POST['library'] ) ? sanitize_text_field( wp_unslash( $_POST['library'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Missing -- verified in fetch_requested_template().
		$library = in_array( $library, array( 'v3', 'v4' ), true ) ? $library : null;
		$host    = wp_parse_url( kitstarter_content_url( $library ), PHP_URL_HOST );

		return $host . ':' . (int) $id;
	}

	/**
	 * A loop template this site already imported from the same source.
	 *
	 * Trashed copies do not count: the user threw it away, so the next import
	 * should bring a fresh one rather than resurrect it.
	 *
	 * @since 1.0.0
	 * @param string $source_key The source stamp.
	 * @return int|null
	 */
	protected function find_imported_loop_template( $source_key ) {
		$posts = get_posts(
			array(
				'post_type'        => 'elementor_library',
				'post_status'      => array( 'publish', 'draft', 'pending', 'private' ),
				'posts_per_page'   => 1,
				'fields'           => 'ids',
				'suppress_filters' => false,
				'meta_key'         => '_kitstarter_loop_source', // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key
				'meta_value'       => $source_key, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value
			)
		);

		return ! empty( $posts ) ? (int) $posts[0] : null;
	}

	/**
	 * Merge a loop template's own classes and variables into this site.
	 *
	 * The card is styled the same way a section is, so it goes through the same
	 * pipeline. Classic loop items carry neither and this returns immediately;
	 * it matters only for an atomic card.
	 *
	 * @since 1.0.0
	 * @param array $content  The card's content.
	 * @param array $template The card as the server sent it.
	 * @return array The content, with class ids rewritten to this site's.
	 */
	protected function import_loop_template_styles( $content, $template ) {
		$payload = array(
			'content'  => $content,
			'metadata' => array(
				'classes'   => isset( $template['classes'] ) ? $template['classes'] : null,
				'variables' => isset( $template['variables'] ) ? $template['variables'] : null,
			),
		);

		if ( $this->process_styles_with_elementor( $payload ) ) {
			return $payload['content'];
		}

		if ( ! empty( $payload['metadata']['variables']['data'] ) ) {
			$this->save_global_variables_to_kit( $payload['metadata']['variables']['data'] );
		}

		if ( ! empty( $payload['metadata']['classes']['items'] ) ) {
			$this->save_global_classes_to_kit( $payload['metadata']['classes'] );
		}

		return $payload['content'];
	}

	/**
	 * Point every loop widget in a document at this site's cards.
	 *
	 * @since 1.0.0
	 * @param int   $post_id The document to rewrite.
	 * @param array $map     Server template id to local post id.
	 * @return void
	 */
	protected function remap_document_loop_ids( $post_id, $map ) {
		$document = Plugin::$instance->documents->get( $post_id );

		if ( ! $document ) {
			return;
		}

		$content = $document->get_elements_data();
		$mapped  = $this->remap_loop_template_ids( $content, $map );

		if ( $mapped !== $content ) {
			$document->save( array( 'elements' => $mapped ) );
		}
	}

	/**
	 * Rewrite loop `template_id` references through an import map.
	 *
	 * One recursive sweep covers both the widget's own card and the alternate
	 * card designs, which are a repeater using the same key. An id with no
	 * entry in the map is left alone — it may be a template this site already
	 * had.
	 *
	 * @since 1.0.0
	 * @param mixed $data The content to rewrite.
	 * @param array $map  Server template id to local post id.
	 * @return mixed
	 */
	protected function remap_loop_template_ids( $data, $map ) {
		if ( empty( $map ) || ! is_array( $data ) ) {
			return $data;
		}

		foreach ( $data as $key => $value ) {
			if ( 'template_id' === $key && ( is_string( $value ) || is_int( $value ) ) ) {
				$id = (int) $value;

				if ( isset( $map[ $id ] ) ) {
					// Elementor stores this control as a string.
					$data[ $key ] = (string) $map[ $id ];
				}

				continue;
			}

			if ( is_array( $value ) ) {
				$data[ $key ] = $this->remap_loop_template_ids( $value, $map );
			}
		}

		return $data;
	}

	/**
	 * Save global variables to the active kit.
	 *
	 * Merges new variables with existing ones in the kit, avoiding duplicates.
	 * Uses Elementor's format: { data: { id: variable }, watermark, version }.
	 *
	 * @since 1.0.0
	 * @param array $server_variables Variables from the server.
	 * @return void
	 */
	/**
	 * What to do with the template's classes the site already has with a
	 * different look — the panel asked (`class_mode`):
	 *
	 * - keep: the site's stay as they are and the section uses them (Elementor's
	 *   own behaviour, and the default);
	 * - copy: those come in under new names (hero__image-2), so this section gets
	 *   the template's look and the rest of the site keeps the old one;
	 * - update: the site's take the template's look. They come in under a
	 *   passing name first, so Elementor's importer carries their variables over
	 *   as it does for any new class; apply_class_updates() then moves that look
	 *   onto the site's class and drops the passing one.
	 *
	 * @param array       $payload Template payload.
	 * @param array       $rename  The rename map, by reference: grows for copy and update.
	 * @param string|null $mode    keep / copy / update; null reads the panel's request.
	 * @return array<string,string> For update: passing label => the site's class id.
	 */
	protected function resolve_class_conflicts( $payload, &$rename, $mode = null ) {
		if ( null === $mode ) {
			$mode = isset( $_POST['class_mode'] ) ? sanitize_key( wp_unslash( $_POST['class_mode'] ) ) : 'keep'; // phpcs:ignore WordPress.Security.NonceVerification.Missing -- fetch_requested_template() checked the nonce.
		}
		if ( 'copy' !== $mode && 'update' !== $mode ) {
			return array();
		}
		$conflicts = $this->class_conflicts( $payload, $rename );
		if ( ! $conflicts['labels'] ) {
			return array();
		}

		$repo_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		$taken      = array_values( $repo_class::make()->set_preview( false )->all_labels() );
		foreach ( $payload['metadata']['classes']['items'] as $item ) {
			$taken[] = (string) ( $item['label'] ?? '' );
		}
		$taken = array_merge( $taken, array_values( $rename ) );

		$updates = array();
		foreach ( $conflicts['labels'] as $own => $label ) {
			$new             = self::free_class_label( $label, $taken, 'copy' === $mode ? '' : 'ks-update' );
			$taken[]         = $new;
			$rename[ $own ]  = $new;
			if ( 'update' === $mode ) {
				$updates[ $new ] = $conflicts['ids'][ $label ];
			}
		}
		return $updates;
	}

	/**
	 * Update: move each passing class's look onto the site's class of the same
	 * name, delete the passing class, and point the section back at the site's.
	 * The site's class keeps its id and name, so every page using it changes.
	 *
	 * @param array $payload Template payload after Elementor's import, by reference.
	 * @param array $updates Passing label => the site's class id.
	 * @return void
	 */
	protected function apply_class_updates( &$payload, $updates ) {
		$repo_class   = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';
		$parser_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Parser';
		$added        = $payload['metadata']['updated_global_classes']['added_items'] ?? array();
		if ( ! $added || ! class_exists( $repo_class ) || ! class_exists( $parser_class ) ) {
			return;
		}

		try {
			$front   = $repo_class::make()->set_preview( false );
			$items   = array();
			$swap    = array();
			$passing = array();
			foreach ( $added as $passing_id => $item ) {
				$label = (string) ( $item['label'] ?? '' );
				if ( ! isset( $updates[ $label ] ) ) {
					continue;
				}
				$site_id = $updates[ $label ];
				$site    = $front->get( $site_id );
				if ( ! $site ) {
					continue;
				}
				$items[ $site_id ]                   = array(
					'id'       => $site_id,
					'type'     => 'class',
					'label'    => $site['label'],
					'variants' => array_values( $item['variants'] ?? array() ),
				);
				$swap[ '"' . $passing_id . '"' ] = '"' . $site_id . '"';
				$passing[]                       = (string) $passing_id;
			}
			if ( ! $items ) {
				return;
			}

			$parsed = $parser_class::make()->parse_items( $items );
			if ( ! $parsed->is_valid() ) {
				return;
			}
			$touched = $parsed->unwrap();

			// The site's classes take the look; the passing ones go.
			$order = array_values( array_diff( $front->get_order(), $passing ) );
			$front->apply_changes(
				$touched,
				array(
					'added'    => array(),
					'modified' => array_keys( $touched ),
					'deleted'  => $passing,
					'order'    => true,
				),
				$order
			);
			// The editor reads the preview copy: the same change there.
			$preview = $repo_class::make()->set_preview( true );
			$held    = array_keys( $preview->all_labels() );
			$preview->apply_changes(
				$touched,
				array(
					'added'    => array_values( array_diff( array_keys( $touched ), $held ) ),
					'modified' => array_values( array_intersect( array_keys( $touched ), $held ) ),
					'deleted'  => array_values( array_intersect( $passing, $held ) ),
					'order'    => true,
				),
				array_values( array_diff( $preview->get_order(), $passing ) )
			);
		} catch ( \Throwable $e ) {
			return;
		}

		// The section wears the site's classes again.
		$json               = (string) wp_json_encode( $payload['content'] );
		$payload['content'] = json_decode( strtr( $json, $swap ), true );

		// The editor adds nothing for the passing classes, and updates the site's.
		foreach ( $passing as $id ) {
			unset( $payload['metadata']['updated_global_classes']['added_items'][ $id ] );
		}
		if ( isset( $payload['metadata']['updated_global_classes']['added_items_order'] ) ) {
			$payload['metadata']['updated_global_classes']['added_items_order'] = array_values( array_diff( $payload['metadata']['updated_global_classes']['added_items_order'], $passing ) );
		}
		$payload['metadata']['kitstarter_updated_classes'] = array_values( $touched );
	}

	/**
	 * Bring a template's atomic media onto this site: images, SVG icons and
	 * self-hosted videos.
	 *
	 * An Elementor 4 image, SVG or video names its file by attachment id, which
	 * belongs to the content server; kitserver adds where the file lives. Each is
	 * imported the way Elementor imports a template's images — once: a second
	 * import finds the copy it made — and the image points at the copy. One
	 * that can't be fetched keeps the server's address, so it still shows.
	 *
	 * @param mixed $data Element tree, or anything holding image props.
	 * @return mixed
	 */
	protected function import_atomic_images( $data ) {
		if ( ! is_array( $data ) ) {
			return $data;
		}
		$kind = $data['$$type'] ?? null;
		if ( in_array( $kind, array( 'image-src', 'svg-src', 'video-src' ), true ) && is_array( $data['value'] ?? null ) ) {
			$url = $data['value']['url']['value'] ?? null;
			$id  = $data['value']['id']['value'] ?? null;
			if ( ! is_string( $url ) || '' === $url ) {
				return $data;
			}
			static $done = array();
			if ( ! isset( $done[ $url ] ) ) {
				$done[ $url ] = false;
				try {
					$importer = Plugin::$instance->templates_manager->get_import_images_instance();
					$result   = $importer->import( array( 'id' => (int) $id, 'url' => $url ) );
					if ( is_array( $result ) && ! empty( $result['id'] ) ) {
						$done[ $url ] = (int) $result['id'];
					}
				} catch ( \Throwable $e ) {
					$done[ $url ] = false;
				}
			}
			if ( $done[ $url ] ) {
				$data['value']['id']  = array(
					'$$type' => 'video-src' === $kind ? 'video-attachment-id' : 'image-attachment-id',
					'value'  => $done[ $url ],
				);
				$data['value']['url'] = null;
			} else {
				// Not fetched: show the server's file rather than nothing.
				$data['value']['id'] = null;
			}
			return $data;
		}
		foreach ( $data as $key => $value ) {
			$data[ $key ] = $this->import_atomic_images( $value );
		}
		return $data;
	}

	/**
	 * Make a template's styles pass this site's Elementor before the merge.
	 *
	 * Elementor checks the template's classes all together and drops every one
	 * of them when a single value is invalid — the section then lands with
	 * "Some classes are missing". A size in a unit Elementor's fields don't
	 * offer (100 svh, saved by a tool that skipped the editor) is one: it
	 * becomes the same size as a custom value, so it looks the same. Anything
	 * still invalid in a class is left out, that property only.
	 *
	 * @param array $payload    Template payload, by reference.
	 * @param array $components The components kitserver sent, by reference.
	 * @return void
	 */
	protected function repair_template_styles( &$payload, &$components ) {
		if ( ! empty( $payload['content'] ) ) {
			$payload['content'] = self::custom_size_units( $payload['content'] );
		}
		$components = self::custom_size_units( $components );

		$parser = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Parser';
		if ( empty( $payload['metadata']['classes']['items'] ) || ! class_exists( $parser ) ) {
			return;
		}
		foreach ( $payload['metadata']['classes']['items'] as $id => $item ) {
			$item   = self::custom_size_units( $item );
			$result = $parser::make()->parse_items( array( $id => $item ) );
			if ( ! $result->is_valid() ) {
				preg_match_all( '/variants\[(\d+)\]\.([a-z0-9-]+)/i', $result->errors()->to_string(), $found, PREG_SET_ORDER );
				foreach ( $found as $bad ) {
					unset( $item['variants'][ (int) $bad[1] ]['props'][ $bad[2] ] );
				}
				// Still refused: keep the class, without its styles, so the section isn't left pointing at nothing.
				if ( ! $parser::make()->parse_items( array( $id => $item ) )->is_valid() ) {
					$item['variants'] = array();
				}
			}
			$payload['metadata']['classes']['items'][ $id ] = $item;
		}
	}

	/**
	 * Sizes in a unit Elementor's fields don't take, as the same size in its
	 * custom unit: { size: 100, unit: svh } → { size: "100svh", unit: custom }.
	 *
	 * @param mixed $data Anything holding style props.
	 * @return mixed
	 */
	private static function custom_size_units( $data ) {
		if ( ! is_array( $data ) ) {
			return $data;
		}
		$units = '\\Elementor\\Modules\\AtomicWidgets\\Styles\\Size_Constants';
		if ( 'size' === ( $data['$$type'] ?? null ) && isset( $data['value']['unit'], $data['value']['size'] ) && is_string( $data['value']['unit'] )
			&& class_exists( $units ) && ! in_array( $data['value']['unit'], $units::all_supported_units(), true ) ) {
			$data['value'] = array(
				'size' => $data['value']['size'] . $data['value']['unit'],
				'unit' => 'custom',
			);
			return $data;
		}
		foreach ( $data as $key => $value ) {
			if ( is_array( $value ) ) {
				$data[ $key ] = self::custom_size_units( $value );
			}
		}
		return $data;
	}

	/**
	 * Put each component's elements and overridable props in the content for
	 * the style merge, as an element of their own: Elementor rewrites class
	 * and variable ids in the content only. unpark_components() takes them out.
	 *
	 * @param array $payload    Template payload, by reference.
	 * @param array $components The components kitserver sent.
	 * @return void
	 */
	protected function park_components( &$payload, $components ) {
		if ( ! $components ) {
			return;
		}
		$payload['content'] = isset( $payload['content'] ) && is_array( $payload['content'] ) ? $payload['content'] : array();
		foreach ( $components as $component ) {
			$payload['content'][] = array(
				'id'       => 'kscomp' . (int) $component['id'],
				'elType'   => 'e-div-block',
				'isInner'  => false,
				'settings' => array( 'kitstarter_overridable' => $component['overridable_props'] ?? null ),
				'elements' => is_array( $component['elements'] ?? null ) ? $component['elements'] : array(),
			);
		}
	}

	/**
	 * Take the parked components out of the content again, with their class
	 * and variable ids now this site's.
	 *
	 * @param array $payload    Template payload, by reference.
	 * @param array $components The components kitserver sent.
	 * @return array The components, updated.
	 */
	protected function unpark_components( &$payload, $components ) {
		if ( ! $components || empty( $payload['content'] ) ) {
			return $components;
		}
		$parked = array();
		$kept   = array();
		foreach ( $payload['content'] as $element ) {
			$id = is_array( $element ) ? (string) ( $element['id'] ?? '' ) : '';
			if ( 0 === strpos( $id, 'kscomp' ) ) {
				$parked[ (int) substr( $id, 6 ) ] = $element;
			} else {
				$kept[] = $element;
			}
		}
		$payload['content'] = $kept;
		foreach ( $components as $i => $component ) {
			$own = $parked[ (int) $component['id'] ] ?? null;
			if ( $own ) {
				$components[ $i ]['elements']          = $own['elements'] ?? array();
				$components[ $i ]['overridable_props'] = $own['settings']['kitstarter_overridable'] ?? $component['overridable_props'] ?? null;
			}
		}
		return $components;
	}

	/**
	 * Make the template's components on this site, or find the ones a former
	 * import made (same uid), inner ones first so each is made before what
	 * uses it.
	 *
	 * @param array $components The components kitserver sent, inner ones first.
	 * @return array{map: array<int,int>, created: int} The server's id => this site's, and how many were made now.
	 */
	protected function import_components( $components ) {
		$out        = array(
			'map'     => array(),
			'created' => 0,
		);
		$repo_class = '\\Elementor\\Modules\\Components\\Components_Repository';
		if ( ! $components || ! class_exists( $repo_class ) ) {
			return $out;
		}
		foreach ( $components as $component ) {
			$source = (int) ( $component['id'] ?? 0 );
			$uid    = (string) ( $component['uid'] ?? '' );
			if ( ! $source || '' === $uid ) {
				continue;
			}
			$existing = get_posts(
				array(
					'post_type'      => 'elementor_component',
					'post_status'    => array( 'publish', 'draft', 'private' ),
					'meta_key'       => '_elementor_component_uid', // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- one lookup per component.
					'meta_value'     => $uid, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value -- one lookup per component.
					'fields'         => 'ids',
					'posts_per_page' => 1,
				)
			);
			if ( $existing ) {
				$out['map'][ $source ] = (int) $existing[0];
				continue;
			}
			try {
				$elements = $this->remap_component_ids( $component['elements'] ?? array(), $out['map'] );
				$title    = sanitize_text_field( (string) ( $component['title'] ?? '' ) );
				/*
				 * Its overridable props go in the document's settings as well, the
				 * way Elementor's own create does — the editor reads them there.
				 */
				$settings = array();
				$parser   = '\\Elementor\\Modules\\Components\\OverridableProps\\Component_Overridable_Props_Parser';
				if ( ! empty( $component['overridable_props'] ) && class_exists( $parser ) ) {
					$parsed = $parser::make()->parse( $this->remap_component_ids( $component['overridable_props'], $out['map'] ) );
					if ( $parsed->is_valid() ) {
						$settings['overridable_props'] = $parsed->unwrap();
					}
				}
				$new_id = (int) $repo_class::make()->create( '' !== $title ? $title : 'Component', $elements, 'publish', $uid, $settings );
				$document = Plugin::$instance->documents->get( $new_id );
				if ( $document && ! empty( $component['overridable_props'] ) && method_exists( $document, 'update_overridable_props' ) ) {
					$document->update_overridable_props( $this->remap_component_ids( $component['overridable_props'], $out['map'] + array( $source => $new_id ) ) );
				}
				if ( $document && ! empty( $component['variants'] ) && method_exists( $document, 'update_variants' ) ) {
					$document->update_variants( $component['variants'] );
				}
				$out['map'][ $source ] = $new_id;
				++$out['created'];
			} catch ( \Throwable $e ) {
				// That component can't be made; its instances stay as they came.
				continue;
			}
		}
		return $out;
	}

	/**
	 * The global class ids a tree uses (settings.classes), as keys.
	 *
	 * @param mixed $data Element tree.
	 * @param array $ids  Collected ids, by reference.
	 * @return void
	 */
	/** This site's copy of a library component (by the uid the import stamps), or 0. */
	protected function existing_component( $uid ) {
		if ( '' === $uid ) {
			return 0;
		}
		$found = get_posts(
			array(
				'post_type'      => 'elementor_component',
				'post_status'    => array( 'publish', 'draft', 'private' ),
				'meta_key'       => '_elementor_component_uid', // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key -- one lookup per component.
				'meta_value'     => $uid, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value -- one lookup per component.
				'fields'         => 'ids',
				'posts_per_page' => 1,
			)
		);
		return $found ? (int) $found[0] : 0;
	}

	/** How many pages, templates and parts show a component (not revisions). */
	private static function pages_showing_component( $component_id ) {
		global $wpdb;
		$needle = '%' . $wpdb->esc_like( '"component_id":{"$$type":"number","value":' . (int) $component_id . '}' ) . '%';
		return (int) $wpdb->get_var( // phpcs:ignore WordPress.DB.DirectDatabaseQuery -- a count for the rename sheet.
			$wpdb->prepare(
				"SELECT COUNT(DISTINCT p.ID) FROM {$wpdb->postmeta} m JOIN {$wpdb->posts} p ON p.ID = m.post_id
				WHERE m.meta_key = '_elementor_data' AND m.meta_value LIKE %s AND p.post_type NOT IN ('revision', 'elementor_component') AND p.post_status <> 'trash'",
				$needle
			)
		);
	}

	/** How many times the section shows a component (the server's id). */
	private static function count_component_instances( $data, $component_id ) {
		if ( ! is_array( $data ) || ! $component_id ) {
			return 0;
		}
		$count = 0;
		if ( (int) ( $data['component_instance']['value']['component_id']['value'] ?? 0 ) === $component_id ) {
			++$count;
		}
		foreach ( $data as $value ) {
			$count += self::count_component_instances( $value, $component_id );
		}
		return $count;
	}

	/**
	 * Components the site already has are used as they are: their elements don't
	 * go through this import, and the classes only they use are dropped from the
	 * template's, so a renamed or edited copy on the site is never joined by a
	 * second set of classes under the library's names.
	 *
	 * @param array $payload    Template payload, by reference.
	 * @param array $components The components kitserver sent.
	 * @return array{0: array, 1: array} New components, the ones the site has.
	 */
	protected function split_reused_components( &$payload, $components ) {
		$new    = array();
		$reused = array();
		foreach ( $components as $component ) {
			if ( $this->existing_component( (string) ( $component['uid'] ?? '' ) ) ) {
				$reused[] = $component;
			} else {
				$new[] = $component;
			}
		}
		if ( ! $reused || empty( $payload['metadata']['classes']['items'] ) ) {
			return array( $new, $reused );
		}
		$keep = array();
		$this->collect_class_ids( $payload['content'] ?? array(), $keep );
		foreach ( $new as $component ) {
			$this->collect_class_ids( $component['elements'] ?? array(), $keep );
		}
		$theirs = array();
		foreach ( $reused as $component ) {
			$this->collect_class_ids( $component['elements'] ?? array(), $theirs );
		}
		foreach ( array_keys( $theirs ) as $id ) {
			if ( ! isset( $keep[ $id ] ) ) {
				unset( $payload['metadata']['classes']['items'][ $id ] );
			}
		}
		if ( isset( $payload['metadata']['classes']['order'] ) && is_array( $payload['metadata']['classes']['order'] ) ) {
			$payload['metadata']['classes']['order'] = array_values(
				array_filter( $payload['metadata']['classes']['order'], static fn( $id ) => isset( $payload['metadata']['classes']['items'][ $id ] ) )
			);
		}
		return array( $new, $reused );
	}

	protected function collect_class_ids( $data, &$ids ) {
		if ( ! is_array( $data ) ) {
			return;
		}
		if ( 'classes' === ( $data['$$type'] ?? null ) && is_array( $data['value'] ?? null ) ) {
			foreach ( $data['value'] as $id ) {
				if ( is_string( $id ) && 0 === strpos( $id, 'g-' ) ) {
					$ids[ $id ] = true;
				}
			}
			return;
		}
		foreach ( $data as $value ) {
			$this->collect_class_ids( $value, $ids );
		}
	}

	/**
	 * Point component instances (and their overrides' schema source) at this
	 * site's components.
	 *
	 * @param mixed $data Element tree, or overridable props.
	 * @param array $map  The server's component id => this site's.
	 * @return mixed
	 */
	protected function remap_component_ids( $data, $map ) {
		if ( ! is_array( $data ) || ! $map ) {
			return $data;
		}
		if ( isset( $data['component_id']['value'] ) && isset( $map[ (int) $data['component_id']['value'] ] ) ) {
			$data['component_id']['value'] = $map[ (int) $data['component_id']['value'] ];
		}
		if ( isset( $data['schema_source']['type'], $data['schema_source']['id'] ) && 'component' === $data['schema_source']['type'] && isset( $map[ (int) $data['schema_source']['id'] ] ) ) {
			$data['schema_source']['id'] = $map[ (int) $data['schema_source']['id'] ];
		}
		foreach ( $data as $key => $value ) {
			if ( is_array( $value ) ) {
				$data[ $key ] = $this->remap_component_ids( $value, $map );
			}
		}
		return $data;
	}

	/**
	 * Rename the template's global classes before they are merged.
	 *
	 * The panel's BEM rename sends a map of old label to new label. Because the
	 * merge matches on label, a renamed class no longer matches the site's copy
	 * and is created under the new name — which is the point: insert this layout
	 * again as its own block rather than restyling the original.
	 *
	 * @since 1.0.0
	 * @param array $payload Template payload, by reference.
	 * @return void
	 */
	protected function rename_template_classes( &$payload, $map ) {
		if ( empty( $map ) || empty( $payload['metadata']['classes']['items'] ) ) {
			return;
		}

		foreach ( $payload['metadata']['classes']['items'] as $class_id => $item ) {
			$label = isset( $item['label'] ) ? $item['label'] : '';

			if ( '' === $label || ! isset( $map[ $label ] ) ) {
				continue;
			}

			$renamed = sanitize_text_field( $map[ $label ] );

			if ( '' === $renamed ) {
				continue;
			}

			$payload['metadata']['classes']['items'][ $class_id ]['label'] = $renamed;
		}
	}

	/**
	 * Hand the template's styles to Elementor's own importer.
	 *
	 * Runs `elementor/template_library/import/process_content`, the filter chain
	 * behind Elementor's "Choose how to apply styles" dialog. It merges the
	 * incoming global classes and variables with the site's, rewrites the class
	 * and variable ids inside the content to match, and saves what it created.
	 *
	 * Passing content through this is what stops elements referencing classes
	 * this site does not have — the cause of "Some classes are missing".
	 *
	 * @since 1.0.0
	 * @param array $payload Template payload, by reference: content + metadata.
	 * @return bool Whether Elementor handled it; false means fall back.
	 */
	/**
	 * Bring the kit's preview class labels in line with the editor.
	 *
	 * Elementor matches an incoming class to one the site already has **by
	 * label**, read from the kit's preview label meta
	 * (`Template_Library_Global_Classes_Snapshot_Builder::load_current_data`).
	 * That meta only catches up when the editor saves a draft, so a class the
	 * user renamed — `faq-1` to `faq-2`, say — can still be recorded as
	 * `faq-1` there while the editor, the canvas and the frontend all say
	 * `faq-2`.
	 *
	 * The importer then matches the template's own `faq-1` against that stale
	 * entry, decides the site already has this class, and points the new
	 * section at it. The section arrives wearing `faq-2` and shares its styles,
	 * instead of bringing its own `faq-1`.
	 *
	 * So the client sends what the editor actually holds, and it is written
	 * back before the match runs. Only labels that were sent are touched, and
	 * the order is passed through unchanged.
	 *
	 * @since 1.0.0
	 * @return void
	 */
	protected function sync_preview_class_labels() {
		$raw = isset( $_POST['class_labels'] ) ? wp_unslash( $_POST['class_labels'] ) : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- decoded and sanitized below.

		if ( empty( $raw ) ) {
			return;
		}

		$repository_class = '\\Elementor\\Modules\\GlobalClasses\\Global_Classes_Repository';

		if ( ! class_exists( $repository_class ) ) {
			return;
		}

		$labels = json_decode( $raw, true );

		if ( ! is_array( $labels ) || empty( $labels ) ) {
			return;
		}

		$repository = $repository_class::make()->set_preview( true );
		$stored     = $repository->all_labels();
		$changed    = array();

		foreach ( $labels as $class_id => $label ) {
			if ( ! is_string( $class_id ) || ! is_string( $label ) || '' === $label ) {
				continue;
			}

			$class_id = sanitize_text_field( $class_id );
			$label    = sanitize_text_field( $label );

			// Only classes the site knows, and only where the two disagree.
			if ( ! isset( $stored[ $class_id ] ) || $stored[ $class_id ] === $label ) {
				continue;
			}

			$changed[ $class_id ] = $label;
		}

		if ( empty( $changed ) ) {
			return;
		}

		$repository->update_order_and_labels( $repository->get_order(), $changed );
	}

	protected function process_styles_with_elementor( &$payload ) {
		if ( ! has_filter( 'elementor/template_library/import/process_content' ) ) {
			return false;
		}

		$classes   = isset( $payload['metadata']['classes'] ) ? $payload['metadata']['classes'] : null;
		$variables = isset( $payload['metadata']['variables'] ) ? $payload['metadata']['variables'] : null;

		if ( empty( $classes['items'] ) && empty( $variables['data'] ) ) {
			return false;
		}

		/**
		 * How imported styles are reconciled with the site's own.
		 *
		 * "match_site" reuses a class whose label already exists here, which is
		 * Elementor's default. "keep_create" imports the template's classes
		 * under new names, keeping its original design.
		 *
		 * @since 1.0.0
		 * @param string $mode One of match_site, keep_create, keep_flatten.
		 */
		$import_mode = apply_filters( 'kitstarter/import/style_mode', 'match_site' );

		// The match below is made on labels, so make sure they are current.
		$this->sync_preview_class_labels();

		$result = apply_filters(
			'elementor/template_library/import/process_content',
			array( 'content' => $payload['content'] ),
			$import_mode,
			array(
				'global_classes'   => $classes,
				'global_variables' => $variables,
			),
			null
		);

		if ( empty( $result['content'] ) ) {
			return false;
		}

		$payload['content'] = $result['content'];

		/*
		 * Hand what was created back to the editor. Its global classes and
		 * variables panels listen for `elementor/global-styles/imported` and add
		 * these to their stores, which is how Elementor's own template insert
		 * avoids reloading the editor after an import.
		 */
		$payload['metadata']['updated_global_classes']   = isset( $result['updated_global_classes'] ) ? $result['updated_global_classes'] : null;
		$payload['metadata']['updated_global_variables'] = isset( $result['updated_global_variables'] ) ? $result['updated_global_variables'] : null;

		// No reload on this path: the event above brings the editor up to date.
		$payload['metadata']['classes_added'] = false;

		// Elementor has persisted and rewritten these; the client has nothing
		// left to inject.
		$payload['metadata']['classes']   = array();
		$payload['metadata']['variables'] = array();

		return true;
	}

	protected function save_global_variables_to_kit( $server_variables ) {
		$kit = Plugin::$instance->kits_manager->get_active_kit();

		if ( ! $kit ) {
			return;
		}

		$meta_key  = '_elementor_global_variables';
		$kit_data  = $kit->get_json_meta( $meta_key );
		$existing  = isset( $kit_data['data'] ) ? $kit_data['data'] : array();
		$watermark = isset( $kit_data['watermark'] ) ? $kit_data['watermark'] : 0;
		$version   = isset( $kit_data['version'] ) ? $kit_data['version'] : 1;

		// Merge new variables with existing, updating if ID already exists.
		foreach ( $server_variables as $var_id => $variable ) {
			// Skip deleted variables.
			if ( ! empty( $variable['deleted'] ) ) {
				continue;
			}

			// Check for duplicate labels (only for new variables, not updates).
			if ( ! isset( $existing[ $var_id ] ) ) {
				$label_exists = false;
				foreach ( $existing as $existing_id => $existing_var ) {
					if ( $existing_id === $var_id ) {
						continue;
					}
					if ( ! empty( $existing_var['deleted'] ) ) {
						continue;
					}
					if ( isset( $existing_var['label'] ) && strtolower( $existing_var['label'] ) === strtolower( $variable['label'] ) ) {
						$label_exists = true;
						break;
					}
				}

				if ( $label_exists ) {
					continue;
				}
			}

			// Transform value format.
			$value = $variable['value'];
			if ( is_array( $value ) && isset( $value['value'] ) ) {
				$value = $value['value'];
			}

			$existing[ $var_id ] = array(
				'type'  => $variable['type'],
				'label' => $variable['label'],
				'value' => $value,
				'order' => isset( $variable['order'] ) ? $variable['order'] : 1,
			);

			if ( ! empty( $variable['updated_at'] ) ) {
				$existing[ $var_id ]['updated_at'] = $variable['updated_at'];
			}
		}

		// Save back to kit.
		$kit->update_json_meta(
			$meta_key,
			array(
				'data'      => $existing,
				'watermark' => $watermark + 1,
				'version'   => $version,
			)
		);
	}

	/**
	 * Save global classes to the active kit.
	 *
	 * Merges new classes with existing ones in the kit, avoiding duplicates.
	 * Uses Elementor's format: { items: { id: class }, order: [] }.
	 *
	 * @since 1.0.0
	 * @param array $server_classes Classes from the server with items and order.
	 * @return void
	 */
	/**
	 * Save imported global classes, whichever way this Elementor stores them.
	 *
	 * Elementor 4.3 moved global classes out of the kit's
	 * `_elementor_global_classes` meta into one `e_global_class` post per class.
	 * Writing the old key there leaves the imported elements pointing at classes
	 * the editor cannot find, which is what produces "Some classes are missing —
	 * a class was removed from your site".
	 *
	 * @since 1.0.0
	 * @param array $server_classes Classes from the server: { items, order }.
	 * @return bool Whether any class was added to this site.
	 */
	protected function save_global_classes_to_kit( $server_classes ) {
		$new_items = isset( $server_classes['items'] ) ? $server_classes['items'] : array();
		$new_order = isset( $server_classes['order'] ) ? $server_classes['order'] : array_keys( $new_items );

		if ( empty( $new_items ) ) {
			return false;
		}

		if ( class_exists( '\Elementor\Modules\GlobalClasses\Global_Classes_Repository' ) ) {
			return $this->save_global_classes_to_repository( $new_items, $new_order );
		}

		$kit = Plugin::$instance->kits_manager->get_active_kit();

		if ( ! $kit ) {
			return false;
		}

		$meta_key       = '_elementor_global_classes';
		$kit_data       = $kit->get_json_meta( $meta_key );
		$existing_items = isset( $kit_data['items'] ) ? $kit_data['items'] : array();
		$existing_order = isset( $kit_data['order'] ) ? $kit_data['order'] : array();
		$added          = false;

		foreach ( $new_order as $class_id ) {
			if ( ! isset( $new_items[ $class_id ] ) ) {
				continue;
			}

			// A class already on the site keeps its own definition: the element
			// references it by id, so it still resolves, and the site's own
			// styling is not overwritten by the import.
			if ( isset( $existing_items[ $class_id ] ) ) {
				continue;
			}

			$item = $new_items[ $class_id ];

			if ( isset( $item['label'] ) ) {
				$item['label'] = $this->unique_class_label( $item['label'], $existing_items );
			}

			$existing_items[ $class_id ] = $item;
			$existing_order[]            = $class_id;
			$added                       = true;
		}

		if ( ! $added ) {
			return false;
		}

		$kit->update_json_meta(
			$meta_key,
			array(
				'items' => $existing_items,
				'order' => $existing_order,
			)
		);

		return true;
	}

	/**
	 * Save global classes through Elementor 4.3's repository.
	 *
	 * `put()` treats anything absent from the array as deleted, so the site's
	 * existing classes are read first and passed back with the new ones.
	 *
	 * @since 1.0.0
	 * @param array $new_items Classes from the server, keyed by class id.
	 * @param array $new_order The order they were exported in.
	 * @return bool Whether any class was added.
	 */
	protected function save_global_classes_to_repository( $new_items, $new_order ) {
		$repository = \Elementor\Modules\GlobalClasses\Global_Classes_Repository::make();
		$existing   = $repository->all();

		$items = $existing->get_items()->all();
		$order = $existing->get_order()->all();

		$added = false;

		foreach ( $new_order as $class_id ) {
			if ( ! isset( $new_items[ $class_id ] ) || isset( $items[ $class_id ] ) ) {
				continue;
			}

			$item = $new_items[ $class_id ];

			if ( isset( $item['label'] ) ) {
				$item['label'] = $this->unique_class_label( $item['label'], $items );
			}

			$items[ $class_id ] = $item;
			$order[]            = $class_id;
			$added              = true;
		}

		if ( ! $added ) {
			return false;
		}

		$repository->put( $items, $order );

		return true;
	}

	/**
	 * A class label that no existing class is already using.
	 *
	 * An imported class is never skipped over a name clash — skipping leaves the
	 * element referencing a class that was never saved. It is suffixed instead.
	 *
	 * @since 1.0.0
	 * @param string $label Wanted label.
	 * @param array  $existing_items Classes already on the site, keyed by id.
	 * @return string
	 */
	protected function unique_class_label( $label, $existing_items ) {
		$taken = array();

		foreach ( $existing_items as $item ) {
			if ( isset( $item['label'] ) ) {
				$taken[] = strtolower( $item['label'] );
			}
		}

		if ( ! in_array( strtolower( $label ), $taken, true ) ) {
			return $label;
		}

		$suffix = 2;
		while ( in_array( strtolower( $label . '-' . $suffix ), $taken, true ) ) {
			$suffix++;
		}

		return $label . '-' . $suffix;
	}

	/**
	 * Transform global variables from server format to localStorage format.
	 *
	 * Server format: { "e-gv-xxx": { type, label, value: { $$type, value }, order, ... } }
	 * localStorage format: { "e-gv-xxx": { type, label, value: "#color", order, ... } }
	 *
	 * @since 1.0.0
	 * @param array $server_variables Variables in server format.
	 * @return array Variables in localStorage format.
	 */
	protected function transform_global_variables( $server_variables ) {
		$result = array();

		foreach ( $server_variables as $id => $variable ) {
			// Skip deleted variables.
			if ( ! empty( $variable['deleted'] ) ) {
				continue;
			}

			// Extract value - server sends { $$type, value } but localStorage expects just the value string.
			$value = $variable['value'];
			if ( is_array( $value ) && isset( $value['value'] ) ) {
				$value = $value['value'];
			}

			$result[ $id ] = array(
				'type'  => $variable['type'],
				'label' => $variable['label'],
				'value' => $value,
				'order' => isset( $variable['order'] ) ? $variable['order'] : null,
			);

			if ( ! empty( $variable['updated_at'] ) ) {
				$result[ $id ]['updated_at'] = $variable['updated_at'];
			}
		}

		return $result;
	}

	/**
	 * Transform global classes from server format to localStorage format.
	 *
	 * Server format: { items: { "g-xxx": { id, type, label, variants } }, order: [] }
	 * localStorage format: [ { id, type, label, variants }, ... ]
	 *
	 * @since 1.0.0
	 * @param array $server_classes Classes in server format.
	 * @return array Classes in localStorage format (array of class objects).
	 */
	protected function transform_global_classes( $server_classes ) {
		$result = array();
		$items  = isset( $server_classes['items'] ) ? $server_classes['items'] : array();
		$order  = isset( $server_classes['order'] ) ? $server_classes['order'] : array();

		// Return classes in the order specified, as an array.
		foreach ( $order as $id ) {
			if ( isset( $items[ $id ] ) ) {
				$result[] = $items[ $id ];
			}
		}

		return $result;
	}

	/**
	 * Process export/import content.
	 *
	 * @since 1.0.0
	 * @access public
	 *
	 * @param array  $content Any type of Elementor data.
	 * @param string $method  Method to call.
	 *
	 * @return mixed Iterated data.
	 */
	public function process_export_import_content( $content, $method ) {
		return Plugin::$instance->db->iterate_data(
			$content,
			function ( $element_data ) use ( $method ) {
				$element = Plugin::$instance->elements_manager->create_element_instance(
					$element_data
				);

				// If the widget/element doesn't exist, like a plugin that creates a widget but deactivated.
				if ( ! $element ) {
					return null;
				}

				return $this->process_element_export_import_content( $element, $method );
			}
		);
	}

	/**
	 * Replace elements IDs.
	 *
	 * For any given Elementor content/data, replace the IDs with new randomly
	 * generated IDs.
	 *
	 * @since 1.0.0
	 * @access protected
	 *
	 * @param array $content Any type of Elementor data.
	 *
	 * @return mixed Iterated data.
	 */
	protected function replace_elements_ids( $content ) {
		return Plugin::$instance->db->iterate_data(
			$content,
			function ( $element ) {
				$element['id'] = Utils::generate_random_string();

				return $element;
			}
		);
	}

	/**
	 * Process single element content for export/import.
	 *
	 * Process any given element and prepare the element data for export/import.
	 *
	 * @since 1.5.0
	 * @access protected
	 *
	 * @param Controls_Stack $element Element instance.
	 * @param string         $method  Method to call.
	 *
	 * @return array Processed element data.
	 */
	protected function process_element_export_import_content( Controls_Stack $element, $method ) {
		$element_data = $element->get_data();

		if ( method_exists( $element, $method ) ) {
			// TODO: Use the internal element data without parameters.
			$element_data = $element->{$method}( $element_data );
		}

		foreach ( $element->get_controls() as $control ) {
			$control_class = Plugin::$instance->controls_manager->get_control(
				$control['type']
			);

			// If the control doesn't exist, like a plugin that creates the control but deactivated.
			if ( ! $control_class ) {
				return $element_data;
			}

			if ( method_exists( $control_class, $method ) ) {
				$element_data['settings'][ $control['name'] ] = $control_class->{$method}(
					$element->get_settings( $control['name'] ),
					$control
				);
			}

			// On Export, check if the control has an argument 'export' => false.
			if (
				'on_export' === $method &&
				isset( $control['export'] ) &&
				false === $control['export']
			) {
				unset( $element_data['settings'][ $control['name'] ] );
			}
		}

		return $element_data;
	}
}
