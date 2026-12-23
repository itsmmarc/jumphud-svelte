<script lang="ts">
    import { page } from "$app/state";
    import SpeedoStack from "$lib/mockups/SpeedoStack.svelte";
    import { backgrounds } from "$lib/mockups/backgrounds";
    import { crosshairFont, fonts } from "$lib/mockups/fonts";
    import { inGameLayouts } from "$lib/mockups/hudLayouts";
    import { cx, u } from "$lib/mockups/ingame/hud";
    import { screenShapes, ui, values } from "$lib/mockups/settings.svelte";
    import { getSpeeds } from "$lib/mockups/speeds";

    // Every in-game element at once, for planning a new layout. In TF2 they
    // never all show together: they're from different classes and weapons, so
    // some overlap in the current layout. hudLayouts.ts has the parts that
    // differ between layouts. The rest is from JumpHUD's files in Casual mode
    // (Jump mode hides health, killstreaks and control points), after pins and
    // #bases. TF2's code places the team status, target IDs and control points,
    // so those copy its layout code.
    // There's no input display, because it needs sv_cheats. In the HUD, Casual
    // mode shouldn't read its #base at all.

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
    let layout = $derived(
        inGameLayouts.find((l) => l.id === ui.hudLayout) ?? inGameLayouts[0],
    );
    let isShown = $derived((id: string) => !ui.hudHidden.includes(id));
    let mainFont = $derived(fonts[String(values.mainFont)]);

    /** TF2's XRES: scales with the screen's width instead of its height. */
    let xres = $derived((n: number) => (n * wide) / 640);

    // teamstatus_base.res, 12v12: 200 is shared by 12 panels with gaps of 1.
    // Blue grows left from c-50, and red grows right from c51.
    const playerWide = (200 - 11) / 12;
    const players = Array.from({ length: 12 }, (_, i) => i);
    const playerStep = playerWide + 1;

    const speedos = [
        "Horizontal Speedo",
        "Vertical Speedo",
        "Absolute Speedo",
        "Heighto",
    ];
    const speeds = getSpeeds("soldier", undefined, null);

    // huditemeffectmeter_#top, #middle, #bottom and #supernova.res. Each
    // weapon uses one of the four.
    const itemMeters = ["HYPE", "BALL", "DRINK", "POWERUP"];

    // hud_controlpointicons.cpp: 24-unit icons, 5 apart and 5 from the bottom
    const points = ["blue", "blue", "neutral", "red", "red"];

    const deaths = [
        { killer: "Soldier", victim: "Scout" },
        { killer: "Demoman", victim: "Medic" },
    ];

    type Label = {
        /** What it is, for checking overlaps */
        name?: string;
        text: string;
        x: string;
        y: number;
        wide?: number;
        tall: number;
        /** The scheme font's "tall" */
        size: number;
        align?: "start" | "center" | "end";
        /** textinsetx */
        inset?: number;
        color?: string;
        /** The font has "dropshadow" "1", instead of a shadow label */
        dropshadow?: boolean;
    };
</script>

{#snippet label({
    name,
    text,
    x,
    y,
    wide,
    tall,
    size,
    align = "center",
    inset = 0,
    color,
    dropshadow = false,
}: Label)}
    <div
        class="absolute flex items-center whitespace-nowrap
            {dropshadow ? 'font-dropshadow' : color ? '' : 'shadowed'}"
        style:left={x}
        style:top={u(y)}
        style:width={wide === undefined ? undefined : u(wide)}
        style:height={u(tall)}
        style:justify-content={align}
        style:padding-inline={u(inset)}
        style:color
        style:font-size={u(size)}
    >
        <div class="cell" style:font={mainFont} data-part={name}>{text}</div>
    </div>
{/snippet}

<!-- A m0rehud_icons glyph. It's in the settings menu's muted gray in layouts
     with count icons, and white in the current HUD. -->
{#snippet icon(
    name: string,
    glyph: string,
    x: string,
    y: number,
    wide: number,
    tall: number,
    size: number,
    align: "center" | "end" = "center",
)}
    <div
        class="icon shadowed absolute grid items-center
            {layout.countIcons ? 'text-dev-muted' : ''}"
        data-part={name}
        style:left={x}
        style:top={u(y)}
        style:width={u(wide)}
        style:height={u(tall)}
        style:justify-content={align}
        style:font-size={u(size * 0.941)}
    >
        {glyph}
    </div>
{/snippet}

