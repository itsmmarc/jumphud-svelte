<script lang="ts">
    import { u } from "../ingame/hud";
    import PlayerList from "./PlayerList.svelte";
    import Text from "./Text.svelte";
    import {
        teamNames,
        type CornerStyle,
        type HeadingStyle,
        type Match,
        type Team,
    } from "./scoreboard";

    // The new Casual scoreboard's lists: BLU's, a band with both scores, then
    // RED's. The band is split by a slant, so each color is longest next to its own
    // list. The team names are small, because the colors already say them.
    //
    // TF2 always draws a header row in each list. The band covers RED's, so BLU's
    // works for the whole column. In TF2, the band is one image with a higher "zpos"
    // than RED's list, and labels on top.
    //
    // There are no trays, only a fade from the screen's edge, like Jump mode's
    // (NewScoreboard.svelte). The band and the headings' background start at the
    // screen's edge too. The band has to be solid up to the lists' right edge, to
    // hide RED's "Ping" heading.
    //
    // TF2 draws the white line under the headings inside the list. So the line
    // reaches the screen's edge, the lists start 4 outside it, and the first column
    // is wider to make up for it. Not tested in-game: where the rank badge goes in
    // that column.
    //
    // The band's right corners to compare:
    // - Straight: a plain cut at the lists' right edge.
    // - Rounded: Straight, with rounded corners, and slightly wider.
    //
    // The headings' backgrounds to compare:
    // - Glow: light rising from the white line, fading out to the right.
    // - None: only the white line.
    type Props = {
        match: Match;
        corners: CornerStyle;
        headings: HeadingStyle;
    };
    let { match, corners, headings }: Props = $props();

    const teams: Team[] = ["blue", "red"];

    /** As short as TF2's avatars allow */
    const rowTall = 16;
    /** The list's padding and header row, with its line */
    const headTall = 13;
    const listTall = headTall + 1 + 12 * rowTall;
    const bandTall = 46;
    /** How far the lists start to the left of their area, which is 6 from the
     *  screen's edge. TF2's padding is in real pixels, so 4 outside is enough for
     *  720p too. */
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
    {#if headings === "Glow"}
        <div
            class="glow backing absolute top-0"
            style:height={u(headTall)}
        ></div>
    {/if}
    {@render list("blue")}

    <div
        class="relative z-1"
        style:height={u(bandTall)}
        role="group"
        aria-label="Score"
    >
        <div
            class="band backing absolute inset-y-0 {corners === 'Rounded'
                ? 'rounded-end'
                : ''}"
        >
            <div class="blue absolute inset-0"></div>
            <div class="red absolute inset-0"></div>
        </div>
        {#each teams as team (team)}
            {@const isBlue = team === "blue"}
            <div
                class="absolute inset-y-0 flex max-w-64 items-center opacity-80
                    {isBlue ? 'left-8' : 'right-8'}"
            >
                <Text text={teamNames[team]} size={16} class="truncate" />
            </div>
            <!-- 22 from the middle, to clear the slant -->
            <div
                class="absolute inset-y-0 flex items-center"
                style:right={isBlue ? `calc(50% + ${u(22)})` : undefined}
                style:left={isBlue ? undefined : `calc(50% + ${u(22)})`}
            >
                <Text text={match.score[team]} size={60} />
            </div>
        {/each}
    </div>

    <!-- The band covers the header row. Part of the row is sized in real pixels, so
         on 720p it's taller and its white line shows under the band. -->
    <div style:margin-top={u(-headTall)}>
        {@render list("red")}
    </div>
</div>

<style>
    /* What's behind the headings and the scores, from the screen's edge. --mid is
       the lists' middle. It ends where TF2's white line does. */
    .backing {
        --mid: calc(var(--spacing) * 153.5);
        left: calc(var(--spacing) * -6);
        width: calc(var(--spacing) * 302.5);
    }

    .glow {
        background: linear-gradient(transparent, rgb(255 255 255 / 0.3));
        mask-image: linear-gradient(to right, black 35%, transparent);
    }

    /* The dark seam is this showing between the halves */
    .band {
        background: rgb(14 14 14);
    }
    /* 5 wider, or RED's white line would show at the bottom corner */
    .band.rounded-end {
        width: calc(var(--spacing) * 307.5);
        overflow: hidden;
        border-radius: 0 calc(var(--spacing) * 8) calc(var(--spacing) * 8) 0;
    }

    /* The HUD's team colors, lit from above */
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
