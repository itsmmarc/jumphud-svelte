<script lang="ts">
    import {
        setAfterReload,
        tempusSpeedoBgTop,
        tempusSpeedoYoffAt,
        ui,
    } from "./settings.svelte";

    // Covers the Tempus Speedo section's preview, so clicking it puts the first
    // speedo at that height. In TF2, it's an invisible button per 0.01, each as
    // wide as the preview and about 2 tall, that lights up under the mouse and
    // runs that value's alias. They can't be dragged.
    //
    // The keyboard can use the setting's own buttons instead (StepperRow).
    const ID = "tempusSpeedoYoff";
    /** Half of a one-speedo background, so its middle is where you click */
    const HALF = 12;
    /** How much of the screen's height 0.01 is */
    const STRIP = 1;

    let hovered: number | null = $state(null);
    let pressed: number | null = null;

    // Not limited to the screen, so every strip is the same height
    let stripTop = $derived(
        hovered === null
            ? 0
            : ((tempusSpeedoBgTop(hovered) + HALF) / 480) * 100 - STRIP / 2,
    );

    function getValue(event: PointerEvent) {
        const box = (
            event.currentTarget as HTMLElement
        ).getBoundingClientRect();
        const y = ((event.clientY - box.top) / box.height) * 480;
        return tempusSpeedoYoffAt(y - HALF);
    }

    function handleMove(event: PointerEvent) {
        if (!ui.isReloading) hovered = getValue(event);
    }

    function handleDown(event: PointerEvent) {
        pressed = event.button === 0 ? getValue(event) : null;
    }

    // Like TF2's buttons, it has to be released on the strip it was pressed on
    function handleUp(event: PointerEvent) {
        const released = getValue(event);
        if (pressed === released) setAfterReload(ID, released);
        pressed = null;
    }

    function handleLeave() {
        hovered = null;
        pressed = null;
    }
</script>

<div
    class="position-picker absolute inset-0 touch-none overflow-hidden"
    role="presentation"
    onpointermove={handleMove}
    onpointerdown={handleDown}
    onpointerup={handleUp}
    onpointerleave={handleLeave}
>
    {#if hovered !== null}
        <span
            class="position-strip pointer-events-none absolute inset-x-0 bg-dev-accent opacity-60"
            style:top="{stripTop}%"
            style:height="{STRIP}%"
        ></span>
    {/if}
</div>