<!-- A count with an icon to its left. The icon's box ends 3.5 before the number,
     and every icon has the same empty space on its right. x is the number's left
     edge, and y is its middle. -->
{#snippet iconCount(
    name: string,
    glyph: string,
    count: number,
    x: number,
    y: number,
)}
    {@render icon(`${name}Icon`, glyph, cx(x - 18.5), y - 7.5, 15, 15, 14, "end")}
    {@render label({
        name,
        text: String(count),
        x: cx(x),
        y: y - 12.5,
        wide: 30,
        tall: 25,
        size: 20,
        align: "start",
    })}
{/snippet}

<!-- targetid.res, 60 tall. TF2 centers it and fits it to the name. The
     background starts 8 in. It's stretched to the panel's height, but only the
     bottom 3 of its texture's 64 rows aren't empty, so it's a 2.8-tall line at
     the bottom of the name row. JumpHUD sets tf_hud_target_id_alpha to 175,
     but the line is about 48% opaque in a screenshot. -->
{#snippet targetId(
    part: string,
    y: number,
    team: "red" | "blue",
    health: number,
    name: string,
    data: string,
)}
    <div
        class="absolute left-1/2 h-60 -translate-x-1/2"
        data-part={part}
        style:top={u(y)}
        style:padding-left={u(xres(8) + 40)}
        style:padding-right={u(xres(7))}
    >
        <div
            class="absolute right-0 left-8 {team}"
            data-part="{part}Line"
            style:top={u(layout.targetText.nameTop + 18 - 2.8)}
            style:height={u(2.8)}
            style:opacity={0.48}
        ></div>
        {@render label({
            text: String(health),
            x: u(8),
            y: layout.targetText.nameTop,
            wide: 40,
            tall: 18,
            size: 20,
            align: "end",
            inset: 5,
        })}
        <!-- These two set the panel's width -->
        <div class="relative">
            <div
                class="shadowed flex h-35 items-center whitespace-nowrap"
                style:margin-top={u(layout.targetText.nameTop - 8)}
            >
                <div style:font-size={u(16)}>
                    <div class="cell" style:font={mainFont}>{name}</div>
                </div>
            </div>
            <!-- TF2 sets this text itself, so it can't have a shadow label.
                 Its font uses "dropshadow" "1" instead. -->
            <div
                class="font-dropshadow absolute left-0 flex h-20 items-center whitespace-nowrap"
                style:top={u(
                    layout.targetText.dataTop - layout.targetText.nameTop + 8,
                )}
            >
                <div style:font-size={u(layout.targetText.dataSize)}>
                    <div class="cell" style:font={mainFont}>{data}</div>
                </div>
            </div>
        </div>
    </div>
{/snippet}

<div
    class="hud relative overflow-hidden bg-cover bg-center text-white"
    style:--spacing="min(100vh * 0.85 / 480, (100vw - 2rem) / {wide})"
    style:width={u(wide)}
    style:height={u(480)}
    style:background-image="url({backgrounds[page.data.background]})"
