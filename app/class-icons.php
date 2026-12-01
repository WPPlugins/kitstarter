<?php
/**
 * Icon library.
 *
 * Icons are browsed from Iconify in the editor panel. Inserting one saves the
 * SVG to the Media Library so Elementor's Icon widget can reference it like any
 * other custom icon.
 *
 * @package Kitstarter
 * @since   2.2.0
 */

namespace Kitstarter;

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Icons
 *
 * @since 2.2.0
 */
class Icons {

	/**
	 * Meta key marking an attachment as an imported icon, so the same icon is
	 * reused instead of piling up duplicates in the Media Library.
	 */
	const ICON_META_KEY = '_kitstarter_icon';

	/**
	 * Elements an icon may contain: shapes, grouping, paint servers and
	 * clipping — what Iconify's sets are drawn with. Nothing that can run
	 * script, load a resource or embed another document.
	 */
	const SVG_ELEMENTS = array(
		'svg', 'g', 'path', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'rect',
		'defs', 'clippath', 'mask', 'lineargradient', 'radialgradient', 'stop', 'pattern',
		'symbol', 'title', 'desc',
	);

	/** Attributes an icon may carry. No event handlers, no links, no style. */
	const SVG_ATTRIBUTES = array(
		'xmlns', 'viewbox', 'width', 'height', 'x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r',
		'rx', 'ry', 'd', 'points', 'transform', 'fill', 'fill-rule', 'fill-opacity', 'stroke',
		'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-miterlimit',
		'stroke-dasharray', 'stroke-dashoffset', 'stroke-opacity', 'opacity', 'clip-path',
		'clip-rule', 'mask', 'id', 'class', 'offset', 'stop-color', 'stop-opacity',
		'gradientunits', 'gradienttransform', 'patternunits', 'patterntransform',
		'preserveaspectratio', 'vector-effect', 'version', 'maskunits', 'clippathunits',
		'fx', 'fy', 'shape-rendering',
	);

	/**
	 * Strip anything executable out of an SVG.
	 *
	 * The markup comes from Iconify by way of the browser, so it is treated as
	 * untrusted — and the file is served from the site's own domain, where a
	 * script in it would run as whoever opens it. So it is parsed as XML and
	 * rebuilt from an allowlist of elements and attributes, rather than
	 * filtered with patterns: a pattern list misses what nobody thought of
	 * (`<svg/onload=…>` walked straight past the old one). A document that
	 * doesn't parse, declares a DOCTYPE or entities, or isn't an <svg> is
	 * refused outright.
	 *
	 * @since 2.2.0
	 * @param string $svg Raw SVG markup.
	 * @return string|false Sanitized markup, or false if it is not a safe SVG.
	 */
	public static function sanitize_svg( $svg ) {
		$svg = trim( (string) $svg );

		if ( '' === $svg || false === stripos( $svg, '<svg' ) || preg_match( '/<!(DOCTYPE|ENTITY)/i', $svg ) ) {
			return false;
		}

		if ( ! class_exists( '\\DOMDocument' ) ) {
			return false;
		}

		$dom      = new \DOMDocument();
		$previous = libxml_use_internal_errors( true );
		$loaded   = $dom->loadXML( $svg, LIBXML_NONET );
		libxml_clear_errors();
		libxml_use_internal_errors( $previous );

		$root = $dom->documentElement;

		if ( ! $loaded || ! $root || 'svg' !== strtolower( $root->localName ) ) {
			return false;
		}

		self::clean_svg_node( $root );

		$clean = $dom->saveXML( $root );

		return $clean ? $clean : false;
	}

	/**
	 * Keep an element's allowed attributes and children; drop the rest.
	 *
	 * @param \DOMElement $element The element to clean, in place.
	 * @return void
	 */
	protected static function clean_svg_node( $element ) {
		// Attributes: allowlisted names only, and a url() only to this document.
		foreach ( iterator_to_array( $element->attributes ) as $attribute ) {
			$name  = strtolower( $attribute->nodeName );
			$value = (string) $attribute->nodeValue;

			$allowed = in_array( $name, self::SVG_ATTRIBUTES, true ) || 'xmlns:xlink' === $name;

			if ( $allowed && false !== stripos( $value, 'url(' ) && ! preg_match( '/^\s*url\(\s*[\'"]?#[\w.-]+[\'"]?\s*\)\s*$/i', $value ) ) {
				$allowed = false;
			}

			if ( $allowed && preg_match( '/(javascript|vbscript|data)\s*:/i', $value ) ) {
				$allowed = false;
			}

			if ( ! $allowed ) {
				$element->removeAttributeNode( $attribute );
			}
		}

		// Children: allowlisted elements (cleaned in turn) and plain text only.
		foreach ( iterator_to_array( $element->childNodes ) as $child ) {
			if ( XML_ELEMENT_NODE === $child->nodeType && in_array( strtolower( $child->localName ), self::SVG_ELEMENTS, true ) ) {
				self::clean_svg_node( $child );
				continue;
			}

			if ( XML_TEXT_NODE === $child->nodeType ) {
				continue;
			}

			// Scripts, foreignObject, use, animate, style, comments, CDATA,
			// processing instructions — anything not on the list.
			$element->removeChild( $child );
		}
	}

