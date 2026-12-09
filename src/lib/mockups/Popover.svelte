<script lang="ts">
    import PickerOptions from "./PickerOptions.svelte";
    import type { Choice, Color, SpeedoColor } from "./settings.svelte";

    // Put this inside the relative element that wraps the control.
    //
    // TF2 clips panels to their parent, so there this can't be inside its row.
    // It has to be directly inside the scroll content, with a high zpos, and
    // pinned to its section at a fixed offset. It still scrolls with the setting.
    type Props = { setting: Choice | Color | SpeedoColor; label: string };
    let { setting, label }: Props = $props();

    let element: HTMLElement | undefined = $state();
    let opensUp = $state(false);

    // Opens down, unless it would go past the end of its section, or the bottom
    // of the menu when the list is scrolled to the top. It only opens up if it
    // fits in its section. This ignores the current scroll position, so it's
    // always the same for each setting and can be a fixed value in TF2, which
    // can't check for space on screen.
    $effect(() => {
        const control = element?.parentElement?.getBoundingClientRect();
        const section = element?.closest("section")?.getBoundingClientRect();
        const list = element?.closest("[data-scroll]");
        if (!element || !control || !section || !list) return;

        const height = element.offsetHeight;
        const menuBottom =
            list.getBoundingClientRect().bottom - list.scrollTop;
        const spaceBelow =
            Math.min(section.bottom, menuBottom) - control.bottom;
        opensUp = spaceBelow < height && control.top - section.top >= height;
    });
</script>

<div
    bind:this={element}
    class="menu-popover absolute right-0 z-20 border border-dev-accent bg-dev-bg text-dev-text
        {opensUp ? 'bottom-full' : 'top-full'}
        {setting.type !== 'choice'
        ? ''
        : ['fonts', 'glyphs', 'sprays'].includes(setting.control)
          ? 'w-max'
          : 'w-140'}"
    role="group"
    aria-label={label}
>
    <PickerOptions {setting} />
</div>
