<?php
/**
 * kitstarter/insert-template, in the site's own MCP.
 *
 * An AI app finds a template with the Kitstarter MCP (kitstarter.io) and inserts it through the MCP the
 * site already has: Elementor's MCP server (its tool list takes ours through elementor/mcp/server/tools)
 * and WordPress's shared MCP server (mcp.public). Kitstarter has no MCP server of its own, so there's
 * nothing more to connect. The site fetches the template itself and inserts it as the Kitstarter panel
 * does (Mcp_Pages::insert): the agent only sends the ids.
 *
 * Built on WordPress's Abilities API and the official MCP adapter, which Elementor ships.
 *
 * @package Kitstarter
 */

namespace Kitstarter;

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Class Mcp
 */
class Mcp {

	const ABILITY = 'kitstarter/insert-template';
	/** The library list is read once in this long. */
	const CACHE = 10 * MINUTE_IN_SECONDS;
	/** What an agent asks for, as the content server names it. */
	const KINDS = array(
		'section' => 'blocks',
		'page'    => 'pages',
		'popup'   => 'popups',
	);

	public function __construct() {
		if ( ! function_exists( 'wp_register_ability' ) ) {
			return;
		}
		add_action( 'wp_abilities_api_categories_init', array( $this, 'category' ) );
		add_action( 'wp_abilities_api_init', array( $this, 'register' ) );
		add_filter( 'elementor/mcp/server/tools', array( $this, 'elementor_tools' ) );
	}

	public function category() {
		wp_register_ability_category(
			'kitstarter',
			array(
				'label'       => __( 'Kitstarter', 'kitstarter' ),
				'description' => __( 'Kitstarter templates for Elementor.', 'kitstarter' ),
			)
		);
	}

	public function register() {
		wp_register_ability(
			self::ABILITY,
			array(
				'label'               => __( 'Insert a template', 'kitstarter' ),
				'description'         => 'Insert a Kitstarter template (a section, a page\'s sections, a popup) into a page on this site, the way the Kitstarter panel does: '
					. 'its global classes, variables, components and images come with it, and classes the site already has are reused. '
					. 'Take id, kind and library from the Kitstarter MCP\'s get_item (insertWithPlugin). '
					. 'WHERE: always a page the user named or picked (post_id; Elementor\'s MCP lists the pages). If the user did not say which page, ask them. '
					. 'Make a new draft page (new_page_title) only when the user asks for a new page. Never make a page per template. '
					. 'A published page is not changed: the section goes into its draft, which the user publishes with Update in Elementor. '
					. 'If the page is open in Elementor, the editor shows a window asking to reload; tell the user. If the open editor has unsaved changes, the insert is refused: ask the user to save them first. '
					. 'Pro templates need the site\'s Kitstarter Pro licence. '
					. 'The result has the page\'s edit and preview links: give them to the user.',
				'category'            => 'kitstarter',
				'input_schema'        => array(
					'type'       => 'object',
					'properties' => array(
						'id'             => array(
							'type'        => 'integer',
							'description' => 'The template id, from the Kitstarter MCP\'s get_item.',
						),
						'kind'           => array(
							'type'        => 'string',
							'enum'        => array_keys( self::KINDS ),
							'description' => 'section (default), page or popup.',
						),
						'library'        => array(
							'type'        => 'string',
							'enum'        => array( 'v3', 'v4' ),
							'description' => 'The library the id is from. Leave it out for the site\'s.',
						),
						'post_id'        => array(
							'type'        => 'integer',
							'description' => 'The page to insert into, as the user picked it.',
						),
						'new_page_title' => array(
							'type'        => 'string',
							'description' => 'Only when the user asked for a new page: a draft page with this title is made and the template goes in it.',
						),
						'position'       => array(
							'type'        => 'string',
							'description' => '"end" (default), "start", or the id of a top-level element of the page to insert after.',
						),
						'classes'        => array(
							'type'        => 'string',
							'enum'        => array( 'keep', 'copy' ),
							'description' => 'When the site already has a class of the same name that looks different: keep (default) uses the site\'s, so the section takes the site\'s look; copy brings the template\'s under a new name (hero__image-2) for this section only.',
						),
					),
					'required'   => array( 'id' ),
				),
				'output_schema'       => array( 'type' => 'object' ),
				'execute_callback'    => array( Mcp_Pages::class, 'insert' ),
				'permission_callback' => array( __CLASS__, 'can_use' ),
				'meta'                => array(
					'show_in_rest' => true,
					'annotations'  => array(
						'title'       => __( 'Insert a template', 'kitstarter' ),
						'readonly'    => false,
						'destructive' => false,
						'idempotent'  => false,
					),
					'mcp'          => array( 'public' => true ),
				),
			)
		);
	}

	/** Elementor's MCP server lists it with its own tools. */
	public function elementor_tools( $tools ) {
		$tools   = is_array( $tools ) ? $tools : array();
		$tools[] = self::ABILITY;
		return $tools;
	}

	public static function can_use() {
		return current_user_can( 'edit_posts' );
	}

	/** A template's name from the library list, or ''. */
	public static function name_of( $kind, $id, $library ) {
		$list = self::remote( self::KINDS[ $kind ] . '?per_page=1000&page=1', $library );
		foreach ( is_wp_error( $list ) ? array() : $list as $row ) {
			if ( (int) ( $row['id'] ?? 0 ) === (int) $id ) {
				return (string) ( $row['name'] ?? '' );
			}
		}
		return '';
	}

	/** A list from the content server (templates or categories), cached a few minutes. */
	private static function remote( $path, $library ) {
		$key     = 'kitstarter_mcp_' . md5( $library . '|' . $path );
		$cached  = get_transient( $key );
		if ( is_array( $cached ) ) {
			return $cached;
		}
		$url      = kitstarter_content_url( $library ) . '/wp-json/kitstarter/v2/' . $path;
		$response = wp_remote_get(
			$url,
			array(
				'timeout'   => 20,
				'sslverify' => kitstarter_content_sslverify( $url ),
			)
		);
		if ( is_wp_error( $response ) ) {
			/* translators: %s: the connection error. */
			return new \WP_Error( 'kitstarter_unreachable', sprintf( __( "Couldn't reach the template library: %s", 'kitstarter' ), $response->get_error_message() ) );
		}
		$data = json_decode( wp_remote_retrieve_body( $response ), true );
		if ( ! is_array( $data ) || ! isset( $data['data'] ) || ! is_array( $data['data'] ) ) {
			return new \WP_Error( 'kitstarter_failed', __( 'The template library answered something unexpected.', 'kitstarter' ) );
		}
		set_transient( $key, $data['data'], self::CACHE );
		return $data['data'];
	}
}
