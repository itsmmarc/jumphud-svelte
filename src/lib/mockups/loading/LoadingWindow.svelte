<script lang="ts">
    // The engine's loading window (see routes/loading). The parent's --spacing is 1
    // TF2 unit. --px is one of the window's own pixels: 1/1080 of the screen.
    type Props = {
        text: string;
        /** 0 to 1 */
        progress: number;
    };
    let { text, progress }: Props = $props();

    // TF2's ProgressBar always draws 8 wide blocks with gaps of 4, 4 from its
    // top and bottom, and only whole ones
    const barWide = 320;
    let blocks = $derived(Math.floor(Math.floor(barWide / 12) * progress));

    const px = (n: number) => `calc(var(--px) * ${n})`;
    const place = (x: number, y: number, wide: number, tall: number) =>
        `left: ${px(x)}; top: ${px(y)}; width: ${px(wide)}; height: ${px(tall)}`;
</script>

<!-- Not a <section>: the menu themes style those -->
<div class="loading-window absolute" role="group" aria-label="Loading">
    <p class="absolute flex items-center" style={place(0, 0, 418, 28)}>
        {text}
    </p>

    <div
        class="track absolute"
        style={place(0, 34, barWide, 32)}
        role="progressbar"
        aria-label="Loading"
        aria-valuenow={Math.round(progress * 100)}
        aria-valuemin="0"
        aria-valuemax="100"
    >
        {#each { length: blocks }, i (i)}
            <div class="block absolute" style:left={px(4 + i * 12)}></div>
        {/each}
    </div>

    <button
        class="cancel absolute flex items-center justify-center"
        style={place(328, 34, 90, 32)}>Cancel</button
    >
</div>

<style>
    /* LoadingWindow in sourcescheme.res: IBM Plex Sans Condensed, 24 tall. The
       colors are how they look in-game, from a 1440p screenshot. */
    .loading-window {
        --px: calc(var(--spacing) * 480 / 1080);
        --edge: rgb(17 18 14);
        /* 10 real pixels, as they are at 1440p */
        right: calc(var(--spacing) * 10 / 3);
        bottom: calc(var(--spacing) * 10 / 3);
        width: calc(var(--px) * 424);
        height: calc(var(--px) * 72);
        background: black;
        font: 400 calc(var(--px) * 24 * 0.769) / calc(var(--px) * 24)
            "IBM Plex Sans Condensed", "Arial Narrow", sans-serif;
        color: rgb(230 229 215);
        white-space: nowrap;

        :global(*) {
            font-family: inherit;
        }
    }

    /* ButtonDepressedBorder, which every progress bar has */
    .track {
        background: rgb(20 20 17);
        box-shadow:
            inset 0 0 0 1px var(--edge),
            inset 0 2px rgb(0 0 0 / 0.45),
            inset 0 3px rgb(0 0 0 / 0.25);
    }

    /* The menu's lamp color */
    .block {
        top: calc(var(--px) * 4);
        bottom: calc(var(--px) * 4);
        width: calc(var(--px) * 8);
        background: rgb(143 195 31);
    }

    /* The scheme's button, which turns green on hover */
    .cancel {
        padding-inline: calc(var(--px) * 6);
        background: rgb(56 59 47);
        box-shadow:
            inset 0 0 0 1px var(--edge),
            inset 0 2px rgb(102 104 94 / 0.8);

        &:hover {
            background: rgb(143 195 31);
            color: rgb(23 26 13);
        }
    }
</style>
