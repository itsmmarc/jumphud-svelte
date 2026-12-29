<script lang="ts">
    import { page } from "$app/state";
    import Crosshair from "$lib/mockups/Crosshair.svelte";
    import InputDisplay from "$lib/mockups/InputDisplay.svelte";
    import SpeedoStack from "$lib/mockups/SpeedoStack.svelte";
    import TempusSpeedo from "$lib/mockups/TempusSpeedo.svelte";
    import { backgrounds } from "$lib/mockups/backgrounds";
    import { fonts } from "$lib/mockups/fonts";
    import SlotMenu from "$lib/mockups/ingame/SlotMenu.svelte";
    import { u } from "$lib/mockups/ingame/hud";
    import { slotMenus } from "$lib/mockups/ingame/slotMenus.svelte";
    import {
        screenShapes,
        sliderNumber,
        ui,
        values,
    } from "$lib/mockups/settings.svelte";
    import { getSpeeds } from "$lib/mockups/speeds";

    // The in-game HUD in Jump mode, as Soldier, for the slot key menus. The
    // positions are HudScene.svelte's, which is always 4:3. This one can be
    // wider. The settings menu's choices apply here too, and like there,
    // nothing moves to avoid overlapping.

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
    let mainFont = $derived(fonts[String(values.mainFont)]);
    let monoFont = $derived(fonts[String(values.monoFont)]);
    const speeds = getSpeeds("soldier", undefined, null);

    // "Middle Right" -> ["Middle", "Right"]
    let tempus = $derived(String(values.tempusPosition).split(" "));
    let tempusX = $derived(tempus[1] === "Left" ? "left-5" : "right-5");
    let tempusY = $derived(
        { Top: "top-5", Middle: "bottom-140", Bottom: "bottom-5" }[tempus[0]],
    );
    let input = $derived(String(values.inputPosition));

    /** Rocket launcher, shotgun, then melee, which has no ammo */
    const weapons = [
        { clip: 4, reserve: 20 },
        { clip: 6, reserve: 32 },
        null,
    ];
    let slot = $state(1);
    let weapon = $derived(weapons[slot - 1]);

    let openMenu = $derived(slotMenus.find((m) => m.id === ui.slotMenu));
    let menu: SlotMenu | undefined = $state();

    // The Tempus speedo shows if it's enabled on spawn, or once its menu has been
    // opened, which runs sm_speedo 1
    let isMovingTempus = $derived(ui.slotMenu === "speedo");
    let isTempusOn = $state(false);
    $effect.pre(() => {
        if (isMovingTempus) isTempusOn = true;
    });
    let tempusShown = $derived(
        values.tempusSpeedoAuto
            ? [...String(values.tempusSpeedoSpawn)]
            : isTempusOn
              ? [..."HVA".slice(0, parseInt(String(values.tempusSpeedoLines)))]
              : [],
    );
    // Its background only follows when the menu closes, which reloads the HUD
    let tempusBackground = $state({
        x: sliderNumber("tempusSpeedoXoff"),
        y: sliderNumber("tempusSpeedoYoff"),
    });
    $effect.pre(() => {
        if (isMovingTempus) return;
        tempusBackground = {
            x: sliderNumber("tempusSpeedoXoff"),
            y: sliderNumber("tempusSpeedoYoff"),
        };
    });

    // The keys are jh_slot1 to jh_slot10 (10 is the 0 key). Each menu's
    // letter stands in for the key the player binds to it, such as
    // jh_savelocmenu. Opening one closes the others, and its own key closes it.
    function handleKeyDown(event: KeyboardEvent) {
        if (event.repeat || event.ctrlKey || event.altKey || event.metaKey) {
            return;
        }
        const pressed = slotMenus.find((m) => m.code === event.code);
        if (pressed) {
            ui.slotMenu = ui.slotMenu === pressed.id ? null : pressed.id;
            return;
        }
        openMenu?.move?.(event.code);
        const digit = event.code.match(/^Digit(\d)$/)?.[1];
        if (digit === undefined) return;

        if (openMenu) menu?.press(Number(digit));
        else if (weapons[Number(digit) - 1] !== undefined) slot = Number(digit);
    }
