<script lang="ts">
    import { font } from "./ingame/hud";
    import type { SprayKind } from "./settings.svelte";

    // A spray that draws unlike the rest, outlined like a word tag: the
    // Utilities Fullbright icon, or the eye for wallhack. On a spray's image
    // (SprayThumb) and in the legend under the preview (PreviewColumn).
    // Compact is 12 tall, to sit beside a CommandField (SprayBinds).
    type Props = { kind: SprayKind; compact?: boolean; class?: string };
    let { kind, compact = false, class: className = "" }: Props = $props();

    const badges = {
        fullbright: { label: "F", font: "JumpHUDIcons20", tip: "Fullbright" },
        wallhack: { label: "@", font: "Symbols20", tip: "Visible through walls" },
    } as const;
    let badge = $derived(badges[kind]);
</script>

<span
    class="flex {compact ? 'size-12' : 'size-15'} shrink-0 items-center justify-center border border-dev-control bg-dev-bg text-dev-muted {className}"
    title={badge.tip}
>
    <!-- The font goes on the glyph itself: app.css sets the menu font on
         every element, so it wouldn't inherit -->
    <span aria-hidden="true" style:font={font(badge.font, compact ? 8 : 10)}
        >{badge.label}</span
    >
    <span class="sr-only">{badge.tip}</span>
</span>
