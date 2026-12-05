<script lang="ts">
    import { m0reColors } from "$lib/m0reColors";
    import DynamicStripes from "./DynamicStripes.svelte";
    import { crosshairFont, fonts } from "./fonts";
    import { rainbowSwatch } from "./rainbow.svelte";
    import {
        colorName,
        setValue,
        ui,
        values,
        type Choice,
        type Color,
        type SpeedoColor,
    } from "./settings.svelte";

    type Props = {
        setting: Choice | Color | SpeedoColor;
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

    // A speedo's picker has Dynamic and Rainbow above its colors, which set its
    // static color
    let colorId = $derived(
        setting.type === "speedoColor" ? setting.colorId : setting.id,
    );
    let isStatic = $derived(
        setting.type !== "speedoColor" || values[setting.id] === "Static",
    );
    const isColorSelected = (color: string) =>
        isStatic && values[colorId] === color;

    function handleSelect(value: string, id = setting.id) {
        setValue(id, value);
        // the picker is about to close, so move focus back to its control
        document
            .querySelector<HTMLElement>(
                '[data-popover-anchor] > [aria-expanded="true"]',
            )
            ?.focus();
        if (ui.pickerPlacement == "setting") ui.picker = null;
    }
</script>

{#if setting.type === "speedoColor"}
    <div class={inPanel ? "px-4 pt-4" : "px-3 pt-3"}>
        {#each ["Dynamic", "Rainbow"] as mode (mode)}
            {@const isSelected = values[setting.id] === mode}
            <button
                class="menu-item flex h-20 w-full items-center gap-5 px-5 text-left text-u-10
                    {isSelected
                    ? 'bg-dev-selected font-bold text-dev-on-selected'
                    : 'hover:bg-dev-hover hover:text-dev-on-hover'}"
                aria-pressed={isSelected}
                onclick={() => handleSelect(mode)}
            >
                <span
                    class="block h-12 w-22 shrink-0 border border-dev-line"
                    style:background={mode === "Rainbow"
                        ? rainbowSwatch
                        : undefined}
                >
                    {#if mode === "Dynamic"}
                        <DynamicStripes ids={setting.dynamicIds} />
                    {/if}
                </span>
                {mode}
            </button>
        {/each}
        <!-- The colors below are the speedo's static color. A label in TF2. -->
        <h3
            class="menu-heading flex h-16 items-end px-2 text-u-10 font-medium text-dev-muted"
        >
            Static
        </h3>
        <div class="border-b w-full border-dev-line"></div>
    </div>
{/if}

{#if setting.type === "color" && setting.extras}
    <!-- Like a speedo's Dynamic row. The swatch shows what each one looks like. -->
    <div class={inPanel ? "px-4 pt-4" : "px-3 pt-3"}>
        {#each setting.extras as extra (extra)}
            {@const isSelected = values[setting.id] === extra}
            <button
                class="menu-item flex h-20 w-full items-center gap-5 px-5 text-left text-u-10
                    {isSelected
                    ? 'bg-dev-selected font-bold text-dev-on-selected'
                    : 'hover:bg-dev-hover hover:text-dev-on-hover'}"
                aria-pressed={isSelected}
                onclick={() => handleSelect(extra)}
            >
                <span
                    class="block h-12 w-22 shrink-0 border border-dev-line
                        {extra === 'Disabled' ? 'disabled-swatch bg-dev-bg' : ''}"
                    style:background={extra === "Rainbow"
                        ? rainbowSwatch
                        : extra === "Default"
                          ? `var(--color-${setting.defaultLook?.replace("bg-", "")})`
                          : undefined}
                    aria-hidden="true"
                ></span>
                {extra}
            </button>
        {/each}
        <h3
            class="menu-heading flex h-16 items-end px-2 text-u-10 font-medium text-dev-muted"
        >
            Colors
        </h3>
        <div class="border-b w-full border-dev-line"></div>
    </div>
{/if}

{#if (setting.type === "color" || setting.type === "speedoColor") && inPanel}
    <!-- 7 columns in A and 5 in B -->
    <div
        class="grid grid-cols-[repeat(auto-fill,minmax(--spacing(36),1fr))] gap-2 p-4"
    >
        {#each m0reColors as color (color)}
            {@const isSelected = isColorSelected(color)}
            <button
                class="border text-u-8
                    {isSelected
                    ? 'border-dev-selected bg-dev-selected font-bold text-dev-on-selected'
                    : 'border-dev-control bg-dev-bg hover:border-dev-hover-edge hover:bg-dev-hover hover:text-dev-on-hover'}"
                aria-pressed={isSelected}
                onclick={() => handleSelect(color, colorId)}
            >
                <span class="block h-16 border-b border-dev-bg {color}"></span>
                <span class="block py-2 capitalize">{colorName(color)}</span>
            </button>
        {/each}
    </div>
{:else if setting.type === "color" || setting.type === "speedoColor"}
    <div class="grid w-max grid-cols-5 gap-2 p-3">
        {#each m0reColors as color (color)}
            {@const isSelected = isColorSelected(color)}
            <button
                class="menu-color grid size-22 place-items-center border-2 {color}
                    {isSelected
                    ? 'border-dev-accent'
                    : 'border-dev-line hover:border-dev-hover-edge'}"
                aria-label={colorName(color)}
                aria-pressed={isSelected}
                onclick={() => handleSelect(color, colorId)}
            >
                {#if isSelected}
                    <!-- the dark box keeps the tick visible on any color -->
                    <span
                        class="grid size-12 place-items-center bg-dev-bg text-u-9 font-bold text-dev-accent"
                        aria-hidden="true"
                    >
                        ✓
                    </span>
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

<style>
    /* Disabled's swatch is crossed out */
    .disabled-swatch {
        background-image: linear-gradient(
            to top right,
            transparent calc(50% - 1px),
            var(--color-dev-muted) 50%,
            transparent calc(50% + 1px)
        );
    }
</style>
