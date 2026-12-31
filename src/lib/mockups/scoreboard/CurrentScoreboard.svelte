<script lang="ts">
    import { u } from "../ingame/hud";
    import PlayerList from "./PlayerList.svelte";
    import Text from "./Text.svelte";
    import {
        deaths,
        kills,
        mapTime,
        playerCount,
        stats,
        statGroups,
        teamColors,
        teamNames,
        type Match,
    } from "./scoreboard";

    // The HUD's scoreboard as it is: scoreboard_base.res in Jump mode,
    // scoreboard_casual_base.res in Casual mode, with
    // custom/scoreboard/scoreboard_casual_detailed.res for the stats. The HUD's
    // Simple style, with only a large K:D at the bottom, isn't here any more.
    // Positions are after pins. "Scores" has "ypos" "31", but TF2's code moves it
    // back to the middle of the screen, which is 0.
    type Props = {
        match: Match;
        /** The screen's width */
        wide: number;
    };
    let { match, wide }: Props = $props();

    let isCasual = $derived(match.mode === "Casual");
    /** The top of HorizontalLine. ShadedBar, 25 tall, is under it. */
    let lineTop = $derived(isCasual ? 454 : 458);
    /** The bars are "p1.01" wide and start at -5. The text is 4 inside them. */
    let textRight = $derived(1.01 * wide - 9);

    /** Each stat's top in the stats panel, with 4 between groups */
    const statTops = statGroups.flatMap((group, i) => {
        const before = statGroups.slice(0, i).flat().length * 10 + i * 4;
        return group.map((_, j) => 168 + before + j * 10);
    });
</script>

{#snippet count(center: string, top: number, size: number)}
    <!-- The numbers are 100 wide on each side of a 10-wide colon. Each has a
         copy behind it, 2 down and right, as a shadow. -->
    {#each [true, false] as isShadow (isShadow)}
        <div
            class="absolute flex h-35 w-210 -translate-x-1/2 items-center"
            style:left="calc({center} + {u(isShadow ? 2 : 0)})"
            style:top={u(top + (isShadow ? 2 : 0))}
            style:color={isShadow ? "rgb(0 0 0 / 0.78)" : "white"}
            aria-hidden={isShadow}
        >
            <Text text={kills} {size} class="w-100 text-right" />
            <Text text=":" {size} class="w-10 text-center" />
            <Text text={deaths} {size} class="w-100" />
        </div>
    {/each}
{/snippet}

{#if isCasual}
    <!-- The team bars, 15 tall, with a 2-wide white line between them. The
         scores are 48 tall and hang below. -->
    {#each ["blue", "red"] as const as team (team)}
        {@const isBlue = team === "blue"}
        <div
            class="absolute top-0 h-15"
            style:left={isBlue ? "0" : `calc(50% + ${u(1)})`}
            style:right={isBlue ? `calc(50% + ${u(1)})` : "0"}
            style:background={teamColors[team]}
        >
            <div
                class="absolute inset-y-0 flex items-center
                    {isBlue ? 'left-5' : 'right-5'}"
            >
                <Text text={teamNames[team]} size={20} />
            </div>
            <div class="absolute inset-0 flex items-center justify-center">
                <Text text={playerCount(match.players[team])} size={11} />
            </div>
            <div
                class="absolute -top-4 flex h-35 items-center
                    {isBlue ? 'right-9' : 'left-9'}"
            >
                <Text text={match.score[team]} size={48} />
            </div>
        </div>
    {/each}
    <div class="absolute top-0 left-1/2 h-15 w-2 -translate-x-1/2 bg-white"></div>
{/if}

{#if isCasual}
    <!-- StatsBackground: two boxes, 2 apart. On 4:3, the BLU list is in front of
         it (zpos 20). -->
    <div class="absolute top-132 left-10 h-30 w-110 bg-black/39"></div>
    <div class="absolute top-164 left-10 h-172 w-110 bg-black/39"></div>
    {@render count(u(65), 129, 30)}
    {#each stats as stat, i (stat.label)}
        <div
            class="absolute left-24 flex h-10 w-82 items-center justify-between uppercase"
            style:top={u(statTops[i])}
        >
            <Text text="{stat.label}:" size={10} />
            <Text text={stat.value} size={10} />
        </div>
    {/each}
{/if}

{#each ["blue", "red"] as const as team (team)}
    <div
        class="absolute top-70"
        style:left={team === "blue" ? `calc(50% - ${u(295)})` : "50%"}
    >
        <PlayerList {team} players={match.players[team]} tall={340} />
    </div>
{/each}

<!-- ShadedBar and HorizontalLine. In Casual mode, TF2 colors the line for the
     selected player's team. -->
<div
    class="absolute inset-x-0 h-25 bg-black/39"
    style:top={u(lineTop + 1)}
></div>
<div
    class="absolute inset-x-0 h-1"
    style:top={u(lineTop)}
    style:background={isCasual
        ? "rgb(153 204 255)"
        : "rgb(87 108 108 / 0.78)"}
></div>
<div
    class="absolute left-4 flex h-20 items-center"
    style:top={u(lineTop + 1)}
>
    <Text text={match.server} size={20} />
</div>
<div
    class="absolute flex h-20 items-center"
    style:top={u(lineTop + 1)}
    style:right={u(wide - textRight + 10 / 3)}
>
    <Text text={match.map} size={20} />
</div>

<div class="small absolute left-4" style:top={u(lineTop - 11)}>
    {match.spectators}
</div>
<div
    class="small absolute"
    style:top={u(lineTop - 11)}
    style:right={u(wide - textRight)}
>
    Server map time left: {match.timeLeft}
</div>
{#if !isCasual}
    <!-- The time is the speedo's digit textures, in 7-tall images, so this text
         is only close to it -->
    <div
        class="small absolute"
        style:top={u(lineTop - 21)}
        style:right={u(wide - textRight + 19)}
    >
        Current map time:
    </div>
    <div
        class="absolute flex h-10 items-center"
        style:top={u(lineTop - 21)}
        style:left={u(textRight - 17)}
    >
        <Text text={mapTime} size={9} />
    </div>
{/if}

<style>
    /* ScoreboardVerySmall: IBM Plex Sans Condensed Medium, 10 tall */
    .small {
        font: 500 calc(var(--spacing) * 10 * 0.769) / calc(var(--spacing) * 10)
            "IBM Plex Sans Condensed", "Arial Narrow", sans-serif;
        white-space: nowrap;
    }
</style>
