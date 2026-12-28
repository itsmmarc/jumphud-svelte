<script lang="ts">
    import {
        opacities,
        setAfterReload,
        values,
        type Choice,
    } from "./settings.svelte";

    // A slider with a step per option: the HUD's black colors ("opacity"), or
    // the options' own text ("steps"). It isn't a cvar, so in TF2 it's a fake
    // one: an invisible button per step, each with an alias that logs its value
    // and where the thumb goes. It can't be dragged, and moves once the HUD has
    // reloaded.
    //
    // It has the shape of the HUD's cvar sliders. New shades it (themes.css),
    // so its track and thumb would be images in TF2. Old leaves it flat.
    type Props = { setting: Choice; name: string };
    let { setting, name }: Props = $props();

    // In units, like the HUD's slider
    const WIDE = 140;
    const THUMB = 8;

    let count = $derived(setting.options.length);
    let current = $derived(setting.options.indexOf(String(values[setting.id])));

    // The first and last marks are half a thumb from the ends
    let gap = $derived((WIDE - THUMB) / (count - 1));

    const units = (n: number) => `calc(var(--spacing) * ${n})`;
    const center = (i: number) => THUMB / 2 + gap * i;
    // Each button reaches halfway to the next step, but not past the ends
    const left = (i: number) => Math.max(center(i) - gap / 2, 0);
    const right = (i: number) => Math.min(center(i) + gap / 2, WIDE);
    const caption = (option: string) =>
        setting.control === "opacity"
            ? `${Math.round(opacities[option] * 100)}%`
            : option;
</script>

<div
    class="step-slider relative h-34 shrink-0"
    style:width={units(WIDE)}
    role="group"
    aria-label={name}
>
    <span class="step-track absolute inset-x-0 top-6 h-4" aria-hidden="true"
    ></span>
    {#each setting.options as option, i (option)}
        <button
            class="group absolute inset-y-0"
            style:left={units(left(i))}
            style:width={units(right(i) - left(i))}
            aria-label={caption(option)}
            aria-pressed={i === current}
            onclick={() => setAfterReload(setting.id, option)}
        >
            <span
                class="step-mark absolute top-14 h-5 w-1 -translate-x-1/2 bg-dev-muted group-hover:bg-dev-accent"
                style:left={units(center(i) - left(i))}
            ></span>
        </button>
    {/each}
    <span
        class="step-thumb pointer-events-none absolute top-0 h-16 w-8 -translate-x-1/2 bg-dev-text"
        style:left={units(center(current))}
        aria-hidden="true"
    ></span>
    <div
        class="pointer-events-none absolute inset-x-0 top-21 flex justify-between text-u-9"
        aria-hidden="true"
    >
        <span>{caption(setting.options[0])}</span>
        <!-- Too many steps to tell the value from the thumb -->
        {#if setting.control === "steps"}
            <span
                class="absolute inset-x-0 text-center font-bold text-dev-text"
                >{caption(setting.options[current])}</span
            >
        {/if}
        <span>{caption(setting.options[count - 1])}</span>
    </div>
</div>

<style>
    /* The New theme's dark edge. Old's menu is already black. */
    .step-track {
        background: var(--edge, var(--color-dev-line));
    }
</style>
