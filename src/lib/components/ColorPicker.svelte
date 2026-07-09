<script lang="ts">
    import CloseButton from "./CloseButton.svelte";
    import { m0reColors, type M0reColor } from "$lib/m0reColors";

    type Props = { defaultColor?: M0reColor };
    let { defaultColor = "bg-m0re-white" }: Props = $props();

    let pickedColor: M0reColor = $state(defaultColor);
    let isOpen = $state(false);
</script>

<div>
    <button
        class="w-12 h-12 {pickedColor}"
        onclick={() => (isOpen = !isOpen)}
        aria-label="color-picker"
    >
    </button>

    {#if isOpen}
        <div class="absolute top-46 p-2 bg-transparent-black z-1">
            <h2 class="text-4xl bg-black mb-2">Colors</h2>
            <CloseButton
                class="absolute top-2 right-2"
                size="medium"
                onclick={() => (isOpen = false)}
            />
            <div
                class=" grid grid-cols-5 gap-2 items-center justify-items-center"
            >
                {#each m0reColors as color, i (i)}
                    {@render SingleColorPicker(color, "w-10 h-10")}
                {/each}
            </div>
        </div>
    {/if}
</div>

{#snippet SingleColorPicker(color: M0reColor, styleClass: string)}
    <button
        class="{styleClass} {color} 
        {pickedColor == color ? 'border-selected' : 'border-black'}
            hover:border-gray-400 border-2"
        aria-label={color}
        onclick={() => {
            pickedColor = color;
            isOpen = false;
        }}
    ></button>
{/snippet}
