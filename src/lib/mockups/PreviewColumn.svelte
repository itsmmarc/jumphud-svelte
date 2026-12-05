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

    <!-- Explains the Linux stripe (see GroupList), in space that's otherwise
         empty. In TF2, a label with "visible" "1" [$LINUX]. -->
    <div
        class="menu-texture min-h-0 grow overflow-hidden border-t border-dev-line"
    >
        {#if ui.platform === "Linux"}
            <p class="flex gap-6 p-6 text-u-10 text-dev-muted">
                <span class="linux-stripe shrink-0" aria-hidden="true"
                ></span>
                Marked settings may be broken on Linux.
            </p>
        {/if}
    </div>

    <!-- Always clickable, so it can also be used to reload everything again. -->
    <div
        class="menu-footer shrink-0 border-t border-dev-line bg-dev-surface p-4"
    >
        <button
            class="menu-button menu-apply h-36 w-full border-2 text-u-18 font-bold
                {ui.hasChanges
                ? 'border-dev-selected bg-dev-selected text-dev-on-selected'
                : 'border-dev-control bg-dev-bg'}"
            data-changed={ui.hasChanges}
            onclick={applyChanges}
        >
            Apply Changes
        </button>
    </div>
</aside>
