<?php
/**
 * Plugin Name: Fleur de Dance — Studio Hub (Movement Ecosystem Launcher)
 * Description: Interactive launcher PWA for the Fleur de Dance movement ecosystem with a "How do you want to move today?" router (Warm-Up & Body Prep, Creative Flow & Improv, Technique & Musicality, Partner Play & Game Night), multi-app Studio Session Recipes, and built-in Studio Stage with mandatory audio/timer exit cutoff. Use shortcode [studio_hub] on any page or post.
 * Version: 2.9.0
 * Author: Fleur de Dance
 * License: GPL-2.0-or-later
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

define( 'FDD_STUDIO_HUB_VERSION', '2.9.0' );

/**
 * Render the [studio_hub] shortcode.
 *
 * Optional attributes:
 *   [studio_hub]                    — Auto-resizing full-width embed (recommended)
 *   [studio_hub min_height="900"]   — Custom minimum height in pixels
 *   [studio_hub radius="16"]        — Corner radius in pixels (0 for edge-to-edge)
 */
function fdd_studio_hub_shortcode( $atts ) {
	$atts = shortcode_atts(
		array(
			'min_height' => '900',
			'radius'     => '16',
		),
		$atts,
		'studio_hub'
	);

	$min_height = max( 600, absint( $atts['min_height'] ) );
	$radius     = absint( $atts['radius'] );
	$app_url    = add_query_arg(
		'v',
		FDD_STUDIO_HUB_VERSION,
		plugins_url( 'assets/index.html', __FILE__ )
	);
	$uid = 'fdd-studio-hub-' . wp_rand( 1000, 9999 );

	ob_start();
	?>
	<div class="fdd-studio-hub-embed-wrap" style="width:100%;max-width:1360px;margin:0 auto;">
		<iframe
			id="<?php echo esc_attr( $uid ); ?>"
			src="<?php echo esc_url( $app_url ); ?>"
			title="Fleur de Dance — Studio Hub"
			style="width:100%;min-height:<?php echo esc_attr( $min_height ); ?>px;height:<?php echo esc_attr( $min_height ); ?>px;border:0;display:block;border-radius:<?php echo esc_attr( $radius ); ?>px;background:#FAF6EE;transition:height 0.15s ease;"
			allow="fullscreen; autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; screen-wake-lock"
			allowfullscreen
			loading="lazy">
		</iframe>
	</div>
	<script>
	(function() {
		var frame = document.getElementById(<?php echo wp_json_encode( $uid ); ?>);
		if (!frame) return;
		var baseMinHeight = <?php echo (int) $min_height; ?>;
		window.addEventListener("message", function(event) {
			if (!event.data || event.source !== frame.contentWindow) return;
			if (event.data.type === "studioHubHeight") {
				frame.style.minHeight = baseMinHeight + "px";
				var nextH = Math.max(baseMinHeight, Number(event.data.height) || 0);
				if (nextH > 0) {
					frame.style.height = nextH + "px";
				}
			} else if (event.data.type === "studioHubStageState") {
				if (event.data.open) {
					var wpAdmin = document.getElementById("wpadminbar");
					var adminH = wpAdmin ? wpAdmin.offsetHeight : 0;
					var availH = Math.max(580, window.innerHeight - adminH - 28);
					var stageH = Math.min(820, availH);
					frame.style.minHeight = stageH + "px";
					frame.style.height = stageH + "px";
					window.scrollTo({ top: Math.max(0, frame.getBoundingClientRect().top + window.scrollY - adminH - 12), behavior: "smooth" });
				} else {
					frame.style.minHeight = baseMinHeight + "px";
				}
			}
		});
		window.addEventListener("pagehide", function() {
			try {
				if (frame.contentWindow) {
					frame.contentWindow.postMessage({ type: "fddStopAudio" }, "*");
				}
			} catch (e) {}
		});
	})();
	</script>
	<?php
	return ob_get_clean();
}
add_shortcode( 'studio_hub', 'fdd_studio_hub_shortcode' );
