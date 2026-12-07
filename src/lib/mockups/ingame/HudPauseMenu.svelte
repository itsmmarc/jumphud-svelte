<script lang="ts">
    import logo from "$lib/assets/ingame/jumphud-logo.png";
    import FriendsPanel from "./FriendsPanel.svelte";
    import HudButton from "./HudButton.svelte";
    import JumpPanel from "./JumpPanel.svelte";
    import { accent, u } from "./hud";
    import { left, type HudLayout } from "./layouts";
    import { ui } from "../settings.svelte";
    import {
        locationTools,
        menuTools,
        saveSlots,
        saves,
        speedoRows,
        hudUtilityRows,
    } from "./tools.svelte";

    // The pause menu in the HUD's own style. The Current layout matches
    // mainmenuoverride_base.res. Positions are from the file where they work
    // out, and measured from a 1440p screenshot where pinned offsets don't.
    type Props = { layout: HudLayout; onhudsettings: () => void };
    let { layout, onhudsettings }: Props = $props();

    let menu = $derived(layout.menu);

    // Tops below MainMenuAnchor. Buttons are 17 tall, with 5 between the
    // last three.
    const menuButtons = [
        { label: "SERVERS", y: 17, wide: 74 },
        { label: "ITEMS", y: 34, wide: 50 },
        { label: "SETTINGS", y: 51, wide: 76 },
        { label: "ADV. SETTINGS", y: 68, wide: 123 },
        { label: "HUD SETTINGS", y: 85, wide: 113 },
        { label: "DISCONNECT", y: 107, wide: 95 },
        { label: "QUIT", y: 129, wide: 40 },
    ];
</script>

<!-- CasualToggle_Jump: switches to casual mode -->
<button
    class="jump-logo absolute"
    style:left={left(menu.x, -35)}
    style:top={u(menu.y - 6)}
    style:width={u(25)}
    style:height={u(25)}
    style:--logo="url({logo})"
    data-tip="Enable Casual Mode"
    aria-label="Enable Casual Mode"
></button>

<!-- 20 x 17 and 2 apart -->
{#each menuTools as tool, i (tool.id)}
    <HudButton
        label={tool.label}
        font={tool.font}
        tip={tool.hudTip ?? tool.tip}
        x={left(menu.x, -2 + i * 22)}
        y={menu.y}
        wide={20}
        tall={17}
    />
{/each}

<!-- Create: "+" pinned to the left of Servers -->
<HudButton
    label="+"
    font="VerdanaMenu"
    x={left(menu.x, -24)}
    y={menu.y + 16}
    wide={22}
    tall={17}
    align="east"
/>

{#each menuButtons as button (button.label)}
    <HudButton
        label={button.label}
        font="Menu_Small"
        x={left(menu.x)}
        y={menu.y + button.y}
        wide={button.wide}
        tall={17}
        align="west"
        onclick={button.label === "HUD SETTINGS" ? onhudsettings : undefined}
    />
{/each}

<!-- Notifications_ShowButtonPanel, with its count on the right. TF2 shows
     it only when there's a notification. -->
{#if ui.hasNotification}
<HudButton
    font="Menu_Small"
    x={left(menu.x)}
    y={menu.y + 151}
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
{/if}

{@render Saves(left(layout.saves.x), layout.saves.y)}
{@render Speedos(left(layout.speedos.x), layout.speedos.y)}
{@render Utilities(left(layout.utilities.x), layout.utilities.y)}

{#if layout.hasFriends}
    <FriendsPanel />
{/if}

{#snippet Saves(x: string, y: number)}
    <JumpPanel title="SAVE LOCATIONS" {x} {y} wide={240} expandedHeight={50}>
        <!-- Selected_Save and Selected_Load: Background_Bright, 2-tall bar -->
        {#each [saves.save, saves.tele] as selected, r (r)}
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

        {#each saveSlots as slot (slot)}
            <HudButton
                label={String(slot)}
                font="Menu_Small"
                tip="Select Save {slot}"
                x={u(slot * 20)}
                y={16}
                wide={20}
                tall={17}
                onclick={() => (saves.save = slot)}
            />
            <HudButton
                label={String(slot)}
                font="Menu_Small"
                tip="Select Tele {slot}"
                x={u(slot * 20)}
                y={33}
                wide={20}
                tall={17}
                onclick={() => (saves.tele = slot)}
            />
        {/each}
        <!-- With TextInsetX 6 and centered, TF2 draws these 4 left of the
             middle of their column (measured) -->
        {#each locationTools as tool, r (tool.id)}
            <HudButton
                label={tool.label}
                font={tool.font}
                tip={tool.hudTip ?? tool.tip}
                x={u(216)}
                y={16 + r * 17}
                wide={20}
                tall={17}
            />
        {/each}
    </JumpPanel>
{/snippet}

{#snippet Speedos(x: string, y: number)}
    <JumpPanel title="SPEEDOS" {x} {y} wide={120} expandedHeight={68}>
        {#each speedoRows as row, r (r)}
            {#each row as tool, i (tool.id)}
                <!-- The Off buttons are 26 square, centered on the row -->
                {@const isOff = i === row.length - 1}
                <HudButton
                    label={tool.label}
                    font={tool.font}
                    tip={tool.hudTip ?? tool.tip}
                    x={u(3 + i * 28)}
                    y={(isOff ? 16 : 14) + r * 28}
                    wide={isOff ? 26 : 28}
                    tall={isOff ? 26 : 28}
                />
            {/each}
        {/each}
    </JumpPanel>
{/snippet}

{#snippet Utilities(x: string, y: number)}
    <JumpPanel title="UTILITIES" {x} {y} wide={120} expandedHeight={64}>
        {#each hudUtilityRows as row, r (r)}
            {#each row as tool, i (tool.id)}
                <HudButton
                    label={tool.label}
                    font={tool.hudFont ?? tool.font}
                    tip={tool.hudTip ?? tool.tip}
                    x={u(i * 24)}
                    y={16 + r * 24}
                    wide={24}
                    tall={24}
                />
            {/each}
        {/each}
    </JumpPanel>
{/snippet}

<style>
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
</style>
