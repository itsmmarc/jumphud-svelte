<script lang="ts">
    import { getPreviewImage } from "./previewImages";
    import { tempusSprayDefaults, type Value } from "./settings.svelte";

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
</script>

{#if src}
    <img {src} alt="" class="object-cover {className}" />
{:else}
    <span class="spray-placeholder block {className}" aria-hidden="true"></span>
{/if}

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
