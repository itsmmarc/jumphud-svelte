<script lang="ts">
    import { setValue, values, type Slider } from "./settings.svelte";

    // TF2 draws the HUD's cvar sliders (CCvarSlider), so they look the same in
    // both themes: a flat track, thumb and ticks in the scheme's Slider colors,
    // and the range under it. It has no number, since the menu can't read
    // cvars. Everything is where vgui's Slider.cpp draws it, measured in-game at
    // 1440p. The thumb is always 8 px wide, so it's wider at lower resolutions.
    type Props = { setting: Slider; name: string; describedBy?: string };
    let { setting, name, describedBy }: Props = $props();

    // In units. The panel is 140 wide, but its track stops a thumb short of it.
    const THUMB = 8 / 3;
    const TRACK = 140 - THUMB;
    const TICKS = 10;

    const units = (n: number) => `calc(var(--spacing) * ${n})`;
    const tick = (i: number) => THUMB / 2 + ((TRACK - THUMB) / TICKS) * i;
</script>

<div
    class="cvar-slider relative h-32 w-140 shrink-0"
    style:--thumb={units(THUMB)}
>
    <span
        class="track absolute top-8 left-0 h-4"
        style:width={units(TRACK)}
        aria-hidden="true"
    ></span>
    {#each { length: TICKS + 1 }, i (i)}
        <span
            class="tick absolute h-5 w-1"
            style:top={units(8 + THUMB)}
            style:left={units(tick(i))}
            aria-hidden="true"
        ></span>
    {/each}
    <input
        class="absolute top-2 left-0 h-16"
        style:width={units(TRACK)}
        type="range"
        min={setting.min}
        max={setting.max}
        step={setting.step ?? 1}
        value={Number(values[setting.id])}
        aria-label={name}
        aria-describedby={describedBy}
        oninput={(e) => setValue(setting.id, e.currentTarget.valueAsNumber)}
    />
    <div
        class="range pointer-events-none absolute top-20 left-0 flex justify-between"
        style:width={units(TRACK)}
        aria-hidden="true"
    >
        <span>{setting.min.toFixed(2)}</span>
        <span>{setting.max.toFixed(2)}</span>
    </div>
</div>

<style>
    .cvar-slider {
        --nob: rgb(229 228 214); /* Slider.NobColor, Button_Icon */
        --ticks: rgb(180 182 164); /* Slider.TextColor, Button_Panel_Heading */
    }

    .track {
        background: rgb(17 18 14); /* Slider.TrackColor, Toggle_Button_Edge as TF2 shows it */
    }

    .tick {
        background: var(--ticks);
    }

    /* DefaultVerySmall */
    .range {
        color: var(--ticks);
        font: calc(var(--spacing) * 9) / 1.2 Verdana, sans-serif;
        letter-spacing: normal;
    }

    input {
        appearance: none;
        margin: 0;
        background: transparent;
    }

    input::-webkit-slider-thumb {
        appearance: none;
        width: var(--thumb);
        height: calc(var(--spacing) * 16);
        border: 0;
        border-radius: 0;
        background: var(--nob);
    }

    input::-moz-range-thumb {
        width: var(--thumb);
        height: calc(var(--spacing) * 16);
        border: 0;
        border-radius: 0;
        background: var(--nob);
    }

    input:focus-visible {
        outline: 2px solid var(--color-dev-text);
    }
</style>
