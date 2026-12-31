<script lang="ts">
    import { centerPrint, fonts } from "../fonts";
    import { u } from "../ingame/hud";
    import { values } from "../settings.svelte";

    // Text in the player's main or mono font, sized by its scheme font's "tall",
    // so every font choice has its real size.
    type Props = {
        text: string | number;
        /** The scheme font's "tall" */
        size: number;
        isMono?: boolean;
        class?: string;
    };
    let { text, size, isMono = false, class: className = "" }: Props = $props();

    let name = $derived(String(isMono ? values.monoFont : values.mainFont));
    let em = $derived((size * centerPrint[name][1]) / centerPrint[name][0]);
</script>

<div class="whitespace-nowrap {className}" style:font-size={u(em)}>
    <span style:font={fonts[name]}>{text}</span>
</div>
