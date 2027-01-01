<script lang="ts">
    import Text from "../scoreboard/Text.svelte";
    import { cx, u } from "../ingame/hud";
    import {
        classMenuPlaces,
        getCounts,
        getTeammates,
        type TeammateView,
        type TeamSize,
    } from "./classMenu";

    /**
     * The classes on your team. TF2 has two ways to show them:
     *
     * - Figures (countImage0 to 10): the game's own images of everyone but you, at
     *   most 11. Each has a set place, and TF2 fills them in order.
     * - Counts (%numSoldier% and %numDemoman%): every player of the class, you
     *   included. They're blank instead of 0. These only cover Jump mode's two
     *   classes, and the icons are the HUD's own (ClassSymbols).
     *
     * The views to compare:
     *
     * - Row: the figures, at the bottom.
     * - Tally: both counts together at the bottom.
     * - By launcher: each class's count to the right of its launcher.
     *
     * Row and Tally are centered under the launchers, to stay off the player's stand.
     */
    type Props = {
        view: TeammateView;
        team: TeamSize;
    };
    let { view, team }: Props = $props();

    const { plate, plates } = classMenuPlaces;
    /** The middle of the launchers */
    const middle = plates[1].x + plate.wide / 2;

    let teammates = $derived(getTeammates(team));
    let counts = $derived(getCounts(team));

    /** 0, 1, -1, 2, -2... so a row that fills in order stays centered */
    const fromMiddle = (i: number) => (i % 2 ? 1 : -1) * Math.ceil(i / 2);

    const figure = { wide: 30, tall: 60, step: 20, y: 408 };

    /** ClassSymbols' letters */
    const icons = [
        { id: "soldier", title: "Soldier", letter: "N" },
        { id: "demoman", title: "Demoman", letter: "R" },
    ] as const;
    const countTall = 20;

    /** From one of Tally's icons to the other */
    const tallyStep = 64;
    const tallyWide = tallyStep + 48;

    const tallyPlace = { x: middle - tallyWide / 2, y: 420 };

    function getLauncherPlace(i: number) {
        return {
            x: plates[i].x + plate.wide + 8,
            y: plates[i].y + (plate.tall - countTall) / 2,
        };
    }
</script>

{#snippet count(i: number)}
    <!-- Two labels, so the icon stays when the count is blank -->
    <span class="icon" aria-hidden="true">{icons[i].letter}</span>
    <Text text={counts[i] || ""} size={18} class="shadowed" />
    <span class="sr-only">{icons[i].title}</span>
{/snippet}

{#if view !== "row"}
    {#each icons as { title }, i (title)}
        {@const place =
            view === "launcher"
                ? getLauncherPlace(i)
                : { x: tallyPlace.x + i * tallyStep, y: tallyPlace.y }}
        <div
            class="count absolute"
            style:left={cx(place.x)}
            style:top={u(place.y)}
            style:height={u(countTall)}
        >
            {@render count(i)}
        </div>
    {/each}
{:else if teammates.length}
    <ul aria-label="Other players on your team">
        {#each teammates as teammate, i (i)}
            <li
                class="absolute"
                style:left={cx(
                    middle + fromMiddle(i) * figure.step - figure.wide / 2,
                )}
                style:top={u(figure.y)}
                style:width={u(figure.wide)}
                style:height={u(figure.tall)}
            >
                <img
                    class="size-full"
                    src={teammate.image}
                    alt={teammate.title}
                />
            </li>
        {/each}
    </ul>
{/if}

<style>
    .count {
        display: flex;
        align-items: center;
        gap: calc(var(--spacing) * 5);
        color: rgb(230 229 215);
        pointer-events: none;
    }

    .icon {
        width: calc(var(--spacing) * 20);
        font: 400 calc(var(--spacing) * 20 * 0.941) / calc(var(--spacing) * 20)
            "JH Class Icons";
        color: rgb(181 183 165);
        text-align: center;
    }

    /* The in-game HUD's Blur shadow */
    .count :global(.shadowed) {
        text-shadow: calc(var(--spacing) * 0.7) calc(var(--spacing) * 0.7)
            calc(var(--spacing) * 1.4) black;
    }
</style>
