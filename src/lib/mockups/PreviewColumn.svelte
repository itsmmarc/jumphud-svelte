<script lang="ts">
    import Preview from "./Preview.svelte";
    import { applyChanges, ui } from "./settings.svelte";

    type Props = { pageId: string; sectionId?: string };
    let { pageId, sectionId }: Props = $props();
</script>

<aside
    class="menu-preview flex min-h-0 flex-col border-l border-dev-line"
    aria-label="Preview"
>
    <!-- shows changes before they're applied -->
    <Preview {pageId} {sectionId} />

    <div
        class="menu-texture min-h-0 grow border-t border-dev-line"
    ></div>

    <!-- Always clickable, so it can also be used to reload everything again. -->
    <div class="menu-footer shrink-0 border-t border-dev-line bg-dev-surface p-4">
        <button
            class="menu-button menu-apply h-36 w-full border-2 text-u-18 font-bold
                {ui.hasChanges
                ? 'border-dev-selected bg-dev-selected text-dev-on-selected'
                : 'border-dev-control bg-dev-bg'}"
            data-changed={ui.hasChanges}
            onclick={applyChanges}>Apply Changes</button
        >
    </div>
</aside>
