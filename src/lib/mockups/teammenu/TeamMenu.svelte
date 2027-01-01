<script lang="ts">
    import {
        fullScreenBg,
        menuAccent,
        type ClassMenuMode,
    } from "../classmenu/classMenu";
    import { cx, u } from "../ingame/hud";
    import Text from "../scoreboard/Text.svelte";
    import {
        teamMenuLayouts,
        teamMenuServers,
        type JumpBar,
        type Layout,
        type TeamButton,
        type TeamId,
        type TeamMenuServer,
    } from "./teamMenu";

    /**
     * The team menu (teammenu_base.res, and teammenu_casual.res in Casual mode). In
     * TF2, each button is a CExButton:
     *
     * - Hovering only lights it while the mouse is on it ("border_armed"), and
     *   "border_selected" is its held look. No team stays selected.
     * - Only the button's own text can change color: the name, or the team's logo
     *   in Jump mode. The counts are labels on top.
     * - TF2 only gives this menu the two player counts, not their classes
     *   (CTFTeamMenu::OnTick).
     * - Buttons are rectangles, so where two slabs overlap at the slanted seam, the
     *   right one gets the clicks.
     */
    type Props = {
        mode: ClassMenuMode;
        server: TeamMenuServer;
        /** Jump mode's bar */
        bar: JumpBar;
    };
    let { mode, server, bar }: Props = $props();

    let counts = $derived(
        teamMenuServers.find(({ title }) => title === server)!,
    );
    let layout = $derived(teamMenuLayouts[mode]);

    /** ClassSymbols' logos, without their circles */
    const symbols = { blue: "w", red: "x" };
    let names: Record<TeamId, string> = $derived({
        blue: "BLU",
        red: "RED",
        auto: mode === "Jump" ? "Join" : "Random",
        spectate: "Spectate",
    });

    const isTeam = (id: TeamId): id is "blue" | "red" =>
        id === "blue" || id === "red";

    /** left, and width or right */
    function getEdges({ side, x = 0, wide = 0 }: TeamButton, l: Layout) {
        const { leftEnd, slant, reach } = l;
        const across = `${leftEnd.at * 100}%`;
        if (side === "left") {
            return {
                left: reach ? cx(-reach) : "0",
                right: `calc(100% - ${across} - ${u(leftEnd.plus)})`,
            };
        }
        if (side === "right") {
            return {
                left: `calc(${across} + ${u(leftEnd.plus - 2 * slant)})`,
                right: reach ? `calc(50% - ${u(reach)})` : "0",
            };
        }
        return { left: cx(x), width: u(wide) };
    }
</script>

<!-- FullScreenBG -->
<div class="absolute inset-0" style:background={fullScreenBg}></div>

