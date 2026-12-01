<script lang="ts">
    import { m0reColors } from "$lib/m0reColors";
    import {
        colorName,
        values,
        type Choice,
        type Color,
    } from "./settings.svelte";

    // Put this inside the relative element that wraps the control.
    //
    // TF2 clips panels to their parent, so there this can't be inside its row.
    // It has to be directly inside the scroll content, with a high zpos, and
    // pinned to its section at a fixed offset. It still scrolls with the setting.
    type Props = {
        setting: Choice | Color;
        label: string;
        onselect: (value: string) => void;
    };
    let { setting, label, onselect }: Props = $props();

    let element: HTMLElement | undefined = $state();
    let opensUp = $state(false);

    // Opens down, unless it only fits in its section above the control. This
    // ignores the scroll position, so it's always the same for each setting and
    // can be a fixed value in TF2, which can't check for space on screen.
    $effect(() => {
        const control = element?.parentElement?.getBoundingClientRect();
        const section = element?.closest("section")?.getBoundingClientRect();
        if (!element || !control || !section) return;

        const height = element.offsetHeight;
        opensUp =
            section.bottom - control.bottom < height &&
            control.top - section.top >= height;
    });
</script>

<div
    bind:this={element}
    class="absolute right-0 z-20 border border-dev-accent bg-dev-bg
        {opensUp ? 'bottom-full' : 'top-full'}
        {setting.type === 'choice' ? 'w-112' : ''}"
    role="group"
    aria-label={label}
>
    {#if setting.type === "color"}
        <div class="grid w-max grid-cols-5 gap-2 p-3">
            {#each m0reColors as color (color)}
                {@const isSelected = values[setting.id] === color}
                <button
                    class="grid size-22 place-items-center border-2 {color}
                        {isSelected
                        ? 'border-dev-accent'
                        : 'border-dev-line hover:border-dev-text'}"
                    aria-label={colorName(color)}
                    aria-pressed={isSelected}
                    onclick={() => onselect(color)}
                >
                    {#if isSelected}
                        <!-- the dark box keeps the tick visible on any color -->
                        <span
                            class="grid size-12 place-items-center bg-dev-bg text-u-9 font-bold text-dev-accent"
                            aria-hidden="true">✓</span
                        >
                    {/if}
                </button>
            {/each}
        </div>
    {:else}
        <div class="grid {setting.options.length > 6 ? 'grid-cols-2' : ''}">
            {#each setting.options as option (option)}
                {@const isSelected = values[setting.id] === option}
                <button
                    class="h-20 px-5 text-left text-u-10 whitespace-nowrap
                        {isSelected
                        ? 'bg-dev-accent font-bold text-dev-bg'
                        : 'hover:bg-dev-line'}"
                    aria-pressed={isSelected}
                    onclick={() => onselect(option)}>{option}</button
                >
            {/each}
        </div>
    {/if}
</div>
