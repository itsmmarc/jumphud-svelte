<script lang="ts">
    import { page } from "$app/state";
    import { backgrounds } from "$lib/mockups/backgrounds";
    import ClassMenu from "$lib/mockups/classmenu/ClassMenu.svelte";
    import { u } from "$lib/mockups/ingame/hud";
    import { screenShapes, ui } from "$lib/mockups/settings.svelte";

    // Jump mode's class selection. Casual mode's has its own file in the HUD, and
    // isn't here.

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
</script>

<!-- Always Dev Keys, like the tooltip: the HUD's themes only change its menus -->
<div
    class="screen relative overflow-hidden bg-cover bg-center"
    data-theme="dev-keys"
    style:--spacing="var(--screen-spacing)"
    style:width={u(wide)}
    style:height={u(480)}
    style:background-image="url({backgrounds[page.data.background]})"
>
    <ClassMenu
        stand={ui.classMenuStand}
        team={ui.classMenuTeam}
        teammateView={ui.classMenuTeammates}
    />
</div>

<style>
    /* ClassSymbols, for the class counts */
    @font-face {
        font-family: "JH Class Icons";
        src: url("../../lib/assets/fonts/tf2_class_icons.ttf");
    }

    .screen {
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }
</style>
