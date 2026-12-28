<script lang="ts">
    import { untrack } from "svelte";
    import CasualHud from "./CasualHud.svelte";
    import Crosshair from "./Crosshair.svelte";
    import InputDisplay from "./InputDisplay.svelte";
    import SpeedoBars from "./SpeedoBars.svelte";
    import SpeedoStack from "./SpeedoStack.svelte";
    import { previewBackground } from "./backgrounds";
    import { centerPrint, fonts } from "./fonts";
    import { getPreviewImage } from "./previewImages";
    import {
        barKey,
        digitsKey,
        animateColors,
        isColorKey,
        pauseRainbow,
        resetRainbow,
        updateRainbow,
    } from "./rainbow.svelte";
    import { toggles } from "./ingame/tools.svelte";
    import {
        cssColor,
        opacities,
        speedoModeId,
        sliderNumber,
        tempusSpeedoBgTall,
        tempusSpeedoBgTop,
        values,
    } from "./settings.svelte";
    import { getSpeeds, type PlayerClass } from "./speeds";

    // A 4:3 TF2 screen (640 x 480 units). Sizes and positions are from JumpHUD's
    // files, or measured from 1440p screenshots, where 1 unit is 3 pixels.
    type Props = {
        cls: PlayerClass;
        /** Shows things that only appear at times, such as the damage indicator. */
        sectionId?: string;
        zoom?: number;
        /** Which height on the screen to center when zoomed in. */
        centerY?: number;
    };
    let { cls, sectionId, zoom = 1, centerY = 240 }: Props = $props();

    let mainFont = $derived(fonts[String(values.mainFont)]);
    let monoFont = $derived(fonts[String(values.monoFont)]);

    let chatAtTop = $derived(values.chatPosition === "Top");
    // "Middle Right" -> ["Middle", "Right"]
    let tempus = $derived(String(values.tempusPosition).split(" "));
    // Nothing moves out of the way. Players choose what goes where.
    let tempusX = $derived(tempus[1] === "Left" ? "left-5" : "right-5");
    let tempusY = $derived(
        { Top: "top-5", Middle: "bottom-140", Bottom: "bottom-5" }[tempus[0]],
    );

    // Horizontal, vertical, then absolute, which matches them
    const tempusSpeeds: Record<string, number> = { H: 520, V: 390, A: 650 };
    // "2 Speedos" -> 2
    let tempusLines = $derived(parseInt(String(values.tempusSpeedoLines)));
    let tempusTall = $derived(tempusSpeedoBgTall(tempusLines));
    // Its own section always shows it. With no section open, the preview is
    // like the game: only the speedos enabled on spawn, on the background if
    // that's on.
    let isTempusSection = $derived(sectionId === "tempusSpeedo");
    // The Casual section shows the HUD in Casual Mode, which has none of the
    // jump parts. The crosshair and Team Status are the same in both.
    let isCasual = $derived(sectionId === "casual");
    let showTempus = $derived(isTempusSection || !sectionId);
    // The ones enabled on spawn. Without that, its own section shows as many as
    // the background fits.
    let tempusShown = $derived.by(() => {
        if (values.tempusSpeedoAuto) return [...String(values.tempusSpeedoSpawn)];
        return isTempusSection ? [..."HVA".slice(0, tempusLines)] : [];
    });
    let [printTall, printEm, printBaseline] = $derived(
        centerPrint[String(values.mainFont)],
    );

    // Separate in-game settings show and hide the numbers and bars. Only the
    // Speedo Bars section shows the bars, and it hides the numbers.
    let showBars = $derived(sectionId === "bars");
    // The crosshair sections only show the HUD's crosshair
    let isCrosshair = $derived(
        ["xhair", "tfXhair"].includes(sectionId ?? ""),
    );
    let ammoCount = $derived(cls === "soldier" ? 4 : 8);
    let reserveAmmoCount = $derived(cls === "soldier" ? 20 : 24);

    // Only the speedo sections move, so other previews aren't distracting
    let isMoving = $derived(
        ["soldier", "demoman", "bars"].includes(sectionId ?? ""),
    );
    let time: number | null = $state(null);
    let speeds = $derived(getSpeeds(cls, sectionId, time));

    $effect(() => {
        if (!isMoving) return;

        let frame = requestAnimationFrame(function update(now) {
            time = now / 1000;
            updateRainbow(time, rainbowKeys);
            frame = requestAnimationFrame(update);
        });
        return () => {
            cancelAnimationFrame(frame);
            pauseRainbow((key) => !isColorKey(key));
            time = null;
        };
    });

    // Each speedo has its own Rainbow choice. TF2 only changes a material's
    // color while it's being drawn.
    let rainbowKeys = $derived(
        Object.keys(speeds)
            .filter(
                (speedo) =>
                    values[speedoModeId(showBars ? "bar" : cls, speedo)] ===
                    "Rainbow",
            )
            .flatMap((speedo) =>
                showBars
                    ? [barKey(speedo)]
                    : [digitsKey(cls, speedo, "l"), digitsKey(cls, speedo, "r")],
            ),
    );
    // A string, so this only runs when the list changes, not every frame
    let rainbowList = $derived(rainbowKeys.join("|"));
    $effect(() => {
        const keep = rainbowList.split("|");
        untrack(() =>
            resetRainbow((key) => !isColorKey(key) && !keep.includes(key)),
        );
    });

    // The damage indicator only shows in the Jump section
    $effect(() =>
        animateColors(
            ["damageColor"],
            (id) => sectionId === "jump" && values[id] === "Rainbow",
        ),
    );

    // A guess: the plugin has its own rainbow, which this copies the HUD's for
    $effect(() =>
        animateColors(
            ["tempusSpeedoColor"],
            (id) =>
                showTempus &&
                tempusShown.length > 0 &&
                values[id] === "Rainbow",
        ),
    );

    // Every second marker is darker
    const chargeMarkers = [0, 18, 35, 52, 70, 87, 105, 122, 139];
