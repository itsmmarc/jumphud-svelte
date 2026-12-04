<script lang="ts">
    import DynamicStripes from "./DynamicStripes.svelte";
    import Popover from "./Popover.svelte";
    import {
        colorName,
        getSettingContext,
        ui,
        values,
        type SpeedoColor,
    } from "./settings.svelte";

    // One speedo's color. The swatch shows its static color, or stripes of its
    // dynamic colors, and its picker has Dynamic above the colors. Picking a
    // color switches the speedo to Static, so in TF2 each color button also
    // logs the mode.
    type Props = { setting: SpeedoColor };
    let { setting }: Props = $props();

    let isDynamic = $derived(values[setting.id] === "Dynamic");
    let isOpen = $derived(ui.picker === setting.id);
    let fullName = $derived(
        `${getSettingContext(setting.id)}: ${setting.label}`,
    );

    function handlePicker() {
        ui.picker = isOpen ? null : setting.id;
    }
</script>

<!-- Sizes match SettingRow's color rows -->
<div
    class="menu-row flex h-24 items-center justify-between gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
>
    {setting.label}
    <div class="relative shrink-0" data-popover-anchor>
        <button
            class="menu-swatch flex h-20 w-68 border
                {isOpen ? 'border-dev-accent' : 'border-dev-control'}
                {isDynamic ? '' : values[setting.colorId]}"
            aria-expanded={isOpen}
            aria-label="{fullName}, {isDynamic
                ? 'dynamic'
                : colorName(values[setting.colorId])}"
            onclick={handlePicker}
        >
            {#if isDynamic}
                <DynamicStripes ids={setting.dynamicIds} />
            {/if}
        </button>
        {#if isOpen && ui.pickerPlacement === "setting"}
            <Popover {setting} label={fullName} />
        {/if}
    </div>
</div>
