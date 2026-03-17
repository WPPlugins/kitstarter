<?php
/**
 * Helper Functions
 *
 * @package Kitstarter
 * @since   1.0.0
 */

if ( ! function_exists( 'kitstarter_has_pro' ) ) {
    /**
     * Check whether the plugin is pro or not
     *
     * @return bool
     */
    function kitstarter_has_pro() {
        return defined( 'KITSTARTER_PRO_VERSION' );
    }
}

if ( ! function_exists( 'kitstarter_is_v4_compatible' ) ) {
	/**
	 * Check if Elementor V4 features (variables + classes) are active.
	 *
	 * @since 2.2.0
	 * @return bool
	 */
	function kitstarter_is_v4_compatible() {
		if ( ! class_exists( '\Elementor\Plugin' ) ) {
			return false;
		}

		$experiments = \Elementor\Plugin::$instance->experiments;

		return $experiments->is_feature_active( 'e_variables' ) && $experiments->is_feature_active( 'e_classes' );
	}
}

if ( ! function_exists( 'kitstarter_render_settings_page' ) ) {
	/**
	 * Render the Kitstarter settings page.
	 *
	 * @since 2.2.0
	 * @return void
	 */
	function kitstarter_render_settings_page() {
		$editor_version = get_option( 'kitstarter_editor_version', 'v3' );
		?>
		<div class="wrap">
			<h1><?php esc_html_e( 'Kitstarter Settings', 'kitstarter' ); ?></h1>
			<form id="kitstarter-settings-form" method="post">
				<?php wp_nonce_field( 'kitstarter_settings', 'kitstarter_settings_nonce' ); ?>
				<table class="form-table" role="presentation">
					<tbody>
						<tr>
							<th scope="row">
								<label for="kitstarter_editor_version"><?php esc_html_e( 'Editor Version', 'kitstarter' ); ?></label>
							</th>
							<td>
								<select name="kitstarter_editor_version" id="kitstarter_editor_version">
									<option value="v3" <?php selected( $editor_version, 'v3' ); ?>><?php esc_html_e( 'Standard (Elementor 3.x)', 'kitstarter' ); ?></option>
									<option value="v4" <?php selected( $editor_version, 'v4' ); ?>><?php esc_html_e( 'V4 (Elementor 4.x)', 'kitstarter' ); ?></option>
								</select>
								<p class="description"><?php esc_html_e( 'Select which component library version to use. V4 includes support for global variables and classes.', 'kitstarter' ); ?></p>
							</td>
						</tr>
					</tbody>
				</table>
				<?php submit_button( __( 'Save Settings', 'kitstarter' ) ); ?>
			</form>
			<div id="kitstarter-settings-message" style="display: none;"></div>
		</div>
		<?php
	}
}
