<script lang="ts">
    import { page } from "$app/state";
    import logo from "$lib/assets/ingame/jumphud-logo.png";
    import HudSettings from "$lib/mockups/HudSettings.svelte";
    import { backgrounds } from "$lib/mockups/backgrounds";
    import FriendsPanel from "$lib/mockups/ingame/FriendsPanel.svelte";
    import HudButton from "$lib/mockups/ingame/HudButton.svelte";
    import JumpPanel from "$lib/mockups/ingame/JumpPanel.svelte";
    import { accent, cx, font, u } from "$lib/mockups/ingame/hud";
    import { screenShapes, ui } from "$lib/mockups/settings.svelte";

    // The whole TF2 screen with the pause menu open, matching JumpHUD's
    // mainmenuoverride_base.res. Positions are from the file where they work
    // out, and measured from a 1440p screenshot where pinned offsets don't.

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);

    // HUD SETTINGS opens the settings menu in place of the pause menu
    let isSettingsOpen = $state(false);

    function handleCloseSettings() {
        isSettingsOpen = false;
        ui.picker = null;
    }

    // MainMenuAnchor is at c-240, 180. The buttons are 17 tall.
    const anchor = -240;
    const menuButtons = [
        { label: "SERVERS", y: 197, wide: 74 },
        { label: "ITEMS", y: 214, wide: 50 },
        { label: "SETTINGS", y: 231, wide: 76 },
        { label: "ADV. SETTINGS", y: 248, wide: 123 },
        {
            label: "HUD SETTINGS",
            y: 265,
            wide: 113,
            onclick: () => {
                isSettingsOpen = true;
                tooltip = null;
            },
        },
        { label: "DISCONNECT", y: 287, wide: 95 },
        { label: "QUIT", y: 309, wide: 40 },
    ];
    // m0rehud_icons glyphs, 20 x 17 and 2 apart
    const toolButtons = [
        { label: "L", tip: "Mute a Player" },
        { label: "J", tip: "Achievements" },
        { label: "D", tip: "Fix Visual Glitches" },
        { label: "%", tip: "Reload HUD and Sound" },
    ];

    // Save locations: 12 columns, 20 wide, in a 240-wide panel
    const slots = Array.from({ length: 11 }, (_, i) => i);
    let selectedSave = $state(0);
    let selectedLoad = $state(0);
    const locationButtons = [
        { label: "a", tip: "Save Current Location" },
        { label: "e", tip: "Teleport to Saved Location" },
    ];

    const speedoRows = [
        [
            { label: "N", font: "ClassSymbols28", tip: "Toggle Soldier Speedos" },
            { label: "R", font: "ClassSymbols28", tip: "Toggle Demo Speedos" },
            { label: "F", font: "Symbols28", tip: "Toggle Bar Speedos" },
        ],
        [
            { label: "H", font: "Menu_Medium", tip: "Toggle Horizontal Speedo" },
            { label: "V", font: "Menu_Medium", tip: "Toggle Vertical Speedo" },
            { label: "A", font: "Menu_Medium", tip: "Toggle Absolute Speedo" },
        ],
    ] as const;
    const speedoOffTips = ["Disable HUD Speedos", "Disable Tempus Speedos"];

    const utilityRows = [
        [
            { label: "'", font: "Symbols24", tip: "Toggle Tempus HUD" },
            { label: "E", font: "Symbols24", tip: "Toggle Map Text Pop-Ups" },
            { label: "g", font: "Symbols24", tip: "Toggle Health Value" },
            { label: "0", font: "JumpHUDIcons24", tip: "Toggle Input Display" },
            { label: "-", font: "Symbols24", tip: "Toggle Server Map Time" },
        ],
        [
            { label: "L", font: "JumpHUDIcons24", tip: "Toggle Luxels" },
            { label: "@", font: "Symbols24", tip: "Toggle Show Triggers" },
            { label: "B", font: "JumpHUDIcons24", tip: "Toggle Clip Brushes" },
            { label: "F", font: "JumpHUDIcons24", tip: "Toggle Full Bright" },
            { label: "E", font: "JumpHUDIcons24", tip: "Clear Sprays" },
        ],
    ] as const;

    // TooltipPanel: 140 x 20, TransparentBlack, with its top-left corner at
    // the cursor (from a screenshot)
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
    Sized to fit above the mockup controls. In TF2, positions like "c-240" are
    from the middle of the screen, so the menu spreads out on wider screens.
