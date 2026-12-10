<script lang="ts">
    import Preview from "./Preview.svelte";
    import RestartIcon from "./RestartIcon.svelte";
    import SprayBadge from "./SprayBadge.svelte";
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
                <span class="linux-stripe shrink-0" aria-hidden="true"></span>
                Marked settings may be broken on Linux.
            </p>
        {/if}
        <!-- Explains the badges on the spray images (SprayThumb) -->
        {#if pageId === "sprays"}
            <dl class="flex flex-col gap-4 p-6 text-u-10 text-dev-muted">
                <div class="flex items-center gap-6">
                    <dt><SprayBadge kind="fullbright" /></dt>
                    <dd>Fullbright</dd>
                </div>
                <div class="flex items-center gap-6">
                    <dt><SprayBadge kind="wallhack" /></dt>
                    <dd>Wallhack</dd>
                </div>
            </dl>
        {/if}
    </div>

    <!-- Explains the Restart tag. Stays until the game restarts, since
         applying can't load what needs a restart. -->
    {#if ui.needsRestart}
        <p
            class="flex shrink-0 items-center gap-6 border-t border-dev-line px-6 py-6 text-u-10 text-dev-muted"
        >
            <RestartIcon />
            Restart game to apply all changes
        </p>
    {/if}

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
