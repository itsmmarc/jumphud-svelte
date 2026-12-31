import type { SchemeFont } from "./hud";

/**
 * How a button's state could show in TF2:
 * - "cvar": a CvarToggleCheckButton, which reads the cvar itself, so it stays
 *   right even if the cvar changes some other way.
 * - "log": a HUD alias toggles it, and also logs the button's look (#base log).
 * - "server": a server or engine command whose state the HUD can't read, so
 *   the button shows no state.
 * - "action": does something once, so it has no state.
 */
export type ToolKind = "cvar" | "log" | "server" | "action";

/**
 * The pause menu's buttons, shared by every layout. Labels are icon glyphs in
 * the HUD's fonts. `tip` is the tooltip (gamemenu.res "tooltip"), and
 * `command` is what the HUD runs (from gamemenu.res and cfg/).
 *
 * In the new layouts, buttons that show their state ("cvar" and "log") say
 * "Show ...", since the button's look tells you whether it's on. Server
 * buttons (sm_*) keep "Toggle ...", because their state doesn't show.
 */
export type Tool = {
    id: string;
    label: string;
    font: SchemeFont;
    /** The font the current HUD uses, where the new layout's differs */
    hudFont?: SchemeFont;
    tip: string;
    /** The tooltip the current HUD uses, where the new layout's differs */
    hudTip?: string;
    name: string;
    kind: ToolKind;
    command: string;
};

/** m0rehud_icons glyphs beside the menu. They open dialogs or run fixes. */
export const menuTools: Tool[] = [
    {
        id: "mute",
        label: "L",
        font: "Symbols18",
        tip: "Mute a Player",
        name: "Mute",
        kind: "action",
        command: "OpenMutePlayerDialog",
    },
    {
        id: "achievements",
        label: "J",
        font: "Symbols18",
        tip: "Achievements",
        name: "Achievements",
        kind: "action",
        command: "OpenAchievementsDialog",
    },
    {
        id: "fix",
        label: "D",
        font: "Symbols18",
        tip: "Fix Visual Glitches",
        name: "Fix visuals",
        kind: "action",
        command: "stop; ds_record",
    },
    {
        id: "reload",
        label: "%",
        font: "Symbols18",
        tip: "Reload HUD and Sound",
        name: "Reload",
        kind: "action",
        command: "hud_reloadscheme; snd_restart",
    },
];

/** HUD speedos, then Tempus speedos. Each row ends with its Off button. */
export const speedoRows: Tool[][] = [
    [
        {
            id: "soldier",
            label: "N",
            font: "ClassSymbols28",
            tip: "Show Soldier Speedos",
            hudTip: "Toggle Soldier Speedos",
            name: "Soldier",
            kind: "log",
            command: "jh_speedo_s_toggle",
        },
        {
            id: "demo",
            label: "R",
            font: "ClassSymbols28",
            tip: "Show Demo Speedos",
            hudTip: "Toggle Demo Speedos",
            name: "Demo",
            kind: "log",
            command: "jh_speedo_d_toggle",
        },
        {
            id: "bars",
            label: "F",
            font: "Symbols28",
            tip: "Show Bar Speedos",
            hudTip: "Toggle Bar Speedos",
            name: "Bars",
            kind: "log",
            command: "jh_bspeedos_toggle",
        },
        {
            id: "speedosOff",
            label: "2",
            font: "Symbols26",
            tip: "Disable HUD Speedos",
            name: "Off",
            kind: "action",
            command: "jh_speedos_off",
        },
    ],
    [
        {
            id: "hSpeedo",
            label: "H",
            font: "Menu_Medium",
            tip: "Toggle Horizontal Speedo",
            name: "Horizontal",
            kind: "server",
            command: "toggle_tempus_hspeedo",
        },
        {
            id: "vSpeedo",
            label: "V",
            font: "Menu_Medium",
            tip: "Toggle Vertical Speedo",
            name: "Vertical",
            kind: "server",
            command: "toggle_tempus_vspeedo",
        },
        {
            id: "aSpeedo",
            label: "A",
            font: "Menu_Medium",
            tip: "Toggle Absolute Speedo",
            name: "Absolute",
            kind: "server",
            command: "toggle_tempus_aspeedo",
        },
        {
            id: "tempusOff",
            label: "2",
            font: "Symbols26",
            tip: "Disable Tempus Speedos",
            name: "Off",
            kind: "action",
            command: "sm_speedo off",
        },
    ],
];

/** The Tempus speedos' H, V and A buttons, without Off */
export const tempusSpeedoTools = speedoRows[1].filter(
    (tool) => tool.kind === "server",
);

