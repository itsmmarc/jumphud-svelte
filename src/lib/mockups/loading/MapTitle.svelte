<script lang="ts">
    import { centerPrint, fonts } from "../fonts";
    import { u } from "../ingame/hud";
    import { values } from "../settings.svelte";

    // The map's name and type: MapLabel and MapType in statsummary.res. In TF2
    // they can't have a shadow, so a light image needs something behind them.
    type Props = {
        /** %maplabel%, which TF2 makes from the file's name */
        name: string;
        /** %maptype%. Jump maps don't have one. */
        type?: string;
    };
    let { name, type }: Props = $props();

    let mainFont = $derived(String(values.mainFont));
    /** A font's em size, from its "tall" */
    let em = $derived(centerPrint[mainFont][1] / centerPrint[mainFont][0]);
</script>

<div class="fade absolute inset-x-0 bottom-0"></div>

<h1
    class="name absolute flex items-center whitespace-nowrap"
    style:font-size={u(28 * em)}
>
    <span style:font={fonts[mainFont]}>{name}</span>
</h1>

{#if type}
    <p
        class="type absolute flex items-center whitespace-nowrap"
        style:font-size={u(12 * em)}
    >
        <span style:font={fonts[mainFont]}>{type}</span>
    </p>
{/if}

<style>
    .name {
        bottom: calc(var(--spacing) * 7);
        left: calc(var(--spacing) * 8);
        height: calc(var(--spacing) * 28);
        color: rgb(230 229 215);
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

    /* "Gray" */
    .type {
        bottom: calc(var(--spacing) * 33);
        left: calc(var(--spacing) * 8);
        height: calc(var(--spacing) * 16);
        color: rgb(174 178 178);
    }
</style>
