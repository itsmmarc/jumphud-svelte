import demomanPlayer from "$lib/assets/classmenu/player-demoman.webp";
import soldierPlayer from "$lib/assets/classmenu/player-soldier.webp";
import rocketImage from "$lib/assets/classmenu/rocket-launcher.webp";
import rocketMesh from "$lib/assets/classmenu/rocket-launcher.bin?url";
import stickyImage from "$lib/assets/classmenu/sticky-launcher.webp";
import stickyMesh from "$lib/assets/classmenu/sticky-launcher.bin?url";
import demoFigure from "$lib/assets/classmenu/team-demo.webp";
import engineerFigure from "$lib/assets/classmenu/team-engineer.webp";
import heavyFigure from "$lib/assets/classmenu/team-heavy.webp";
import medicFigure from "$lib/assets/classmenu/team-medic.webp";
import pyroFigure from "$lib/assets/classmenu/team-pyro.webp";
import scoutFigure from "$lib/assets/classmenu/team-scout.webp";
import sniperFigure from "$lib/assets/classmenu/team-sniper.webp";
import soldierFigure from "$lib/assets/classmenu/team-soldier.webp";
import spyFigure from "$lib/assets/classmenu/team-spy.webp";

/** Jump mode's two classes, left to right */
export const jumpClasses = [
    {
        id: "soldier",
        title: "Soldier",
        player: soldierPlayer,
        mesh: rocketMesh,
        image: rocketImage,
    },
    {
        id: "demoman",
        title: "Demoman",
        player: demomanPlayer,
        mesh: stickyMesh,
        image: stickyImage,
    },
] as const;
export type JumpClass = (typeof jumpClasses)[number]["id"];

/** Both launcher models' origin_x, so their sizes are true to each other */
export const launcherDistance = 130;

/**
 * Where everything goes. The launchers are in a column next to the player, and
 * large enough to stand out more than the player. x is from the middle of the
 * screen.
 */
export const classMenuPlaces = {
    // TFPlayerModel's corner
    player: { x: -334, y: 20 },
    // The middle of the floor under both players' feet
    feet: { x: -118, y: 370 },
    // Each launcher's space, in the order of jumpClasses
    plate: { wide: 236, tall: 164 },
    plates: [
        { x: -50, y: 62 },
        { x: -50, y: 230 },
    ],
} as const;

/** What the player stands on, to compare. Stand.svelte describes each one. */
export const standStyles = [
    { id: "block", title: "Block" },
    { id: "corner", title: "Corner" },
    { id: "light", title: "Light" },
    { id: "none", title: "None" },
] as const;
export type StandStyle = (typeof standStyles)[number]["id"];

/** class_sel_sm_*_blu, in the order TF2 always lists them */
const figures = [
    { title: "Scout", image: scoutFigure },
    { title: "Soldier", image: soldierFigure },
    { title: "Pyro", image: pyroFigure },
    { title: "Demoman", image: demoFigure },
    { title: "Heavy", image: heavyFigure },
    { title: "Engineer", image: engineerFigure },
    { title: "Medic", image: medicFigure },
    { title: "Sniper", image: sniperFigure },
    { title: "Spy", image: spyFigure },
];
export type Figure = (typeof figures)[number];

/** Example teams: how many teammates play each class, in the order above */
export const teamSizes = [
    { title: "None", counts: [] },
    { title: "4", counts: [0, 3, 0, 1] },
    { title: "11+", counts: [0, 7, 0, 5] },
    { title: "Every class", counts: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
] as const;
export type TeamSize = (typeof teamSizes)[number]["title"];

/** The teammates TF2 shows. It only has 11 images (countImage0 to 10). */
export function getTeammates(size: TeamSize): Figure[] {
    const counts: readonly number[] = teamSizes.find(
        (team) => team.title === size,
    )!.counts;
    return counts
        .flatMap((count, i) => Array<Figure>(count).fill(figures[i]))
        .slice(0, 11);
}

/**
 * %numSoldier% and %numDemoman%, which count you too. Here, you're the Soldier
 * that's selected when the menu opens.
 */
export function getCounts(size: TeamSize): [number, number] {
    const counts: readonly number[] = teamSizes.find(
        (team) => team.title === size,
    )!.counts;
    return [(counts[1] ?? 0) + 1, counts[3] ?? 0];
}

/** Ways to show the team's classes, to compare. Teammates.svelte describes them. */
export const teammateViews = [
    { id: "row", title: "Row" },
    { id: "tally", title: "Tally" },
    { id: "launcher", title: "By launcher" },
] as const;
export type TeammateView = (typeof teammateViews)[number]["id"];
