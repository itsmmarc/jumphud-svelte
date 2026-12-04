<script lang="ts">
    import CloseX from "./CloseX.svelte";
    import PickerOptions from "./PickerOptions.svelte";
    import Preview from "./Preview.svelte";
    import {
        applyChanges,
        getSetting,
        getSettingContext,
        ui,
    } from "./settings.svelte";

    type Props = { pageId: string; sectionId?: string };
    let { pageId, sectionId }: Props = $props();

    let usesPanel = $derived(ui.pickerPlacement === "preview");
    let setting = $derived(
        usesPanel && ui.picker ? getSetting(ui.picker) : undefined,
    );
</script>

<aside
    class="menu-preview flex min-h-0 flex-col border-l border-dev-line"
    aria-label="Preview"
>
    <!-- shows changes before they're applied -->
    <Preview {pageId} {sectionId} />

    <div
        class="menu-texture flex min-h-0 grow flex-col border-t border-dev-line"
    >
        {#if setting && (setting.type === "choice" || setting.type === "color" || setting.type === "speedoColor")}
            {@const context = getSettingContext(setting.id)}
            <div
                class="flex min-h-0 flex-col"
                role="group"
                aria-label="{context}: {setting.label}"
                data-keep-picker
            >
                <div
                    class="flex h-26 shrink-0 items-center justify-between border-b border-dev-line pl-6"
                >
                    <h2 class="text-u-11 font-bold">
                        <span class="font-normal text-dev-muted"
                            >{context} /</span
                        >
                        {setting.label}
                    </h2>
                    <CloseX
                        label="Close picker"
                        onclick={() => (ui.picker = null)}
                    />
                </div>
                <!-- The font list is too long to fit. -->
                <div class="min-h-0 overflow-y-auto">
                    <PickerOptions {setting} inPanel />
                </div>
            </div>
        {:else if usesPanel}
            <p class="p-8 text-u-10 text-dev-muted">
                Color and list options open here.
            </p>
        {/if}
    </div>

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
