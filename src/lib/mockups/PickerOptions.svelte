<script lang="ts" module>
    /**
     * Each list's scroll position. In TF2, a list is a hidden panel that keeps
     * its position (hud_reloadscheme doesn't reset it), so it reopens where it
     * was left. It can't scroll to the selected option by itself.
     */
    const scrollPositions = new Map<string, number>();
</script>

<script lang="ts">
    import { m0reColors } from "$lib/m0reColors";
    import DynamicStripes from "./DynamicStripes.svelte";
    import SprayThumb from "./SprayThumb.svelte";
    import { crosshairFont, fonts } from "./fonts";
    import { rainbowSwatch } from "./rainbow.svelte";
    import {
        colorName,
        colorVar,
        setValue,
        sprayFamilies,
        tempusSprayDefaults,
        ui,
        values,
        type Choice,
        type Color,
        type SpeedoColor,
    } from "./settings.svelte";

    type Props = { setting: Choice | Color | SpeedoColor };
    let { setting }: Props = $props();

    // Reopens where it was left, like the hidden panel in TF2
    let list: HTMLElement | undefined = $state();
    $effect(() => {
        if (list) list.scrollTop = scrollPositions.get(setting.id) ?? 0;
    });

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
        ui.picker = null;
    }
</script>

{#if setting.type === "speedoColor"}
    <div class="px-3 pt-3">
        <!-- Divided like every list: 1 px of the popover between the items -->
        <div class="grid gap-px">
            {#each ["Dynamic", "Rainbow"] as mode (mode)}
                {@const isSelected = values[setting.id] === mode}
                <button
                    class="menu-item flex h-20 w-full items-center gap-5 px-5 text-left text-u-10
                        {isSelected
                        ? 'bg-dev-selected font-bold text-dev-on-selected'
                        : 'bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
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
        </div>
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
    <div class="px-3 pt-3">
        <!-- Divided like every list: 1 px of the popover between the items -->
        <div class="grid gap-px">
            {#each setting.extras as extra (extra)}
                {@const isSelected = values[setting.id] === extra}
                <button
                    class="menu-item flex h-20 w-full items-center gap-5 px-5 text-left text-u-10
                        {isSelected
                        ? 'bg-dev-selected font-bold text-dev-on-selected'
                        : 'bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
                    aria-pressed={isSelected}
                    onclick={() => handleSelect(extra)}
                >
                    <span
                        class="block h-12 w-22 shrink-0 border border-dev-line
                            {extra === 'Disabled'
                            ? 'disabled-swatch bg-dev-bg'
                            : ''}"
                        style:background={extra === "Rainbow"
                            ? rainbowSwatch
                            : extra === "Default"
                              ? colorVar(setting.defaultLook ?? "bg-m0re-white")
                              : undefined}
                        aria-hidden="true"
                    ></span>
                    {extra}
                </button>
            {/each}
        </div>
        <h3
            class="menu-heading flex h-16 items-end px-2 text-u-10 font-medium text-dev-muted"
        >
            Colors
        </h3>
        <div class="border-b w-full border-dev-line"></div>
    </div>
{/if}

{#if setting.type === "choice" && setting.control === "sprays"}
    <!-- Like a color's Default row, with the slot's own decal as its swatch,
         then the sprays as tiles like the colors, with square images (64,
         inside the 2 border). 4 columns of 68 fit the list column, even with
         a scrollbar. Long names wrap, like a TF2 label with "wrap" "1".
         Each texture's versions go down its column. -->
    {@const isDefault = values[setting.id] === "Default"}
    <div class="px-3 pt-3">
        <button
            class="menu-item flex h-20 w-full items-center gap-5 px-5 text-left text-u-10
                {isDefault
                ? 'bg-dev-selected font-bold text-dev-on-selected'
                : 'bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
            aria-pressed={isDefault}
            onclick={() => handleSelect("Default")}
        >
            <SprayThumb
                id={setting.id}
                option="Default"
                class="size-12 shrink-0 border border-dev-line"
            />
            Default ({tempusSprayDefaults[setting.id]})
        </button>
        <h3
            class="menu-heading flex h-16 items-end px-2 text-u-10 font-medium text-dev-muted"
        >
            Sprays
        </h3>
        <div class="border-b w-full border-dev-line"></div>
    </div>
    <!-- A column per texture: its tile, then its FB and WH versions, which
         share its image, as tiles with a strip of it, cropped (in TF2, the
         full image in a box the strip's height, which clips it). 18 tall, so
         the popover fits the list in TF2. -->
    {#snippet sprayTile(option: string, isVersion: boolean)}
        {@const isSelected = values[setting.id] === option}
        <button
            class="menu-tile flex flex-col border-2 text-center text-u-9
                {isSelected
                ? 'border-dev-selected bg-dev-selected font-bold text-dev-on-selected'
                : 'border-dev-control bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
            data-selected={isSelected}
            aria-pressed={isSelected}
            onclick={() => handleSelect(option)}
        >
            <SprayThumb
                id={setting.id}
                {option}
                strip={isVersion}
                class="w-full {isVersion ? 'h-18' : 'aspect-square'}"
            />
            <span
                class="menu-tile-label flex grow items-center justify-center px-2 py-2 leading-tight wrap-anywhere"
            >
                {option}
            </span>
        </button>
    {/snippet}
    <div class="grid w-max grid-cols-[repeat(4,--spacing(68))] items-start gap-2 p-3">
        {#each sprayFamilies(setting.options.slice(1).map(String)) as { name, versions } (name)}
            <div class="flex flex-col gap-2">
                {@render sprayTile(name, false)}
                {#each versions as version (version)}
                    {@render sprayTile(version, true)}
                {/each}
            </div>
        {/each}
    </div>
{:else if setting.type === "color" || setting.type === "speedoColor"}
    <!-- Small radio tiles, like SettingRow's, with the color in place of the
         image. Each is named, so they're easy to tell apart. 5 columns, so the
         20 colors make 4 rows, and wide enough for the themes' tile labels. -->
    <div class="grid w-max grid-cols-[repeat(5,--spacing(44))] gap-2 p-3">
        {#each m0reColors as color (color)}
            {@const isSelected = isColorSelected(color)}
            <button
                class="menu-tile flex flex-col border-2 text-center text-u-9
                    {isSelected
                    ? 'border-dev-selected bg-dev-selected font-bold text-dev-on-selected'
                    : 'border-dev-control bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
                data-selected={isSelected}
                aria-pressed={isSelected}
                onclick={() => handleSelect(color, colorId)}
            >
                <span class="block h-16 w-full {color}"></span>
                <span class="menu-tile-label block py-2 capitalize">
                    {colorName(color)}
                </span>
            </button>
        {/each}
    </div>
{:else if setting.control === "glyphs"}
    <!-- 11 columns fit all 88 crosshairs in 8 rows -->
    <div class="grid w-max grid-cols-11 gap-px p-3">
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
    <!-- The font list is capped at 10 rows and scrolls. In TF2, it's a
         CExScrollingEditablePanel inside the scrolling page (user-tested).
         Its items are divided by 1 px of the popover, like the save/tele lists. -->
    <div
        bind:this={list}
        class="grid gap-px
            {showsFonts ? 'max-h-200 overflow-y-auto scrollbar-thin' : ''}
            {!showsFonts && isLong && hasShortOptions ? 'grid-cols-2' : ''}"
        onscroll={() => list && scrollPositions.set(setting.id, list.scrollTop)}
    >
        {#if setting.optionGroups}
            <!-- A small heading over each group: the hotbar's text, with a
                 line under it like the color pickers' Static label. In TF2,
                 a label in the scrolling list, so it scrolls away. -->
            {#each setting.optionGroups as group (group.title)}
                <h3
                    class="menu-heading flex h-11 items-end border-b border-dev-line px-5 text-u-9 font-medium text-dev-muted"
                >
                    {group.title}
                </h3>
                {#each group.options as option (option)}
                    {@render Option(option)}
                {/each}
            {/each}
        {:else}
            {#each setting.options as option (option)}
                {@render Option(option)}
            {/each}
        {/if}
    </div>
{/if}

{#snippet Option(option: string)}
    {@const isSelected = values[setting.id] === option}
    <button
        class="menu-item h-20 px-5 text-left text-u-10 whitespace-nowrap
            {isSelected
            ? 'bg-dev-selected font-bold text-dev-on-selected'
            : 'bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
        aria-pressed={isSelected}
        onclick={() => handleSelect(option)}
    >
        {#if showsFonts}
            <div class="flex justify-between gap-4" style:font={fonts[option]}>
                <!-- app.css sets a font on every element, so these need to
                     inherit the row's font -->
                <div style:font-family="inherit">{option}</div>
                <div class="text-right" style:font-family="inherit">
                    0123456789
                </div>
            </div>
        {:else}
            {option}
        {/if}
    </button>
{/snippet}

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
