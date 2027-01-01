<script lang="ts">
    import { u } from "../ingame/hud";
    import PlayerList from "./PlayerList.svelte";
    import ScoreBand from "./ScoreBand.svelte";
    import type { Match, Team } from "./scoreboard";

    // The new Casual scoreboard's lists, with ScoreBand.svelte between them.
    // The band hides RED's header row, which TF2 always draws, so it needs a higher "zpos" and
    // has to be solid up to the lists' right edge.
    type Props = {
        match: Match;
    };
    let { match }: Props = $props();

    /** Under 16 would cut off the avatars */
    const rowTall = 16;
    /** The list's padding and header row, with its line */
    const headTall = 13;
    const listTall = headTall + 1 + 12 * rowTall;
    /** Hides the list's padding, which is in real pixels, outside the screen */
    const bleed = 10;
</script>

{#snippet list(team: Team)}
    <div class="relative" style:margin-left={u(-bleed)}>
        <PlayerList
            {team}
            {rowTall}
            players={match.players[team]}
            tall={listTall}
            wide={298 + bleed}
            widths={{ medal: 18 + bleed, spacer: 8 }}
        />
    </div>
{/snippet}

<div class="absolute top-6 left-6 w-295">
    {@render list("blue")}

    <!-- Any shorter, and RED's white line, which ends at 302.3, shows at the rounded corner -->
    <div class="relative z-1 -ml-6">
        <ScoreBand {match} wide={308.5} mid={153.5} />
    </div>

    <div style:margin-top={u(-headTall)}>
        {@render list("red")}
    </div>
</div>

