import { m0reColors, type M0reColor } from "$lib/m0reColors";
import { colorName, setValue, stepValue, values } from "../settings.svelte";
import { saves, saveSlots, toggles } from "./tools.svelte";

export type SlotMenuRow = {
    text: string;
    /** Shown at the end of the row: the selected slot, or On or Off */
    value?: () => string | number;
    /** A spray whose image shows at the end of the row, instead of a value */
    spray?: string;
    /** A color that shows at the end of the row, instead of a value */
    color?: M0reColor;
    /** Only what changes in the menu. Most rows just send a command. */
    run?: () => void;
    /** Picking it closes the menu, since it opens a server menu in its place */
    closes?: boolean;
};

export type SlotMenu = {
    id: "saveloc" | "visuals" | "spray" | "spraypaint" | "timer" | "speedo";
    title: string;
    /** Stands in for the key the player binds to open it */
    code: string;
    /** A color that shows at the end of the title: the picked one */
    titleColor?: () => M0reColor;
    /** In HUD units. Fits its longest row in every mono font. */
    width: number;
    /** Up to 9 rows in all, on keys 1 to 9. The 0 key closes the menu. */
    groups: SlotMenuRow[][];
    /**
     * The pages after the first. Like in SourceMod's menus, 8 is the previous
     * page and 9 is the next, so each page has up to 7 rows. Opening the menu
     * always starts on the first.
     */
    morePages?: SlotMenuRow[][][];
    /** Rows under every page's own */
    fixed?: SlotMenuRow[][];
    /** Rows above those, for the movement keys, which run move while it's open */
    moves?: SlotMenuRow[];
    move?: (code: string) => void;
    /** How wide values that are text are, in HUD units. Fits On and Off if left out. */
    valueWidth?: number;
};

/** 0-10, and past either end it goes to the other one */
function step(kind: "save" | "tele", by: 1 | -1) {
    saves[kind] = (saves[kind] + by + saveSlots.length) % saveSlots.length;
}

const onOff = (isOn: boolean) => (isOn ? "On" : "Off");

/** A toggle shared with the pause menu's buttons */
function toggleRow(text: string, id: string): SlotMenuRow {
    return {
        text,
        value: () => onOff(toggles[id]),
        run: () => (toggles[id] = !toggles[id]),
    };
}

/** A toggle shared with HUD Settings > World > Visibility */
function visibilityRow(text: string, id: string): SlotMenuRow {
    return {
        text,
        value: () => onOff(Boolean(values[id])),
        // Not setValue, which lights up Apply Changes: these apply straight away
        run: () => (values[id] = !values[id]),
    };
}

/** Added to the spray's name: sm_spray Wood, WoodFB or WoodWH */
type SpraySuffix = "" | "FB" | "WH";
const spray: { suffix: SpraySuffix } = $state({ suffix: "" });
/** What +jh_spraypaint sprays: +jh_spraypaint_Blue, BlueFB or BlueWH */
const spraypaint: { color: M0reColor; suffix: SpraySuffix } = $state({
    color: "bg-m0re-blue",
    suffix: "",
});

/** There's no spray with both, so each one turns the other off */
function sprayRow(
    target: { suffix: SpraySuffix },
    text: string,
    suffix: SpraySuffix,
): SlotMenuRow {
    return {
        text,
        value: () => onOff(target.suffix === suffix),
        run: () => (target.suffix = target.suffix === suffix ? "" : suffix),
    };
}

function colorRow(color: M0reColor): SlotMenuRow {
    const name = colorName(color);
    return {
        text: name[0].toUpperCase() + name.slice(1),
        color,
        run: () => (spraypaint.color = color),
    };
}

/** The 20 colors, 5 to a page */
const colorPages = [0, 5, 10, 15].map((start) => [
    m0reColors.slice(start, start + 5).map(colorRow),
]);

const yoff = "tempusSpeedoYoff";
const xoff = "tempusSpeedoXoff";
/** How far each press moves the Tempus speedo, in hundredths of the screen */
const speedoStep = $state({ size: 1 });

/** Which way each movement key goes. In TF2, they're +jh_forward and the others. */
const speedoMoves: Record<string, [id: string, by: 1 | -1]> = {
    KeyW: [yoff, -1],
    KeyS: [yoff, 1],
    KeyA: [xoff, -1],
    KeyD: [xoff, 1],
};

/** "0.67", "Center", or "Default" until one is picked */
const speedoPosition = (id: string) =>
    typeof values[id] === "number" ? values[id].toFixed(2) : String(values[id]);

