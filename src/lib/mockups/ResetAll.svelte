<script lang="ts">
    import { resetAll, ui } from "./settings.svelte";

    // Uses the same state as the pickers, so only one can be open. In TF2,
    // they'd share a popup file.
    let isOpen = $derived(ui.picker === "resetAll");
</script>

<!--
    In the header because it affects every page, and away from Apply Changes so
    it's hard to click by mistake. In TF2, the dialog has to be directly inside
    the menu with a high zpos, because the header would clip it.
-->
<div class="relative" data-keep-picker>
    <button
        class="h-20 border bg-dev-bg px-6 text-u-10 font-medium whitespace-nowrap
            {isOpen
            ? 'border-dev-accent'
            : 'border-dev-control hover:border-dev-text'}"
        aria-expanded={isOpen}
        onclick={() => (ui.picker = isOpen ? null : "resetAll")}
        >Reset All</button
    >
    {#if isOpen}
        <div
            class="absolute top-full right-0 z-30 w-200 border border-dev-accent bg-dev-bg p-8"
            role="dialog"
            aria-label="Reset all settings?"
        >
            <h2 class="text-u-14 font-bold">Reset all settings?</h2>
            <p class="mt-4 mb-8 text-u-10 text-dev-muted">
                Every setting on every page will go back to its default. You
                can't undo this. Restart TF2 afterwards to finish.
            </p>
            <div class="grid grid-cols-2 gap-4 text-u-11 font-bold">
                <button
                    class="h-24 border border-dev-control hover:border-dev-text"
                    onclick={() => (ui.picker = null)}>Cancel</button
                >
                <button
                    class="h-24 border border-dev-text bg-dev-text text-dev-bg hover:border-dev-accent hover:bg-dev-accent"
                    onclick={resetAll}>Reset</button
                >
            </div>
        </div>
    {/if}
</div>
