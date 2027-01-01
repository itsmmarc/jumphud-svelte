<script lang="ts">
    import { u } from "../ingame/hud";
    import { minmodeShift } from "../mvm/mvmHud";
    import { ui } from "../settings.svelte";
    import MvmPlayerList from "./MvmPlayerList.svelte";
    import MvmRobots from "./MvmRobots.svelte";
    import Text from "./Text.svelte";
    import {
        creditRows,
        credits,
        creditValue,
        difficulty,
        mission,
        mvmPlayers,
        robotsLeft,
        wave,
    } from "./mvm";

    // The HUD's MvM scoreboard as it is, after pins: mvmscoreboard.res, wavestatuspanel.res,
    // mvmcreditsubpanel.res and mvmcreditspendpanel.res.
    type Props = { server: string; spectators: string };
    let { server, spectators }: Props = $props();
</script>

<!-- ShadedBar and HorizontalLine -->
<div class="absolute inset-x-0 top-0 h-22 bg-black/39"></div>
<div class="absolute inset-x-0 top-21 h-1 bg-[rgb(235_58_58)]"></div>
<div class="absolute top-0 left-5 flex h-20 items-center uppercase">
    <Text text={difficulty} size={20} />
</div>
<div class="absolute top-0 right-14 flex h-20 items-center uppercase">
    <Text text={mission} size={20} />
</div>

<!-- WaveStatusPanel -->
<div class="absolute top-20 left-1/2 w-600 -translate-x-1/2">
    <div class="absolute top-1 left-210 h-13 w-182 bg-black/78"></div>
    <div
        class="absolute top-2 left-211 h-11 bg-[rgb(90_122_143)]"
        style:width={u(178 * robotsLeft + 2)}
    ></div>
    <div
        class="shadowed absolute inset-x-0 top-0 flex h-15 items-center justify-center"
    >
        <Text text={wave} size={12} />
    </div>
    <div
        class="absolute inset-x-0"
        style:top={u(32 - (ui.isMinmode ? minmodeShift : 0))}
    >
        <MvmRobots />
    </div>
</div>

<div class="absolute top-120 left-1/2 w-530 -translate-x-1/2">
    <!-- PlaylistBG -->
    <div class="absolute top-12 left-3 h-150 w-524 bg-black/29"></div>
    <div class="relative">
        <MvmPlayerList players={mvmPlayers} wide={530} tall={150} />
    </div>

    <!-- CreditsBG -->
    <div class="absolute top-167 left-3 flex h-44 w-524 gap-2 overflow-hidden">
        {#each credits as group (group.header)}
            <div class="relative w-262 shrink-0 bg-black/20">
                <div
                    class="flex h-12 items-center justify-between bg-black/25 pr-2 pl-8 uppercase"
                >
                    <Text text={group.header} size={10} />
                    <Text
                        text={group.rating}
                        size={12}
                        class="w-20 text-center"
                    />
                </div>
                {#each creditRows as labels, i (i)}
                    <div
                        class="absolute top-13 w-112 {i === 0
                            ? 'left-8'
                            : 'left-142'}"
                    >
                        {#each labels as label (label)}
                            <div class="flex h-10 items-center justify-between">
                                <Text text={label} size={11} />
                                <Text
                                    text={creditValue(group, label)}
                                    size={11}
                                />
                            </div>
                        {/each}
                    </div>
                {/each}
                <div
                    class="absolute bottom-3 left-1/2 h-27 w-1 bg-black/20"
                ></div>
            </div>
        {/each}
    </div>
</div>

<div class="small absolute bottom-7 left-8">{server}<br />{spectators}</div>

<style>
    .shadowed {
        text-shadow: var(--spacing) var(--spacing) calc(var(--spacing) * 2)
            rgb(0 0 0 / 0.4);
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
</style>
