<script lang="ts">
    import type { Snippet } from "svelte";
    import { setAfterReload, values, type Slider } from "./settings.svelte";

    // For sliders that aren't cvars (isStepped). TF2 can't drag those, so they
    // have buttons that change the value by 0.1 or 0.01 instead. The Tempus
    // Speedo's preview can be clicked too (see PositionPicker).
    //
    // In TF2, each value has an alias that logs its files. It also redefines
    // what these four buttons do, and a saved file restores that on startup.
    type Props = { setting: Slider; name: string; label: Snippet };
    let { setting, name, label }: Props = $props();

    let value = $derived(Number(values[setting.id]));

    function handleStep(change: number) {
        // Whole hundredths, so adding 0.01 doesn't drift
        const next = Math.round((value + change) * 100) / 100;
        setAfterReload(
            setting.id,
            Math.min(Math.max(next, setting.min), setting.max),
        );
    }
</script>

<div
    class="menu-row flex h-48 items-center justify-between gap-6 pr-6 pl-14 text-u-11 text-dev-muted"
>
    {@render label()}
    <div class="flex shrink-0 items-center gap-2">
        {@render Step(-0.1, "−.10")}
        {@render Step(-0.01, "−.01")}
        <span
            class="w-30 text-center text-u-14 font-bold text-dev-text"
            aria-live="polite">{value.toFixed(2)}</span
        >
        {@render Step(0.01, "+.01")}
        {@render Step(0.1, "+.10")}
    </div>
</div>

{#snippet Step(change: number, text: string)}
    <button
        class="menu-button h-20 w-28 border border-dev-control bg-dev-bg text-u-10 font-medium whitespace-nowrap text-dev-text"
        aria-label="{name}, {change > 0 ? 'add' : 'subtract'} {Math.abs(change)}"
        onclick={() => handleStep(change)}>{text}</button
    >
{/snippet}
