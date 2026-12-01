<script lang="ts">
    import Popover from "./Popover.svelte";
    import Tags from "./Tags.svelte";
    import { crosshairFont } from "./fonts";
    import { getPreviewImage } from "./previewImages";
    import {
        colorName,
        getSettingContext,
        setValue,
        ui,
        values,
        type Choice,
        type Color,
        type Setting,
    } from "./settings.svelte";

    type Props = { setting: Setting };
    let { setting }: Props = $props();

    let value = $derived(values[setting.id]);
    let isOpen = $derived(ui.picker === setting.id);
    let fullName = $derived(
        `${getSettingContext(setting.id)}: ${setting.label}`,
    );

    function handlePicker() {
        ui.picker = isOpen ? null : setting.id;
    }
</script>

<!-- Labels are softer than their values. GroupList lists the text sizes. -->
{#if setting.type === "toggle"}
    <button
        class="flex h-22 w-full items-center justify-between gap-6 pr-6 pl-14 text-left text-u-11 text-dev-muted hover:bg-dev-surface hover:text-dev-text"
        role="switch"
        aria-checked={value === true}
        aria-label={fullName}
        onclick={() => setValue(setting.id, !value)}
    >
        {@render Label()}
        <span
            class="grid size-14 shrink-0 place-items-center border
                {value
                ? 'border-dev-accent bg-dev-accent text-dev-bg'
                : 'border-dev-control bg-dev-bg'}"
            aria-hidden="true"
        >
            {#if value}<span class="text-u-11 font-bold">✓</span>{/if}
        </span>
    </button>
{:else if setting.type === "choice" && setting.control === "tiles"}
    <div class="py-3 pr-6 pl-14">
        <div class="mb-3 text-u-11 text-dev-muted">{@render Label()}</div>
        {@render Tiles(setting)}
    </div>
{:else if setting.type === "choice" && setting.control === "grid"}
    <div
        class="flex items-start justify-between gap-6 py-3 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        <div class="flex h-20 items-center">{@render Label()}</div>
        {@render Grid(setting)}
    </div>
{:else if setting.type === "choice" && setting.control === "buttons"}
    {@const stacked = setting.options.join("").length > 16}
    <div
        class="pr-6 pl-14 text-u-11 text-dev-muted
            {stacked ? 'py-3' : 'flex h-24 items-center justify-between gap-6'}"
    >
        <div class={stacked ? "mb-3" : ""}>{@render Label()}</div>
        {@render Segments(setting)}
    </div>
{:else if setting.type === "slider"}
    <label
        class="flex h-24 items-center gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        {@render Label()}
        <input
            class="ml-auto w-112 accent-dev-accent"
            type="range"
            min={setting.min}
            max={setting.max}
            value={Number(value)}
            aria-label={fullName}
            oninput={(e) => setValue(setting.id, e.currentTarget.valueAsNumber)}
        />
        <span class="w-22 text-right font-medium text-dev-text">{value}</span>
    </label>
{:else}
    <div
        class="flex h-24 items-center justify-between gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
    >
        {@render Label()}
        {@render PickerControl(setting)}
    </div>
{/if}

{#snippet Label()}
    <span class="flex items-center gap-6">
        {setting.label}
        <Tags tags={setting.tags} />
    </span>
{/snippet}

<!-- Only the control opens the picker, so a popover is always next to the mouse. -->
{#snippet PickerControl(item: Choice | Color)}
    <div class="relative shrink-0" data-popover-anchor>
        <button
            class="flex h-20 items-center border font-medium text-dev-text
                {isOpen
                ? 'border-dev-accent'
                : 'border-dev-control hover:border-dev-text'}
                {item.type === 'color'
                ? `w-36 ${value}`
                : item.control === 'glyphs'
                  ? 'w-48 justify-between bg-dev-bg px-5'
                  : 'w-112 justify-between bg-dev-bg px-5 text-u-10 whitespace-nowrap'}"
            aria-expanded={isOpen}
            aria-label="{fullName}, {colorName(value)}"
            onclick={handlePicker}
        >
            {#if item.type === "choice"}
                {#if item.control === "glyphs"}
                    <span class="text-u-18" style:font-family={crosshairFont}
                        >{value}</span
                    >
                {:else}
                    {value}
                {/if}
                <span class="text-u-8 text-dev-muted" aria-hidden="true">▼</span
                >
            {/if}
        </button>
        {#if isOpen && ui.pickerPlacement === "setting"}
            <Popover setting={item} label={fullName} />
        {/if}
    </div>
{/snippet}

{#snippet Segments(choice: Choice)}
    <div
        class="flex h-20 border border-dev-control bg-dev-bg font-medium text-dev-text"
        role="group"
        aria-label={fullName}
    >
        {#each choice.options as option, i (option)}
            <button
                class="grow px-5 text-u-10 whitespace-nowrap border-dev-control
                {i > 0 ? 'border-l' : ''}
                    {value === option
                    ? 'bg-dev-accent font-bold text-dev-bg'
                    : 'hover:bg-dev-line'}"
                aria-pressed={value === option}
                onclick={() => setValue(choice.id, option)}>{option}</button
            >
        {/each}
    </div>
{/snippet}

<!-- Positions are in the same places as on the screen. -->
{#snippet Grid(choice: Choice)}
    <div
        class="grid gap-px border border-dev-control bg-dev-control font-medium text-dev-text"
        style:grid-template-columns="repeat({choice.columns ?? 2}, auto)"
        role="group"
        aria-label={fullName}
    >
        {#each choice.options as option (option)}
            <button
                class="h-20 px-5 text-u-10 whitespace-nowrap
                    {value === option
                    ? 'bg-dev-accent font-bold text-dev-bg'
                    : 'bg-dev-bg hover:bg-dev-line'}"
                aria-pressed={value === option}
                onclick={() => setValue(choice.id, option)}>{option}</button
            >
        {/each}
    </div>
{/snippet}

{#snippet Tiles(choice: Choice)}
    <div class="grid grid-cols-3 gap-4" role="radiogroup" aria-label={fullName}>
        {#each choice.options as option (option)}
            <label
                class="relative cursor-pointer border-2 text-center text-u-9
                    has-focus-visible:outline-2 has-focus-visible:outline-dev-text
                    {value === option
                    ? 'border-dev-accent bg-dev-accent font-bold text-dev-bg'
                    : 'border-dev-control bg-dev-bg hover:border-dev-text'}"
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
                    class="h-45 w-full bg-dev-surface
                        {['viewmodels', 'tfXhairStyle'].includes(choice.id)
                        ? 'object-contain'
                        : 'object-cover'}"
                />
                <span class="block py-2">{option}</span>
            </label>
        {/each}
    </div>
{/snippet}
