<script lang="ts">
    import LargeSaves from "./LargeSaves.svelte";
    import SlotPicker from "./SlotPicker.svelte";
    import ThemedFriends from "./ThemedFriends.svelte";
    import ThemedHeader from "./ThemedHeader.svelte";
    import ThemedMenu from "./ThemedMenu.svelte";
    import ToolTile from "./ToolTile.svelte";
    import NotificationTag from "./NotificationTag.svelte";
    import type { ThemedLayout } from "./layouts";
    import { ui, values } from "../settings.svelte";
    import { speedoRows, utilityRows } from "./tools.svelte";

    // The menu in a small window on the left, and every jump tool always
    // visible in a strip at the bottom, like a game's hotbar. Nothing starts
    // collapsed. The groups go left to right in order of use, and Save
    // Locations shrinks to two slot pickers, since fewer players use it.
    type Props = { layout: ThemedLayout; onhudsettings: () => void };
    let { layout, onhudsettings }: Props = $props();
</script>

<!-- 20 from the left edge on 4:3, and the same distance from the middle on
     wider screens (c-300) -->
<div
    class="menu-frame absolute top-110 left-[calc(50%-var(--spacing)*300)] flex w-136 flex-col border border-dev-line bg-dev-bg text-dev-text"
>
    <!-- Notifications in the title bar, last, so hiding it leaves only the
         title -->
    <ThemedHeader title="JumpHUD" hasLogo>
        {#if ui.hasNotification}
            <NotificationTag class="h-14" />
        {/if}
    </ThemedHeader>
    <ThemedMenu {onhudsettings} />
</div>

<!-- HUD Settings > General > Miscellaneous > Friends List -->
{#if values.friendsList}
    <ThemedFriends />
{/if}

<!--
    400 x 87, centered, 11 from the bottom. Each group has a small heading.
    Tiles are 30 apart, with 1 thick edges between them. HUD Settings > Jump >
    Hotbar swaps the Saves group for a large bar, and this one narrows to 305
    (custom/largesaves/largesaves_on.res).
-->
{#if values.largeSaveloc}
    <LargeSaves />
{/if}
<div
    class="hotbar menu-frame absolute top-382 left-1/2 flex h-87 -translate-x-1/2 gap-10 border border-dev-line bg-dev-bg p-[calc(var(--spacing)*6-1px)] text-dev-text"
>
    {@render Group("Speedos", 4, speedoRows.flat())}
    <div class="w-1 bg-dev-line"></div>
    {@render Group("Utilities", 5, utilityRows.flat())}
    {#if !values.largeSaveloc}
        <div class="w-1 bg-dev-line"></div>
        <div class="flex flex-col">
            <h2
                class="menu-heading mb-3 h-11 text-u-9 font-medium text-dev-muted"
            >
                Saves
            </h2>
            <SlotPicker kind="save" />
            <SlotPicker kind="tele" />
        </div>
    {/if}
</div>

{#snippet Group(title: string, columns: number, tools: typeof speedoRows[number])}
    <div class="flex flex-col gap-3">
        <h2 class="menu-heading h-11 text-u-9 font-medium text-dev-muted">
            {title}
        </h2>
        <div
            class="menu-segments grid gap-1 bg-dev-control p-1"
            style:grid-template-columns="repeat({columns}, calc(var(--spacing) * 29))"
            style:grid-auto-rows="calc(var(--spacing) * 29)"
        >
            {#each tools as tool (tool.tip)}
                <!-- Button_Icon_M28 for ammo, whose icon is smaller, and
                     Button_Letter -->
                <ToolTile
                    {tool}
                    size={tool.id === "ammo" ? 28 : 24}
                    letterSize={14.6}
                />
            {/each}
        </div>
    </div>
{/snippet}
