<script lang="ts">
    import LoadingWindow from "$lib/mockups/loading/LoadingWindow.svelte";
    import MapTitle from "$lib/mockups/loading/MapTitle.svelte";
    import {
        loadingMaps,
        loadingStages,
        loadingStyles,
    } from "$lib/mockups/loading/loading";
    import { u } from "$lib/mockups/ingame/hud";
    import { screenShapes, ui } from "$lib/mockups/settings.svelte";

    // The screen while joining a server. loading.ts explains what TF2 allows.
    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
    let style = $derived(loadingStyles.find((s) => s.id === ui.loadingStyle)!);
    let map = $derived(loadingMaps.find((m) => m.id === ui.loadingMap)!);
    let stage = $derived(loadingStages.find((s) => s.id === ui.loadingStage)!);
</script>

<!-- TF2 stretches the map's image to the screen's shape -->
<div
    class="loading-screen relative overflow-hidden"
    style:--spacing="min(100vh * 0.85 / 480, (100vw - 2rem) / {wide})"
    style:width={u(wide)}
    style:height={u(480)}
    style:background="url({map.image}) 0 0 / 100% 100%"
>
    <MapTitle {map} style={style.id} />
    <LoadingWindow
        layout={style.window}
        text={stage.text}
        progress={stage.progress}
        isVac={ui.isVacServer}
    />
</div>

<style>
    .loading-screen {
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }
</style>