-->
<div
    class="ingame-screen relative overflow-hidden bg-cover bg-center text-white"
    style:--spacing="min(100vh * 0.88 / 480, (100vw - 2rem) / {wide})"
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
        <!-- CasualToggle_Jump: switches to casual mode -->
        <button
            class="jump-logo absolute"
            style:left={cx(anchor - 35)}
            style:top={u(174)}
            style:width={u(25)}
            style:height={u(25)}
            style:--logo="url({logo})"
            data-tip="Enable Casual Mode"
            aria-label="Enable Casual Mode"
        ></button>

        {#each toolButtons as button, i (button.tip)}
            <HudButton
                label={button.label}
                font="Symbols18"
                tip={button.tip}
                x={cx(anchor - 2 + i * 22)}
                y={180}
                wide={20}
                tall={17}
            />
        {/each}

        <!-- Create: "+" pinned to the left of Servers -->
        <HudButton
            label="+"
            font="VerdanaMenu"
            x={cx(anchor - 24)}
            y={196}
            wide={22}
            tall={17}
            align="east"
        />

        {#each menuButtons as button (button.label)}
            <HudButton
                label={button.label}
                font="Menu_Small"
                x={cx(anchor)}
                y={button.y}
                wide={button.wide}
                tall={17}
                align="west"
                onclick={"onclick" in button ? button.onclick : undefined}
            />
        {/each}

        <!-- Notifications_ShowButtonPanel, with its count on the right -->
        <HudButton
            font="Menu_Small"
            x={cx(anchor)}
            y={331}
            wide={103}
            tall={17}
            align="west"
        >
            NOTIFICATION
            <!-- The count's textinsetx doesn't show with east alignment in the
                 screenshot, so it's left out -->
            <span
                class="absolute top-0 right-0 flex h-full items-center justify-end"
                style:width={u(30)}
                style:color="rgb(255 200 0)">1</span
            >
        </HudButton>

        <JumpPanel
            title="SAVE LOCATIONS"
            x={cx(-120)}
            y={20}
            wide={240}
            expandedHeight={50}
        >
            <!-- Selected_Save and Selected_Load: Background_Bright, 2-tall bar -->
            {#each [selectedSave, selectedLoad] as selected, r (r)}
                <div
                    class="selected absolute"
                    style:left={u(selected * 20)}
                    style:top={u(16 + r * 17)}
                    style:width={u(20)}
                    style:height={u(17)}
                >
                    <div
                        class="absolute inset-x-0 bottom-0"
                        style:height={u(2)}
                        style:background={accent}
                    ></div>
                </div>
            {/each}

            {#each slots as slot (slot)}
                <HudButton
                    label={String(slot)}
                    font="Menu_Small"
                    tip="Select Save {slot}"
                    x={u(slot * 20)}
                    y={16}
                    wide={20}
                    tall={17}
                    onclick={() => (selectedSave = slot)}
                />
                <HudButton
                    label={String(slot)}
                    font="Menu_Small"
                    tip="Select Tele {slot}"
                    x={u(slot * 20)}
                    y={33}
                    wide={20}
                    tall={17}
                    onclick={() => (selectedLoad = slot)}
                />
            {/each}
            <!-- With TextInsetX 6 and centered, TF2 draws these 4 left of the
                 middle of their column (measured) -->
            {#each locationButtons as button, r (button.label)}
                <HudButton
                    label={button.label}
                    font="HypnotizeIcons16"
                    tip={button.tip}
                    x={u(216)}
                    y={16 + r * 17}
                    wide={20}
                    tall={17}
                />
            {/each}
        </JumpPanel>

        <!-- Centered, 54 below the middle -->
        <JumpPanel
            title="SPEEDOS"
            x={cx(-60)}
            y={260}
            wide={120}
            expandedHeight={68}
        >
            {#each speedoRows as row, r (r)}
                {#each row as button, i (button.tip)}
                    <HudButton
                        label={button.label}
                        font={button.font}
                        tip={button.tip}
                        x={u(3 + i * 28)}
                        y={14 + r * 28}
                        wide={28}
                        tall={28}
                    />
                {/each}
                <HudButton
                    label="2"
                    font="Symbols26"
                    tip={speedoOffTips[r]}
                    x={u(87)}
                    y={16 + r * 28}
                    wide={26}
                    tall={26}
                />
            {/each}
        </JumpPanel>

        <!-- 30 above the bottom edge -->
        <JumpPanel
            title="UTILITIES"
            x={cx(-60)}
            y={386}
            wide={120}
            expandedHeight={64}
        >
            {#each utilityRows as row, r (r)}
                {#each row as button, i (button.tip)}
                    <HudButton
                        label={button.label}
                        font={button.font}
                        tip={button.tip}
                        x={u(i * 24)}
                        y={16 + r * 24}
                        wide={24}
                        tall={24}
                    />
                {/each}
            {/each}
        </JumpPanel>

        <FriendsPanel />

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
            <div
                class="tooltip pointer-events-none absolute z-10 flex items-center
                    justify-center whitespace-nowrap"
                style:left={u(tooltip.x)}
                style:top={u(tooltip.y)}
                style:width={u(140)}
                style:height={u(20)}
                style:font={font("HudFontSmallestBold")}
            >
                {tooltip.text}
            </div>
        {/if}
    {/if}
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

    /* logos/jh/jumphudlogo, with Image_DrawColor and Image_ArmedColor */
    .jump-logo {
        background: white;
        mask: var(--logo) center / contain no-repeat;
    }

    .jump-logo:hover {
        background: rgb(98 219 220);
    }

    .selected {
        background: rgb(68 68 68 / 0.78);
    }

    .tooltip {
        background: rgb(0 0 0 / 0.78);
        text-transform: uppercase;
    }
</style>
