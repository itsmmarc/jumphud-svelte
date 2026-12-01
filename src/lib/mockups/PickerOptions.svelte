<script lang="ts">
    import { m0reColors } from "$lib/m0reColors";
    import { crosshairFont, fonts } from "./fonts";
    import {
        colorName,
        setValue,
        ui,
        values,
        type Choice,
        type Color,
    } from "./settings.svelte";

    type Props = {
        setting: Choice | Color;
        /** For the panel under the preview, which has room for color names. */
        inPanel?: boolean;
    };
    let { setting, inPanel = false }: Props = $props();

    let showsFonts = $derived(
        setting.type === "choice" && setting.control === "fonts",
    );
    let isLong = $derived(
        setting.type === "choice" && setting.options.length > 6,
    );
    // A popover is only wide enough for two columns if every option is short
    let hasShortOptions = $derived(
        setting.type === "choice" &&
            setting.options.every((option) => option.length <= 6),
    );

    function handleSelect(value: string) {
        setValue(setting.id, value);
        // the picker is about to close, so move focus back to its control
        document
            .querySelector<HTMLElement>(
                '[data-popover-anchor] > [aria-expanded="true"]',
            )
            ?.focus();
        if (ui.pickerPlacement == "setting") ui.picker = null;
    }
</script>

{#if setting.type === "color" && inPanel}
    <!-- 7 columns in A and 5 in B -->
    <div
        class="grid grid-cols-[repeat(auto-fill,minmax(--spacing(36),1fr))] gap-2 p-4"
    >
        {#each m0reColors as color (color)}
            {@const isSelected = values[setting.id] === color}
            <button
                class="border text-u-8
                    {isSelected
                    ? 'border-dev-selected bg-dev-selected font-bold text-dev-on-selected'
                    : 'border-dev-control bg-dev-bg hover:border-dev-hover-edge hover:bg-dev-hover hover:text-dev-on-hover'}"
                aria-pressed={isSelected}
                onclick={() => handleSelect(color)}
            >
                <span class="block h-16 border-b border-dev-bg {color}"></span>
                <span class="block py-2 capitalize">{colorName(color)}</span>
            </button>
        {/each}
    </div>
{:else if setting.type === "color"}
    <div class="grid w-max grid-cols-5 gap-2 p-3">
        {#each m0reColors as color (color)}
            {@const isSelected = values[setting.id] === color}
            <button
                class="menu-color grid size-22 place-items-center border-2 {color}
                    {isSelected
                    ? 'border-dev-accent'
                    : 'border-dev-line hover:border-dev-hover-edge'}"
                aria-label={colorName(color)}
                aria-pressed={isSelected}
                onclick={() => handleSelect(color)}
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
{:else if setting.control === "glyphs"}
    <!-- 11 columns fit all 88 crosshairs in 8 rows -->
    <div
        class="grid gap-px p-3
            {inPanel
            ? 'grid-cols-[repeat(auto-fill,minmax(--spacing(20),1fr))]'
            : 'w-max grid-cols-11'}"
    >
        {#each setting.options as option (option)}
            {@const isSelected = values[setting.id] === option}
            <button
                class="menu-item menu-glyph grid h-20 min-w-20 place-items-center text-u-18 leading-none
                    {isSelected
                    ? 'bg-dev-selected text-dev-on-selected'
                    : 'hover:bg-dev-hover hover:text-dev-on-hover'}"
                aria-label="Style {option}"
                aria-pressed={isSelected}
                onclick={() => handleSelect(option)}
            >
                <span style:font-family={crosshairFont}>{option}</span>
            </button>
        {/each}
    </div>
{:else}
    <div
        class="grid
            {inPanel ? 'gap-2 p-4' : ''}
            {showsFonts
            ? ''
            : inPanel && isLong
              ? 'grid-cols-3'
              : inPanel || (isLong && hasShortOptions)
                ? 'grid-cols-2'
                : ''}"
    >
        {#each setting.options as option (option)}
            {@const isSelected = values[setting.id] === option}
            <button
                class="menu-item h-20 px-5 text-left text-u-10 whitespace-nowrap
                    {isSelected
                    ? 'bg-dev-selected font-bold text-dev-on-selected'
                    : inPanel
                      ? 'bg-dev-surface hover:bg-dev-hover hover:text-dev-on-hover'
                      : 'hover:bg-dev-hover hover:text-dev-on-hover'}"
                aria-pressed={isSelected}
                onclick={() => handleSelect(option)}
            >
                {#if showsFonts}
                    <div
                        class="flex justify-between gap-4"
                        style:font={fonts[option]}
                    >
                        <!-- app.css sets a font on every element, so these
                             need to inherit the row's font -->
                        <div style:font-family="inherit">{option}</div>
                        <div class="text-right" style:font-family="inherit">
                            0123456789
                        </div>
                    </div>
                {:else}
                    {option}
                {/if}
            </button>
        {/each}
    </div>
{/if}
