<script lang="ts">
    import { font } from "./ingame/hud";
    import { getPreviewImage } from "./previewImages";
    import {
        sprayKind,
        tempusSprayDefaults,
        type Value,
    } from "./settings.svelte";

    // A Tempus spray's image (spray-<name>.webp in assets/previews): its
    // texture once, not tiled like the decal. Default is the slot's own decal.
    // In TF2, an ImagePanel with an UnlitGeneric copy of the spray's VMT in
    // vgui/logos/jh/settings/sprays (the decals are LightmappedGeneric, which
    // draws black in vgui). One without an image shows a quiet checkerboard.
    type Props = { id: string; option: Value; class?: string };
    let { id, option, class: className = "" }: Props = $props();

    let name = $derived(
        option === "Default" ? tempusSprayDefaults[id] : String(option),
    );
    let src = $derived(getPreviewImage("spray", name));

    // Sprays that draw unlike the rest get a badge in the top right corner,
    // outlined like a word tag: the Utilities Fullbright icon, or the eye for
    // wallhack. In TF2, a label over the ImagePanel.
    let kind = $derived(sprayKind(name));
    const badges = {
        fullbright: { label: "F", font: "JumpHUDIcons20", tip: "Fullbright" },
        wallhack: { label: "@", font: "Symbols20", tip: "Visible through walls" },
    } as const;
</script>

<span class="relative block {className}">
    {#if src}
        <img {src} alt="" class="size-full object-cover" />
    {:else}
        <span class="spray-placeholder block size-full" aria-hidden="true"></span>
    {/if}
    {#if kind}
        {@const badge = badges[kind]}
        <!-- The font goes on the glyph itself: app.css sets the menu font on
             every element, so it wouldn't inherit -->
        <span
            class="absolute top-2 right-2 flex size-15 items-center justify-center
                border border-dev-control bg-dev-bg text-dev-muted"
            title={badge.tip}
        >
            <span
                aria-hidden="true"
                style:font={font(badge.font, 10)}
                >{badge.label}</span
            >
            <span class="sr-only">{badge.tip}</span>
        </span>
    {/if}
</span>

<style>
    .spray-placeholder {
        background-color: var(--color-dev-surface);
        background-image: conic-gradient(
            var(--color-dev-bg) 25%,
            transparent 0 50%,
            var(--color-dev-bg) 0 75%,
            transparent 0
        );
        background-size: calc(var(--spacing) * 8) calc(var(--spacing) * 8);
    }
</style>
