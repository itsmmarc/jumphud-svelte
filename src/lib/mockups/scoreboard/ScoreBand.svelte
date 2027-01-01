<script lang="ts">
    import { u } from "../ingame/hud";
    import Text from "./Text.svelte";
    import { playerCount, teamNames, type Match, type Team } from "./scoreboard";

    // Casual's band with both scores, for CasualLists.svelte and NewScoreboard.svelte
    type Props = {
        match: Match;
        /** In TF2 units. The slant is at mid. */
        wide: number;
        mid: number;
        /** Rounds the left end too, and centers the player counts in their halves */
        isInset?: boolean;
    };
    let { match, wide, mid, isInset = false }: Props = $props();

    const teams: Team[] = ["blue", "red"];
    const tall = 46;
</script>

{#snippet count(team: Team)}
    <Text
        text={playerCount(match.players[team])}
        size={11}
        class="opacity-55"
    />
{/snippet}

<div
    class="relative"
    style:width={u(wide)}
    style:height={u(tall)}
    style:--mid={u(mid)}
    role="group"
    aria-label="Score"
>
    <div class="band absolute inset-0 {isInset ? 'is-inset' : ''}">
        <div class="blue absolute inset-0"></div>
        <div class="red absolute inset-0"></div>
    </div>
    {#each teams as team (team)}
        {@const isBlue = team === "blue"}
        <div
            class="absolute inset-y-0 flex max-w-64 flex-col justify-center
                {isBlue ? 'left-14 items-start' : 'right-14 items-end'}"
        >
            <Text
                text={teamNames[team]}
                size={16}
                class="max-w-full truncate opacity-80"
            />
            {#if !isInset}
                {@render count(team)}
            {/if}
        </div>
        {#if isInset}
            <div
                class="absolute inset-y-0 flex items-center justify-center"
                style:left={isBlue ? "0" : u(mid)}
                style:right={isBlue ? u(wide - mid) : "0"}
            >
                {@render count(team)}
            </div>
        {/if}
        <!-- 22 from the middle, to clear the slant -->
        <div
            class="absolute inset-y-0 flex items-center"
            style:right={isBlue ? u(wide - mid + 22) : undefined}
            style:left={isBlue ? undefined : u(mid + 22)}
        >
            <Text text={match.score[team]} size={60} />
        </div>
    {/each}
</div>

<style>
    /* The dark seam is this showing between the halves */
    .band {
        overflow: hidden;
        border-radius: 0 calc(var(--spacing) * 8) calc(var(--spacing) * 8) 0;
        background: rgb(14 14 14);

        &.is-inset {
            border-radius: calc(var(--spacing) * 8);
        }
    }

    .blue {
        background: linear-gradient(rgb(104 138 161), rgb(74 101 119));
        clip-path: polygon(
            0 0,
            calc(var(--mid) + var(--spacing) * 15) 0,
            calc(var(--mid) - var(--spacing) * 17) 100%,
            0 100%
        );
    }
    .red {
        background: linear-gradient(rgb(201 74 75), rgb(152 45 48));
        clip-path: polygon(
            calc(var(--mid) + var(--spacing) * 17) 0,
            100% 0,
            100% 100%,
            calc(var(--mid) - var(--spacing) * 15) 100%
        );
    }
</style>
