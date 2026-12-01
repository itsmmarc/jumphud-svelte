<script lang="ts">
    import Popover from "./Popover.svelte";
    import {
        colorName,
        getSettingContext,
        isInline,
        ui,
        values,
        type Choice,
        type Color,
        type Setting,
    } from "./settings.svelte";

    type Props = { setting: Setting };
    let { setting }: Props = $props();

    let control: HTMLButtonElement | undefined = $state();

    let value = $derived(values[setting.id]);
    let isOpen = $derived(ui.popover === setting.id);
    let fullName = $derived(
        `${getSettingContext(setting.id)}: ${setting.label}`,
    );

    function handleChange(newValue: string | boolean) {
        values[setting.id] = newValue;
    }

    function handlePopover() {
        ui.popover = isOpen ? null : setting.id;
    }

    function handleSelect(newValue: string) {
        handleChange(newValue);
        ui.popover = null;
        control?.focus();
    }
</script>

{#if setting.type === "toggle"}
    <button
        class="flex h-22 w-full items-center justify-between gap-6 px-6 text-left text-u-11 font-medium hover:bg-dev-surface"
        role="switch"
        aria-checked={value === true}
        aria-label={fullName}
        onclick={() => handleChange(!value)}
    >
        {setting.label}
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
{:else if setting.type === "choice" && setting.tiles}
    <div class="px-6 py-3">
        <div class="mb-3 text-u-11 font-medium">{setting.label}</div>
        {@render Tiles(setting)}
    </div>
{:else if setting.type === "choice" && isInline(setting)}
    {@const stacked = setting.options.join("").length > 16}
    <div
        class="px-6 text-u-11 font-medium
            {stacked
            ? 'py-3'
            : 'flex h-24 items-center justify-between gap-6'}"
    >
        <div class={stacked ? "mb-3" : ""}>{setting.label}</div>
        {@render Segments(setting)}
    </div>
{:else}
    <div
        class="flex h-24 items-center justify-between gap-6 px-6 text-u-11 font-medium"
    >
        <span>{setting.label}</span>
        {@render PopoverControl(setting)}
    </div>
{/if}

<!-- Only the control opens the popover, so it's always next to the mouse. -->
{#snippet PopoverControl(item: Choice | Color)}
    <div class="relative shrink-0" data-popover-anchor>
        <button
            bind:this={control}
            class="flex h-20 items-center border
                {isOpen
                ? 'border-dev-accent'
                : 'border-dev-control hover:border-dev-text'}
                {item.type === 'color'
                ? `w-36 ${value}`
                : 'w-112 justify-between bg-dev-bg px-5 text-u-10 whitespace-nowrap'}"
            aria-expanded={isOpen}
            aria-label="{fullName}, {colorName(value)}"
            onclick={handlePopover}
        >
            {#if item.type === "choice"}
                {value}
                <span class="text-u-8 text-dev-muted" aria-hidden="true">▼</span
                >
            {/if}
        </button>
        {#if isOpen}
            <Popover setting={item} label={fullName} onselect={handleSelect} />
        {/if}
    </div>
{/snippet}

{#snippet Segments(choice: Choice)}
    <div
        class="flex h-20 border border-dev-control bg-dev-bg"
        role="group"
        aria-label={fullName}
    >
        {#each choice.options as option (option)}
            <button
                class="grow px-5 text-u-10 whitespace-nowrap
                    {value === option
                    ? 'bg-dev-accent font-bold text-dev-bg'
                    : 'hover:bg-dev-line'}"
                aria-pressed={value === option}
                onclick={() => handleChange(option)}>{option}</button
            >
        {/each}
    </div>
{/snippet}

{#snippet Tiles(choice: Choice)}
    <div class="grid grid-cols-3 gap-4" role="group" aria-label={fullName}>
        {#each choice.options as option (option)}
            <button
                class="border-2 text-u-9
                    {value === option
                    ? 'border-dev-accent bg-dev-accent font-bold text-dev-bg'
                    : 'border-dev-control bg-dev-bg hover:border-dev-text'}"
                aria-pressed={value === option}
                onclick={() => handleChange(option)}
            >
                <!-- stands in for an in-game screenshot -->
                <span
                    class="dev-grid grid h-36 place-items-center bg-dev-surface font-normal text-dev-muted"
                    aria-hidden="true">image</span
                >
                <span class="block py-2">{option}</span>
            </button>
        {/each}
    </div>
{/snippet}
