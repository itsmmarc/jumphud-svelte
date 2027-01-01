<script lang="ts">
    import { cx, u } from "../ingame/hud";
    import LauncherModel from "./LauncherModel.svelte";
    import Stand from "./Stand.svelte";
    import Teammates from "./Teammates.svelte";
    import {
        classMenuPlaces,
        jumpClasses,
        launcherDistance,
        type JumpClass,
        type StandStyle,
        type TeammateView,
        type TeamSize,
    } from "./classMenu";

    /**
     * Jump mode's class selection (classselection_base.res). Each launcher has a
     * button behind it, and the whole button is the click area. In TF2:
     *
     * - The buttons are the Soldier and Demoman CExImageButtons without their icon
     *   text. The light is their "border_selected", because the game replaces a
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
        stand: StandStyle;
        team: TeamSize;
        teammateView: TeammateView;
    };
    let { stand, team, teammateView }: Props = $props();

    // TF2 opens the menu with the player's current class selected
    let selected: JumpClass = $state("soldier");

    const places = classMenuPlaces;
</script>

<!-- FullScreenBG: TransparentMediumBlack -->
<div class="absolute inset-0 bg-[rgb(0_0_0/0.588)]"></div>

<!-- Both before the player model, so it stands in front of them -->
<Stand {stand} />
<Teammates view={teammateView} {team} />

<!-- TFPlayerModel, still 480 by 480. In TF2 it has the player's
     own loadout and idles. Both are loaded, so the swap is instant. -->
{#each jumpClasses as { id, player } (id)}
    <img
        class="pointer-events-none absolute max-w-none"
        class:invisible={id !== selected}
        style:left={cx(places.player.x)}
        style:top={u(places.player.y)}
        style:width={u(480)}
        style:height={u(480)}
        src={player}
        alt=""
    />
{/each}

{#each jumpClasses as jumpClass, i (jumpClass.id)}
    {@const place = places.plates[i]}
    <button
        class="launcher absolute"
        style:left={cx(place.x)}
        style:top={u(place.y)}
        style:width={u(places.plate.wide)}
        style:height={u(places.plate.tall)}
        aria-label={jumpClass.title}
        aria-pressed={jumpClass.id === selected}
        onpointerenter={() => (selected = jumpClass.id)}
        onfocus={() => (selected = jumpClass.id)}
    >
        <span class="back absolute inset-0"></span>
        <LauncherModel
            mesh={jumpClass.mesh}
            image={jumpClass.image}
            distance={launcherDistance}
        />
    </button>
{/each}

<style>
    /* The light fades out evenly, because a sharper end shows as an edge in TF2
       on a dark map (tools/make_classmenu_textures.py) */
    .launcher {
        /* The menus' hover text color, a pale version of the accent */
        --light: 233 247 196;
        --pool:
            rgb(var(--light) / 0.6) 0%,
            rgb(var(--light) / 0.56) 15%,
            rgb(var(--light) / 0.452) 30%,
            rgb(var(--light) / 0.304) 45%,
            rgb(var(--light) / 0.157) 60%,
            rgb(var(--light) / 0.05) 75%,
            rgb(var(--light) / 0.004) 90%,
            rgb(var(--light) / 0) 100%;
        --glow:
            rgb(var(--light) / 0.42) 0%,
            rgb(var(--light) / 0.392) 15%,
            rgb(var(--light) / 0.316) 30%,
            rgb(var(--light) / 0.213) 45%,
            rgb(var(--light) / 0.11) 60%,
            rgb(var(--light) / 0.035) 75%,
            rgb(var(--light) / 0.003) 90%,
            rgb(var(--light) / 0) 100%;
        /* The middle of the pool */
        --pool-y: 86%;

        /* Clears the focus ring, because focus selects the class */
        &:focus-visible {
            outline: none;
        }
    }

    /* The glow only goes up from the middle of the pool. Below that it has the
       pool's shape, so both end at the same edge. */
    .launcher[aria-pressed="true"] .back {
        background:
            radial-gradient(ellipse 46% 11% at 50% var(--pool-y), var(--pool)),
            radial-gradient(ellipse 46% 75.6% at 50% 100%, var(--glow)) top /
                100% var(--pool-y) no-repeat,
            radial-gradient(ellipse 46% 78.6% at 50% 0, var(--glow)) bottom /
                100% calc(100% - var(--pool-y)) no-repeat;
    }
</style>
