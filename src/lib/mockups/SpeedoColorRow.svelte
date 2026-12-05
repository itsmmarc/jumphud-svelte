<script lang="ts">
    import DynamicStripes from "./DynamicStripes.svelte";
    import Popover from "./Popover.svelte";
    import { rainbowSwatch } from "./rainbow.svelte";
    import {
        colorName,
        getSettingContext,
        ui,
        values,
        type SpeedoColor,
    } from "./settings.svelte";

    // One speedo's color. The swatch shows its static color, stripes of its
    // dynamic colors, or Rainbow's stripes, and its picker has Dynamic and
    // Rainbow above the colors. Picking a color switches the speedo to Static,
    // so in TF2 each color button also logs the mode.
    type Props = { setting: SpeedoColor };
    let { setting }: Props = $props();

    let mode = $derived(String(values[setting.id]));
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
                {mode === 'Static' ? values[setting.colorId] : ''}"
            style:background={mode === "Rainbow" ? rainbowSwatch : undefined}
            aria-expanded={isOpen}
            aria-label="{fullName}, {mode === 'Static'
                ? colorName(values[setting.colorId])
                : mode.toLowerCase()}"
            onclick={handlePicker}
        >
            {#if mode === "Dynamic"}
                <DynamicStripes ids={setting.dynamicIds} />
            {/if}
        </button>
        {#if isOpen && ui.pickerPlacement === "setting"}
            <Popover {setting} label={fullName} />
        {/if}
    </div>
</div>