{#each layout.buttons as button (button.id)}
    {@const { id, look, side, symbol, name, count } = button}
    {@const edges = getEdges(button, layout)}
    <button
        class={["option absolute", look, side, isTeam(id) ? id : look === "slab" && bar]}
        style:left={edges.left}
        style:right={edges.right}
        style:width={edges.width}
        style:top={u(button.y)}
        style:height={u(button.tall)}
        style:--slant={u(layout.slant)}
        style:--green={menuAccent}
        aria-label={names[id]}
    >
        {#if look === "slab"}
            <span class="face absolute inset-0" class:rounded={layout.reach}
            ></span>
        {/if}
        {#if symbol && isTeam(id)}
            <span
                class="symbol"
                style:font-size={u(symbol * 0.941)}
                style:line-height={u(symbol * 0.8)}>{symbols[id]}</span
            >
        {/if}
        {#if name}
            <span class="relative"><Text text={names[id]} size={name} /></span>
        {/if}
        {#if count && isTeam(id)}
            <span class="count"><Text text={counts[id]} size={count} /></span>
        {/if}
    </button>
{/each}

{#if layout.map}
    <!-- MapName. TF2 sets its text, so a shadow label can't copy it. -->
    <div
        class="pointer-events-none absolute inset-x-0 text-center text-white uppercase"
        style:top={u(layout.map.y)}
    >
        <Text text="jump_attached3_final" size={layout.map.size} />
    </div>
{/if}

<style>
    .option {
        --light: 233 247 196;
        --accent: var(--green);
        display: flex;
        align-items: center;
        justify-content: center;
        gap: calc(var(--spacing) * 8);
        color: rgb(229 228 214);
        text-shadow: var(--spacing) var(--spacing) calc(var(--spacing) * 2)
            rgb(0 0 0 / 0.4);

        /* ScoreBand.svelte's gradients, and a light version for text */
        &.blue {
            --top: 104 138 161;
            --bottom: 74 101 119;
            --light: 153 204 255;
            --accent: rgb(153 204 255);
        }

        &.red {
            --top: 201 74 75;
            --bottom: 152 45 48;
            --light: 255 130 120;
            --accent: rgb(255 130 120);
        }

        > :global(*) {
            pointer-events: none;
        }
    }

    .symbol,
    .count {
        position: relative;
    }

    .symbol {
        font-family: "JH Class Icons";
    }

    /* Drawn on top of the button, so it doesn't change with it */
    .lit .count {
        color: rgb(180 182 164);
    }

    .slab .count {
        color: rgb(229 228 214);
    }

    /* The font draws the logos low in their letter boxes. TextInsetY -4 in TF2. */
    .slab .symbol {
        top: calc(var(--spacing) * -4);
    }

    .lit:is(:hover, :focus-visible) {
        /* Ends level, like FloorLight */
        background: radial-gradient(
            ellipse 50% 50%,
            rgb(var(--light) / 0.34) 0%,
            rgb(var(--light) / 0.3) 20%,
            rgb(var(--light) / 0.19) 45%,
            rgb(var(--light) / 0.07) 70%,
            rgb(var(--light) / 0.01) 90%,
            rgb(var(--light) / 0) 100%
        );
        color: var(--accent);

        /* Only around the logo, not the count */
        &:is(.blue, .red) {
            background-position: calc(var(--spacing) * 7) 0;
            background-size: calc(var(--spacing) * 48) 100%;
            background-repeat: no-repeat;
        }
    }

    /* Centers the name between the edge and the middle of the seam */
    .slab {
        &.left {
            padding-right: var(--slant);

            .face {
                clip-path: polygon(
                    0 0,
                    calc(100% - var(--spacing)) 0,
                    calc(100% - 2 * var(--slant) - var(--spacing)) 100%,
                    0 100%
                );
            }
        }

        &.right {
            padding-left: var(--slant);

            .face {
                clip-path: polygon(
                    calc(2 * var(--slant) + var(--spacing)) 0,
                    100% 0,
                    100% 100%,
                    var(--spacing) 100%
                );
            }
        }

        /* The logo at the far end, and the count next to the seam, like the
           scoreboard */
        &:is(.blue, .red) {
            justify-content: space-between;
            padding: 0 calc(var(--spacing) * 20);
        }

        &.blue {
            padding-right: calc(var(--slant) + var(--spacing) * 26);
        }

        &.red {
            flex-direction: row-reverse;
            padding-left: calc(var(--slant) + var(--spacing) * 26);
        }

        /* Not at the seam */
        &.left .rounded {
            border-radius: calc(var(--spacing) * 8) 0 0 calc(var(--spacing) * 8);
        }

        &.right .rounded {
            border-radius: 0 calc(var(--spacing) * 8) calc(var(--spacing) * 8) 0;
        }

        .face {
            background: rgb(0 0 0 / 0.39);
        }

        &:is(:hover, :focus-visible) {
            color: var(--accent);

            .face {
                background: linear-gradient(
                    rgb(143 195 31 / 0.06),
                    rgb(143 195 31 / 0.3)
                );
            }
        }

        &.glass:not(:hover, :focus-visible) .face {
            background: linear-gradient(
                rgb(229 228 214 / 0.15),
                rgb(229 228 214 / 0.08)
            );
        }

        &:is(.blue, .red) {
            .face {
                background: linear-gradient(
                    rgb(var(--top) / 0.62),
                    rgb(var(--bottom) / 0.62)
                );
            }

            &:is(:hover, :focus-visible) {
                color: white;

                .face {
                    background: linear-gradient(
                        rgb(var(--top)),
                        rgb(var(--bottom))
                    );
                }
            }

            &:active .face {
                background: rgb(var(--bottom));
            }
        }
    }
</style>
