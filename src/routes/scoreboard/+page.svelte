<script lang="ts">
    import { page } from "$app/state";
    import { backgrounds } from "$lib/mockups/backgrounds";
    import { u } from "$lib/mockups/ingame/hud";
    import CurrentScoreboard from "$lib/mockups/scoreboard/CurrentScoreboard.svelte";
    import CurrentMvm from "$lib/mockups/scoreboard/CurrentMvm.svelte";
    import NewScoreboard from "$lib/mockups/scoreboard/NewScoreboard.svelte";
    import { getMatch } from "$lib/mockups/scoreboard/scoreboard";
    import { screenShapes, ui } from "$lib/mockups/settings.svelte";

    // The scoreboard, as it is in the HUD (Old) and its new design. The controls under the
    // page also change HUD Settings > General > Scoreboard.

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
    let match = $derived(getMatch(ui.scoreboardMode));
</script>

<div
    class="screen relative overflow-hidden bg-cover bg-center text-white"
    style:--spacing="var(--screen-spacing)"
    style:width={u(wide)}
    style:height={u(480)}
    style:background-image="url({backgrounds[page.data.background]})"
>
    {#if ui.scoreboard === "new"}
        <NewScoreboard {match} {wide} />
    {:else if match.mode === "MvM"}
        <CurrentMvm server={match.server} spectators={match.spectators} />
    {:else}
        <CurrentScoreboard {match} {wide} />
    {/if}
</div>

<style>
    .screen {
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }
</style>
