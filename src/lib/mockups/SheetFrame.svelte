<script lang="ts">
    import sheet from "$lib/assets/weapon-crosshairs.png";
    import { SHEET_COLUMNS, SHEET_ROWS } from "./weaponCrosshairs";

    // One frame of the Weapon Crosshairs sheet. With a tint, the frame is a
    // mask over that color, like TF2 drawing it with cl_crosshair_red/green/blue.
    type Props = { frame: number; tint?: string; class?: string };
    let { frame, tint, class: className = "" }: Props = $props();

    const size = `${SHEET_COLUMNS * 100}% ${SHEET_ROWS * 100}%`;
    let position = $derived(
        `${((frame % SHEET_COLUMNS) / (SHEET_COLUMNS - 1)) * 100}% ` +
            `${(Math.floor(frame / SHEET_COLUMNS) / (SHEET_ROWS - 1)) * 100}%`,
    );
</script>

{#if tint}
    <span
        class="block {className}"
        style:background-color={tint}
        style:mask-image="url({sheet})"
        style:mask-size={size}
        style:mask-position={position}
        style:mask-repeat="no-repeat"
        aria-hidden="true"
    ></span>
{:else}
    <span
        class="block {className}"
        style:background-image="url({sheet})"
        style:background-size={size}
        style:background-position={position}
        style:background-repeat="no-repeat"
        aria-hidden="true"
    ></span>
{/if}
