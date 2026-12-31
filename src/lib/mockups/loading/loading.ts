import benroads from "$lib/assets/loading/jump_benroads_a5.webp";
import everest from "$lib/assets/loading/jump_everest_a3.webp";
import gman from "$lib/assets/loading/jump_gman_beta5_final_rebuild_rc1.webp";
import lithium from "$lib/assets/loading/jump_lithium_fix2_bmv.webp";
import orbital from "$lib/assets/loading/jump_orbital_rc1_zip.webp";
import { backgrounds } from "../backgrounds";

/**
 * The loading screen, for routes/loading. TF2 draws it in two parts:
 *
 * - The map's image and title are on the HUD's statsummary.res. It's laid out
 *   in TF2 units, and can have any panels, images and fonts.
 * - The loading window is the engine's own window, from
 *   resource/loadingdialogvac.res and loadingdialognobanner.res. It's laid out
 *   in pixels at 1080p. Higher resolutions scale it up, but lower ones don't
 *   scale it down, so there it's larger than shown here. TF2 puts it 10 pixels
 *   from the bottom right corner, whatever its size, so a style can't move it.
 *
 * In the window's .res files, "setclosebuttonvisible" "0" hides the close
 * button, and "titletextinsetX" and see-through "titlebar" colors hide the title
 * bar. The same window becomes the "Disconnected" one if joining fails, and
 * "settitlebarvisible" "0" can't be undone for that. A style's own plate is an
 * image behind the rest, with "paintborder" "0" and see-through background
 * colors on the window, so the other engine windows keep the scheme's border.
 *
 * The plate has to be opaque and square: TF2 draws the front window first, and
 * the map's image only around what it drew. Anything blended shows the main menu
 * behind it, not the map.
 */

/** x, y, wide and tall, in the window's pixels */
export type Box = [x: number, y: number, wide: number, tall: number];

/** A loading window. `vac` is what a VAC server adds. */
export type WindowLayout = {
    wide: number;
    tall: number;
    /** How much taller it is on a VAC server */
    vacTall: number;
    /**
     * What's behind it: the scheme's window, an opaque plate, or solid black
     * that meets the screen's own fade
     */
    plate: "frame" | "plate" | "black";
    /** The text's font: 18 tall (Default) if it's missing */
    fontTall?: number;
    info: Box;
    progress: Box;
    /** Other servers have their own .res file, so the bar can fill the shield's place */
    noVacProgress?: Box;
    cancel: Box;
    /** Leaves out the shield if it's missing */
    vacIcon?: Box;
    /** Leaves out the note if it's missing, so only the shield shows */
    vacNote?: Box;
};

export type LoadingStyle = {
    id: "current" | "old" | "nameplate" | "bar" | "corner";
    title: string;
    window: WindowLayout;
};

export const loadingStyles: LoadingStyle[] = [
    // The HUD as it is: the bottom of the map's image fades to black
    {
        id: "current",
        title: "Current",
        window: {
            wide: 424,
            tall: 72,
            vacTall: 0,
            plate: "black",
            fontTall: 24,
            info: [0, 0, 418, 28],
            progress: [0, 34, 320, 32],
            cancel: [328, 34, 90, 32],
        },
    },
    // Before that: TF2's own layout, with JumpHUD's sourcescheme.res
    {
        id: "old",
        title: "Old",
        window: {
            wide: 380,
            tall: 112,
            vacTall: 68,
            plate: "frame",
            info: [20, 34, 340, 24],
            progress: [20, 64, 260, 24],
            cancel: [288, 64, 72, 24],
            vacIcon: [30, 110, 32, 32],
            vacNote: [90, 100, 280, 60],
        },
    },
    // A plate that fits the map's name, at the top
    {
        id: "nameplate",
        title: "Nameplate",
        window: {
            wide: 324,
            tall: 68,
            vacTall: 22,
            plate: "plate",
            info: [14, 8, 296, 22],
            progress: [14, 34, 226, 22],
            cancel: [248, 34, 62, 22],
            vacIcon: [14, 63, 16, 16],
            vacNote: [36, 60, 274, 22],
        },
    },
    // The settings menu's title bar, across the top. The window is one row.
    {
        id: "bar",
        title: "Top bar",
        window: {
            wide: 500,
            tall: 40,
            vacTall: 0,
            plate: "plate",
            info: [14, 9, 214, 22],
            progress: [236, 9, 156, 22],
            noVacProgress: [236, 9, 180, 22],
            cancel: [424, 9, 62, 22],
            vacIcon: [400, 12, 16, 16],
        },
    },
    // Both plates are 28 units tall, along the bottom
    {
        id: "corner",
        title: "Corner",
        window: {
            wide: 324,
            tall: 63,
            vacTall: 0,
            plate: "plate",
            info: [14, 6, 270, 22],
            progress: [14, 32, 226, 20],
            cancel: [248, 32, 62, 20],
            vacIcon: [294, 9, 16, 16],
        },
    },
];

export type LoadingMap = {
    id: string;
    /** What the map is good for checking */
    title: string;
    image: string;
    /** %maplabel%, which TF2 makes from the file's name */
    name: string;
    /** %maptype%. Jump maps don't have one. */
    type?: string;
};

/**
 * Jump maps' images are from the jumphud-tempus-map-images add-on, whose images
 * are from the Open Tempus Network Database (MIT). TF2 stretches them to fit
 * the screen. Other maps get the HUD's own background.
 */
export const loadingMaps: LoadingMap[] = [
    {
        id: "lithium",
        title: "Lithium",
        image: lithium,
        name: "JUMP LITHIUM FIX2 BMV",
    },
    {
        id: "benroads",
        title: "White",
        image: benroads,
        name: "JUMP BENROADS A5",
    },
    {
        id: "everest",
        title: "Snow",
        image: everest,
        name: "JUMP EVEREST A3",
    },
    {
        id: "orbital",
        title: "Dark",
        image: orbital,
        name: "JUMP ORBITAL RC1 ZIP",
    },
    // The longest name on Tempus
    {
        id: "gman",
        title: "Long name",
        image: gman,
        name: "JUMP GMAN BETA5 FINAL REBUILD RC1",
    },
    {
        id: "casual",
        title: "Casual",
        image: backgrounds[0],
        name: "UPWARD",
        type: "PAYLOAD",
    },
];

/** Some of the window's messages, from gameui_english.txt. The first is the longest. */
export const loadingStages = [
    {
        id: "connect",
        title: "Connect",
        text: "Establishing connection to server...",
        progress: 0.15,
    },
    {
        id: "server",
        title: "Server info",
        text: "Retrieving server info...",
        progress: 0.81,
    },
    {
        id: "client",
        title: "Client info",
        text: "Sending client info...",
        progress: 0.96,
    },
];
