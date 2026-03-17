<?php
/**
 * Main Kitstarter class
 *
 * @package Kitstarter
 * @since   1.0.0
 */

// Prevent direct access.
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Kitstarter
 *
 * Main plugin class (placeholder for future functionality).
 *
 * @since 1.0.0
 */
class Kitstarter {

	/**
	 * Check if Elementor V4 features are active
	 *
	 * @return bool
	 */
	public function is_v4_compatible() {
		return kitstarter_is_v4_compatible();
	}

	/**
	 * Add menu to wp admin
	 *
	 * @return void
	 */
	public function admin_menu() {
		if ( ! $this->is_v4_compatible() ) {
			return;
		}

		// Create settings menu page.
		// If pro plugin is active, it will restructure this at a later priority.
		add_menu_page(
			__( 'Kitstarter Settings', 'kitstarter' ),
			'Kitstarter',
			'manage_options',
			'kitstarter-settings',
			'kitstarter_render_settings_page',
			KITSTARTER_URL . 'public/images/kitstarter-logo.svg',
			51
		);
	}

	/**
	 * Render settings page
	 *
	 * @return void
	 */
	public function render_settings_page() {
		kitstarter_render_settings_page();
	}

	/**
	 * Handle AJAX save settings
	 *
	 * @return void
	 */
	public function ajax_save_settings() {
		// Verify nonce.
		$nonce = isset( $_POST['nonce'] ) ? sanitize_text_field( wp_unslash( $_POST['nonce'] ) ) : '';
		if ( empty( $nonce ) || ! wp_verify_nonce( $nonce, 'kitstarter_settings' ) ) {
			wp_send_json_error( array( 'message' => __( 'Security check failed.', 'kitstarter' ) ) );
		}

		// Check capabilities.
		if ( ! current_user_can( 'manage_options' ) ) {
			wp_send_json_error( array( 'message' => __( 'You do not have permission to do this.', 'kitstarter' ) ) );
		}

		// Get and validate editor version.
		$editor_version = isset( $_POST['editor_version'] ) ? sanitize_text_field( wp_unslash( $_POST['editor_version'] ) ) : 'v3';
		if ( ! in_array( $editor_version, array( 'v3', 'v4' ), true ) ) {
			$editor_version = 'v3';
		}

		// Save option.
		update_option( 'kitstarter_editor_version', $editor_version );

		wp_send_json_success( array( 'message' => __( 'Settings saved successfully.', 'kitstarter' ) ) );
	}

	/**
	 * Additional admin menu setup
	 *
	 * @return void
	 */
	public function admin_menu_addition() {
		// Add script to make external links open in new tab.
	}

	/**
	 * Enqueue admin scripts
	 *
	 * @param string $hook The current admin page hook suffix.
	 * @return void
	 */
	public function enqueue_admin_scripts( $hook ) {
		wp_enqueue_style( 'kitstarter-admin', KITSTARTER_URL . 'public/css/admin.css', array(), KITSTARTER_VERSION );

		// Enqueue settings page script.
		// Handle both standalone (toplevel_page_kitstarter-settings) and hidden (admin_page_kitstarter-settings) hooks.
		if ( 'toplevel_page_kitstarter-settings' === $hook || 'admin_page_kitstarter-settings' === $hook ) {
			wp_enqueue_script( 'kitstarter-settings', KITSTARTER_URL . 'public/js/settings.js', array( 'jquery' ), KITSTARTER_VERSION, true );
			wp_localize_script(
				'kitstarter-settings',
				'kitstarter_settings',
				array(
					'ajax_url' => admin_url( 'admin-ajax.php' ),
					'nonce'    => wp_create_nonce( 'kitstarter_settings' ),
				)
			);
		}

		// Add script to make external links open in new tab.
		wp_add_inline_script(
            'jquery',
            "
			jQuery(document).ready(function($) {
				$('#adminmenu a[href=\"http://kitstarter.io/\"]').attr('target', '_blank');
			});
		"
        );
	}

	/**
	 * Add action links to the plugin page.
	 *
	 * @param array $links Plugin action links.
	 * @return array Modified plugin action links.
	 */
	public function add_action_links( $links ) {
		if ( ! kitstarter_has_pro() ) {
			$links[] =
			'<a href="https://kitstarter.io/pricing/" target="_blank" style="font-weight: 700; color: #268D61;">Get Kitstarter Pro</a>';
			$links[] =
			'<a href="https://kitstarter.io/contact/" target="_blank" style="font-weight: 700; color: #268D61;">Get Help</a>';
		}

		return $links;
	}

	/**
	 * Constructor.
	 *
	 * @since 1.0.0
	 */
	public function __construct() {
		add_filter( 'plugin_action_links_' . KITSTARTER_BASENAME, array( $this, 'add_action_links' ) );
		add_action( 'admin_menu', array( $this, 'admin_menu' ), 5 );
		add_action( 'admin_menu', array( $this, 'admin_menu_addition' ), 100 );
		add_action( 'admin_enqueue_scripts', array( $this, 'enqueue_admin_scripts' ) );
		add_action( 'wp_ajax_kitstarter_save_settings', array( $this, 'ajax_save_settings' ) );
	}
}
