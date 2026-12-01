/**
 * Paste from kitstarter.io with the template's classes and variables (see app/class-paste.php).
 *
 * Elementor's paste from another site sends the clipboard's elements to import_from_json. When every
 * pasted section carries Kitstarter's mark, this asks the site for the template itself, runs Elementor's
 * own process_global_styles on it (as a template import does, matching the site's classes and variables
 * by name) and tells the editor about the classes and variables it added, then lets the paste go on with
 * the template. If anything fails, the paste goes on with the portable copy, as without this plugin.
 */
( function () {
	function wrap() {
		var ajax = window.elementorCommon && window.elementorCommon.ajax;
		if ( ! ajax || ajax.kitstarterPaste ) {
			return;
		}
		ajax.kitstarterPaste = true;
		var add = ajax.addRequest.bind( ajax );

		function request( action, data ) {
			return new Promise( function ( resolve, reject ) {
				add( action, { data: data, success: resolve, error: reject } );
			} );
		}

		async function styled( mark ) {
			var source = await request( 'kitstarter_paste_source', mark );
			var result = await request( 'process_global_styles', {
				content: JSON.stringify( source.content ),
				import_mode: 'match_site',
				global_classes: source.global_classes ? JSON.stringify( source.global_classes ) : null,
				global_variables: source.global_variables ? JSON.stringify( source.global_variables ) : null,
			} );
			if ( result.updated_global_classes || result.updated_global_variables ) {
				window.dispatchEvent(
					new CustomEvent( 'elementor/global-styles/imported', {
						detail: {
							global_classes: result.updated_global_classes,
							global_variables: result.updated_global_variables,
						},
					} )
				);
			}
			return result.content;
		}

		ajax.addRequest = function ( action, options ) {
			var rest = Array.prototype.slice.call( arguments, 2 );
			var elements = null;
			if ( 'import_from_json' === action && options && options.data ) {
				try {
					elements = JSON.parse( options.data.elements );
				} catch ( e ) {
					elements = null;
				}
			}
			var marked =
				Array.isArray( elements ) &&
				elements.length > 0 &&
				elements.every( function ( el ) {
					return el && el.kitstarter && el.kitstarter.id;
				} );
			if ( ! marked ) {
				return add.apply( null, [ action, options ].concat( rest ) );
			}
			var portable = Object.assign( {}, options, {
				data: Object.assign( {}, options.data, {
					elements: JSON.stringify(
						elements.map( function ( el ) {
							var copy = Object.assign( {}, el );
							delete copy.kitstarter;
							return copy;
						} )
					),
				} ),
			} );
			( async function () {
				try {
					var content = [];
					for ( var i = 0; i < elements.length; i++ ) {
						content = content.concat( await styled( elements[ i ].kitstarter ) );
					}
					add.apply(
						null,
						[
							action,
							Object.assign( {}, options, {
								data: Object.assign( {}, options.data, { elements: JSON.stringify( content ) } ),
							} ),
						].concat( rest )
					);
				} catch ( e ) {
					add.apply( null, [ action, portable ].concat( rest ) );
				}
			} )();
		};
	}

	wrap();
	if ( window.jQuery ) {
		window.jQuery( window ).on( 'elementor:init', wrap );
	}
} )();
