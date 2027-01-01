<script lang="ts">
    import { centerPrint, fonts } from "../fonts";
    import { u } from "../ingame/hud";
    import { values } from "../settings.svelte";

    // Text in the player's main or mono font, sized by a scheme font's "tall"
    type Props = {
        text: string | number;
        /** The scheme font's "tall" */
        size: number;
        isMono?: boolean;
        /** For "truncate", in TF2 units */
        maxWide?: number;
        class?: string;
    };
    let {
        text,
        size,
        isMono = false,
        maxWide,
        class: className = "",
    }: Props = $props();

    let name = $derived(String(isMono ? values.monoFont : values.mainFont));
    let em = $derived((size * centerPrint[name][1]) / centerPrint[name][0]);
</script>

<div
    class="whitespace-nowrap {className}"
    style:font-size={u(em)}
    style:max-width={maxWide === undefined ? undefined : u(maxWide)}
>
    <span style:font={fonts[name]}>{text}</span>
</div>
