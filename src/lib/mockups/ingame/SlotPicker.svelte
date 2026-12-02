<script lang="ts">
    import { ui } from "../settings.svelte";
    import ToolTile from "./ToolTile.svelte";
    import { locationTools, saveSlots, saves } from "./tools.svelte";

    // A compact slot control for the New layout: the action, then a dropdown
    // showing the selected slot. Its list is one column, either above it or
    // beside it (ui.slotList). Like the HUD settings menu's
    // pickers, it shares TF2's one popup file, so only one is open at a time,
    // and a click anywhere else closes it. Built and tested in-game: popups
    // there are 0 x 0 until opened, with a full-screen Catch behind them.
    type Props = { kind: "save" | "tele" };
    let { kind }: Props = $props();

    let tool = $derived(locationTools[kind === "save" ? 0 : 1]);
    let pickerId = $derived(`pause-${kind}`);
    let isOpen = $derived(ui.picker === pickerId);
    let isBeside = $derived(ui.slotList === "beside");

    function handleSelect(slot: number) {
        saves[kind] = slot;
        ui.picker = null;
    }
</script>

<div class="flex h-25 gap-2">
    <div
        class="menu-segments grid w-25 border border-dev-control bg-dev-control"
    >
        <ToolTile {tool} size={20} />
    </div>
    <div class="relative" data-popover-anchor>
        <button
            class="menu-button flex h-full w-36 items-center justify-between border bg-dev-bg px-4 text-u-11 font-bold
                {isOpen ? 'border-dev-accent' : 'border-dev-control'}"
            aria-expanded={isOpen}
            aria-label="{tool.name} slot, {saves[kind]}"
            data-tip={isOpen ? undefined : `Select ${tool.name} Slot`}
            onclick={() => (ui.picker = isOpen ? null : pickerId)}
        >
            {saves[kind]}
            <!-- Always a down arrow, which is what people expect from a
                 dropdown, even though the list opens above or beside it -->
            <span class="text-u-7 text-dev-muted" aria-hidden="true">▼</span>
        </button>
        {#if isOpen}
            <!--
                One column as wide as the dropdown, 0 at the top. Above, its
                numbers line up with the dropdown's. Beside, it's to the right,
                with its bottom level with the dropdown's, so it grows upward
                and stays on screen near the bottom edge. Fixed tracks, so the
                list keeps its size however narrow its parent is.
            -->
            <div
                class="menu-popover absolute z-30 grid w-max gap-px border border-dev-accent bg-dev-control
                    {isBeside ? 'bottom-0 left-full ml-2' : 'bottom-full left-0 mb-2'}"
                style:grid-template-columns="calc(var(--spacing) * 34)"
                style:grid-auto-rows="calc(var(--spacing) * 18)"
                role="dialog"
                aria-label="{tool.name} slot"
            >
                {#each saveSlots as slot (slot)}
                    {@const isSelected = saves[kind] === slot}
                    <button
                        class="menu-item flex items-center px-3 text-u-10
                            {isSelected
                            ? 'bg-dev-selected font-bold text-dev-on-selected'
                            : 'bg-dev-bg font-medium hover:bg-dev-hover hover:text-dev-on-hover'}"
                        aria-pressed={isSelected}
                        onclick={() => handleSelect(slot)}>{slot}</button
                    >
                {/each}
            </div>
        {/if}
    </div>
</div>
