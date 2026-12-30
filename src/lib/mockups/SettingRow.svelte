<script lang="ts">
    import { goto } from "$app/navigation";
    import CvarSlider from "./CvarSlider.svelte";
    import Popover from "./Popover.svelte";
    import SprayThumb from "./SprayThumb.svelte";
    import StepSlider from "./StepSlider.svelte";
    import Tags from "./Tags.svelte";
    import { crosshairFont, fonts } from "./fonts";
    import ToolTile from "./ingame/ToolTile.svelte";
    import { tempusSpeedoTools } from "./ingame/tools.svelte";
    import { getPreviewImage } from "./previewImages";
    import { rainbowSwatch } from "./rainbow.svelte";
    import {
        colorName,
        getSettingContext,
        setValue,
        ui,
        values,
        type Choice,
        type Color,
        type MenuButton,
        type Setting,
        type SpeedoColor,
        type SpeedoToggles,
    } from "./settings.svelte";

    // SpeedoColorRow shows speedo colors
    type Props = { setting: Exclude<Setting, SpeedoColor> };
    let { setting }: Props = $props();

    let value = $derived(values[setting.id]);
    let isOpen = $derived(ui.picker === setting.id);
    let fullName = $derived(
        `${getSettingContext(setting.id)}: ${setting.label}`,
    );

    // A note takes a second row. Toggles, sliders and pickers show it. So does
    // a spray's square swatch, which is two rows tall.
    let isSpray = $derived(
        setting.type === "choice" && setting.control === "sprays",
    );
    let rowHeight = $derived(setting.note || isSpray ? "h-48" : "h-24");
    let noteId = $derived(setting.note ? `${setting.id}-note` : undefined);

    // Default, Rainbow or Disabled
    let isExtra = $derived(
        setting.type === "color" &&
            (setting.extras ?? []).some((extra) => extra === value),
    );

    const TILE = 72;

    /**
     * The sizes of buttons that share a control. The lines between them are on
     * the edges of the tiles, so the first and last are 2 smaller, because the
     * control is 2 away from the tile's edges.
     */
    const trackSizes = (count: number, size: number) =>
        Array.from({ length: count }, (_, i) =>
            i === 0 || i === count - 1 ? size - 2 : size,
        );
    const gridTracks = (count: number, size: number) =>
        trackSizes(count, size)
            .map((track) => `minmax(0, ${track}fr)`)
            .join(" ");
    const units = (count: number) => `calc(var(--spacing) * ${count})`;

    /** Turns one speedo on or off, and keeps the letters in order */
    function handleSpeedo(item: SpeedoToggles, letter: string) {
        const isOn = (other: string) => String(value).includes(other);
        setValue(
            item.id,
            tempusSpeedoTools
                .map((tool) => tool.label)
                .filter((other) => isOn(other) !== (other === letter))
                .join(""),
        );
    }

    /** The Jump HUD page is the game without the pause menu */
    function handleOpenMenu(button: MenuButton) {
        ui.picker = null;
        ui.slotMenu = button.opens;
        goto("/jump");
    }

    function handlePicker() {
        ui.picker = isOpen ? null : setting.id;
    }
</script>

<!--
    Labels are softer than their values. GroupList lists the text sizes.

    Controls fit the background tiles: they're a number of tiles wide and 24-tall
    rows high, minus 2 on each side. The tiles' right edge is 4 from the right of
    the list, so controls are 6 from it (pr-6).
