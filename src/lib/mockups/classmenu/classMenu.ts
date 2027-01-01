import demomanPlayer from "$lib/assets/classmenu/player-demoman.webp";
import engineerPlayer from "$lib/assets/classmenu/player-engineer.webp";
import heavyPlayer from "$lib/assets/classmenu/player-heavy.webp";
import medicPlayer from "$lib/assets/classmenu/player-medic.webp";
import pyroPlayer from "$lib/assets/classmenu/player-pyro.webp";
import scoutPlayer from "$lib/assets/classmenu/player-scout.webp";
import sniperPlayer from "$lib/assets/classmenu/player-sniper.webp";
import soldierPlayer from "$lib/assets/classmenu/player-soldier.webp";
import spyPlayer from "$lib/assets/classmenu/player-spy.webp";
import flamethrowerImage from "$lib/assets/classmenu/flamethrower.webp";
import flamethrowerMesh from "$lib/assets/classmenu/flamethrower.bin?url";
import knifeImage from "$lib/assets/classmenu/knife.webp";
import knifeMesh from "$lib/assets/classmenu/knife.bin?url";
import medigunImage from "$lib/assets/classmenu/medigun.webp";
import medigunMesh from "$lib/assets/classmenu/medigun.bin?url";
import minigunImage from "$lib/assets/classmenu/minigun.webp";
import minigunMesh from "$lib/assets/classmenu/minigun.bin?url";
import rocketImage from "$lib/assets/classmenu/rocket-launcher.webp";
import rocketMesh from "$lib/assets/classmenu/rocket-launcher.bin?url";
import scattergunImage from "$lib/assets/classmenu/scattergun.webp";
import scattergunMesh from "$lib/assets/classmenu/scattergun.bin?url";
import rifleImage from "$lib/assets/classmenu/sniper-rifle.webp";
import rifleMesh from "$lib/assets/classmenu/sniper-rifle.bin?url";
import stickyImage from "$lib/assets/classmenu/sticky-launcher.webp";
import stickyMesh from "$lib/assets/classmenu/sticky-launcher.bin?url";
import wrenchImage from "$lib/assets/classmenu/wrench.webp";
import wrenchMesh from "$lib/assets/classmenu/wrench.bin?url";
import demoFigure from "$lib/assets/classmenu/team-demo.webp";
import engineerFigure from "$lib/assets/classmenu/team-engineer.webp";
import heavyFigure from "$lib/assets/classmenu/team-heavy.webp";
import medicFigure from "$lib/assets/classmenu/team-medic.webp";
import pyroFigure from "$lib/assets/classmenu/team-pyro.webp";
import scoutFigure from "$lib/assets/classmenu/team-scout.webp";
import sniperFigure from "$lib/assets/classmenu/team-sniper.webp";
import soldierFigure from "$lib/assets/classmenu/team-soldier.webp";
import spyFigure from "$lib/assets/classmenu/team-spy.webp";

/**
 * Every class, in the order TF2 always lists them, which is also their keys.
 * The weapons are the ones the class menu's player model holds
 * (g_iLegacyClassSelectWeaponSlots in tf_classmenu.cpp).
 */
