<?php
/**
 * Builder class for Kitstarter
 *
 * Responsible for injecting the component library UI into Elementor editor.
 *
 * @package Kitstarter
 * @since   1.0.0
 */

namespace Kitstarter;

use Kitstarter\Traits\Elementor;

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Builder
 *
 * Handles the Elementor editor integration.
 *
 * @since 1.0.0
 */
class Builder {

	use Elementor;

	/**
	 * Generate app wrapper div.
	 *
	 * Outputs the container element for the React application.
	 *
	 * @since 1.0.0
	 * @return void
	 */
	public function wrapper() {
		echo '<div id="kitstarter-builder"></div>';
	}

	/**
	 * Enqueue preview scripts and styles.
	 *
	 * Loads the CSS for the Elementor preview iframe.
	 *
	 * @since 1.0.0
	 * @return void
	 */
	public function enqueue_preview_scripts() {
		$script_data = require KITSTARTER_PATH . 'build/builder.asset.php';
		wp_enqueue_style(
			'kitstarter-builder',
			KITSTARTER_URL . 'public/css/builder.css',
			array(),
			// Its change time too, so a changed button doesn't wait on the browser's copy.
			$this->asset_version( 'public/css/builder.css', $script_data['version'] )
		);
	}

	/**
	 * Enqueue editor scripts.
	 *
	 * Loads the JavaScript for the Elementor editor.
	 *
	 * @since 1.0.0
	 * @return void
	 */
	public function enqueue_editor_scripts() {
		$script_data = require KITSTARTER_PATH . 'build/builder.asset.php';
		wp_enqueue_script(
			'kitstarter-builder',
			KITSTARTER_URL . 'build/builder.js',
			$script_data['dependencies'],
			$this->asset_version( 'build/builder.js', $script_data['version'] ),
			true
		);
		wp_localize_script( 'kitstarter-builder', 'kitstarter', apply_filters( 'kitstarter/data/scripts', $this->get_localize_data() ) );
		wp_enqueue_style(
			'kitstarter-builder',
			KITSTARTER_URL . 'build/style.css',
			array(),
			$this->asset_version( 'build/style.css', $script_data['version'] )
		);
	}

	/**
	 * The plugin version plus when the file was last built.
	 *
	 * The version alone stays the same from build to build, so a browser kept
	 * running its cached copy of an older builder.js after an update — fixes
	 * looked like they hadn't worked. The file's modified time changes with
	 * every build, so the URL does too.
	 *
	 * @param string $relative_path Path from the plugin root.
	 * @param string $version       The plugin version.
	 * @return string
	 */
	private function asset_version( $relative_path, $version ) {
		$mtime = @filemtime( KITSTARTER_PATH . $relative_path );
		return $mtime ? $version . '.' . $mtime : $version;
	}

	/**
	 * Check if Elementor V4 features are active
	 *
	 * @return bool
	 */
	public function is_v4_compatible() {
		return kitstarter_is_v4_compatible();
	}