>
    <!-- Team status: 19 tall, with a 7-tall name that's cut off at 25 -->
    <div class="absolute inset-x-0 top-0 h-25 overflow-hidden">
        {#each ["blue", "red"] as team (team)}
            {#each players as i (i)}
                <div
                    class="absolute top-0 h-25 overflow-hidden"
                    style:left={team === "blue"
                        ? cx(-50 - playerWide - i * playerStep)
                        : cx(51 + i * playerStep)}
                    style:width={u(playerWide)}
                >
                    <!-- You're always the closest to the timer -->
                    <div
                        class="h-19 {team === 'blue' && i === 0
                            ? 'bg-[rgb(17_20_20/0.78)]'
                            : team}"
                    ></div>
                    <div class="player-name h-7 overflow-hidden bg-black/78">
                        Player
                    </div>
                </div>
            {/each}
        {/each}
    </div>

    <!-- Match timer, with the server's time limit below it -->
    <div class="blue absolute top-0 h-15 w-40" style:left={cx(-20)}></div>
    {@render label({
        text: "4:32",
        x: cx(-20),
        y: 0,
        wide: 40,
        tall: 15,
        size: 16,
    })}
    {@render label({
        text: "24:10",
        x: cx(-20),
        y: 14,
        wide: 40,
        tall: 15,
        size: 12,
    })}

    <!-- Chat at the top, 260 x 120. Its text ends 41 from the bottom. -->
    <div
        class="chat absolute top-29 left-9 flex h-75 w-252 flex-col justify-end"
    >
        <div><span class="text-m0re-red">Soldier</span> : chat message</div>
        <div><span class="text-m0re-blue">Demoman</span> : chat message</div>
    </div>

    <!-- Kill feed: 12 from the right, with 12-tall lines -->
    <div class="absolute top-24 right-12 flex flex-col items-end">
        {#each deaths as death (death.killer)}
            <div
                class="flex h-12 items-center gap-6 bg-black/40 px-4 text-u-8 whitespace-nowrap"
            >
                <span class="text-[rgb(0_120_201)]">{death.killer}</span>
                <span>→</span>
                <span class="text-[rgb(235_58_58)]">{death.victim}</span>
            </div>
        {/each}
    </div>

    <!-- Crosshair. VGUI's size covers 544 of this font's units, and CSS's 512. -->
    <div class="absolute inset-0 grid place-items-center">
        <div
            class="leading-none"
            style:font-family={crosshairFont}
            style:font-size={u((18 * 512) / 544)}
        >
            #
        </div>
    </div>

    {#if isShown("targetIds")}
        <!-- Secondary, who you're healing or healed by, then main -->
        {@render targetId(
            "secondary",
            layout.targetId.secondary,
            "blue",
            150,
            "Healer: Medic",
            "Übercharge: 45%",
        )}
        {@render targetId(
            "main",
            layout.targetId.main,
            "red",
            175,
            "Enemy Medic",
            "Übercharge: 80%",
        )}
    {/if}

    <!-- After the target IDs, so their backgrounds don't cover the numbers.
         Each slot is 72 x 18. -->
    {#if isShown("speedos")}
        <div
            class="absolute left-1/2 -translate-1/2"
            style:top={u(layout.speedos.y)}
        >
            <SpeedoStack
                cls="soldier"
                font={mainFont}
                {speeds}
                slots={speedos}
            />
        </div>
    {/if}

    {@render label({
        name: "health",
        text: "200",
        x: cx(layout.health.x - (layout.health.align === "center" ? 75 : 0)),
        y: layout.health.y - 40,
        wide: 150,
        tall: 80,
        size: layout.health.size,
        align: layout.health.align,
    })}
    {#if isShown("ammo")}
        {@render label({
            name: "clip",
            text: "8",
            x: cx(layout.ammo.clipRight - 150),
            y: layout.ammo.y - 40,
            wide: 150,
            tall: 80,
            size: layout.ammo.size,
            align: "end",
        })}
        {@render label({
            name: "reserve",
            text: "24",
            x: cx(layout.ammo.reserveLeft),
            y: layout.ammo.y - 40,
            wide: 150,
            tall: 80,
            size: layout.ammo.reserveSize,
            align: "start",
        })}
    {/if}

    {#if isShown("stickies")}
        <!-- Sticky count -->
        {#if layout.countIcons}
            {@render iconCount(
                "stickies",
                "d",
                8,
                layout.stickies.x,
                layout.stickies.y,
            )}
        {:else}
            {@render label({
                name: "stickies",
                text: "8",
                x: cx(layout.stickies.x - 15),
                y: layout.stickies.y - 10,
                wide: 30,
                tall: 20,
                size: 20,
            })}
        {/if}
    {/if}

    {#if isShown("charge")}
        <!-- The main charge bar, without a name, in each position it can use -->
        {#each layout.charge.tops as top (top)}
            <div
                class="absolute h-4 bg-white"
                data-part="charge"
                style:left={cx(-layout.charge.wide / 2)}
                style:top={u(top)}
                style:width={u(layout.charge.wide)}
            ></div>
        {/each}
    {/if}

    <!-- Item meters: a 4-tall bar 1 below the top, with the name inside it -->
    {#each itemMeters as meter, i (meter)}
        {#if isShown(`meter${i}`)}
            <div
                class="absolute h-4 bg-white"
                data-part={meter}
                style:left={cx(layout.meters.x - layout.meters.wide / 2)}
                style:top={u(layout.meters.tops[i] + 1)}
                style:width={u(layout.meters.wide)}
            ></div>
            {@render label({
                text: meter,
                x: cx(layout.meters.x - layout.meters.wide / 2),
                y: layout.meters.tops[i],
                wide: layout.meters.wide,
                tall: 6,
                size: 6,
                color: "rgb(0 0 0 / 0.78)",
            })}
        {/if}
    {/each}

    {#if isShown("heads")}
        <!-- Heads. Revenge crits, organs and the Air Strike use it too. -->
        {#if layout.countIcons}
            {@render iconCount(
                "heads",
                "j",
                4,
                layout.heads.x,
                layout.heads.y + 12.5,
            )}
        {:else}
            {@render label({
                name: "heads",
                text: "4",
                x: cx(layout.heads.x - 20),
                y: layout.heads.y,
                wide: 40,
                tall: 25,
                size: 20,
            })}
            {@render label({
                name: "headsLabel",
                text: "HEADS",
                x: cx(layout.heads.x - 20),
                y: layout.heads.y + 22,
                wide: 40,
                tall: 10,
                size: 8,
            })}
        {/if}
    {/if}

    <!-- Control points, with the middle one being captured by 2 players -->
    {#each points as point, i (i)}
        <div
            data-part="point{i}"
            class="{point} absolute top-451 grid size-24 place-items-center overflow-hidden border border-black/50 text-u-14"
            style:left={cx(-70 + i * 29)}
        >
            {#if point === "neutral"}
                <div class="blue absolute inset-y-0 left-0 w-1/2"></div>
                <div class="relative" style:font={mainFont}>x2</div>
            {/if}
        </div>
    {/each}

    <!-- Disguise status: a 3-tall team bar with the name above it and the
         weapon below it -->
    <div class="red absolute top-445 left-5 h-3 w-140 opacity-70"></div>
    {@render label({
        name: "disguise",
        text: "125",
        x: u(0),
        y: 418.5,
        wide: 55,
        tall: 40,
        size: 20,
    })}
    {@render label({
        text: "Disguise Name",
        x: u(45),
        y: 430,
        wide: 95,
        tall: 16,
        size: 16,
        align: "start",
    })}
    {@render label({
        text: "Scattergun",
        x: u(45),
        y: 442,
        wide: 95,
        tall: 20,
        size: 13,
        align: "start",
        dropshadow: true,
    })}

    {#if layout.killstreak}
        {@render iconCount(
            "streak",
            "r",
            15,
            layout.killstreak.x,
            layout.killstreak.y,
        )}
    {:else}
        <!-- Killstreak: 50 x 18, in the bottom-left corner -->
        {@render icon("streakIcon", "r", u(0), 462, 16, 18, 16)}
        {@render label({
            name: "streak",
            text: "15",
            x: u(16),
            y: 461,
            wide: 33,
            tall: 18,
            size: 20,
            align: "start",
        })}
    {/if}
</div>

<style>
    /* The icons' font, from the HUD */
    @font-face {
        font-family: "JH m0rehud Icons";
        src: url("../../lib/assets/fonts/m0rehud_icons.ttf");
    }

    .hud {
        /* The parts shared with the settings preview size themselves with this */
        --hud: var(--spacing);
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }

    /* app.css sets a font on every element, so undo that inside the HUD */
    .hud :global(*) {
        font-family: inherit;
    }

    /*
     * A scheme font's "tall" is its cell height. This is its em size for IBM
     * Plex Sans Condensed, the default font: 1000 / (1025 + 275). The other
     * fonts are close to it, but not exact.
     */
    .cell {
        font-size: 0.769em !important;
        line-height: 1.3 !important;
    }

    .shadowed {
        text-shadow: var(--spacing) var(--spacing) calc(var(--spacing) * 0.7)
            rgb(0 0 0 / 0.78);
    }

    /* A scheme font's "dropshadow" is always 1 pixel, solid black and sharp.
       This is its size at 1440p, where 1 unit is 3 pixels. */
    .font-dropshadow {
        text-shadow: calc(var(--spacing) / 3) calc(var(--spacing) / 3) 0 black;
    }

    .chat {
        font:
            calc(var(--spacing) * 7) / 1.3 Verdana,
            sans-serif;
        text-shadow: calc(var(--spacing) * 0.4) calc(var(--spacing) * 0.4) 0
            black;
    }

    .player-name {
        font:
            calc(var(--spacing) * 6 * 0.823) / calc(var(--spacing) * 7) Verdana,
            sans-serif;
        text-align: center;
    }

    .icon {
        font-family: "JH m0rehud Icons";
        line-height: 1;
    }

    /* The HUD's Blue and Red */
    .blue {
        background-color: rgb(90 122 143);
    }

    .red {
        background-color: rgb(189 59 61);
    }

    .neutral {
        background-color: rgb(174 178 178);
    }
</style>