export const classes = [
    {
        id: "scout",
        title: "Scout",
        symbol: "K",
        player: scoutPlayer,
        mesh: scattergunMesh,
        image: scattergunImage,
        distance: 58,
        figure: scoutFigure,
    },
    {
        id: "soldier",
        title: "Soldier",
        symbol: "N",
        player: soldierPlayer,
        mesh: rocketMesh,
        image: rocketImage,
        distance: 100,
        figure: soldierFigure,
    },
    {
        id: "pyro",
        title: "Pyro",
        symbol: "Q",
        player: pyroPlayer,
        mesh: flamethrowerMesh,
        image: flamethrowerImage,
        distance: 145,
        figure: pyroFigure,
    },
    {
        id: "demoman",
        title: "Demoman",
        symbol: "R",
        player: demomanPlayer,
        mesh: stickyMesh,
        image: stickyImage,
        distance: 64,
        figure: demoFigure,
    },
    {
        id: "heavy",
        title: "Heavy",
        symbol: "S",
        player: heavyPlayer,
        mesh: minigunMesh,
        image: minigunImage,
        distance: 126,
        figure: heavyFigure,
    },
    {
        id: "engineer",
        title: "Engineer",
        symbol: "T",
        player: engineerPlayer,
        mesh: wrenchMesh,
        image: wrenchImage,
        distance: 54,
        figure: engineerFigure,
    },
    {
        id: "medic",
        title: "Medic",
        symbol: "U",
        player: medicPlayer,
        mesh: medigunMesh,
        image: medigunImage,
        distance: 76,
        figure: medicFigure,
    },
    {
        id: "sniper",
        title: "Sniper",
        symbol: "V",
        player: sniperPlayer,
        mesh: rifleMesh,
        image: rifleImage,
        distance: 116,
        figure: sniperFigure,
    },
    {
        id: "spy",
        title: "Spy",
        symbol: "W",
        player: spyPlayer,
        mesh: knifeMesh,
        image: knifeImage,
        distance: 29,
        figure: spyFigure,
    },
] as const satisfies {
    id: string;
    title: string;
    /** Its icon's letter in ClassSymbols (tf2_class_icons.ttf) */
    symbol: string;
    player: string;
    mesh: string;
    image: string;
    /** The weapon's origin_x in Casual mode, so they're all about as wide */
    distance: number;
    /** class_sel_sm_*_blu */
    figure: string;
}[];
export type ClassId = (typeof classes)[number]["id"];

export const classMenuModes = ["Jump", "Casual"] as const;
export type ClassMenuMode = (typeof classMenuModes)[number];

/** Jump mode's classes, top to bottom */
export const jumpClasses = [classes[1], classes[3]];

/** Menu_Accent in the HUD's colors_scheme.res. The pause menu mockup's is older. */
export const menuAccent = "rgb(178 216 95)";

/** FullScreenBG's IsItTransparentBlack. TF2 blends 250 alpha lighter than CSS. */
export const fullScreenBg = "rgb(0 0 0 / 0.94)";

/** The player counts' Class_Count. TF2 blends 70 alpha lighter than CSS. */
export const countColor = "rgb(255 255 255 / 0.5)";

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
    // The middle of the teammates, which is under the player's feet
    teammates: -110,
    // Each launcher's space, in the order of jumpClasses
    plate: { wide: 236, tall: 164 },
    plates: [
        { x: -50, y: 62 },
        { x: -50, y: 230 },
    ],
} as const;

/** Example teams: how many teammates play each class, in the order of classes */
export const teamSizes = [
    { title: "None", counts: [] },
    { title: "4", counts: [0, 3, 0, 1] },
    { title: "11+", counts: [0, 7, 0, 5] },
    { title: "Mixed", counts: [2, 1, 1, 0, 1, 2, 1, 2, 1] },
    { title: "Every class", counts: [1, 1, 1, 1, 1, 1, 1, 1, 1] },
] as const;
export type TeamSize = (typeof teamSizes)[number]["title"];

const getTeam = (size: TeamSize): readonly number[] =>
    teamSizes.find((team) => team.title === size)!.counts;

/** The teammates TF2 shows. It only has 11 images (countImage0 to 10). */
export function getTeammates(size: TeamSize) {
    return getTeam(size)
        .flatMap((count, i) => Array.from({ length: count }, () => classes[i]))
        .slice(0, 11);
}

/**
 * %numScout% and so on, in the order of classes. They count you too. Here, you're
 * the Soldier that's selected when the menu opens.
 */
export function getCounts(size: TeamSize): number[] {
    const counts = getTeam(size);
    return classes.map(({ id }, i) => (counts[i] ?? 0) + +(id === "soldier"));
}