	/**
	 * Find an icon already in the Media Library.
	 *
	 * @since 2.2.0
	 * @param string $icon_key Iconify identifier, e.g. "lucide:heart".
	 * @return array|null Attachment id and url, or null when not imported yet.
	 */
	protected function find_existing( $icon_key ) {
		$existing = get_posts(
			array(
				'post_type'      => 'attachment',
				'post_status'    => 'inherit',
				'posts_per_page' => 1,
				'fields'         => 'ids',
				'meta_key'       => self::ICON_META_KEY, // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_key
				'meta_value'     => $icon_key,           // phpcs:ignore WordPress.DB.SlowDBQuery.slow_db_query_meta_value
			)
		);

		if ( empty( $existing ) ) {
			return null;
		}

		$id  = (int) $existing[0];
		$url = wp_get_attachment_url( $id );

		if ( ! $url ) {
			return null;
		}

		return array(
			'id'  => $id,
			'url' => $url,
		);
	}

	/**
	 * Save an icon SVG to the Media Library and return its attachment.
	 *
	 * @since 2.2.0
	 * @return void
	 */
	public function upload_icon() {
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';

		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error( esc_html__( 'Invalid nonce', 'kitstarter' ) );
		}

		if ( ! current_user_can( 'upload_files' ) ) {
			wp_send_json_error( esc_html__( 'Permission denied', 'kitstarter' ) );
		}

		$icon_key = isset( $_POST['icon'] ) ? sanitize_text_field( wp_unslash( $_POST['icon'] ) ) : '';
		$svg      = isset( $_POST['svg'] ) ? wp_unslash( $_POST['svg'] ) : ''; // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- sanitize_svg() handles this.

		if ( empty( $icon_key ) || empty( $svg ) ) {
			wp_send_json_error( esc_html__( 'Invalid request', 'kitstarter' ) );
		}

		// Reuse the attachment if this icon was imported before.
		$existing = $this->find_existing( $icon_key );
		if ( $existing ) {
			wp_send_json_success( $existing );
		}

		$svg = self::sanitize_svg( $svg );

		if ( false === $svg ) {
			wp_send_json_error( esc_html__( 'Invalid SVG', 'kitstarter' ) );
		}

		$filename = 'kitstarter-' . sanitize_file_name( str_replace( ':', '-', $icon_key ) ) . '.svg';

		/*
		 * WordPress rejects SVG uploads out of the box, so wp_upload_bits() would
		 * fail with "not allowed to upload this file type". The type is allowed
		 * only for the duration of this write — the markup is not a user upload
		 * but Iconify output that sanitize_svg() has already been through, and
		 * the site's own upload rules are left untouched afterwards.
		 */
		$allow_svg = static function ( $mimes ) {
			$mimes['svg'] = 'image/svg+xml';
			return $mimes;
		};

		add_filter( 'upload_mimes', $allow_svg, 999 );
		$upload = wp_upload_bits( $filename, null, $svg );
		remove_filter( 'upload_mimes', $allow_svg, 999 );

		if ( ! empty( $upload['error'] ) ) {
			wp_send_json_error( esc_html( $upload['error'] ) );
		}

		$attachment_id = wp_insert_attachment(
			array(
				'post_mime_type' => 'image/svg+xml',
				'post_title'     => sanitize_text_field( $icon_key ),
				'post_content'   => '',
				'post_status'    => 'inherit',
			),
			$upload['file']
		);

		if ( is_wp_error( $attachment_id ) || ! $attachment_id ) {
			wp_send_json_error( esc_html__( 'Failed to save icon', 'kitstarter' ) );
		}

		require_once ABSPATH . 'wp-admin/includes/image.php';
		wp_update_attachment_metadata( $attachment_id, wp_generate_attachment_metadata( $attachment_id, $upload['file'] ) );
		update_post_meta( $attachment_id, self::ICON_META_KEY, $icon_key );

		wp_send_json_success(
			array(
				'id'  => $attachment_id,
				'url' => $upload['url'],
			)
		);
	}

	/**
	 * Constructor.
	 *
	 * @since 2.2.0
	 */
	public function __construct() {
		add_action( 'wp_ajax_kitstarter_upload_icon', array( $this, 'upload_icon' ) );
	}
}
