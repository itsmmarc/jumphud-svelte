<script lang="ts">
    import { ui } from "../settings.svelte";
    import ToolTile from "./ToolTile.svelte";
    import { locationTools, saveSlots, saves } from "./tools.svelte";

    // A compact slot control for the New layout: the action, then a dropdown
    // showing the selected slot. Its list is one column above it. Like the HUD
    // settings menu's pickers, it shares TF2's one popup file, so only one is open at a time,
    // and a click anywhere else closes it. Built and tested in-game: popups
    // there are 0 x 0 until opened, with a full-screen Catch behind them.
    type Props = { kind: "save" | "tele" };
    let { kind }: Props = $props();

    let tool = $derived(locationTools[kind === "save" ? 0 : 1]);
    let isTop = $derived(kind === "save");
    let corners = $derived(
        isTop
            ? "border-bottom-left-radius: 0; border-bottom-right-radius: 0"
            : "border-top-left-radius: 0; border-top-right-radius: 0",
    );
    let pickerId = $derived(`pause-${kind}`);
    let isOpen = $derived(ui.picker === pickerId);

    function handleSelect(slot: number) {
        saves[kind] = slot;
        ui.picker = null;
    }
</script>

<!-- 31 x 30 and 41 x 30. Save and Teleport are joined into one block of two,
     which only has rounded corners on the outside. -->
<div class="flex h-31 gap-2 {isTop ? '' : '-mt-1'}" data-slot-picker={kind}>
    <div
        class="menu-segments grid w-31 bg-dev-control p-1"
        style={corners}
    >
        <ToolTile {tool} size={24} />
    </div>
    <div class="relative h-30" data-popover-anchor>
        <button
            class="menu-button flex h-full w-41 items-center justify-between border bg-dev-bg px-4 text-u-11 font-bold
                {isOpen ? 'border-dev-accent' : 'border-dev-control'}"
            style={corners}
            aria-expanded={isOpen}
            aria-label="{tool.name} slot, {saves[kind]}"
            data-tip={isOpen ? undefined : `Select ${tool.name} Slot`}
            onclick={() => (ui.picker = isOpen ? null : pickerId)}
        >
            {saves[kind]}
            <!-- Always a down arrow, which is what people expect from a
                 dropdown, even though the list opens above it -->
            <span class="text-u-7 text-dev-muted" aria-hidden="true">▼</span>
        </button>
        {#if isOpen}
            <!--
                One column as wide as the dropdown, 41 x 178, 0 at the top, with its
                numbers lined up with the dropdown's. Fixed tracks, so the list
                keeps its size however narrow its parent is.
            -->
            <div
                class="menu-popover absolute z-30 grid w-max gap-px border-[length:var(--spacing)] border-dev-accent bg-dev-control font-medium
                    bottom-full left-0 mb-2"
                style:grid-template-columns="calc(var(--spacing) * 39)"
                style:grid-auto-rows="calc(var(--spacing) * 16 - 1px)"
                role="dialog"
                aria-label="{tool.name} slot"
            >
                {#each saveSlots as slot (slot)}
                    {@const isSelected = saves[kind] === slot}
                    <button
                        class="menu-item flex items-center px-3 text-u-10
                            {isSelected
                            ? 'bg-dev-selected font-bold text-dev-on-selected'
                            : 'bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
                        aria-pressed={isSelected}
                        onclick={() => handleSelect(slot)}>{slot}</button
                    >
                {/each}
            </div>
        {/if}
    </div>
</div>
