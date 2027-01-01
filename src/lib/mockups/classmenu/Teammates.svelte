<script lang="ts">
    import { cx, u } from "../ingame/hud";
    import { classMenuPlaces, getTeammates, type TeamSize } from "./classMenu";

    /**
     * The classes on your team (countImage0 to 10): the game's own images of
     * everyone but you, at most 11, under the player model. Each has a set place, and TF2 fills them in order.
     */
    type Props = {
        team: TeamSize;
    };
    let { team }: Props = $props();

    let teammates = $derived(getTeammates(team));

    /** 0, 1, -1, 2, -2... so a row that fills in order stays centered */
    const fromMiddle = (i: number) => (i % 2 ? 1 : -1) * Math.ceil(i / 2);

    const figure = { wide: 30, tall: 60, step: 20, y: 408 };
</script>

{#if teammates.length}
    <ul aria-label="Other players on your team">
        {#each teammates as teammate, i (i)}
            <li
                class="absolute"
                style:left={cx(
                    classMenuPlaces.teammates + fromMiddle(i) * figure.step - figure.wide / 2,
                )}
                style:top={u(figure.y)}
                style:width={u(figure.wide)}
                style:height={u(figure.tall)}
            >
                <img
                    class="size-full"
                    src={teammate.figure}
                    alt={teammate.title}
                />
            </li>
        {/each}
    </ul>
{/if}
