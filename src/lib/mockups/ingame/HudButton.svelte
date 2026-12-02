<script lang="ts">
    import type { Snippet } from "svelte";
    import { font as cssFont, u, type SchemeFont } from "./hud";

    // A CExImageButton: white text that turns Menu_Accent on hover and press.
    // TF2 changes colors instantly, so there's no transition.
    type Props = {
        label?: string;
        font: SchemeFont;
        /** gamemenu.res "tooltip". +page.svelte shows it. */
        tip?: string;
        x?: string;
        y: number;
        wide: number;
        tall: number;
        align?: "west" | "center" | "east";
        insetX?: number;
        /** Set when the button is pinned to the right edge */
        right?: string;
        onclick?: () => void;
        children?: Snippet;
    };
    let {
        label,
        font,
        tip,
        x,
        y,
        wide,
        tall,
        align = "center",
        insetX = 0,
        right,
        onclick,
        children,
    }: Props = $props();

    const justify = { west: "start", center: "center", east: "end" };
</script>

<button
    class="hud-button absolute flex items-center whitespace-nowrap"
    style:left={right ? undefined : x}
    style:right
    style:top={u(y)}
    style:width={u(wide)}
    style:height={u(tall)}
    style:justify-content={justify[align]}
    style:padding-inline={u(insetX)}
    style:font={cssFont(font)}
    data-tip={tip}
    {onclick}
>
    {#if children}{@render children()}{:else}{label}{/if}
</button>

<style>
    .hud-button {
        color: white;
    }

    .hud-button:hover,
    .hud-button:active {
        color: rgb(98 219 220);
    }
</style>
