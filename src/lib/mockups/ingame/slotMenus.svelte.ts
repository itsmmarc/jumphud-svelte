import { saves, saveSlots, toggles } from "./tools.svelte";

export type SlotMenuRow = {
    text: string;
    /** Shown at the end of the row: the selected slot, or On or Off */
    value?: () => string | number;
    /** A spray whose image shows at the end of the row, instead of a value */
    spray?: string;
    /** Only what changes in the menu. Most rows just send a command. */
    run?: () => void;
    /** Picking it closes the menu, since it opens a server menu in its place */
    closes?: boolean;
};

export type SlotMenu = {
    id: "saveloc" | "visuals" | "spray" | "timer";
    title: string;
    /** Stands in for the key the player binds to open it */
    code: string;
    /** In HUD units. Fits its longest row in every mono font. */
    width: number;
    /** Up to 9 rows in all, on keys 1 to 9. The 0 key closes the menu. */
    groups: SlotMenuRow[][];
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

/** Added to the spray's name: sm_spray Wood, WoodFB or WoodWH */
type SpraySuffix = "" | "FB" | "WH";
const spray: { suffix: SpraySuffix } = $state({ suffix: "" });

/** There's no spray with both, so each one turns the other off */
function sprayRow(text: string, suffix: SpraySuffix): SlotMenuRow {
    return {
        text,
        value: () => onOff(spray.suffix === suffix),
        run: () => (spray.suffix = spray.suffix === suffix ? "" : suffix),
    };
}

// In TF2, the On and Off of cvars read the cvar itself. The HUD tracks Map text
// and the spray modes, which aren't cvars. Rows that say "Toggle", and Noclip, are server commands or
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
        width: 110,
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
            [sprayRow("Fullbright", "FB"), sprayRow("Wallhack", "WH")],
            [{ text: "Clear sprays" }], // r_cleardecals permanent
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
];
