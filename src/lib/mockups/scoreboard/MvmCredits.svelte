<script lang="ts">
    import { u } from "../ingame/hud";
    import Grade from "../mvm/Grade.svelte";
    import Text from "./Text.svelte";
    import {
        creditRows,
        credits,
        creditValue,
    } from "./mvm";

    // mvmcreditsubpanel.res and mvmcreditspendpanel.res, which TF2 uses twice: for this wave and
    // for the whole game. So both groups always have the same layout and colors.
    const good = "rgb(96 205 112)";
    const bad = "rgb(255 84 84)";
    const colors: Record<string, string> = {
        Collected: good,
        Missed: bad,
        Bonus: good,
    };
    const [earned, spent] = creditRows;

    type Group = (typeof credits)[number];
</script>

{#snippet value(group: Group, label: string, size: number)}
    <div style:color={colors[label]}>
        <Text text={creditValue(group, label)} {size} />
    </div>
{/snippet}

<!-- Room for 5 digits -->
{#snippet rows(
    group: Group,
    labels: string[],
    { size = 18, tall = 16 } = {},
)}
    {#each labels as label (label)}
        <div class="flex items-center gap-5" style:height={u(tall)}>
            <div class="flex w-42 justify-end">
                {@render value(group, label, size)}
            </div>
            <span class="small {labels === spent ? 'dim' : ''}">{label}</span>
        </div>
    {/each}
{/snippet}

<div class="flex gap-12" role="group" aria-label="Credits">
    {#each credits as group (group.header)}
        <div class="w-136">
            <div class="flex h-18 items-center px-5">
                <Text text={group.header} size={16} />
            </div>
            <div class="mt-1 mb-3 h-1 bg-white/40"></div>
            <div class="flex items-center justify-between pr-5">
                <div>{@render rows(group, earned)}</div>
                <div class="grid w-40 place-items-center">
                    <Grade grade={group.rating} size={40} {good} {bad} />
                </div>
            </div>
            <div class="h-5"></div>
            {@render rows(group, spent, { size: 11, tall: 11 })}
        </div>
    {/each}
</div>

<style>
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
