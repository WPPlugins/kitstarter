<?php
/**
 * Paste from kitstarter.io with the template's classes and variables.
 *
 * Kitstarter's Copy for Elementor V4 puts a portable section on the clipboard (its global classes
 * folded into each element's own style, variables as var(--name)), because Elementor's paste from
 * another site brings only the elements. Each section also carries {kitstarter: {id, library}}. With
 * this plugin in the editor, public/js/paste.js sees that mark when Elementor asks import_from_json,
 * fetches the template itself through kitstarter_paste_source (as the panel's import does, with the
 * site's licence), runs Elementor's own process_global_styles (the "apply styles" step of a template
 * import) and pastes the template with its classes. Anything that fails pastes the portable copy.
 * Without this plugin Elementor drops the mark and pastes the portable copy.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Paste
 */
class Paste {

	public function __construct() {
		add_action( 'elementor/ajax/register_actions', array( $this, 'register' ) );
		add_action( 'elementor/editor/after_enqueue_scripts', array( $this, 'script' ) );
	}

	public function register( $ajax ) {
		$ajax->register_ajax_action( 'kitstarter_paste_source', array( $this, 'source' ) );
	}

	public function script() {
		$file = 'public/js/paste.js';
		wp_enqueue_script( 'kitstarter-paste', KITSTARTER_URL . $file, array( 'elementor-editor' ), KITSTARTER_VERSION . '.' . filemtime( KITSTARTER_PATH . $file ), true );
	}

	/**
	 * The template a pasted section came from: its elements (images copied into this site's media) and
	 * the global classes and variables they use, as Elementor's process_global_styles takes them.
	 *
	 * @param array $data { id, library }.
	 * @return array
	 * @throws \Exception When the template can't be had (Elementor's ajax answers with the message).
	 */
	public function source( $data ) {
		if ( ! current_user_can( 'edit_posts' ) ) {
			throw new \Exception( 'Access denied.' );
		}
		$id      = absint( $data['id'] ?? 0 );
		$library = in_array( $data['library'] ?? '', array( 'v3', 'v4' ), true ) ? $data['library'] : 'v4';
		$fetched = kitstarter_fetch_template( 'blocks', $id, $library );
		if ( is_wp_error( $fetched ) ) {
			throw new \Exception( esc_html( $fetched->get_error_message() ) );
		}
		$content = $fetched['data']['content'] ?? null;
		if ( ! is_array( $content ) || ! $content ) {
			throw new \Exception( 'The template has no content.' );
		}
		$meta     = $fetched['data']['metadata'] ?? array();
		$importer = new class() {
			use Traits\Elementor;

			/** The library's images, copied into this site's media as the panel's import does. */
			public function images( $content ) {
				$trust = static function ( $external, $host ) {
					foreach ( array( 'v3', 'v4' ) as $library ) {
						if ( strtolower( (string) wp_parse_url( kitstarter_content_url( $library ), PHP_URL_HOST ) ) === strtolower( (string) $host ) ) {
							return true;
						}
					}
					return $external;
				};
				add_filter( 'http_request_host_is_external', $trust, 10, 2 );
				$content = $this->import_atomic_images( $content );
				remove_filter( 'http_request_host_is_external', $trust, 10 );
				return $content;
			}
		};
		return array(
			'content'          => $importer->images( $content ),
			'global_classes'   => $meta['classes'] ?? null,
			'global_variables' => $meta['variables'] ?? null,
		);
	}
}
