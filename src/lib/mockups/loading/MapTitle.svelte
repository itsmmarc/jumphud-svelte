<script lang="ts">
    import { centerPrint, fonts } from "../fonts";
    import { u } from "../ingame/hud";
    import { values } from "../settings.svelte";
    import type { LoadingMap, LoadingStyle } from "./loading";

    // The map's name and type: MapLabel and MapType in statsummary.res. In TF2:
    // - they can't have a shadow, so a light image needs something behind them.
    // - a label's background can fit its text: "auto_wide_tocontents" "1", with
    //   the padding from "textinsetx" and "textalignment" "center". To center
    //   that label, it's pinned to the middle of a panel in the middle of the
    //   screen (PIN_CENTER_TOP). Untested in-game.
    // - a plate can't tell whether a map has a type, so it would leave a gap or
    //   an empty plate on jump maps. The styles with fitted plates leave it out.
    type Props = { map: LoadingMap; style: LoadingStyle["id"] };
    let { map, style }: Props = $props();

    /** How tall the name's font is. TeamMenuBold, the old one, is 36. */
    const talls = { current: 28, old: 36, nameplate: 28, bar: 22, corner: 23 };

    let mainFont = $derived(String(values.mainFont));
    /** A font's em size, from its "tall" */
    let em = $derived(centerPrint[mainFont][1] / centerPrint[mainFont][0]);
</script>

{#if style === "bar"}
    <div class="bar-top absolute inset-x-0 top-0"></div>
{:else if style === "current"}
    <div class="fade absolute inset-x-0 bottom-0"></div>
{/if}

<h1
    class="name {style} absolute flex items-center justify-center whitespace-nowrap"
    style:font-size={u(talls[style] * em)}
>
    <span style:font={fonts[mainFont]}>{map.name}</span>
</h1>

{#if map.type && style !== "nameplate" && style !== "corner"}
    <p
        class="type {style}-type absolute flex items-center whitespace-nowrap"
        style:font-size={u((style === "old" ? 36 : 12) * em)}
    >
        <span style:font={fonts[mainFont]}>{map.type}</span>
    </p>
{/if}

<style>
    .name {
        color: rgb(230 229 215);
    }

    .current,
    .current-type {
        left: calc(var(--spacing) * 8);
        justify-content: flex-start;
    }

    .current {
        bottom: calc(var(--spacing) * 7);
        height: calc(var(--spacing) * 28);
    }

    .old {
        inset: calc(var(--spacing) * 60) 0 auto;
        height: calc(var(--spacing) * 40);
        color: white;
    }

    /* The menu's title bar as a plate: a 9-slice image border on the label */
    .nameplate,
    .corner,
    .bar-top {
        background: linear-gradient(#383a30, #2b2c25);
        box-shadow:
            inset 0 0 0 1px #11120e,
            inset 0 2px rgb(255 255 255 / 0.1);
    }

    .nameplate,
    .corner {
        border-radius: calc(var(--spacing) * 1);
    }

    .nameplate {
        top: calc(var(--spacing) * 16);
        left: 50%;
        height: calc(var(--spacing) * 36);
        padding-inline: calc(var(--spacing) * 12);
        translate: -50%;
    }

    /* As tall as the loading window, and about as far from the corner */
    .corner {
        bottom: calc(var(--spacing) * 3);
        left: calc(var(--spacing) * 3);
        height: calc(var(--spacing) * 28);
        padding-inline: calc(var(--spacing) * 10);
    }

    .bar,
    .bar-top {
        height: calc(var(--spacing) * 28);
    }

    .bar {
        inset: 0 0 auto;
    }

    /* An image in the HUD (tools/make_loading_fade.py): solid black for 42 units,
       behind the loading window, then a smoothstep to nothing */
    .fade {
        height: calc(var(--spacing) * 104);
        background: linear-gradient(
            to top,
            rgb(0 0 0 / 1) 40.4%,
            rgb(0 0 0 / 0.957) 47.8%,
            rgb(0 0 0 / 0.844) 55.3%,
            rgb(0 0 0 / 0.684) 62.7%,
            rgb(0 0 0 / 0.5) 70.2%,
            rgb(0 0 0 / 0.316) 77.6%,
            rgb(0 0 0 / 0.156) 85.1%,
            rgb(0 0 0 / 0.043) 92.5%,
            rgb(0 0 0 / 0.0) 100.0%
        );
    }

    .type {
        color: rgb(181 183 165);
    }

    /* "Gray" */
    .current-type,
    .old-type {
        color: rgb(174 178 178);
    }

    .current-type {
        bottom: calc(var(--spacing) * 33);
        height: calc(var(--spacing) * 16);
    }

    .old-type {
        inset: calc(var(--spacing) * 25) 0 auto;
        height: calc(var(--spacing) * 40);
        justify-content: center;
    }

    .bar-type {
        inset: 0 calc(var(--spacing) * 12) auto auto;
        height: calc(var(--spacing) * 28);
    }
</style>
