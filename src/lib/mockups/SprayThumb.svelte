<script lang="ts">
    import SprayBadge from "./SprayBadge.svelte";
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
    // strip: a picker's slim version tile, which shows the spray's own
    // spray-strip-<name>.webp when it has one (the part worth seeing, where the
    // middle of its image isn't). In TF2, <name>_strip.vmt.
    type Props = { id: string; option: Value; strip?: boolean; class?: string };
    let { id, option, strip = false, class: className = "" }: Props = $props();

    let name = $derived(
        option === "Default" ? tempusSprayDefaults[id] : String(option),
    );
    let src = $derived(
        (strip && getPreviewImage("spray-strip", name)) ||
            getPreviewImage("spray", name),
    );

    // Fullbright and wallhack sprays get a badge in the top right corner.
    // In TF2, a label over the ImagePanel.
    let kind = $derived(sprayKind(name));
</script>

<span class="relative block {className}">
    {#if src}
        <img {src} alt="" class="size-full object-cover" />
    {:else}
        <span class="spray-placeholder block size-full" aria-hidden="true"></span>
    {/if}
    {#if kind}
        <SprayBadge {kind} class="absolute top-2 right-2" />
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
