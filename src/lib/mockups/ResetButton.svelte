<script lang="ts">
    import { ui } from "./settings.svelte";

    // Uses the same state as the pickers, so only one can be open. In TF2,
    // they'd share a popup file.
    type Props = {
        /** Its id in ui.picker */
        id: string;
        label: string;
        title: string;
        message: string;
        onconfirm: () => void;
    };
    let { id, label, title, message, onconfirm }: Props = $props();

    let isOpen = $derived(ui.picker === id);
</script>

<!--
    Its text colours are set here, so it looks the same in a muted settings row
    (the test bed's) as in the header (Reset All).

    In TF2, the dialog has to be directly inside the menu with a high zpos,
    because its header would clip it.
-->
<div class="relative" data-keep-picker>
    <button
        class="menu-button menu-reset h-20 border bg-dev-bg px-6 text-u-10 font-medium whitespace-nowrap text-dev-text
            {isOpen
            ? 'border-dev-accent'
            : 'border-dev-control'}"
        aria-expanded={isOpen}
        onclick={() => (ui.picker = isOpen ? null : id)}>{label}</button
    >
    {#if isOpen}
        <div
            class="menu-popover absolute top-full right-0 z-30 w-200 border border-dev-accent bg-dev-bg p-8 text-left font-normal text-dev-text"
            role="dialog"
            aria-label={title}
        >
            <h2 class="text-u-14 font-bold">{title}</h2>
            <p class="mt-4 mb-8 text-u-10 text-dev-muted">{message}</p>
            <div class="grid grid-cols-2 gap-4 text-u-11 font-bold">
                <button
                    class="menu-button h-24 border border-dev-control"
                    onclick={() => (ui.picker = null)}>Cancel</button
                >
                <button
                    class="menu-confirm h-24 border border-dev-text bg-dev-text text-dev-bg"
                    onclick={onconfirm}>Reset</button
                >
            </div>
        </div>
    {/if}
</div>
