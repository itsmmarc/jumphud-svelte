<script lang="ts">
    import { barKey, rainbowColor } from "./rainbow.svelte";
    import { cssColor, speedoModeId, values } from "./settings.svelte";
    import { getSpeedColor, type PlayerClass, type Speeds } from "./speeds";

    // Fills its parent, which is 91 x 113 HUD units. Normally, the vertical bar
    // is on the left and the horizontal one along the bottom, making an L.
    // Compact puts the vertical bar on its side, above the horizontal one.
    type Props = { speeds: Speeds };
    let { speeds }: Props = $props();

    // unitsPerSpeed is how much longer the fill gets as the speed goes up by 1.
    // Markers are where the targets are, in units along the bar.
    type BarInfo = {
        speedo: string;
        length: number;
        unitsPerSpeed: number;
        markers: number[];
    };
    // The markers are the edges of Demoman's Good, 850 and 900
    const horizontal: BarInfo = {
        speedo: "Horizontal Speedo",
        length: 91,
        unitsPerSpeed: 180 / 3500,
        markers: [43.7, 46.3],
    };
    const vertical: BarInfo = {
        speedo: "Vertical Speedo",
        length: 113,
        unitsPerSpeed: 180 / 3500,
        markers: [23.1, 56.6],
    };
    // Fits the same length as the horizontal bar, with 1100 in the middle,
    // under the crosshair. The second marker is 0.67 wide, so it starts just
    // before the middle.
    const compactVertical: BarInfo = {
        speedo: "Vertical Speedo",
        length: 91,
        unitsPerSpeed: 45.5 / 1100,
        markers: [18.6, 45.17],
    };
    // Soldier's 1100 target is in the middle too, under the crosshair, so it
    // uses the compact vertical bar's scale (vspeedo_bar_h in TF2). Soldier's
    // vertical speed has no range, so it's always Main, without markers, like
    // Soldier's Vertical Speedo numbers.
    const soldierHorizontal: BarInfo = {
        ...compactVertical,
        speedo: "Horizontal Speedo",
        markers: [45.17],
    };
    const bars: Record<PlayerClass, BarInfo[]> = {
        demoman: [horizontal, vertical, compactVertical],
        soldier: [
            soldierHorizontal,
            { ...vertical, markers: [] },
            { ...compactVertical, markers: [] },
        ],
    };

    // In TF2, Class would choose the #base of the bars' color ranges
    // (materials/speedo/colors/ranges), their sweetspot images and Soldier's
    // horizontal bar material
    let cls: PlayerClass = $derived(
        values.barClass === "Soldier" ? "soldier" : "demoman",
    );
    let [horizontalBar, verticalBar, compactVerticalBar] = $derived(bars[cls]);

    let isCompact = $derived(values.barCompact === true);
    // The bars share a corner, so it's only drawn once
    let isJoined = $derived(
        !isCompact && values.barHorizontal && values.barVertical,
    );
    let hasCaps = $derived(values.barBorders !== "Disabled");
    let hasOutline = $derived(values.barBorders === "Outlined");
    // Transparent sets the fill's material to half alpha ($prealpha 0.5)
    let fillOpacity = $derived(values.barTransparent ? 0.5 : 1);
</script>

<div class="relative size-full">
    {#if values.barHorizontal}
        <div class="absolute bottom-0 left-0 h-5 w-91">
            {@render Bar(horizontalBar, false)}
        </div>
    {/if}

    {#if values.barVertical && isCompact}
        <!-- Leaves a 2 unit gap between the bars. -->
        <div
            class="absolute left-0 h-5 w-91
                {values.barHorizontal ? 'bottom-7' : 'bottom-0'}"
        >
            {@render Bar(compactVerticalBar, false)}
        </div>
    {:else if values.barVertical}
        <div class="absolute bottom-0 left-0 h-113 w-5">
            {@render Bar(verticalBar, true)}
        </div>
    {/if}
</div>

{#snippet Bar(bar: BarInfo, isUpright: boolean)}
    {@const speed = speeds[bar.speedo]}
    {@const fill = Math.min(speed * bar.unitsPerSpeed, bar.length)}
    {@const color =
        values[speedoModeId("bar", bar.speedo)] === "Rainbow"
        ? rainbowColor(barKey(bar.speedo))
        : cssColor(getSpeedColor("bar", cls, bar.speedo, speed))}
    <!-- In an L, the horizontal bar's parts start after the corner. -->
    {@const start = isJoined && !isUpright ? 5 : 0}

    {#if isUpright}
        <div class="absolute inset-0 bg-black/25"></div>
        <div
            class="absolute inset-x-0 bottom-0"
            style:height="calc(var(--hud) * {fill})"
            style:background={color}
            style:opacity={fillOpacity}
        ></div>
    {:else}
        <div
            class="absolute inset-y-0 right-0 bg-black/25"
            style:left="calc(var(--hud) * {start})"
        ></div>
        <div
            class="absolute inset-y-0"
            style:left="calc(var(--hud) * {start})"
            style:width="calc(var(--hud) * {Math.max(fill - start, 0)})"
            style:background={color}
            style:opacity={fillOpacity}
        ></div>
    {/if}

    {#if values.barMarkers}
        {#each bar.markers as marker (marker)}
            <div
                class="line {isUpright ? 'across inset-x-0' : 'up inset-y-0'}"
                style:bottom={isUpright
                    ? `calc(var(--hud) * ${marker})`
                    : undefined}
                style:left={isUpright
                    ? undefined
                    : `calc(var(--hud) * ${marker})`}
            ></div>
        {/each}
    {/if}

    {#if hasCaps && isUpright}
        <div class="line across inset-x-0 top-0"></div>
        <div class="line across inset-x-0 bottom-0"></div>
    {:else if hasCaps}
        <div class="line up inset-y-0 left-0"></div>
        <div class="line up inset-y-0 right-0"></div>
    {/if}

    {#if hasOutline && isUpright}
        <div class="line up inset-y-0 left-0"></div>
        <!-- stops at the corner, so the outline goes around the whole L -->
        <div
            class="line up top-0 right-0 {isJoined ? 'bottom-5' : 'bottom-0'}"
        ></div>
    {:else if hasOutline}
        <div
            class="line across top-0 right-0"
            style:left="calc(var(--hud) * {start})"
        ></div>
        <div class="line across inset-x-0 bottom-0"></div>
    {/if}
{/snippet}

<style>
    .line {
        --line: max(1px, calc(var(--hud) * 0.67));
        position: absolute;
        background: white;
    }

    .across {
        height: var(--line);
    }

    .up {
        width: var(--line);
    }
</style>
