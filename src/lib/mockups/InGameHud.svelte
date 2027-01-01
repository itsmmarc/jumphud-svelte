<script lang="ts">
    import { page } from "$app/state";
    import SpeedoStack from "./SpeedoStack.svelte";
    import { backgrounds } from "./backgrounds";
    import { crosshairFont, fonts } from "./fonts";
    import { inGameLayouts } from "./hudLayouts";
    import { cx, u } from "./ingame/hud";
    import { screenShapes, ui, values } from "./settings.svelte";
    import MvmStatus from "./mvm/MvmStatus.svelte";
    import { hudShadow } from "./shadow";
    import { getSpeeds } from "./speeds";

    // Every in-game element at once, for planning layouts. hudLayouts.ts has the positions that
    // differ between layouts, and the rest is from JumpHUD's Casual mode.
    // TF2's code places the team status, target IDs and control points.
    // In MvM, MvmStatus.svelte replaces the team status, timers and control points.

    type Props = { isMvm?: boolean };
    let { isMvm = false }: Props = $props();

    let enemyTeam: "red" | "blue" = $derived(isMvm ? "blue" : "red");
    let ownTeam: "red" | "blue" = $derived(isMvm ? "red" : "blue");

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
    let layout = $derived(
        inGameLayouts.find((l) => l.id === ui.hudLayout) ?? inGameLayouts[0],
    );
    let isShown = $derived((id: string) => !ui.hudHidden.includes(id));
    let mainFont = $derived(fonts[String(values.mainFont)]);

    /** TF2's XRES: scales with the screen's width instead of its height. */
    let xres = $derived((n: number) => (n * wide) / 640);

    // teamstatus_base.res, 12v12: 200 is shared by 12 panels with gaps of 1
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

    // huditemeffectmeter_#top, #middle, #bottom and #supernova.res
    const itemMeters = ["HYPE", "BALL", "DRINK", "POWERUP"];

    // hud_controlpointicons.cpp: 24-unit icons, 5 apart and 5 from the bottom
    const points = ["blue", "blue", "neutral", "red", "red"];

    const deaths = [
        { killer: "Soldier", victim: "Scout" },
        { killer: "Demoman", victim: "Medic" },
    ];

    type Label = {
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

<!-- A white m0rehud_icons glyph -->
{#snippet icon(
    name: string,
    glyph: string,
    x: string,
    y: number,
    wide: number,
    tall: number,
    size: number,
)}
    <div
        class="icon shadowed absolute grid place-items-center"
        data-part={name}
        style:left={x}
        style:top={u(y)}
        style:width={u(wide)}
        style:height={u(tall)}
        style:font-size={u(size * 0.941)}
    >
        {glyph}
    </div>
{/snippet}

<!-- targetid.res. The background is stretched, but only the bottom 3 of its texture's 64
     rows aren't empty, so it's a 2.8-tall line under the name. -->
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
            <!-- TF2 sets this text itself, so it can't have a shadow label -->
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
    style:--spacing="var(--screen-spacing)"
    style:--shadow={hudShadow("var(--spacing)")}
    style:width={u(wide)}
    style:height={u(480)}
    style:background-image="url({backgrounds[page.data.background]})"
>
    {#if !isMvm}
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
    {/if}

    <!-- Chat at the top, 260 x 120. Its text ends 41 from the bottom. -->
    <div
        class="chat absolute top-29 left-9 flex h-75 w-252 flex-col justify-end"
    >
        <div><span class="red-chat">Soldier</span> : chat message</div>
        <div><span class="{ownTeam}-chat">Demoman</span> : chat message</div>
    </div>

    <!-- Kill feed: 12 from the right, with 12-tall lines -->
    <div class="absolute top-24 right-12 flex flex-col items-end">
        {#each deaths as death (death.killer)}
            <div
                class="flex h-12 items-center gap-6 bg-black/40 px-4 text-u-8 whitespace-nowrap"
            >
                <span class="{ownTeam}-name">{death.killer}</span>
                <span>→</span>
                <span class="{enemyTeam}-name">{death.victim}</span>
            </div>
        {/each}
    </div>

    <!-- VGUI's size covers 544 of this font's units, and CSS's 512 -->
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
        {@render targetId(
            "secondary",
            layout.targetId.secondary,
            ownTeam,
            150,
            "Healer: Medic",
            "45%",
        )}
        {@render targetId(
            "main",
            layout.targetId.main,
            enemyTeam,
            175,
            "Enemy Medic",
            "80%",
        )}
    {/if}

    <!-- After the target IDs, so their backgrounds don't cover the numbers -->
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
        x: cx(layout.health.x),
        y: layout.health.y - 40,
        wide: 150,
        tall: 80,
        size: layout.health.size,
        align: "start",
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

    {#if isShown("charge")}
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
        <!-- Revenge crits, organs and the Air Strike use it too -->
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
            y: layout.heads.y + 19,
            wide: 40,
            tall: 10,
            size: 8,
        })}
    {/if}

    {#if isMvm}
        <MvmStatus />
    {:else}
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
    {/if}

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
</div>

<style>
    @font-face {
        font-family: "JH m0rehud Icons";
        src: url("../assets/fonts/m0rehud_icons.ttf");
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

    /* A scheme font's "tall" is its cell height. This is its em size for IBM Plex Sans
       Condensed: 1000 / (1025 + 275). */
    .cell {
        font-size: 0.769em !important;
        line-height: 1.3 !important;
    }

    .shadowed {
        text-shadow: var(--shadow);
    }

    /* "dropshadow" is always 1 real pixel, shown as it is at 1440p */
    .font-dropshadow {
        text-shadow: calc(var(--spacing) / 3) calc(var(--spacing) / 3) 0 black;
    }

    /* chatscheme_base.res: ChatTextYellow, ChatTextRed and ChatTextBlue */
    .chat {
        color: rgb(229 228 214);
        font:
            calc(var(--spacing) * 7) / 1.3 Verdana,
            sans-serif;
        text-shadow: calc(var(--spacing) * 0.4) calc(var(--spacing) * 0.4) 0
            black;
    }

    .red-chat {
        color: rgb(255 85 76);
    }

    .blue-chat {
        color: rgb(153 204 255);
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

    .blue {
        background-color: rgb(90 122 143);
    }

    .red {
        background-color: rgb(189 59 61);
    }

    .blue-name {
        color: rgb(0 120 201);
    }

    .red-name {
        color: rgb(235 58 58);
    }

    .neutral {
        background-color: rgb(174 178 178);
    }
</style>
