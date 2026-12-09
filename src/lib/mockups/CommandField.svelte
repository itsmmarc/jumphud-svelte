<script lang="ts">
    import { fonts } from "./fonts";
    import { values } from "./settings.svelte";

    // A command to copy. In TF2, a TextEntry with "editable" "0" and
    // "selectallonfocus" "1", so a click selects it all for Ctrl+C. Whether a
    // TextEntry that can't be edited still copies needs testing in-game.
    // It uses the HUD's mono font, like the console. 12 tall with 7-unit text,
    // so the longest bind (+jh_spraypaint_magenta) fits in the colors popover.
    type Props = { command: string; class?: string };
    let { command, class: className = "" }: Props = $props();
</script>

<input
    class="h-12 w-full min-w-0 border border-dev-control bg-dev-bg px-3 text-dev-text selection:bg-dev-selected selection:text-dev-on-selected focus:border-dev-accent focus:outline-none {className}"
    style:font={fonts[String(values.monoFont)]}
    style:font-size="calc(var(--spacing) * 7)"
    readonly
    value={command}
    aria-label="Command to copy"
    onfocus={(e) => e.currentTarget.select()}
/>
