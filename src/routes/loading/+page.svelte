<script lang="ts">
    import LoadingWindow from "$lib/mockups/loading/LoadingWindow.svelte";
    import MapTitle from "$lib/mockups/loading/MapTitle.svelte";
    import { backgrounds } from "$lib/mockups/backgrounds";
    import { u } from "$lib/mockups/ingame/hud";
    import { screenShapes, ui } from "$lib/mockups/settings.svelte";

    /**
     * The loading screen, while joining a server. TF2 draws it in two parts:
     *
     * - The map's image and title are on the HUD's statsummary.res. It's laid out
     *   in TF2 units, and can have any panels, images and fonts.
     * - The loading window is the engine's own window, from
     *   resource/loadingdialogvac.res and loadingdialognobanner.res. It's laid out
     *   in pixels at 1080p. Higher resolutions scale it up, but lower ones don't
     *   scale it down, so there it's larger than shown here. TF2 puts it 10 pixels
     *   from the bottom right corner, whatever its size.
     *
     * In the window's .res files, "setclosebuttonvisible" "0" hides the close
     * button, and "titletextinsetX" and see-through "titlebar" colors hide the title
     * bar. The same window becomes the "Disconnected" one if joining fails, and
     * "settitlebarvisible" "0" can't be undone for that. Its plate is an image
     * behind the rest, with "paintborder" "0" and see-through background colors on
     * the window, so the other engine windows keep the scheme's border.
     *
     * The plate has to be opaque and square: TF2 draws the front window first, and
     * the map's image only around what it drew. Anything blended shows the main menu
     * behind it, not the map.
     */

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
</script>

<!-- TF2 stretches the map's image to the screen's shape -->
<div
    class="loading-screen relative overflow-hidden"
    style:--spacing="var(--screen-spacing)"
    style:width={u(wide)}
    style:height={u(480)}
    style:background="url({backgrounds[0]}) 0 0 / 100% 100%"
>
    <MapTitle name="UPWARD" type="PAYLOAD" />
    <LoadingWindow text="Sending client info..." progress={0.96} />
</div>

<style>
    .loading-screen {
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }
</style>
