<script lang="ts">
    import { cx, u } from "../ingame/hud";
    import FloorLight from "./FloorLight.svelte";
    import PlayerModel from "./PlayerModel.svelte";
    import Teammates from "./Teammates.svelte";
    import Text from "../scoreboard/Text.svelte";
    import WeaponModel from "./WeaponModel.svelte";
    import {
        classes,
        classMenuPlaces,
        countColor,
        fullScreenBg,
        getCounts,
        jumpClasses,
        launcherDistance,
        menuAccent,
        type ClassId,
        type TeamSize,
    } from "./classMenu";

    /**
     * Jump mode's class selection (classselection_base.res). Each launcher has a
     * button behind it, and the whole button is the click area. In TF2:
     *
     * - The buttons are the Soldier and Demoman CExImageButtons. Their text is only
     *   for the class icons, which replace the launchers without 3D models. The light is their "border_selected", because the game replaces a
     *   class button's selected image with its own. The launchers are CModelPanels
     *   on top, which can't change on hover.
     * - Hovering selects a class ("selectonhover"), which also swaps the player
     *   model. TF2 keeps the last one selected after the mouse leaves, so it
     *   stays lit. A held button uses the selected look too, so only its
     *   background color can change (depressedBgColor_override).
     * - Clicking joins the class and closes the menu. Here, it stays open.
     *
     * The selected launcher has a flat pool of light under it, and a glow behind it.
     * There's no team color, because teams don't matter in Jump mode. Dark green
     * looks bad next to the player's colors, so the light only has a faint tint.
     */
    type Props = {
        team: TeamSize;
        /** HUD Settings > General > Class Menu > Enable 3D models */
        hasModels: boolean;
    };
    let { team, hasModels }: Props = $props();

    // TF2 opens the menu with the player's current class selected
    let selected: ClassId = $state("soldier");

    const places = classMenuPlaces;

    let counts = $derived(
        jumpClasses.map((jumpClass) => getCounts(team)[classes.indexOf(jumpClass)]),
    );
</script>

<!-- FullScreenBG -->
<div class="absolute inset-0" style:background={fullScreenBg}></div>

<!-- Before the player model, so it stands in front of them -->
<Teammates {team} />

<PlayerModel
    classes={jumpClasses}
    {selected}
    x={places.player.x}
    y={places.player.y}
/>

{#each jumpClasses as jumpClass, i (jumpClass.id)}
    {@const place = places.plates[i]}
    <button
        class="launcher absolute"
        style:left={cx(place.x)}
        style:top={u(place.y)}
        style:width={u(places.plate.wide)}
        style:height={u(places.plate.tall)}
        style:--accent={menuAccent}
        aria-label={jumpClass.title}
        aria-pressed={jumpClass.id === selected}
        onpointerenter={() => (selected = jumpClass.id)}
        onfocus={() => (selected = jumpClass.id)}
    >
        {#if jumpClass.id === selected}
            <FloorLight />
        {/if}
        {#if hasModels}
            <WeaponModel
                mesh={jumpClass.mesh}
                image={jumpClass.image}
                distance={launcherDistance}
            />
        {:else}
            <!-- ClassSymbols120 -->
            <span class="icon" style:--tall={u(120)}>{jumpClass.symbol}</span>
        {/if}
    </button>
    <!-- NumSoldier and NumDemoman -->
    <div
        class="count pointer-events-none absolute text-center"
        style:left={cx(place.x + 208)}
        style:top={u(place.y)}
        style:width={u(30)}
        style:line-height={u(places.plate.tall)}
        style:color={countColor}
    >
        <Text text={counts[i] || ""} size={16} />
    </div>
{/each}

<style>
    .count,
    .icon {
        text-shadow: var(--spacing) var(--spacing) calc(var(--spacing) * 2)
            rgb(0 0 0 / 0.4);
    }

    /* Button_Icon, and Menu_Accent while selected */
    .launcher {
        color: rgb(229 228 214);

        &[aria-pressed="true"] {
            color: var(--accent);
        }
    }

    .icon {
        position: relative;
        font: 400 calc(var(--tall) * 0.941) / var(--tall) "JH Class Icons";
        pointer-events: none;
    }

    /* Focus selects the class, so the light shows it */
    .launcher:focus-visible {
        outline: none;
    }
</style>
