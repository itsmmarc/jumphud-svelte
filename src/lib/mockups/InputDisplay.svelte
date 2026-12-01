<script lang="ts">
    import { cssColor, values } from "./settings.svelte";

    type Props = {
        font: string;
        /** Shows forward and right being pressed. */
        isPressed?: boolean;
    };
    let { font, isPressed = false }: Props = $props();

    // The HUD's sizes are 70, 90 and 110
    const scale: Record<string, number> = {
        Small: 70 / 90,
        Medium: 1,
        Large: 110 / 90,
    };

    // Columns are out of 6, so the bottom row can have two wider keys
    const keys = [
        { id: "A1", cols: "col-span-2", corner: "rounded-tl-4" },
        { id: "forward", cols: "col-span-2", rotate: "", pressed: true },
        { id: "A2", cols: "col-span-2", corner: "rounded-tr-4" },
        { id: "left", cols: "col-span-2", rotate: "-rotate-90" },
        { id: "back", cols: "col-span-2", rotate: "rotate-180" },
        { id: "right", cols: "col-span-2", rotate: "rotate-90", pressed: true },
        { id: "Duck", cols: "col-span-3", corner: "rounded-bl-4" },
        { id: "Jump", cols: "col-span-3", corner: "rounded-br-4" },
    ];
</script>

<div
    class="pad grid size-90 grid-cols-6 grid-rows-3 gap-2 text-u-6 text-black/50"
    style:--scale={scale[String(values.inputSize)]}
>
    {#each keys as key (key.id)}
        <div
            class="key grid place-items-center {key.cols} {key.corner ?? ''}"
            style:background={isPressed && key.pressed
                ? cssColor("inputColor")
                : "rgb(0 0 0 / 0.25)"}
        >
            {#if key.rotate === undefined}
                <div style:font>{key.id}</div>
            {:else}
                <svg
                    class="h-8 w-14 {key.rotate}"
                    viewBox="0 0 14 8"
                    aria-hidden="true"
                >
                    <path d="M7 0 14 8H0Z" fill="currentColor" />
                </svg>
            {/if}
        </div>
    {/each}
</div>

<style>
    .pad {
        --spacing: calc(var(--hud) * var(--scale));
    }

    .key:global(.rounded-tl-4) {
        border-top-left-radius: calc(var(--spacing) * 4);
    }
    .key:global(.rounded-tr-4) {
        border-top-right-radius: calc(var(--spacing) * 4);
    }
    .key:global(.rounded-bl-4) {
        border-bottom-left-radius: calc(var(--spacing) * 4);
    }
    .key:global(.rounded-br-4) {
        border-bottom-right-radius: calc(var(--spacing) * 4);
    }
</style>
