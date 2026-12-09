<script lang="ts">
    import { getPreviewImage } from "./previewImages";
    import { tempusSprayDefaults, type Value } from "./settings.svelte";

    // A Tempus spray's image. Default is the slot's own decal. In TF2, an
    // ImagePanel with a copy of the spray in the HUD's vgui/logos/jh folder.
    //
    // There aren't any images yet (spray-<name>.webp in assets/previews), so
    // each shows a quiet checkerboard until it has one.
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
