<script lang="ts">
    import SlotPicker from "./SlotPicker.svelte";
    import ThemedHeader from "./ThemedHeader.svelte";
    import ThemedMenu from "./ThemedMenu.svelte";
    import ToolTile from "./ToolTile.svelte";
    import NotificationTag from "./NotificationTag.svelte";
    import PauseCard from "./PauseCard.svelte";
    import type { ThemedLayout } from "./layouts";
    import { ui } from "../settings.svelte";
    import { speedoRows, utilityRows } from "./tools.svelte";

    // The menu in a small window on the left, and every jump tool always
    // visible in a strip at the bottom, like a game's hotbar. Nothing starts
    // collapsed. The groups go left to right in order of use, and Save
    // Locations shrinks to two slot pickers, since fewer players use it.
    // layout.menu picks how the menu options show (see layouts.ts).
    type Props = { layout: ThemedLayout; onhudsettings: () => void };
    let { layout, onhudsettings }: Props = $props();
</script>

<!-- 20 from the left edge on 4:3, and the same distance from the middle on
     wider screens (c-300) -->
{#if layout.menu === "card"}
    <PauseCard {onhudsettings} />
{:else}
    <div
        class="menu-frame absolute top-110 left-[calc(50%-var(--spacing)*300)] flex w-136 flex-col border border-dev-line bg-dev-bg text-dev-text"
        data-panels={ui.panels}
    >
        {#if layout.menu === "bell"}
            <!-- Notifications in the title bar, last, so hiding it leaves
                 only the title -->
            <ThemedHeader title="JumpHUD" hasLogo>
                {#if ui.hasNotification}
                    <NotificationTag class="h-14" />
                {/if}
            </ThemedHeader>
            <ThemedMenu {onhudsettings} hasNotificationRow={false} />
        {:else}
            <ThemedHeader title="JumpHUD" hasLogo />
            <ThemedMenu {onhudsettings} />
        {/if}
    </div>
{/if}

<!--
    332 wide, centered, 12 from the bottom. Each group has a small heading.
    Tiles are 26 square. data-panels picks the background (themes.css).
-->
<div
    class="hotbar menu-frame absolute bottom-12 left-[calc(50%-var(--spacing)*166)] flex gap-10 border border-dev-line bg-dev-bg p-6 text-dev-text"
    data-panels={ui.panels}
>
    {@render Group("Speedos", 4, speedoRows.flat())}
    <div class="border-l border-dev-line"></div>
    {@render Group("Utilities", 5, utilityRows.flat())}
    <div class="border-l border-dev-line"></div>
    <div class="flex flex-col gap-3">
        <h2 class="menu-heading h-11 text-u-9 font-medium text-dev-muted">
            Saves
        </h2>
        <SlotPicker kind="save" />
        <SlotPicker kind="tele" />
    </div>
</div>

{#snippet Group(title: string, columns: number, tools: typeof speedoRows[number])}
    <div class="flex flex-col gap-3">
        <h2 class="menu-heading h-11 text-u-9 font-medium text-dev-muted">
            {title}
        </h2>
        <div
            class="menu-segments grid gap-px border border-dev-control bg-dev-control"
            style:grid-template-columns="repeat({columns}, calc(var(--spacing) * 25))"
            style:grid-auto-rows="calc(var(--spacing) * 25)"
        >
            {#each tools as tool (tool.tip)}
                <ToolTile {tool} size={19} />
            {/each}
        </div>
    </div>
{/snippet}
