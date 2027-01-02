<script lang="ts">
    import { cx, u } from "../ingame/hud";
    import Text from "../scoreboard/Text.svelte";
    import {
        classes,
        classMenuPlaces,
        countColor,
        fullScreenBg,
        getCounts,
        menuAccent,
        type ClassId,
        type TeamSize,
    } from "./classMenu";
    import PlayerModel from "./PlayerModel.svelte";
    import Teammates from "./Teammates.svelte";
    import WeaponModel from "./WeaponModel.svelte";

    /**
     * Casual mode's class selection (classselection_casual.res): a list with a
     * spinning weapon or a class icon in each row. In TF2, each row is one
     * CExImageButton:
     *
     * - Hovering selects it, and it stays selected, like in JumpClassMenu.svelte.
     * - Only the button's own text, the name, and its border can change with it.
     *   Everything else is a label or a model on top, so it always looks the same.
     */
    type Props = {
        team: TeamSize;
        /** HUD Settings > General > Class Menu > 3D Weapon Models */
        hasModels: boolean;
    };
    let { team, hasModels }: Props = $props();

    // TF2 opens the menu with the player's current class selected
    let selected: ClassId = $state("soldier");
    let counts = $derived(getCounts(team));

    // The same with and without models. x is from the middle of the screen, and the
    // rows go off it at 4:3. The teammates start at y 408.
    const list = { x: -40, y: 20, wide: 400, tall: 38 };
    /** Extra space above each group of 3 after the first */
    const groupGap = 20;
</script>

<!-- FullScreenBG -->
<div class="absolute inset-0" style:background={fullScreenBg}></div>

<Teammates {team} />

<PlayerModel
    {classes}
    {selected}
    x={classMenuPlaces.player.x}
    y={classMenuPlaces.player.y}
/>

{#each classes as entry, i (entry.id)}
    {@const top = list.y + i * list.tall + Math.floor(i / 3) * groupGap}
    <button
        class="row absolute"
        style:left={cx(list.x)}
        style:top={u(top)}
        style:width={u(list.wide)}
        style:height={u(list.tall)}
        style:--accent={menuAccent}
        aria-label={entry.title}
        aria-pressed={entry.id === selected}
        onpointerenter={() => (selected = entry.id)}
        onfocus={() => (selected = entry.id)}
    >
        <span class="name"><Text text={entry.title} size={20} /></span>
    </button>
    <!-- ScattergunModel and so on, or an icon in the same place -->
    <div
        class="pointer-events-none absolute"
        style:left={cx(-14)}
        style:top={u(top)}
        style:width={u(120)}
        style:height={u(list.tall)}
    >
        {#if hasModels}
            <WeaponModel
                mesh={entry.mesh}
                image={entry.image}
                distance={entry.distance * 0.8}
            />
        {:else}
            <!-- ClassSymbols30 -->
            <span class="symbol" style:--tall={u(30)}>{entry.symbol}</span>
        {/if}
    </div>
    <!-- NumScout and so on -->
    <div
        class="count pointer-events-none absolute text-center"
        style:left={cx(226)}
        style:top={u(top)}
        style:width={u(30)}
        style:line-height={u(list.tall)}
        style:color={countColor}
    >
        <Text text={counts[i] || ""} size={16} />
    </div>
{/each}

<style>
    .row {
        /* The light's middle, and how far it goes to each side. It stays off the
           count. */
        --light-x: 40%;
        color: rgb(229 228 214);

        /* Focus selects the class, so its selected look shows it */
        &:focus-visible {
            outline: none;
        }

        > :global(*) {
            pointer-events: none;
        }
    }

    .row,
    .symbol,
    .count {
        text-shadow: var(--spacing) var(--spacing) calc(var(--spacing) * 2)
            rgb(0 0 0 / 0.4);
    }

    /* A flat pool of light the name stands in. Ends level, like FloorLight's. */
    .row[aria-pressed="true"] {
        background: radial-gradient(
            ellipse var(--light-x) 50% at var(--light-x) 50%,
            rgb(233 247 196 / 0.34) 0%,
            rgb(233 247 196 / 0.3) 20%,
            rgb(233 247 196 / 0.19) 45%,
            rgb(233 247 196 / 0.07) 70%,
            rgb(233 247 196 / 0.01) 90%,
            rgb(233 247 196 / 0) 100%
        );
        color: var(--accent);
    }

    /* TextInsetX */
    .name {
        position: absolute;
        top: 50%;
        left: calc(var(--spacing) * 142);
        translate: 0 -50%;
    }

    /* A label on top of the button, which can't change with it */
    .symbol {
        display: grid;
        height: 100%;
        place-items: center;
        color: rgb(181 183 165);
        font: 400 calc(var(--tall) * 0.941) / var(--tall) "JH Class Icons";
    }
</style>
