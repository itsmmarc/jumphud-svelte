<script lang="ts">
    import { digitsKey, rainbowColor } from "./rainbow.svelte";
    import { cssColor, speedoModeId, values } from "./settings.svelte";
    import { hudShadow } from "./shadow";
    import {
        getSpeedColor,
        roundSpeed,
        type PlayerClass,
        type Speeds,
    } from "./speeds";

    type Props = {
        cls: PlayerClass;
        font: string;
        speeds: Speeds;
        /** Shows these speedos instead of the ones in the settings. */
        slots?: string[];
    };
    let { cls, font, speeds, slots: fixedSlots }: Props = $props();

    // The HUD's speedo panel is 52, 72 or 84 wide
    const widths: Record<string, number> = { Small: 52, Medium: 72, Large: 84 };
    let scale = $derived(widths[String(values[`${cls}Size`])] / 72);

    let slots = $derived(
        fixedSlots ??
            (cls === "soldier" ? [1, 2, 3, 4] : [1, 2, 3]).map((n) =>
                String(values[`${cls}${n}`]),
            ),
    );

    // Offset moves the shadow by 1 unit at every size. Blur's offset and blur are
    // in its textures, so they scale with the speedo.
    let shadow = $derived(
        values[`${cls}Shadows`]
            ? hudShadow(
                  values.shadowStyle === "Blur" ? "var(--spacing)" : undefined,
              )
            : undefined,
    );
</script>

<!-- Changes its real size instead of using a transform, so its edges line up. -->
<div class="stack w-72 text-center" style:--scale={scale}>
    {#each slots as slot, i (i)}
        {@const speed = roundSpeed(cls, speeds[slot] ?? 0)}
        {@const text = slot in speeds ? String(speed) : ""}
        <div
            class="grid h-18 place-items-center text-u-18"
            style:text-shadow={shadow}
            style:color={cssColor(getSpeedColor(cls, cls, slot, speed))}
        >
            <div style:font>
                {#if slot in speeds && values[speedoModeId(cls, slot)] === "Rainbow"}
                    <!-- the last two digits use a separate material -->
                    <span style:color={rainbowColor(digitsKey(cls, slot, "l"))}
                        >{text.slice(0, -2)}</span
                    ><span style:color={rainbowColor(digitsKey(cls, slot, "r"))}
                        >{text.slice(-2)}</span
                    >
                {:else}
                    {text}
                {/if}
            </div>
        </div>
    {/each}
</div>

<style>
    .stack {
        --spacing: calc(var(--hud) * var(--scale));
    }
</style>