</script>

<div class="scene relative aspect-4/3 w-full overflow-hidden text-white">
    <div
        class="screen absolute h-480 w-640 bg-cover bg-center"
        style:--zoom={zoom}
        style:--center-y={centerY}
        style:background-image="url({previewBackground})"
    >
        {#if sectionId === "general" || isCasual}
            <!-- Cropped, because the image has a gray background below it -->
            <div
                class="absolute top-0 left-160 w-320 overflow-hidden
                    {values.teamStyle === 'Large' ? 'h-26' : 'h-15'}"
            >
                <img
                    src={getPreviewImage("teamStyle", values.teamStyle)}
                    alt=""
                    class="w-full"
                />
            </div>
        {/if}

        {#if isCasual}
            <CasualHud font={mainFont} {chatAtTop} />
        {:else}
            {@render JumpText()}
        {/if}

        {#if showTempus}
            <!-- The Tempus speedo, in its own section and the overview, on
                 tempusspeedobg.res: 80 x 24, 91 below the middle by default.
                 The section moves and resizes it, and sets its bgcolor_override
                 and PaintBackgroundType (2 is rounded). The text starts 3 below
                 the top, and some fonts' lines are taller than 18, so they can
                 go past the bottom. -->
            <div
                class="absolute left-280 w-80 pt-3
                    {values.tempusSpeedoRounded ? 'rounded-lg' : ''}"
                style:top="calc(var(--spacing) * {tempusSpeedoBgTop(
                    sliderNumber("tempusSpeedoYoff"),
                    tempusTall,
                )})"
                style:height="calc(var(--spacing) * {tempusTall})"
                style:background={values.tempusSpeedoBg
                    ? `rgb(0 0 0 / ${opacities[String(values.tempusSpeedoOpacity)]})`
                    : undefined}
                style:color={cssColor("tempusSpeedoColor")}
            >
                {#each tempusShown as letter (letter)}
                    <!-- The empty box is as tall as the text above the
                         baseline, so the text sits where TF2 puts it -->
                    <div
                        class="tempus-speed flex items-baseline justify-center"
                        style:height="calc(var(--hud) * {printTall})"
                        style:font-size="calc(var(--hud) * {printEm})"
                        style:mix-blend-mode={values.tempusSpeedoAdditive
                            ? "plus-lighter"
                            : undefined}
                    >
                        <span
                            style:height="calc(var(--hud) * {printBaseline})"
                        ></span>
                        <span style="font: {mainFont}; line-height: 0"
                            >{tempusSpeeds[letter]}</span
                        >
                    </div>
                {/each}
            </div>
        {/if}

        {#if !isCrosshair && !values.xhairVisible}
            <!-- Guess: its size. It's always the same, because the menu can't
                 read TF2's crosshair cvars. -->
            <img
                src={getPreviewImage("tfXhairStyle", "Default")}
                alt=""
                class="absolute top-1/2 left-1/2 size-32 -translate-1/2"
            />
        {/if}
        {#if sectionId !== "tfXhair"}
            <Crosshair isHitting={sectionId === "xhair"} />
        {/if}

        {#if sectionId === "jump" && values.damageColor !== "Disabled"}
            <!-- In-game, this turns around the crosshair to show the direction. -->
            <div class="absolute top-1/2 left-1/2 rotate-40">
                <div
                    class="damage absolute bottom-53 -left-6.5 h-51 w-13"
                    style:color={cssColor("damageColor")}
                ></div>
            </div>
        {/if}

        {#if showBars}
            <div class="absolute top-183 left-275 h-113 w-91">
                <SpeedoBars {speeds} />
            </div>
        {:else if !isCrosshair && !isTempusSection && !isCasual}
            <!-- centered 54 below the crosshair. Hidden in the Tempus Speedo
                 section, so only the plugin's speedo shows there. -->
            <div class="absolute top-294 left-1/2 -translate-1/2">
                <SpeedoStack {cls} font={mainFont} {speeds} />
            </div>
        {/if}

        {#if !isCasual}
            <div class="absolute top-346 left-1/2 flex -translate-1/2 items-center">
                <!-- the hotbar's Ammo key hides it, whatever the style -->
                {#if toggles.ammo}
                    <div class="shadow-text text-u-28">
                        <div style:font={mainFont}>
                            {ammoCount}
                        </div>
                    </div>
                {/if}
                <div class="ml-5">
                    {#if toggles.ammo && values.ammoStyle === "Clip & Reserve"}
                        <div class="shadow-text text-u-14">
                            <div style:font={mainFont}>
                                {reserveAmmoCount}
                            </div>
                        </div>
                    {/if}
                </div>
            </div>
        {/if}
        <div class="absolute top-372 left-1/2 flex -translate-1/2 items-center">
            {#if sectionId === "jumpDemoman" && values.stickyCount}
                <!-- As while a sticky arms, like the sticky timer. White otherwise. -->
                <div
                    class="shadow-text mr-5 text-u-14"
                    style:color={cssColor("stickyArmColor")}
                >
                    <div style:font={mainFont}>3</div>
                </div>
            {/if}
        </div>

        {#if cls === "demoman"}
            <div class="absolute top-359 left-250 h-4 w-140 bg-black/25">
                {#if sectionId === "general" || sectionId?.startsWith("jump")}
                    <div class="h-full w-1/3 bg-white"></div>
                {/if}
                {#if values.chargeMarkers}
                    {#each chargeMarkers as x, i (x)}
                        <div
                            class="absolute inset-y-0 w-1
                                {i % 2 ? 'bg-black/25' : 'bg-[#aeb2b2]'}"
                            style:left="calc(var(--hud) * {x})"
                        ></div>
                    {/each}
                {/if}
            </div>
        {/if}
        {#if sectionId === "jumpSoldier" && values.rocketTimer}
            {@const vertical = values.rocketTimerStyle === "Vertical"}
            <div
                class="absolute bg-black/40
                    {vertical
                    ? 'top-229 left-333 h-22 w-2'
                    : 'top-253 left-309 h-2 w-22'}"
            >
                <div
                    class="absolute bottom-0 left-0
                        {vertical ? 'h-[60%] w-full' : 'h-full w-[60%]'}"
                    style:background={cssColor("rocketTimerColor")}
                ></div>
                <div
                    class="absolute top-0 left-0
                        {vertical ? 'h-1 w-full' : 'h-full w-1'}"
                    style:background={cssColor("rocketTimerOutline")}
                ></div>
                <div
                    class="absolute right-0 bottom-0
                        {vertical ? 'h-1 w-full' : 'h-full w-1'}"
                    style:background={cssColor("rocketTimerOutline")}
                ></div>
            </div>
        {/if}
        {#if sectionId === "jumpDemoman" && values.stickyTimer}
            {@const vertical = values.stickyTimerStyle === "Vertical"}
            <div
                class="absolute bg-black/40
                    {vertical
                    ? 'top-229 left-333 h-22 w-2'
                    : 'top-253 left-309 h-2 w-22'}"
            >
                <div
                    class="absolute bottom-0 left-0
                        {vertical ? 'h-[30%] w-full' : 'h-full w-[30%]'}"
                    style:background={cssColor("stickyTimerColor")}
                ></div>
                <div
                    class="absolute top-0 left-0
                        {vertical ? 'h-1 w-full' : 'h-full w-1'}"
                    style:background={cssColor("stickyTimerOutline")}
                ></div>
                <div
                    class="absolute right-0 bottom-0
                        {vertical ? 'h-1 w-full' : 'h-full w-1'}"
                    style:background={cssColor("stickyTimerOutline")}
                ></div>
            </div>
        {/if}
        {#if sectionId === "jumpDemoman" && values.pipeTimer && values.pipeStyle === "Crosshair Bar"}
            <div class="absolute top-257 left-309 h-2 w-22 bg-black/40">
                <div
                    class="absolute bottom-0 left-0 h-full w-[86%]"
                    style:background={cssColor("pipeColor")}
                ></div>
                <div
                    class="absolute top-0 left-0 h-full w-1"
                    style:background={cssColor("pipeOutline")}
                ></div>
                <div
                    class="absolute right-0 bottom-0 h-full w-1"
                    style:background={cssColor("pipeOutline")}
                ></div>
            </div>
        {/if}
        <!-- With Charge Bar selected, only the normal charge bar is shown. -->
        {#if cls === "demoman" && values.pipeTimer && values.pipeStyle === "Separate Bar"}
            <div class="absolute top-303 left-275 h-4 w-91 bg-black/25">
                {#if sectionId === "jumpDemoman"}
                    <div
                        class="h-full w-[86%]"
                        style:background={cssColor("pipeColor")}
                    ></div>
                {/if}
            </div>
        {/if}

        {#if !isCasual}
            <div
                class="absolute
                    {String(values.inputPosition).startsWith('Top')
                    ? 'top-5'
                    : 'bottom-5'}
                    {String(values.inputPosition).endsWith('Left')
                    ? 'left-5'
                    : 'right-5'}"
            >
                <InputDisplay font={mainFont} isPressed={sectionId === "jump"} />
            </div>
        {/if}
    </div>
</div>

<!-- The Tempus chat and panels -->
{#snippet JumpText()}
    <div
        class="chat absolute left-9 text-u-6
            {chatAtTop ? 'bottom-361' : 'bottom-91'}"
    >
        <div>
            <span class="text-gray-300">Tempus |</span>
            <span class="text-m0re-cyan">jump_example</span> by
            <span class="text-green-400">Mapper</span>
        </div>
        <div>
            <span class="text-gray-300">Tempus |</span>
            <span class="text-green-400">Solly</span>
            <span class="text-m0re-cyan">T4</span> | Demo
            <span class="text-m0re-cyan">T2</span>
        </div>
        <div>
            <span class="text-gray-300">Tempus |</span> HUD is now
            <span class="text-m0re-cyan">shown</span>
        </div>
    </div>

    <div
        class="absolute text-u-8 p-8 {tempusX} {tempusY}
            {values.tempusBackground ? 'bg-black/40 rounded-lg' : ''}"
    >
        <div class="mono-lines" style:font={monoFont}>
            9 min remaining<br /><br />
            ::{cls === "soldier" ? "Soldier" : "Demoman"}::<br /><br />
            Personal Record:<br />
            01:30.00 (+00:30.00)<br /><br />
            World Record:<br />
            01:00.00 (Player)<br /><br />
            Spectator List:
        </div>
    </div>

    <div
        class="absolute bottom-12 left-1/2 -translate-x-1/2 text-center text-u-8 whitespace-nowrap p-7
        {values.tempusBackground ? 'bg-black/40 rounded-lg' : ''}"
    >
        <div class="mono-lines" style:font={monoFont}>
            00:37.76<br /><br />[Map]<br /><br />Linear Mode
        </div>
    </div>
{/snippet}

<style>
    .scene {
        container-type: inline-size;
    }

    /* app.css sets a font on every element, so undo that inside the scene */
    .scene :global(*) {
        font-family: inherit;
    }

    /*
     * Inside the screen, 1 spacing unit = 1 HUD unit, so w-140 matches
     * "wide" "140". Parts can scale themselves with --hud.
     */
    .screen {
        --hud: calc(100cqw / 640 * var(--zoom));
        --spacing: var(--hud);
        left: calc(50cqw - 320 * var(--hud));
        top: calc(37.5cqw - var(--center-y) * var(--hud));
    }

    .chat {
        font-family: Verdana, sans-serif;
        line-height: calc(var(--hud) * 9.4);
        white-space: nowrap;
        text-shadow: calc(var(--hud) * 0.4) calc(var(--hud) * 0.4) 0 black;
    }

    .mono-lines {
        line-height: calc(var(--hud) * 9.4) !important;
    }

    .shadow-text {
        text-shadow: calc(var(--hud) * 0.9) calc(var(--hud) * 0.9) 0 black;
    }

    /* 9 wide near the crosshair and 13 at the far end, where it fades out */
    .damage {
        background: linear-gradient(to top, currentColor, transparent);
        clip-path: polygon(0 0, 100% 0, 85% 100%, 15% 100%);
        opacity: 0.75;
    }
</style>