-->
{#if setting.type === "toggle"}
    <button
        class="menu-row flex {rowHeight} w-full items-center justify-between gap-6 pr-6 pl-14 text-left text-u-11 text-dev-muted hover:bg-dev-hover-row hover:text-dev-text"
        role="switch"
        aria-checked={value === true}
        aria-label={fullName}
        aria-describedby={noteId}
        onclick={() => setValue(setting.id, !value)}
    >
        {@render Label()}
        <span
            class="menu-check grid size-14 shrink-0 place-items-center border
                {value
                ? 'border-dev-selected bg-dev-selected text-dev-on-selected'
                : 'border-dev-control bg-dev-bg'}"
            data-on={value}
            aria-hidden="true"
        >
            {#if value}<span class="text-u-11 font-bold">✓</span>{/if}
        </span>
    </button>
{:else if setting.type === "choice" && setting.control === "tiles"}
    <div class="menu-row">
        {#if !setting.isLabelHidden}
            <div class="flex h-24 items-center pl-14 text-u-11 text-dev-muted">
                {@render Label()}
            </div>
        {/if}
        <!-- Starts its own background tiles, so each image is on one -->
        <div class="menu-panels flex justify-end pr-4">
            {@render Tiles(setting)}
        </div>
    </div>
{:else if setting.type === "choice" && setting.control === "grid"}
    <div
        class="menu-row flex items-start justify-between gap-6 py-2 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        <div class="flex h-20 items-center">{@render Label()}</div>
        {@render Grid(setting)}
    </div>
{:else if setting.type === "choice" && setting.control === "buttons"}
    <!-- Three buttons take 3 tiles, which leaves about 60 units for the label.
         These are rough widths: about 6 per letter, 46 per word tag, and 18
         for Restart's square (its 12 and the 6 gap). -->
    {@const labelWidth =
        setting.label.length * 6 +
        (setting.tags ?? []).reduce(
            (w, tag) => w + (tag === "Restart" ? 18 : 46),
            0,
        )}
    {@const stacked = setting.options.length > 2 && labelWidth > 60}
    <div
        class="menu-row pr-6 pl-14 text-u-11 text-dev-muted
            {stacked
            ? 'flex h-48 flex-col'
            : 'flex h-24 items-center justify-between gap-6'}"
    >
        <div class={stacked ? "flex h-24 items-center" : ""}>
            {@render Label()}
        </div>
        <div class={stacked ? "mt-2 self-end" : ""}>
            {@render Segments(setting)}
        </div>
    </div>
{:else if setting.type === "choice" && (setting.control === "opacity" || setting.control === "steps")}
    <div
        class="menu-row flex h-48 items-center justify-between gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        {@render Label()}
        <StepSlider {setting} name={fullName} />
    </div>
{:else if setting.type === "speedoToggles"}
    <div
        class="menu-row flex h-24 items-center justify-between gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        {@render Label()}
        <!-- The hotbar's buttons, one background tile wide -->
        <div
            class="menu-segments grid h-20 shrink-0 grid-cols-3 gap-px border border-dev-control bg-dev-control"
            style:width={units(TILE - 4)}
            role="group"
            aria-label={fullName}
        >
            {#each tempusSpeedoTools as tool (tool.id)}
                <ToolTile
                    {tool}
                    size={15}
                    saved={{
                        isOn: String(value).includes(tool.label),
                        name: `${fullName}, ${tool.name}`,
                        onpress: () => handleSpeedo(setting, tool.label),
                    }}
                />
            {/each}
        </div>
    </div>
{:else if setting.type === "button"}
    <div
        class="menu-row flex h-48 items-center justify-between gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        <span class="flex flex-col gap-2">
            {setting.label}
            <span id="{setting.id}-note" class="flex flex-col text-u-9">
                {#each setting.notes as note (note)}
                    <span>{note}</span>
                {/each}
            </span>
        </span>
        <!-- One background tile wide. In TF2, it runs jh_m_speedomenu, which
             closes this menu and the pause menu, then opens the other one. -->
        <button
            class="menu-button h-20 w-68 shrink-0 border border-dev-control bg-dev-bg text-u-10 font-medium whitespace-nowrap text-dev-text"
            aria-describedby="{setting.id}-note"
            onclick={() => handleOpenMenu(setting)}
        >
            {setting.text}
        </button>
    </div>
{:else if setting.type === "slider"}
    <!-- 34 tall, for the range under the track. The label lines up with it. -->
    <div
        class="menu-row flex h-34 items-start justify-between gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        <div class="flex h-24 items-center">{@render Label()}</div>
        <div class="mt-2">
            <CvarSlider {setting} name={fullName} describedBy={noteId} />
        </div>
    </div>
{:else}
    <div
        class="menu-row flex {rowHeight} items-center justify-between gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        {@render Label()}
        {@render PickerControl(setting)}
    </div>
{/if}

<!--
    A note is a second, smaller line. It keeps the label's soft color, but not
    its hover color, so the label still reads first. In TF2, it's another Label
    with a smaller font.
-->
{#snippet Label()}
    <span class="flex flex-col gap-2">
        <span class="flex items-center gap-6">
            {setting.label}
            <Tags tags={setting.tags} />
        </span>
        {#if setting.note}
            <span id={noteId} class="text-u-9 text-dev-muted">{setting.note}</span>
        {/if}
    </span>
{/snippet}

<!-- Only the control opens the picker, so a popover is always next to the mouse. -->
{#snippet PickerControl(item: Choice | Color)}
    <div class="relative shrink-0" data-popover-anchor>
        <button
            class="flex items-center border font-medium text-dev-text
                {item.type === 'choice' && item.control === 'sprays'
                ? 'size-44'
                : 'h-20'}
                {isOpen
                ? 'border-dev-accent'
                : 'border-dev-control'}
                {item.type === 'color'
                ? `menu-swatch w-68 ${isExtra ? 'justify-center bg-dev-bg text-u-10' : value}`
                : item.control === 'sprays'
                  ? 'menu-swatch overflow-hidden bg-dev-bg'
                  : item.control === 'glyphs'
                  ? 'menu-button w-68 justify-between bg-dev-bg px-5'
                  : 'menu-button w-140 justify-between bg-dev-bg px-5 text-u-10 whitespace-nowrap'}"
            style:background={value === "Rainbow" ? rainbowSwatch : undefined}
            aria-expanded={isOpen}
            aria-label="{fullName}, {colorName(value)}"
            aria-describedby={noteId}
            onclick={handlePicker}
        >
            <!-- Rainbow shows itself, but the others need their names -->
            {#if item.type === "choice" && item.control === "sprays"}
                <SprayThumb id={item.id} option={value} class="size-full" />
            {:else if value === "Default" || value === "Disabled"}{value}{/if}
            {#if item.type === "choice" && item.control !== "sprays"}
                {#if item.control === "glyphs"}
                    <span class="text-u-18" style:font-family={crosshairFont}
                        >{value}</span
                    >
                {:else if item.control === "fonts"}
                    <!-- In its own font, like in the list. The longest names
                         only fit because their fonts are narrow. -->
                    <span
                        class="tracking-normal"
                        style:font={fonts[String(value)]}>{value}</span
                    >
                {:else}
                    {value}
                {/if}
                <span class="text-u-8 text-dev-muted" aria-hidden="true">▼</span
                >
            {/if}
        </button>
        {#if isOpen}
            <Popover setting={item} label={fullName} />
        {/if}
    </div>
{/snippet}

{#snippet Segments(choice: Choice)}
    <div
        class="menu-segments flex h-20 border border-dev-control bg-dev-bg font-medium text-dev-text"
        style:width={units(choice.options.length * TILE - 4)}
        role="group"
        aria-label={fullName}
    >
        {#each choice.options as option, i (option)}
            <button
                class="menu-option min-w-0 text-u-10 whitespace-nowrap border-dev-control
                {i > 0 ? 'border-l' : ''}
                    {value === option
                    ? 'bg-dev-selected font-bold text-dev-on-selected'
                    : 'hover:bg-dev-hover hover:text-dev-on-hover'}"
                style:flex="{trackSizes(choice.options.length, TILE)[i]} 0 0"
                aria-pressed={value === option}
                onclick={() => setValue(choice.id, option)}>{option}</button
            >
        {/each}
    </div>
{/snippet}

<!-- Positions are in the same places as on the screen. -->
{#snippet Grid(choice: Choice)}
    {@const columns = choice.columns ?? 2}
    {@const rows = Math.ceil(choice.options.length / columns)}
    <!-- Short options, like sizes, are half a tile wide -->
    {@const size = columns > 3 ? TILE / 2 : TILE}
    <div
        class="menu-segments grid gap-px border border-dev-control bg-dev-control font-medium text-dev-text"
        style:width={units(columns * size - 4)}
        style:height={units(rows * 24 - 4)}
        style:grid-template-columns={gridTracks(columns, size)}
        style:grid-template-rows={gridTracks(rows, 24)}
        role="group"
        aria-label={fullName}
    >
        {#each choice.options as option (option)}
            <button
                class="menu-option text-u-10 whitespace-nowrap
                    {value === option
                    ? 'bg-dev-selected font-bold text-dev-on-selected'
                    : 'bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
                aria-pressed={value === option}
                onclick={() => setValue(choice.id, option)}>{option}</button
            >
        {/each}
    </div>
{/snippet}

{#snippet Tiles(choice: Choice)}
    <div
        class="grid auto-rows-[--spacing(72)]"
        style:grid-template-columns="repeat({Math.min(
            choice.options.length,
            4,
        )}, {units(TILE)})"
        role="radiogroup"
        aria-label={fullName}
    >
        {#each choice.options as option (option)}
            <label
                class="menu-tile relative m-2 flex cursor-pointer flex-col border-2 text-center text-u-9
                    has-focus-visible:outline-2 has-focus-visible:outline-dev-text
                    {value === option
                    ? 'border-dev-selected bg-dev-selected font-bold text-dev-on-selected'
                    : 'border-dev-control bg-dev-bg hover:bg-dev-hover hover:text-dev-on-hover'}"
                data-selected={value === option}
            >
                <input
                    class="sr-only"
                    type="radio"
                    name={choice.id}
                    checked={value === option}
                    onchange={() => setValue(choice.id, option)}
                />
                <img
                    src={getPreviewImage(choice.id, option)}
                    alt=""
                    class="min-h-0 w-full grow bg-dev-surface
                        {['viewmodels', 'tfXhairStyle'].includes(choice.id)
                        ? 'object-contain'
                        : 'object-cover'}
                        {option === 'Detailed' ? 'object-left' : ''}
                        {choice.id === 'viewmodels' ? 'object-right' : ''}"
                />
                <span class="menu-tile-label block py-2">{option}</span>
            </label>
        {/each}
    </div>
{/snippet}
