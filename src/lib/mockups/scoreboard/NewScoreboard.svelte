<script lang="ts">
    import { u } from "../ingame/hud";
    import { ui } from "../settings.svelte";
    import CasualLists from "./CasualLists.svelte";
    import PlayerList from "./PlayerList.svelte";
    import Text from "./Text.svelte";
    import {
        deaths,
        kills,
        mapTime,
        stats,
        type Match,
        type Team,
    } from "./scoreboard";

    // The new scoreboard. You don't click it, so like the in-game HUD it's only
    // text with blurred shadows, on fades instead of panels. Both teams are on the
    // left with the spectators under them, the match is at the top right and your
    // stats are at the bottom right, so the middle stays clear, on 4:3 too.
    //
    // In Casual, the team scores are in a band between the lists (CasualLists.svelte).
    // Everything on the right is right-aligned.
    //
    // Jump mode has no team names, player counts, scores, kills or deaths. The
    // only team color is TF2's own on the names. Their color and opacity are fixed
    // in its code, so a HUD can't soften them. Its list is slimmer, without the
    // rank, streak, domination and score columns. Not tested in-game: that a 0-wide
    // score column hides its text and heading.
    type Props = { match: Match };
    let { match }: Props = $props();

    const teams: Team[] = ["blue", "red"];

    let isCasual = $derived(match.mode === "Casual");

    // Rows are as short as TF2's avatars allow, so 13 a side fit. With the mouse
    // on, TF2 adds a scroll bar for more.
    const rowTall = 16;
    const listTall = (rows: number) => 14 + rows * rowTall;

    const jumpWidths = {
        medal: 0,
        avatar: 17,
        streak: 0,
        streakIcon: 0,
        nemesis: 0,
        score: 0,
        spacer: 8,
    };

    // The team of the player whose stats these are. TF2 colors its own
    // HorizontalLine for them in Casual mode, so the line under the totals is that.
    let statsTeam = $derived(
        teams.find((team) => match.players[team].some((p) => p.isSelected)) ??
            "blue",
    );
    const lineColors = { blue: "rgb(153 204 255)", red: "rgb(255 64 64)" };

    const totals = [
        { label: "Kills", value: kills },
        {
            label: "Assists",
            value: stats.find((s) => s.label === "Assists")!.value,
        },
        { label: "Deaths", value: deaths },
    ];

    // The labels that are singular in the HUD now. Damage, Healing, Support and
    // Bonus are amounts, so they stay as they are.
    const plurals: Record<string, string> = {
        Destruction: "Destructions",
        Domination: "Dominations",
        Revenge: "Revenges",
    };

    // Small boxes of related stats, in three columns
    const statColumns = [
        [["Damage", "Destruction", "Healing", "Support", "Bonus"]],
        [
            ["Captures", "Defenses"],
            ["Domination", "Revenge"],
        ],
        [
            ["Invulns", "Teleports"],
            ["Headshots", "Backstabs"],
        ],
    ].map((groups) =>
        groups.map((labels) =>
            labels.map((label) => stats.find((s) => s.label === label)!),
        ),
    );
</script>

<!-- Images. In TF2 they need to be uncompressed, or the fades show bands. -->
<div
    class="fade-left absolute inset-y-0 left-0 {isCasual ? 'w-434' : 'w-280'}"
></div>
<div
    class="fade-corner absolute top-0 right-0"
    style:--corner="100% 0"
    style:width={u(400)}
    style:height={u(230)}
