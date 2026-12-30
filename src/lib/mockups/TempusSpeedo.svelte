<script lang="ts">
    import { centerPrint, fonts } from "./fonts";
    import {
        cssColor,
        opacities,
        sliderNumber,
        tempusSpeedoBgLeft,
        tempusSpeedoBgTall,
        tempusSpeedoBgTop,
        values,
    } from "./settings.svelte";

    // The Tempus plugin's speedo, on the HUD's tempusspeedobg.res: 80 x 24, 91
    // below the middle by default. Its settings move and resize it, and set its
    // bgcolor_override and PaintBackgroundType (2 is rounded). The text starts 3
    // below the top, and some fonts' lines are taller than 18, so they can go
    // past the bottom.
    //
    // The parent's --spacing and --hud are 1 HUD unit.
    type Props = {
        /** Which speeds to show, as their letters: H, V and A */
        shown: string[];
        /** The screen's width in HUD units */
        wide?: number;
        /** Where the background is, if a HUD reload hasn't moved it yet */
        background?: { x: number; y: number };
    };
    let { shown, wide = 640, background }: Props = $props();

    // Horizontal, vertical, then absolute, which matches them
    const speeds: Record<string, number> = { H: 520, V: 390, A: 650 };

    // The horizontal speedo on its own has no letter in front, and starts
    // further in (measured from a screenshot)
    let isLabeled = $derived(shown.join("") !== "H");
    // Center centers each line. Elsewhere, they're left aligned.
    let isCentered = $derived(values.tempusSpeedoXoff === "Center");

    let mainFont = $derived(fonts[String(values.mainFont)]);
    let [printTall, printEm, printBaseline] = $derived(
        centerPrint[String(values.mainFont)],
    );
    // "2 Speedos" -> 2
    let tall = $derived(
        tempusSpeedoBgTall(parseInt(String(values.tempusSpeedoLines))),
    );
    let text = $derived({
        x: sliderNumber("tempusSpeedoXoff"),
        y: sliderNumber("tempusSpeedoYoff"),
    });
    const place = (at: { x: number; y: number }) =>
        `left: calc(var(--spacing) * ${tempusSpeedoBgLeft(at.x, wide)});
         top: calc(var(--spacing) * ${tempusSpeedoBgTop(at.y, tall)})`;
</script>

{#if values.tempusSpeedoBg}
    <div
        class="absolute w-80 {values.tempusSpeedoRounded ? 'rounded-lg' : ''}"
        style={place(background ?? text)}
        style:height="calc(var(--spacing) * {tall})"
        style:background="rgb(0 0 0 / {opacities[
            String(values.tempusSpeedoOpacity)
        ]})"
    ></div>
{/if}
<div
    class="absolute w-80 pt-3 {isCentered
        ? ''
        : isLabeled
          ? 'pl-2'
          : 'pl-11'}"
    style={place(text)}
    style:color={cssColor("tempusSpeedoColor")}
    data-tempus-speedo
>
    {#each shown as letter (letter)}
        <!-- The empty box is as tall as the text above the baseline, so the
             text sits where TF2 puts it -->
        <div
            class="tempus-speed flex items-baseline whitespace-nowrap {isCentered
                ? 'justify-center'
                : ''}"
            style:height="calc(var(--hud) * {printTall})"
            style:font-size="calc(var(--hud) * {printEm})"
            style:mix-blend-mode={values.tempusSpeedoAdditive
                ? "plus-lighter"
                : undefined}
        >
            <span style:height="calc(var(--hud) * {printBaseline})"></span>
            <span style="font: {mainFont}; line-height: 0"
                >{isLabeled ? `${letter}: ` : ""}{speeds[letter]}{values.tempusSpeedoSuffix
                    ? " u/s"
                    : ""}</span
            >
        </div>
    {/each}
</div>