// The new Utilities section uses the tile icon fonts (see hud.ts), in the
// hotbar's order: Map Text leads the first row and Tempus HUD ends it, and
// Full Bright and Show Triggers have swapped places. The Old layout
// copies the old HUD, so it keeps the old fonts (hudFont), tooltips
// (hudTip) and order (hudUtilityRows).
export const utilityRows: Tool[][] = [
    [
        {
            id: "mapText",
            label: "E",
            font: "JH_UtIconM24",
            hudFont: "Symbols24",
            tip: "Show Map Text Pop-Ups",
            hudTip: "Toggle Map Text Pop-Ups",
            name: "Map text",
            kind: "log",
            command: "jh_hudmessage_toggle",
        },
        {
            id: "health",
            label: "g",
            font: "JH_UtIconM24",
            hudFont: "Symbols24",
            tip: "Show Health Value",
            hudTip: "Toggle Health Value",
            name: "Health",
            kind: "log",
            command: "jh_health_toggle",
        },
        // Shows or hides ammo, whatever the HUD Settings' Ammo Style is. In
        // TF2, jh_ammo_toggle logs its own file (jh_ammo_visible.txt).
        {
            id: "ammo",
            label: "#",
            font: "JH_UtIconM24",
            hudFont: "Symbols24",
            tip: "Show Ammo",
            hudTip: "Toggle Ammo",
            name: "Ammo",
            kind: "log",
            command: "jh_ammo_toggle",
        },
        {
            id: "inputs",
            label: "0",
            font: "JH_UtIconJ24",
            hudFont: "JumpHUDIcons24",
            tip: "Show Input Display",
            hudTip: "Toggle Input Display",
            name: "Inputs",
            kind: "log",
            command: "jh_skeys_toggle",
        },
        {
            id: "tempusHud",
            label: "'",
            font: "JH_UtIconM24",
            hudFont: "Symbols24",
            tip: "Toggle Tempus HUD",
            name: "Tempus HUD",
            kind: "server",
            command: "sm_hud",
        },
    ],
    [
        {
            id: "luxels",
            label: "L",
            font: "JH_UtIconJ24",
            hudFont: "JumpHUDIcons24",
            tip: "Enable Luxels",
            hudTip: "Toggle Luxels",
            name: "Luxels",
            kind: "cvar",
            command: "mat_luxels",
        },
        {
            id: "fullbright",
            label: "F",
            font: "JH_UtIconJ24",
            hudFont: "JumpHUDIcons24",
            tip: "Enable Full Bright",
            hudTip: "Toggle Full Bright",
            name: "Fullbright",
            kind: "cvar",
            command: "mat_fullbright",
        },
        // The HUD toggles 0 and 2 (solid). A CvarToggleCheckButton sets 1
        // (outlines), so this one may need its own check, which is untested.
        {
            id: "clips",
            label: "B",
            font: "JH_UtIconJ24",
            hudFont: "JumpHUDIcons24",
            tip: "Draw Clip Brushes",
            hudTip: "Toggle Clip Brushes",
            name: "Clips",
            kind: "cvar",
            command: "r_drawclipbrushes",
        },
        // sm_showtriggers on the server, and showtriggers_toggle, which has no cvar
        {
            id: "triggers",
            label: "@",
            font: "JH_UtIconM24",
            hudFont: "Symbols24",
            tip: "Toggle Show Triggers",
            name: "Triggers",
            kind: "server",
            command: "jh_showtriggers",
        },
        {
            id: "sprays",
            label: "E",
            font: "JH_UtIconJ24",
            hudFont: "JumpHUDIcons24",
            tip: "Clear Sprays",
            name: "Sprays",
            kind: "action",
            command: "r_cleardecals permanent",
        },
    ],
];

/** The current HUD's order, for the Old layout */
const hudUtilityOrder = [
    ["tempusHud", "mapText", "health", "inputs", "ammo"],
    ["luxels", "triggers", "clips", "fullbright", "sprays"],
];
const utilityById = new Map(utilityRows.flat().map((tool) => [tool.id, tool]));
export const hudUtilityRows: Tool[][] = hudUtilityOrder.map((row) =>
    row.map((id) => utilityById.get(id)!),
);

export const saveSlots = Array.from({ length: 11 }, (_, i) => i);

/** Save Current Location, then Teleport to Saved Location (Hypnotize icons) */
export const locationTools: Tool[] = [
    {
        id: "save",
        label: "a",
        font: "HypnotizeIcons16",
        tip: "Save Current Location",
        name: "Save",
        kind: "action",
        command: "jh_saveloc",
    },
    {
        id: "tele",
        label: "e",
        font: "HypnotizeIcons16",
        tip: "Teleport to Saved Location",
        name: "Teleport",
        kind: "action",
        command: "jh_tele",
    },
];

/** The selected slots. In TF2, jh_Save_N and jh_Tele_N log these. */
export const saves = $state({ save: 0, tele: 0 });

/**
 * Which "cvar" and "log" toggles are on, starting from the HUD's defaults
 * (jh_setup.cfg and the toggle aliases' starting directions).
 */
export const toggles: Record<string, boolean> = $state({
    soldier: true,
    demo: false,
    bars: false,
    mapText: true,
    health: false,
    inputs: false,
    ammo: true,
    luxels: false,
    clips: false,
    fullbright: false,
    // r_drawviewmodel, which only the Map Visuals menu has
    viewmodels: true,
});

/** Whether a button shows on or off. Server and action buttons show neither. */
export function hasState(tool: Tool) {
    return tool.kind === "cvar" || tool.kind === "log";
}

/** A click, following the HUD's aliases (cfg/jh_log_speedos.cfg) */
export function pressTool(tool: Tool) {
    if (tool.id === "speedosOff") {
        toggles.soldier = toggles.demo = toggles.bars = false;
        return;
    }
    if (!hasState(tool)) return;

    const isOn = !toggles[tool.id];
    toggles[tool.id] = isOn;
    // Soldier's speedos turn off Demo's and the bars. Demo's turn off
    // Soldier's, but leave the bars.
    if (isOn && tool.id === "soldier") toggles.demo = toggles.bars = false;
    if (isOn && tool.id === "demo") toggles.soldier = false;
}
