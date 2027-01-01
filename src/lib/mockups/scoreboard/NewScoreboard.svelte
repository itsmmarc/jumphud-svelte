<script lang="ts">
    import { u } from "../ingame/hud";
    import WaveBar from "../mvm/WaveBar.svelte";
    import { values } from "../settings.svelte";
    import CasualLists from "./CasualLists.svelte";
    import MvmCredits from "./MvmCredits.svelte";
    import MvmPlayerList from "./MvmPlayerList.svelte";
    import PlayerList from "./PlayerList.svelte";
    import ScoreBand from "./ScoreBand.svelte";
    import Text from "./Text.svelte";
    import { difficulty, mvmPlayers, robotsLeft, wave } from "./mvm";
    import {
        deaths,
        kills,
        mapTime,
        stats,
        type Match,
        type Team,
    } from "./scoreboard";

    // The new scoreboard, for all three modes. isSplit is the Left to Right layout.
    // CasualLists.svelte, ScoreBand.svelte, MvmPlayerList.svelte, MvmCredits.svelte and
    // WaveBar.svelte have the larger parts.
    type Props = {
        match: Match;
        wide: number;
    };
    let { match, wide }: Props = $props();

    const teams: Team[] = ["blue", "red"];

    let isCasual = $derived(match.mode === "Casual");
    let isMvm = $derived(match.mode === "MvM");
    let isJump = $derived(match.mode === "Jump");

    // Under 16 would cut off the avatars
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

    // Has to fit 4:3, which is 640 wide
    let isSplit = $derived(values.scoreboardLayout === "Left to Right");
    const splitGap = 8;
    let splitWide = $derived(isJump ? 448 : 612);
    /** How much the score band sticks out on each side */
    const splitBandOut = 3;
    /** TF2 insets the rows by 5 real pixels, shown as it is at 1440p */
    const splitListInset = 5 / 3;
    let splitListTall = $derived(listTall(isJump ? 13 : 12));
    let splitTall = $derived(splitListTall + (isJump ? 70 : 160));
    let splitTop = $derived((480 - splitTall) / 2);
    /** Your stats are 232 wide */
    let splitInfoWide = $derived(splitWide - 2 * splitListInset - 232 - 12);

    // MvM's avatars are always 32 real pixels, so they fit from 854p up
    const mvmRowTall = 18;
    const mvmListTall = 14 + 6 * mvmRowTall;
    // Starts 4 outside the screen, to hide the list's padding
    const mvmWide = 398;
    const mvmRight = mvmWide - 4;
    const mvmWidths = {
        medal: 12,
        medalSpacer: 0,
        spacer: 4,
        name: 70,
        cls: 18,
        stat: 33,
        ping: 19,
    };
    const mvmSplitWidths = {
        medal: 12,
        medalSpacer: 0,
        spacer: 4,
        name: 130,
        stat: 52,
        ping: 34,
    };
    const mvmListBottom = 22;

    const mvmListTop = mvmListBottom + mvmListTall;
    const mvmGap = 20;
    /** Roughly, for the fade */
    const mvmCreditsTall = 130;
    /** The list, the credits and the spectators, with their gaps */
    const mvmSplitTall = mvmListTall + 10 + 109 + 18;

    /** Beside the robots, which are 226 wide */
    let mvmMissionWide = $derived(wide / 2 - 113 - 4 - 12);

    // TF2 colors HorizontalLine for the selected player's team
    let statsTeam = $derived(
        isMvm
            ? "red"
            : (teams.find((team) =>
                  match.players[team].some((p) => p.isSelected),
              ) ?? "blue"),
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

    const plurals: Record<string, string> = {
        Destruction: "Destructions",
        Domination: "Dominations",
        Revenge: "Revenges",
    };

    // TF2's code skips dominations, revenges and captures in MvM
    const mvmStats = [
        [["Damage", "Destruction", "Defenses", "Bonus"]],
        [["Healing", "Support", "Invulns"]],
        [["Headshots", "Backstabs", "Teleports"]],
    ];
    const casualStats = [
        [["Damage", "Destruction", "Healing", "Support", "Bonus"]],
        [
            ["Captures", "Defenses"],
            ["Domination", "Revenge"],
        ],
        [
            ["Invulns", "Teleports"],
            ["Headshots", "Backstabs"],
        ],
    ];
    let statColumns = $derived(
        (isMvm ? mvmStats : casualStats).map((groups) =>
            groups.map((labels) =>
                labels.map((label) => stats.find((s) => s.label === label)!),
            ),
        ),
    );
</script>

<!-- Images in TF2. They need to be uncompressed, or they show bands. -->
{#if isSplit}
    <!-- Dim: TransparentMediumBlack -->
    <div class="absolute inset-0 bg-black/40"></div>
{:else}
    {#if isMvm}
        <div
            class="fade-left fade-mvm absolute bottom-0 left-0"
            style:--top={u(mvmListTop + mvmGap + mvmCreditsTall)}
            style:width={u(mvmRight / 0.7)}
            style:height={u(mvmListTop + mvmGap + mvmCreditsTall + 50)}
        ></div>
    {:else}
        <div
            class="fade-left absolute inset-y-0 left-0 {isCasual
                ? 'w-434'
                : 'w-280'}"
        ></div>
    {/if}
    <div
        class="fade-corner absolute top-0 right-0"
        style:--corner="100% 0"
        style:width={u(400)}
        style:height={u(230)}
    ></div>
    {#if !isJump}
        <div
            class="fade-corner absolute right-0 bottom-0"
            style:--corner="100% 100%"
            style:width={u(440)}
            style:height={u(250)}
        ></div>
    {/if}
{/if}

{#if isSplit && isMvm}
    <WaveBar text={wave} left={robotsLeft} />
    {@render matchDetails()}
    <div
        class="absolute left-1/2 -translate-x-1/2"
        style:top={u((480 - mvmSplitTall) / 2)}
        style:width={u(splitWide)}
    >
        <MvmPlayerList
            players={mvmPlayers}
            wide={splitWide}
            tall={mvmListTall}
            rowTall={mvmRowTall}
            widths={mvmSplitWidths}
            hasPanel
        />
        <div
            class="mt-10 flex items-start justify-between"
            style:padding-inline={u(splitListInset)}
        >
            <div class="shadowed">
                <MvmCredits />
                <div class="small dim mt-8 truncate" style:max-width={u(284)}>
                    {match.spectators}
                </div>
            </div>
            {@render playerStats()}
        </div>
    </div>
{:else if isSplit}
    <div
        class="absolute left-1/2 flex -translate-x-1/2 flex-col"
        style:top={u(splitTop)}
        style:width={u(splitWide)}
    >
        {#if isCasual}
            <div style:margin-left={u(-splitBandOut)}>
                <ScoreBand
                    {match}
                    wide={splitWide + 2 * splitBandOut}
                    mid={splitWide / 2 + splitBandOut}
                    isInset
                />
            </div>
        {:else}
            <div
                class="shadowed mb-6 flex items-end justify-between"
                role="group"
                aria-label="Match"
            >
                <div>
                    <div class="small dim">{match.server}</div>
                    <Text
                        text={match.map}
                        size={40}
                        class="-mt-4 -mb-3 truncate"
                        maxWide={splitWide - 90}
                    />
                </div>
                <div class="flex flex-col items-end">
                    {@render detail("Map uptime", mapTime)}
                    {@render detail("Time left", match.timeLeft)}
                </div>
            </div>
        {/if}
        <div class="flex justify-between">
            {#each teams as team (team)}
                <PlayerList
                    {team}
                    {rowTall}
                    players={match.players[team]}
                    wide={(splitWide - splitGap) / 2}
                    widths={isJump ? jumpWidths : { spacer: 8 }}
                    tall={splitListTall}
                />
            {/each}
        </div>
        {#if isCasual}
            <div
                class="mt-10 flex justify-between"
                style:padding-inline={u(splitListInset)}
            >
                <div
                    class="shadowed flex flex-col items-start"
                    role="group"
                    aria-label="Match"
                >
                    <div class="small dim">{match.server}</div>
                    <Text
                        text={match.map}
                        size={24}
                        class="-mb-1 truncate"
                        maxWide={splitInfoWide}
                    />
                    {@render detail("Map uptime", mapTime)}
                    {@render detail("Time left", match.timeLeft)}
                    <div
                        class="small dim mt-8 truncate"
                        style:max-width={u(splitInfoWide)}
                    >
                        {match.spectators}
                    </div>
                </div>
                {@render playerStats()}
            </div>
        {:else}
            <div class="shadowed small dim mt-8 truncate">
                {match.spectators}
            </div>
        {/if}
    </div>
{:else}
    {#if isCasual}
        <CasualLists {match} />
    {:else if isMvm}
        <WaveBar text={wave} left={robotsLeft} />
        <div
            class="shadowed absolute left-8"
            style:bottom={u(mvmListTop + mvmGap)}
        >
            <MvmCredits />
        </div>
        <div class="absolute -left-4" style:bottom={u(mvmListBottom)}>
            <MvmPlayerList
                players={mvmPlayers}
                wide={mvmWide}
                tall={mvmListTall}
                rowTall={mvmRowTall}
                widths={mvmWidths}
                hasPanel
            />
        </div>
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

    <div
        class="shadowed small dim absolute bottom-7 left-8 truncate"
        style:width={u(isJump ? 185 : 293)}
    >
        {match.spectators}
    </div>

    {@render matchDetails()}

    {#if !isJump}
        <div class="absolute right-12 bottom-7">{@render playerStats()}</div>
    {/if}
{/if}

{#snippet matchDetails()}
    <!-- Not <section>s: the menu themes style those -->
    <div
        class="shadowed absolute top-8 right-12 flex flex-col items-end"
        role="group"
        aria-label="Match"
    >
        <div class="small dim">{match.server}</div>
        <Text
            text={match.map}
            size={{ Casual: 24, Jump: 40, MvM: 20 }[match.mode]}
            class="truncate {{
                Casual: '-mb-1 max-w-316',
                Jump: '-mt-4 -mb-3 max-w-420',
                MvM: '',
            }[match.mode]}"
            maxWide={isMvm ? mvmMissionWide : undefined}
        />
        {#if isMvm}
            {@render detail("Difficulty", difficulty)}
            {@render detail("Map uptime", mapTime)}
        {:else}
            {@render detail("Map uptime", mapTime)}
            {@render detail("Time left", match.timeLeft)}
        {/if}
    </div>
{/snippet}

{#snippet playerStats()}
    <div
        class="shadowed flex flex-col items-end"
        role="group"
        aria-label="Your stats"
    >
        <div class="flex gap-5">
            {#each totals as { label, value } (label)}
                <div class="flex h-36 w-74 items-center justify-between px-5">
                    <span class="small dim relative top-8">{label}</span>
                    <Text text={value} size={40} />
                </div>
            {/each}
        </div>
        <div
            class="h-2 w-full {values.scoreboardDetails ? 'mb-5' : ''}"
            style:background={lineColors[statsTeam]}
        ></div>
        {#if values.scoreboardDetails}
            <div class="flex gap-5">
                {#each statColumns as groups, i (i)}
                    <div class="flex w-74 flex-col gap-5">
                        {#each groups as group, j (j)}
                            <!-- TransparentLightBlack, which is lighter in TF2's linear light -->
                            <div
                                class="rounded-[calc(var(--spacing)*4)] bg-black/24 px-5 py-3"
                            >
                                {#each group as { label, value } (label)}
                                    <div
                                        class="flex h-11 items-center justify-between"
                                    >
                                        <span class="small dim">
                                            {plurals[label] ?? label}
                                        </span>
                                        <Text text={value} size={11} />
                                    </div>
                                {/each}
                            </div>
                        {/each}
                    </div>
                {/each}
            </div>
        {/if}
    </div>
{/snippet}

{#snippet detail(label: string, value: string)}
    <div class="small"><span class="dim">{label}:</span> {value}</div>
{/snippet}

<style>
    /* The fade_*.vmt files' "$alpha" 0.58, which is lighter in TF2's linear light: as it looks on dark maps */
    .fade-left {
        background: linear-gradient(
            to right,
            rgb(0 0 0 / 0.388) 70%,
            rgb(0 0 0 / 0.345) 76.3%,
            rgb(0 0 0 / 0.22) 85%,
            rgb(0 0 0 / 0.07) 93.7%,
            rgb(0 0 0 / 0) 100%
        );
    }

    .fade-mvm {
        mask-image: linear-gradient(
                to top,
                black calc(var(--spacing) * 140),
                transparent calc(var(--spacing) * 190)
            ),
            linear-gradient(
                to top,
                rgb(0 0 0 / 0.72) calc(var(--top) - var(--spacing) * 20),
                transparent
            );
    }

    .fade-corner {
        background: radial-gradient(
            ellipse 100% 100% at var(--corner),
            rgb(0 0 0 / 0.388) 40%,
            rgb(0 0 0 / 0.345) 52%,
            rgb(0 0 0 / 0.22) 70%,
            rgb(0 0 0 / 0.07) 88%,
            rgb(0 0 0 / 0) 100%
        );
    }

    /* Main_Shadow with the Blur font, which is lighter in TF2's linear light (shadow.ts) */
    .shadowed {
        color: rgb(230 229 215);
        text-shadow: var(--spacing) var(--spacing) calc(var(--spacing) * 2)
            rgb(0 0 0 / 0.6);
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
