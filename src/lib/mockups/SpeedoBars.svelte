<script lang="ts">
    import { cssColor, values } from "./settings.svelte";

    // Sized in em, so the parent's font size sets the scale.
    const borders: Record<string, string> = {
        Disabled: "border-transparent",
        Minimal: "border-x-white border-y-transparent",
        Outlined: "border-white",
    };

    let bars = $derived(
        [
            { id: "barHorizontal", fill: 72 },
            { id: "barVertical", fill: 45 },
        ].filter((bar) => values[bar.id]),
    );
</script>

<div class="flex w-full flex-col gap-[0.4em]">
    {#each bars as bar (bar.id)}
        <div
            class="relative border-2 bg-black/60 {borders[
                String(values.barBorders)
            ]}
                {values.barCompact ? 'h-[0.6em]' : 'h-[1.1em]'}"
        >
            <div
                class="h-full"
                style:width="{bar.fill}%"
                style:background={cssColor("barMain")}
            ></div>
            {#if values.barMarkers}
                {#each [25, 50, 75] as mark (mark)}
                    <!-- dark edges keep markers visible on a white bar -->
                    <div
                        class="absolute inset-y-0 w-[3px] border-x border-black bg-white"
                        style:left="{mark}%"
                    ></div>
                {/each}
            {/if}
        </div>
    {/each}
</div>
