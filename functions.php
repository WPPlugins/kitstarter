<?php
/**
 * Hekper Functions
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
