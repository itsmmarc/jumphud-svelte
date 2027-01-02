<script lang="ts">
    import type { Snippet } from "svelte";
    import { page } from "$app/state";
    import { backgrounds } from "../backgrounds";
    import { u } from "../ingame/hud";
    import { screenShapes, ui } from "../settings.svelte";

    // The class selection, team selection and upgrade station pages' screen. Always Dev Keys, like the
    // tooltip: the HUD's themes only change its menus.
    type Props = { children: Snippet };
    let { children }: Props = $props();

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
</script>

<div
    class="screen relative overflow-hidden bg-cover bg-center"
    data-theme="dev-keys"
    style:--spacing="var(--screen-spacing)"
    style:width={u(wide)}
    style:height={u(480)}
    style:background-image="url({backgrounds[page.data.background]})"
>
    {@render children()}
</div>

<style>
    /* ClassSymbols */
    @font-face {
        font-family: "JH Class Icons";
        src: url("../../assets/fonts/tf2_class_icons.ttf");
    }

    .screen {
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }
</style>
