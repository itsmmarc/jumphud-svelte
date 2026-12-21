<script lang="ts">
    import { page } from "$app/state";
    import HudSettings from "$lib/mockups/HudSettings.svelte";
    import PopoverDim from "$lib/mockups/PopoverDim.svelte";
    import { backgrounds } from "$lib/mockups/backgrounds";
    import NewLayout from "$lib/mockups/ingame/NewLayout.svelte";
    import HudButton from "$lib/mockups/ingame/HudButton.svelte";
    import HudPauseMenu from "$lib/mockups/ingame/HudPauseMenu.svelte";
    import { u } from "$lib/mockups/ingame/hud";
    import { pauseLayouts } from "$lib/mockups/ingame/layouts";
    import { screenShapes, ui } from "$lib/mockups/settings.svelte";

    // The whole TF2 screen with the pause menu open, in the chosen layout.
    // ingame/layouts.ts lists them.

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
    let layout = $derived(
        pauseLayouts.find((l) => l.id === ui.pauseLayout) ?? pauseLayouts[0],
    );

    // HUD SETTINGS opens the settings menu in place of the pause menu
    let isSettingsOpen = $state(false);

    function handleOpenSettings() {
        isSettingsOpen = true;
        tooltip = null;
        ui.picker = null;
    }

    function handleCloseSettings() {
        isSettingsOpen = false;
        ui.picker = null;
    }

    // TooltipPanel, with its top-left corner at the cursor (from a
    // screenshot). Every layout uses it. TF2 sizes it to TipLabel, and its
    // border (Menu_Tooltip) draws the box 4 in from the sides and 6 from the
    // top, so the shadow fits inside the panel.
    let screen: HTMLDivElement | undefined = $state();
    let tooltip: { text: string; x: number; y: number } | null = $state(null);

    function handlePointerMove(event: PointerEvent) {
        const target = (event.target as Element).closest("[data-tip]");
        const text = target?.getAttribute("data-tip");
        if (!screen || !text) {
            tooltip = null;
            return;
        }
        const box = screen.getBoundingClientRect();
        const unit = box.height / 480;
        tooltip = {
            text,
            x: (event.clientX - box.left) / unit,
            y: (event.clientY - box.top) / unit,
        };
    }
</script>

<!--
    Sized to fit above the mockup controls, which take up to three rows. In
    TF2, positions like "c-240" are
    from the middle of the screen, so the menu spreads out on wider screens.
-->
<div
    class="ingame-screen relative overflow-hidden bg-cover bg-center text-white"
    style:--spacing="min(100vh * 0.85 / 480, (100vw - 2rem) / {wide})"
    style:width={u(wide)}
    style:height={u(480)}
    style:background-image="url({backgrounds[page.data.background]})"
    bind:this={screen}
    onpointermove={handlePointerMove}
    onpointerleave={() => (tooltip = null)}
    role="presentation"
>
    {#if isSettingsOpen}
        <div class="absolute inset-0 grid place-items-center">
            <HudSettings onclose={handleCloseSettings} />
        </div>
    {:else}
        {#if layout.kind === "hud"}
            <HudPauseMenu {layout} onhudsettings={handleOpenSettings} />
        {:else}
            <NewLayout {layout} onhudsettings={handleOpenSettings} />
        {/if}

        <!-- GitHub_Link, 4 from the corner, and Kofi_Link pinned to its left -->
        <HudButton
            label="^"
            font="Symbols20"
            right={u(4)}
            y={456}
            wide={20}
            tall={20}
        />
        <HudButton
            label="K"
            font="JumpHUDIcons20"
            right={u(21.3)}
            y={457}
            wide={22}
            tall={22}
        />

        {#if tooltip}
            <!-- Always Dev Keys: the HUD has one tooltip for every theme -->
            <div
                class="tooltip pointer-events-none absolute z-40 flex items-center
                    whitespace-nowrap"
                data-theme="dev-keys"
                style:left={u(tooltip.x + 4)}
                style:top={u(tooltip.y + 6)}
                style:height={u(20)}
                style:padding-inline={u(6)}
            >
                {tooltip.text}
            </div>
        {/if}
    {/if}

    <!-- Under the tooltip. The New layout's slot lists dim it too, like the
         HUD's hotbar SaveMenu Catch. -->
    <PopoverDim />
</div>

<style>
    /* The HUD's icon fonts, from resource/scheme/fonts */
    @font-face {
        font-family: "JH m0rehud Icons";
        src: url("../lib/assets/fonts/m0rehud_icons.ttf");
    }

    /* Its winDescent is broken, so the browser puts the baseline too high.
       TF2 draws it with the baseline about 1.055 em below the top of the
       cell (measured). */
    @font-face {
        font-family: "JH JumpHUD Icons";
        src: url("../lib/assets/fonts/jumphud_icons.otf");
        ascent-override: 105.5%;
        descent-override: 0%;
    }

    /* The Utilities tiles' icon fonts, from the HUD (see hud.ts) */
    @font-face {
        font-family: "JH Tile Icons M";
        src: url("../lib/assets/fonts/jh_tile_icons_m.ttf");
    }

    @font-face {
        font-family: "JH Tile Icons J";
        src: url("../lib/assets/fonts/jh_tile_icons_j.otf");
    }

    @font-face {
        font-family: "JH Class Icons";
        src: url("../lib/assets/fonts/tf2_class_icons.ttf");
    }

    @font-face {
        font-family: "JH Hypnotize Icons";
        src: url("../lib/assets/fonts/hypnotize_icons.ttf");
    }

    .ingame-screen {
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }

    /*
     * Menu_Tooltip, an image border (make_menu_textures.py's tooltip): a 1-unit
     * edge, a highlight inside its top, a gradient face and a soft shadow.
     * Menu_Option_Small in Button_Icon.
     */
    .tooltip {
        border: var(--spacing) solid var(--edge);
        background: linear-gradient(#2a2b24, var(--color-dev-bg));
        box-shadow:
            inset 0 1px rgb(255 255 255 / 0.08),
            0 calc(var(--spacing) * 2) calc(var(--spacing) * 4)
                rgb(0 0 0 / 0.55);
        font-family: var(--font-menu);
        font-size: calc(var(--spacing) * 9);
        font-weight: 500;
        color: var(--color-dev-text);
    }
</style>
