<script lang="ts">
    import Text from "../scoreboard/Text.svelte";

    // Two labels with the same text, because TF2 only sets the letter: red, with green on top in
    // a font that only draws "A" and "+". The font's other letters have to be blank glyphs: if
    // they're missing, Windows may draw them from another font.
    // %rating% in mvmcreditsubpanel.res, %ratingscore% in wavecompletesummarypanel.res.
    type Props = {
        grade: string;
        /** The scheme font's "tall" */
        size: number;
        good: string;
        bad: string;
    };
    let { grade, size, good, bad }: Props = $props();

    let hasGreen = $derived(grade.startsWith("A"));
</script>

<div class="grid">
    <div class="[grid-area:1/1]" style:color={bad}>
        <Text text={grade} {size} />
    </div>
    {#if hasGreen}
        <div
            class="[grid-area:1/1] text-shadow-none"
            style:color={good}
            aria-hidden="true"
        >
            <Text text={grade} {size} />
        </div>
    {/if}
</div>