	/**
	 * Get localize data
     *
	 * @return array
	 */
	public static function get_localize_data() {
		return [
			'version'       => KITSTARTER_VERSION,
			'apiUrl'        => trailingslashit( kitstarter_content_url() ) . 'wp-json/kitstarter/v2',
			/*
			 * Both libraries, so the panel's Settings switch can change which
			 * one it reads without a round trip or a page reload.
			 */
			'apiUrls'       => array(
				'v3' => trailingslashit( kitstarter_content_url( 'v3' ) ) . 'wp-json/kitstarter/v2',
				'v4' => trailingslashit( kitstarter_content_url( 'v4' ) ) . 'wp-json/kitstarter/v2',
			),
			// Whether this site's Elementor can place v4 templates at all.
			'v4Compatible'  => kitstarter_is_v4_compatible(),
			// Ecommerce templates are unusable without Woo, so the panel drops
			// that choice entirely rather than offering a dead one.
			'hasWoocommerce' => class_exists( 'WooCommerce' ),
			/*
			 * The panel's library switch writes the site setting back, so the
			 * admin page and the editor never disagree. Only for someone who
			 * may change site options — anyone else gets a local preference.
			 */
			'canSaveSettings' => current_user_can( 'manage_options' ),
			'settingsNonce'   => wp_create_nonce( 'kitstarter_settings' ),
			'authToken'     => base64_encode( home_url() ), // phpcs:ignore WordPress.PHP.DiscouragedPHPFunctions.obfuscation_base64_encode
			'savedElements' => get_option( 'kitstarter_saved_elements', [] ),
			'ajaxUrl'       => admin_url( 'admin-ajax.php' ),
			'ajaxNonce'     => wp_create_nonce( 'kitstarter' ),
			// Elementor's own REST routes, for Kitstarter Design on the site (class-site-design.php).
			'restUrl'       => esc_url_raw( rest_url() ),
			'restNonce'     => wp_create_nonce( 'wp_rest' ),
			'tagStyles'     => class_exists( '\\Elementor\\Modules\\DefaultStyles\\Default_Styles_REST_API' ),
			// The Kitstarter Framework's button settings, as saved on this site.
			'buttons'       => class_exists( '\\Kitstarter\\Buttons' ) ? \Kitstarter\Buttons::settings() : null,
			'typography'    => class_exists( '\\Kitstarter\\Typography' ) ? \Kitstarter\Typography::editor_data() : null,
			'spacing'       => class_exists( '\\Kitstarter\\Spacing' ) ? \Kitstarter\Spacing::editor_data() : null,
			'layout'        => class_exists( '\\Kitstarter\\Layout' ) ? \Kitstarter\Layout::editor_data() : null,
			'forms'         => class_exists( '\\Kitstarter\\Forms' ) ? \Kitstarter\Forms::editor_data() : null,
			'radius'        => class_exists( '\\Kitstarter\\Radius' ) ? \Kitstarter\Radius::editor_data() : null,
			'grid'          => class_exists( '\\Kitstarter\\Grid' ) ? \Kitstarter\Grid::editor_data() : null,
			'classes'       => class_exists( '\\Kitstarter\\Utility_Classes' ) ? \Kitstarter\Utility_Classes::editor_data() : null,
			'framework'     => class_exists( '\\Kitstarter\\Framework' ) ? \Kitstarter\Framework::editor_data() : null,
			'designMd'      => class_exists( '\\Kitstarter\\Design_Md' ) ? \Kitstarter\Design_Md::editor_data() : null,
			'designSystems' => class_exists( '\\Kitstarter\\Design_Systems' ) ? \Kitstarter\Design_Systems::editor_data() : null,
			'editorVersion' => kitstarter_editor_version(),
			/*
			 * Cards show the section filling the box, scrolled on hover. Define
			 * KITSTARTER_FULL_THUMBS as false (wp-config.php) for the framed
			 * thumbnails as before.
			 */
			'fullThumbs'    => ! defined( 'KITSTARTER_FULL_THUMBS' ) || (bool) KITSTARTER_FULL_THUMBS,
		];
	}

	/**
	 * Save element
     *
	 * @return void
	 */
	public function save_template() {
		// Check nonce.
		$nonce = isset( $_POST['_nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['_nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter' ) ) {
			wp_send_json_error();
		}

		// The saved list is a site option, so it takes someone who edits content.
		if ( ! current_user_can( 'edit_posts' ) ) {
			wp_send_json_error( esc_html__( 'Permission denied', 'kitstarter' ) );
		}

		// Check if template_id is set.
		if ( ! isset( $_POST['template_id'] ) || ! is_string( $_POST['template_id'] ) ) {
			wp_send_json_error( 'Invalid component ID' );
		}

		// Elements is array of element_ids.
		$elements    = get_option( 'kitstarter_saved_elements', [] );
		$template_id = sanitize_text_field( wp_unslash( $_POST['template_id'] ) );

		// Add or remove element_id from elements.
		if ( in_array( $template_id, $elements, true ) ) {
			$elements = array_diff( $elements, [ $template_id ] );
			$elements = array_values( $elements );
		} else {
			$elements[] = $template_id;
		}

		update_option( 'kitstarter_saved_elements', $elements );

		wp_send_json_success( $elements );
	}

	/**
	 * Constructor.
	 *
	 * Registers hooks for Elementor integration.
	 *
	 * @since 1.0.0
	 */
	public function __construct() {
		add_action( 'elementor/editor/footer', array( $this, 'wrapper' ) );
		add_action( 'elementor/editor/after_enqueue_scripts', array( $this, 'enqueue_editor_scripts' ) );
		add_action( 'elementor/preview/enqueue_scripts', array( $this, 'enqueue_preview_scripts' ) );
		add_action( 'wp_ajax_kitstarter_get_template_data', array( $this, 'get_template_data' ) );
		add_action( 'wp_ajax_kitstarter_get_template_classes', array( $this, 'get_template_classes' ) );
		add_action( 'wp_ajax_kitstarter_save_template', array( $this, 'save_template' ) );
	}
}
