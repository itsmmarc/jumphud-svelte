<script lang="ts">
    import { cx, u } from "../ingame/hud";
    import type { classes as allClasses, ClassId } from "./classMenu";

    /**
     * TFPlayerModel, still and 480 by 480. In TF2 it has the player's own loadout
     * and idles. Every class is loaded, so the swap is instant.
     */
    type Props = {
        classes: readonly (typeof allClasses)[number][];
        selected: ClassId;
        /** Its corner, from the middle of the screen */
        x: number;
        y: number;
    };
    let { classes, selected, x, y }: Props = $props();
</script>

{#each classes as { id, player } (id)}
    <img
        class="pointer-events-none absolute max-w-none"
        class:invisible={id !== selected}
        style:left={cx(x)}
        style:top={u(y)}
        style:width={u(480)}
        style:height={u(480)}
        src={player}
        alt=""
    />
{/each}
