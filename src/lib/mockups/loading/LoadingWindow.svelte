<script lang="ts">
    import vac from "$lib/assets/loading/vac.png";
    import type { Box, WindowLayout } from "./loading";

    // The engine's loading window (see loading.ts). The parent's --spacing is 1
    // TF2 unit. --px is one of the window's own pixels: 1/1080 of the screen.
    type Props = {
        layout: WindowLayout;
        text: string;
        /** 0 to 1 */
        progress: number;
        isVac: boolean;
    };
    let { layout, text, progress, isVac }: Props = $props();

    let isFrame = $derived(layout.plate === "frame");

    // TF2's ProgressBar always draws 8 wide blocks with gaps of 4, 4 from its
    // top and bottom, and only whole ones. The HUD's scheme doesn't set their
    // color, so they're white. "fgcolor_override" would change this bar only.
    let track = $derived(
        isVac ? layout.progress : (layout.noVacProgress ?? layout.progress),
    );
    let blocks = $derived(Math.floor(Math.floor(track[2] / 12) * progress));

    const px = (n: number) => `calc(var(--px) * ${n})`;
    const place = ([x, y, wide, tall]: Box) =>
        `left: ${px(x)}; top: ${px(y)}; width: ${px(wide)}; height: ${px(tall)}`;
</script>

<!-- Not a <section>: the menu themes style those -->
<div
    class="loading-window absolute {layout.plate}"
    style:--tall={layout.fontTall ?? 18}
    style:width={px(layout.wide)}
    style:height={px(layout.tall + (isVac ? layout.vacTall : 0))}
    role="group"
    aria-label="Loading"
>
    {#if isFrame}
        <h2 class="title absolute">LOADING...</h2>
        <button class="close absolute" aria-label="Close">
            <svg viewBox="0 0 10 10" aria-hidden="true"
                ><path d="M1 1 9 9M9 1 1 9" /></svg
            >
        </button>
    {/if}

    <p class="absolute flex items-center" style={place(layout.info)}>{text}</p>

    <div
        class="track absolute"
        style={place(track)}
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
        class="cancel absolute flex items-center {isFrame
            ? ''
            : 'justify-center'}"
        style={place(layout.cancel)}>Cancel</button
    >

    {#if isVac && layout.vacIcon}
        <img
            class="absolute"
            src={vac}
            alt={layout.vacNote ? "" : "VAC-secured server"}
            style={place(layout.vacIcon)}
        />
        {#if layout.vacNote}
            <!-- VACInfoLabel. The new styles set shorter text, which only
                 English would have, unless each language gets its own. -->
            <p
                class="absolute flex items-center whitespace-pre-line {isFrame
                    ? ''
                    : 'dull'}"
                style={place(layout.vacNote)}
            >
                {isFrame
                    ? "Note: This server is VAC-secured.\n\nCheating will result in a permanent ban."
                    : "VAC-secured server"}
            </p>
        {/if}
    {/if}
</div>

<style>
    /* Default in sourcescheme.res: IBM Plex Sans Condensed, 18 tall, or
       LoadingWindow, 24 tall. The colors
       are how they look in-game, from a 1440p screenshot. */
    .loading-window {
        --px: calc(var(--spacing) * 480 / 1080);
        --edge: rgb(17 18 14);
        --rim: rgb(42 43 36);
        --well: rgb(31 32 27);
        /* 10 real pixels, as they are at 1440p */
        right: calc(var(--spacing) * 10 / 3);
        bottom: calc(var(--spacing) * 10 / 3);
        font: 400 calc(var(--px) * var(--tall) * 0.769) /
            calc(var(--px) * var(--tall))
            "IBM Plex Sans Condensed", "Arial Narrow", sans-serif;
        color: rgb(230 229 215);
        white-space: nowrap;

        :global(*) {
            font-family: inherit;
        }
    }

    /* FrameBorder: a rim that's 7 real pixels, around the well */
    .frame {
        border: calc(var(--spacing) / 3) solid var(--edge);
        background:
            linear-gradient(var(--edge), var(--edge)) 0 calc(var(--px) * 32) /
                100% calc(var(--px) * 1.5) no-repeat content-box,
            linear-gradient(var(--rim), var(--rim)) 0 0 / 100%
                calc(var(--px) * 32.5) no-repeat,
            var(--well);
        box-shadow:
            inset 0 1px rgb(68 69 63),
            inset 0 0 0 calc(var(--spacing) * 2) var(--rim);
        /* The border is inside the window's size, but the parts are placed
           from its corner */
        > :global(*) {
            translate: calc(var(--spacing) / -3) calc(var(--spacing) / -3);
        }
    }

    /* The menu's title bar as a plate: its gradient image, with the scheme's
       ButtonBorder. Square, since a rounded corner would show the menu. */
    .plate {
        background: linear-gradient(#383a30, #2b2c25);
        box-shadow:
            inset 0 0 0 1px var(--edge),
            inset 0 2px rgb(255 255 255 / 0.1);
    }

    .black {
        background: black;
    }

    /* UiBold, 20 tall */
    .title {
        top: calc(var(--px) * 9);
        left: calc(var(--px) * 16);
        font-size: calc(var(--px) * 15.4);
        font-weight: 700;
        line-height: calc(var(--px) * 20);
    }

    .close {
        top: calc(var(--px) * 10);
        left: calc(var(--px) * 359.5);
        width: calc(var(--px) * 10.5);
        height: calc(var(--px) * 10.5);

        svg {
            display: block;
            fill: none;
            stroke: currentColor;
            stroke-width: 1.7;
        }
    }

    .dull {
        color: rgb(181 183 165);
    }

    /* ButtonDepressedBorder, which every progress bar has */
    .track {
        background: rgb(20 20 17);
        box-shadow:
            inset 0 0 0 1px var(--edge),
            inset 0 2px rgb(0 0 0 / 0.45),
            inset 0 3px rgb(0 0 0 / 0.25);
    }

    .block {
        top: calc(var(--px) * 4);
        bottom: calc(var(--px) * 4);
        width: calc(var(--px) * 8);
        background: white;
    }

    /* The menu's lamp color */
    .plate .block,
    .black .block {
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