></div>
{#if isCasual}
    <div
        class="fade-corner absolute right-0 bottom-0"
        style:--corner="100% 100%"
        style:width={u(440)}
        style:height={u(250)}
    ></div>
{/if}

{#if isCasual}
    <CasualLists
        {match}
        corners={ui.scoreboardCorners}
        headings={ui.scoreboardHeadings}
    />
{:else}
    {#each teams as team, i (team)}
        <div class="absolute left-8" style:top={u(6 + i * 228)}>
            <PlayerList
                {team}
                {rowTall}
                players={match.players[team]}
                wide={188}
                widths={jumpWidths}
                tall={listTall(13)}
            />
        </div>
    {/each}
{/if}

<!-- TF2 ends a label's text with "..." when it doesn't fit -->
<div
    class="shadowed small dim absolute bottom-7 left-8 truncate"
    style:width={u(isCasual ? 293 : 185)}
>
    {match.spectators}
</div>

<!-- Not <section>s: the menu themes style those -->
<div
    class="shadowed absolute top-8 right-12 flex flex-col items-end"
    role="group"
    aria-label="Match"
>
    <div class="small dim">{match.server}</div>
    <!-- As wide as the space beside the lists on 4:3. TF2 ends longer names
         with "...". -->
    <Text
        text={match.map}
        size={isCasual ? 24 : 40}
        class="truncate {isCasual ? '-mb-1 max-w-316' : '-mt-4 -mb-3 max-w-420'}"
    />
    {@render detail("Current map time", mapTime)}
    <!-- "Time left" comes first, because it can also be "No time limit" -->
    {@render detail("Time left", match.timeLeft)}
</div>

{#if isCasual}
    <div
        class="shadowed absolute right-12 bottom-7 flex flex-col items-end"
        role="group"
        aria-label="Your stats"
    >
        <!-- Each number is one label, right-aligned in its column, so it stays in
             line with the stats however many digits it has -->
        <div class="flex gap-5">
            {#each totals as { label, value } (label)}
                <div class="flex h-36 w-74 items-center justify-between px-5">
                    <span class="small dim relative top-8">{label}</span>
                    <Text text={value} size={40} />
                </div>
            {/each}
        </div>
        <div
            class="mb-5 h-2 w-full"
            style:background={lineColors[statsTeam]}
        ></div>
        <div class="flex gap-5">
            {#each statColumns as groups, i (i)}
                <div class="flex w-74 flex-col gap-5">
                    {#each groups as group, j (j)}
                        <!-- Rounded like the band, but less, because they're smaller.
                             TransparentLightBlack, as it looks in TF2's linear light -->
                        <div
                            class="bg-black/20 px-5 py-3
                                {ui.scoreboardCorners === 'Rounded'
                                ? 'rounded-[calc(var(--spacing)*4)]'
                                : ''}"
                        >
                            {#each group as { label, value } (label)}
                                <div
                                    class="flex h-11 items-center justify-between"
                                >
                                    <span class="small dim"
                                        >{plurals[label] ?? label}</span
                                    >
                                    <Text text={value} size={11} />
                                </div>
                            {/each}
                        </div>
                    {/each}
                </div>
            {/each}
        </div>
    </div>
{/if}

{#snippet detail(label: string, value: string)}
    <div class="small"><span class="dim">{label}:</span> {value}</div>
{/snippet}

<style>
    /* Even up to the lists' right edge, because TF2 draws their text without shadows.
       Then a smoothstep to nothing. */
    .fade-left {
        background: linear-gradient(
            to right,
            rgb(0 0 0 / 0.6) 70%,
            rgb(0 0 0 / 0.51) 76.3%,
            rgb(0 0 0 / 0.3) 85%,
            rgb(0 0 0 / 0.09) 93.7%,
            rgb(0 0 0 / 0) 100%
        );
    }

    .fade-corner {
        background: radial-gradient(
            ellipse 100% 100% at var(--corner),
            rgb(0 0 0 / 0.6) 40%,
            rgb(0 0 0 / 0.51) 52%,
            rgb(0 0 0 / 0.3) 70%,
            rgb(0 0 0 / 0.09) 88%,
            rgb(0 0 0 / 0) 100%
        );
    }

    /* The menus' text color, and the in-game HUD's Blur shadow: a black copy of
       the label, in a font with "blur" "2" */
    .shadowed {
        color: rgb(230 229 215);
        text-shadow:
            calc(var(--spacing) * 0.7) calc(var(--spacing) * 0.7)
                calc(var(--spacing) * 1.4) black,
            calc(var(--spacing) * 0.7) calc(var(--spacing) * 0.7)
                calc(var(--spacing) * 1.4) black;
    }

    /* ScoreboardVerySmall: IBM Plex Sans Condensed Medium, 10 tall */
    .small {
        font:
            500 calc(var(--spacing) * 10 * 0.769) / calc(var(--spacing) * 10)
                "IBM Plex Sans Condensed",
            "Arial Narrow",
            sans-serif;
        white-space: nowrap;
    }

    .dim {
        color: rgb(181 183 165);
    }
</style>