</script>

<svelte:window onkeydown={handleKeyDown} />

<div
    class="hud relative overflow-hidden bg-cover bg-center text-white"
    style:--spacing="min(100vh * 0.85 / 480, (100vw - 2rem) / {wide})"
    style:width={u(wide)}
    style:height={u(480)}
    style:background-image="url({backgrounds[page.data.background]})"
>
    <div
        class="chat absolute left-9 text-u-6
            {values.chatPosition === 'Top' ? 'bottom-361' : 'bottom-91'}"
    >
        <div>
            <span class="text-gray-300">Tempus |</span>
            <span class="text-m0re-cyan">jump_example</span> by
            <span class="text-green-400">Mapper</span>
        </div>
        <div>
            <span class="text-gray-300">Tempus |</span>
            <span class="text-green-400">Solly</span>
            <span class="text-m0re-cyan">T4</span> | Demo
            <span class="text-m0re-cyan">T2</span>
        </div>
    </div>

    <div
        class="mono-lines absolute p-8 text-u-8 {tempusX} {tempusY}
            {values.tempusBackground ? 'rounded-lg bg-black/40' : ''}"
    >
        <div style:font={monoFont}>
            9 min remaining<br /><br />
            ::Soldier::<br /><br />
            Personal Record:<br />
            01:30.00 (+00:30.00)<br /><br />
            World Record:<br />
            01:00.00 (Player)<br /><br />
            Spectator List:
        </div>
    </div>

    <div
        class="mono-lines absolute bottom-12 left-1/2 -translate-x-1/2 p-7 text-center text-u-8 whitespace-nowrap
            {values.tempusBackground ? 'rounded-lg bg-black/40' : ''}"
    >
        <div style:font={monoFont}>
            00:37.76<br /><br />[Map]<br /><br />Linear Mode
        </div>
    </div>

    <Crosshair />

    <div class="absolute top-294 left-1/2 -translate-1/2">
        <SpeedoStack cls="soldier" font={mainFont} {speeds} />
    </div>

    {#if tempusShown.length}
        <TempusSpeedo
            shown={tempusShown}
            {wide}
            background={tempusBackground}
        />
    {/if}

    {#if weapon}
        <div
            class="shadowed absolute top-346 left-1/2 flex -translate-1/2 items-center gap-5"
        >
            <div class="text-u-28" data-clip>
                <div style:font={mainFont}>{weapon.clip}</div>
            </div>
            {#if values.ammoStyle === "Clip & Reserve"}
                <div class="text-u-14">
                    <div style:font={mainFont}>{weapon.reserve}</div>
                </div>
            {/if}
        </div>
    {/if}

    <div
        class="absolute {input.startsWith('Top') ? 'top-5' : 'bottom-5'}
            {input.endsWith('Left') ? 'left-5' : 'right-5'}"
    >
        <InputDisplay font={mainFont} />
    </div>

    {#if openMenu}
        <!-- Starts over for each menu, so the last one's pulse doesn't carry over -->
        {#key openMenu.id}
            <SlotMenu
                bind:this={menu}
                menu={openMenu}
                font={monoFont}
                onclose={() => (ui.slotMenu = null)}
            />
        {/key}
    {/if}
</div>

<style>
    .hud {
        /* The parts shared with the settings preview size themselves with this */
        --hud: var(--spacing);
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }

    /* app.css sets a font on every element, so undo that inside the HUD */
    .hud :global(*) {
        font-family: inherit;
    }

    .chat {
        font-family: Verdana, sans-serif;
        line-height: calc(var(--hud) * 9.4);
        white-space: nowrap;
        text-shadow: calc(var(--hud) * 0.4) calc(var(--hud) * 0.4) 0 black;
    }

    .mono-lines > div {
        line-height: calc(var(--hud) * 9.4) !important;
    }

    .shadowed {
        text-shadow: calc(var(--hud) * 0.9) calc(var(--hud) * 0.9) 0 black;
    }
</style>