// In TF2, the On and Off of cvars read the cvar itself. The HUD tracks Map text,
// Water particles and the spray modes, which aren't cvars. Rows that say "Toggle", and Noclip, are server commands or
// have no cvar, so the HUD can't show their state.
export const slotMenus: SlotMenu[] = [
    {
        id: "saveloc",
        title: "Saveloc",
        code: "KeyF",
        width: 110,
        groups: [
            [
                { text: "Save to", value: () => saves.save },
                { text: "Next save", run: () => step("save", 1) },
                { text: "Previous save", run: () => step("save", -1) },
            ],
            [
                { text: "Teleport to", value: () => saves.tele },
                { text: "Next tele", run: () => step("tele", 1) },
                { text: "Previous tele", run: () => step("tele", -1) },
            ],
        ],
    },
    {
        id: "visuals",
        title: "Visuals",
        code: "KeyV",
        width: 136,
        groups: [
            [
                { text: "Toggle triggers" }, // jh_showtriggers
                toggleRow("Fullbright", "fullbright"),
                toggleRow("Clip brushes", "clips"),
                toggleRow("Luxels", "luxels"),
            ],
            [
                toggleRow("Map text", "mapText"),
                toggleRow("Viewmodels", "viewmodels"),
                visibilityRow("Fog", "drawFog"),
            ],
        ],
        // With Fog, all of HUD Settings > World > Visibility. On means it's drawn.
        morePages: [
            [
                [
                    visibilityRow("Water", "drawWater"),
                    visibilityRow("Water fog", "drawWaterFog"),
                    // Not a cvar: it logs a file. Its key also reloads the
                    // materials, so unlike in HUD Settings, it doesn't need
                    // Apply Changes
                    visibilityRow("Water particles", "drawWaterParticles"),
                ],
                [
                    visibilityRow("Static props", "drawStaticProps"),
                    visibilityRow("Detail props", "drawDetailProps"),
                    visibilityRow("Overlay fragments", "drawOverlays"),
                    visibilityRow("Brush models", "drawBrushModels"),
                ],
            ],
        ],
    },
    {
        id: "spray",
        title: "Spray",
        code: "KeyP",
        width: 110,
        groups: [
            // sm_spray and the name, with the suffix that's on
            [
                { text: "Wood", spray: "Wood" },
                { text: "WoodL", spray: "WoodL" },
                { text: "Concrete", spray: "Concrete" },
                { text: "Dev Blu", spray: "DevBlu" },
                { text: "Dev Red", spray: "DevRed" },
            ],
            [
                sprayRow(spray, "Fullbright", "FB"),
                sprayRow(spray, "Wallhack", "WH"),
            ],
            [{ text: "Clear sprays" }], // r_cleardecals permanent
        ],
    },
    // jh_spraypaintmenu. Picks what +jh_spraypaint sprays, which is normal blue
    // each time the game starts. The binds for one color don't change.
    {
        id: "spraypaint",
        title: "Spraypaint",
        code: "KeyC",
        width: 110,
        titleColor: () => spraypaint.color,
        groups: colorPages[0],
        morePages: colorPages.slice(1),
        fixed: [
            [
                sprayRow(spraypaint, "Fullbright", "FB"),
                sprayRow(spraypaint, "Wallhack", "WH"),
            ],
        ],
    },
    {
        id: "timer",
        title: "Timer",
        code: "KeyT",
        width: 116,
        groups: [
            // sm_setstart, sm_clearstart, sm_restart, sm_timer, sm_noclip
            // and sm_hud
            [
                { text: "Set start" },
                { text: "Clear start" },
                { text: "Reset" },
                { text: "Toggle timer" },
                { text: "Noclip" },
                { text: "Toggle Tempus HUD" },
            ],
            // sm_bcheck and sm_bcheck2
            [
                { text: "Bounce check", closes: true },
                { text: "Bounce check 2", closes: true },
            ],
        ],
    },
    // Moves the Tempus plugin's speedo, and saves it. Opening it runs
    // sm_speedo 1, so there's a speedo to see.
    // The movement keys don't move the player while it's open. Each press sends
    // sm_speedo_yoff or sm_speedo_xoff straight away. The HUD's background only
    // moves with a reload, which closing the menu does.
    {
        id: "speedo",
        title: "Speedo Position",
        code: "KeyG",
        width: 130,
        valueWidth: 38,
        moves: [
            { text: "W/S Vertical", value: () => speedoPosition(yoff) },
            { text: "A/D Horizontal", value: () => speedoPosition(xoff) },
        ],
        move: (code) => {
            const [id, by] = speedoMoves[code] ?? [];
            if (id && by) setValue(id, stepValue(id, by * speedoStep.size));
        },
        groups: [
            [
                {
                    text: "Step size",
                    value: () => (speedoStep.size / 100).toFixed(2),
                    run: () =>
                        (speedoStep.size = speedoStep.size === 1 ? 10 : 1),
                },
                // Horizontally: sm_speedo_xoff -1
                { text: "Center", run: () => setValue(xoff, "Center") },
                // Sends the plugin's defaults, and empties the saved files
                {
                    text: "Reset",
                    run: () => {
                        setValue(yoff, "Default");
                        setValue(xoff, "Default");
                    },
                },
            ],
        ],
    },
];
