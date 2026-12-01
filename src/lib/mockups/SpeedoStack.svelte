<script lang="ts">
    import { cssColor, values } from "./settings.svelte";
    import {
        getSpeedColor,
        roundSpeed,
        type PlayerClass,
        type Speeds,
    } from "./speeds";

    type Props = { cls: PlayerClass; font: string; speeds: Speeds };
    let { cls, font, speeds }: Props = $props();

    // The HUD's speedo panel is 52, 72 or 84 wide
    const widths: Record<string, number> = { Small: 52, Medium: 72, Large: 84 };
    let scale = $derived(widths[String(values.speedoSize)] / 72);

    let slots = $derived(
        (cls === "soldier" ? [1, 2, 3, 4] : [1, 2, 3]).map((n) =>
            String(values[`${cls}${n}`]),
        ),
    );
</script>

<!-- Changes its real size instead of using a transform, so its edges line up. -->
<div class="stack w-72 text-center" style:--scale={scale}>
    {#each slots as slot, i (i)}
        {@const speed = roundSpeed(speeds[slot] ?? 0)}
        <div
            class="grid h-18 place-items-center text-u-18
                {values.speedoRainbow ? 'dev-rainbow' : ''}
                {values.speedoShadows ? 'shadowed' : ''}"
            style:color={cssColor(getSpeedColor("speedo", cls, slot, speed))}
        >
            <div style:font>{slot in speeds ? speed : ""}</div>
        </div>
    {/each}
</div>

<style>
    .stack {
        --spacing: calc(var(--hud) * var(--scale));
    }

    .shadowed {
        text-shadow: var(--hud) var(--hud) 0 black;
    }
</style>
