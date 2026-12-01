<script lang="ts">
    import { crosshairFont } from "./fonts";
    import { cssColor, values } from "./settings.svelte";

    type Props = {
        /** Repeats the hit effect, as if the player keeps hitting someone. */
        isHitting?: boolean;
    };
    let { isHitting = false }: Props = $props();

    let edge = $derived(String(values.xhairEdge));

    // VGUI's size covers 544 of this font's units, but CSS's covers 512
    const toCssSize = (size: number) => (size * 512) / 544;
</script>

{#if values.xhairVisible}
    {@render Glyph("xhairStyle", "xhairSize", "xhairColor", false)}
{/if}
{#if isHitting && values.hitEffect === "Flash"}
    <!-- A second crosshair, which shows even when the first one is off. -->
    {@render Glyph("xhairStyle", "xhairSize", "flashColor", true)}
{:else if isHitting && values.hitEffect === "Hitmarker"}
    {@render Glyph("hitStyle", "hitSize", "hitColor", true)}
{/if}

{#snippet Glyph(style: string, size: string, color: string, isHit: boolean)}
    <div
        class="absolute inset-0 grid place-items-center"
        class:hit={isHit}
        class:outlined={edge === "Outline"}
        class:shadowed={edge === "Shadow"}
        style:color={cssColor(color)}
    >
        <div
            class="glyph"
            style:font-family={crosshairFont}
            style:--size={toCssSize(Number(values[size]))}
        >
            {values[style]}
        </div>
    </div>
{/snippet}

<style>
    .glyph {
        font-size: calc(var(--hud) * var(--size));
        line-height: 1;
    }

    /*
     * Shown for 0.1 seconds, like CrosshairFlash and HitmarkerFlash. The current
     * menu's hitmarker preview also repeats every 0.6 seconds.
     */
    .hit {
        animation: hit 0.6s step-end infinite;
    }

    @keyframes hit {
        0% {
            visibility: visible;
        }
        16.67%,
        100% {
            visibility: hidden;
        }
    }

    /* 1 pixel in TF2, which is a third of a unit at 1440p */
    .outlined,
    .shadowed {
        --px: calc(var(--hud) / 3);
        --neg: calc(var(--hud) / -3);
    }

    .outlined {
        text-shadow:
            var(--px) 0 black,
            var(--neg) 0 black,
            0 var(--px) black,
            0 var(--neg) black,
            var(--px) var(--px) black,
            var(--neg) var(--px) black,
            var(--px) var(--neg) black,
            var(--neg) var(--neg) black;
    }

    .shadowed {
        text-shadow: var(--px) var(--px) black;
    }
</style>
