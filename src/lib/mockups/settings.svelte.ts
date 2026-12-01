import type { M0reColor } from "$lib/m0reColors";
import { fonts } from "./fonts";

// Settings shared by every mockup. The defaults mostly match the current HUD.

type Base = { id: string; label: string };
export type Toggle = Base & { type: "toggle"; default: boolean };
/** "fonts" is a dropdown that shows each option in its own font. */
type Control = "buttons" | "grid" | "tiles" | "dropdown" | "fonts";
export type Choice = Base & {
    type: "choice";
    control: Control;
    options: string[];
    default: string;
};
export type Color = Base & { type: "color"; default: M0reColor };
export type Setting = Toggle | Choice | Color;

export type Group = { id: string; title?: string; settings: Setting[] };
export type Section = {
    id: string;
    title: string;
    groups: Group[];
};
export type Page = { id: string; title: string; sections: Section[] };

const toggle = (id: string, label: string, def = true): Toggle => ({
    type: "toggle",
    id,
    label,
    default: def,
});
const choice =
    (control: Control) =>
    (
        id: string,
        label: string,
        options: string[],
        def = options[0],
    ): Choice => ({
        type: "choice",
        control,
        id,
        label,
        options,
        default: def,
    });
const buttons = choice("buttons");
const grid = choice("grid");
const tiles = choice("tiles");
const dropdown = choice("dropdown");
const fontList = choice("fonts");
const color = (
    id: string,
    label: string,
    def: M0reColor = "bg-m0re-white",
): Color => ({ type: "color", id, label, default: def });

const sizes = ["Small", "Medium", "Large"];
const fontNames = Object.keys(fonts);
const demomanSpeedos = [
    "None",
    "Horizontal Speedo",
    "Vertical Speedo",
    "Absolute Speedo",
];
const soldierSpeedos = [...demomanSpeedos, "Heighto"];
const tempusPositions = [
    "Top Left",
    "Top Right",
    "Middle Left",
    "Middle Right",
    "Bottom Left",
    "Bottom Right",
];
const resolutions = [
    "2160p",
    "1440p",
    "1200p",
    "1080p",
    "1024p",
    "900p",
    "768p",
    "720p",
    "664p",
    "600p",
];
const dynamicColors = (prefix: string): Setting[] => [
    color(`${prefix}Main`, "Main Color"),
    color(`${prefix}Close`, "Close Color", "bg-m0re-blue"),
    color(`${prefix}Good`, "Good Color", "bg-m0re-green"),
];

const hudSections: Section[] = [
    {
        id: "fonts",
        title: "Fonts",
        groups: [
            {
                id: "fonts",
                settings: [
                    fontList(
                        "mainFont",
                        "Main Font",
                        fontNames,
                        "Coolvetica Italic",
                    ),
                    fontList("monoFont", "Mono Font", fontNames, "NK57"),
                ],
            },
        ],
    },
    {
        id: "ammo",
        title: "Ammo",
        groups: [
            {
                id: "ammo",
                settings: [
                    buttons(
                        "ammoStyle",
                        "Ammo Style",
                        ["Disabled", "Clip Only", "Clip & Reserve"],
                        "Clip Only",
                    ),
                    toggle("stickyCount", "Sticky Count"),
                    toggle("chargeMarkers", "Sticky Charge Bar Markers", false),
                ],
            },
        ],
    },
    {
        id: "jump",
        title: "Jump",
        groups: [
            {
                id: "input",
                title: "Input Display",
                settings: [
                    buttons("inputSize", "Size", sizes, "Medium"),
                    color("inputColor", "Color"),
                ],
            },
            {
                id: "pipe",
                title: "Pipe Timer",
                settings: [
                    buttons(
                        "pipeStyle",
                        "Bar Style",
                        ["Separate Bar", "Charge Meter"],
                        "Charge Meter",
                    ),
                    color("pipeColor", "Color", "bg-m0re-blue"),
                ],
            },
            {
                id: "damage",
                title: "Damage Indicator",
                settings: [color("damageColor", "Color", "bg-m0re-red")],
            },
            {
                id: "tempus",
                title: "Tempus Panels",
                settings: [
                    grid(
                        "tempusPosition",
                        "Position",
                        tempusPositions,
                        "Middle Right",
                    ),
                    toggle("tempusBackground", "Background", false),
                ],
            },
        ],
    },
    {
        id: "general",
        title: "General",
        groups: [
            {
                id: "chat",
                title: "Chat",
                settings: [
                    buttons("chatPosition", "Position", ["Top", "Bottom"]),
                ],
            },
            {
                id: "team",
                title: "Team Status",
                settings: [buttons("teamStyle", "Style", ["Large", "Small"])],
            },
            {
                id: "scoreboard",
                title: "Scoreboard",
                settings: [
                    tiles("scoreboardStyle", "Style", ["Simple", "Detailed"]),
                ],
            },
            {
                id: "inventory",
                title: "Inventory Background",
                settings: [
                    dropdown(
                        "inventoryResolution",
                        "Resolution",
                        resolutions,
                        "1080p",
                    ),
                ],
            },
        ],
    },
];

const worldSections: Section[] = [
    {
        id: "shaders",
        title: "Shaders",
        groups: [
            {
                id: "shaders",
                settings: [
                    toggle("mirrorWorld", "Mirror World", false),
                    tiles("shader", "Shader", [
                        "None",
                        "Celshade",
                        "Oilpaint",
                        "PSX",
                        "Fullbright",
                        "Nightmode",
                        "Rain",
                        "Kitsune",
                        "Red Tint",
                        "Notebook",
                    ]),
                ],
            },
        ],
    },
    {
        id: "textures",
        title: "Texture Replacements",
        groups: [
            {
                id: "textures",
                settings: [
                    tiles(
                        "luxels",
                        "Luxels",
                        ["Default", "Glass", "Clear"],
                        "Glass",
                    ),
                    tiles("triggers", "Triggers", ["Default", "Hex"], "Hex"),
                    tiles("tools", "Tools", ["Default", "Tile"], "Tile"),
                ],
            },
        ],
    },
    {
        id: "projectiles",
        title: "Projectiles",
        groups: [
            {
                id: "rockets",
                title: "Rockets",
                settings: [
                    color("rocketColor", "Color"),
                    toggle("rocketTrails", "Trails"),
                ],
            },
            {
                id: "stickies",
                title: "Stickies",
                settings: [
                    color("stickyColor", "Stickybomb Color"),
                    color("stickyTrailColor", "Sticky Trail Color"),
                ],
            },
        ],
    },
    {
        id: "visibility",
        title: "Visibility",
        groups: [
            {
                id: "water",
                title: "Water",
                settings: [
                    toggle("drawWater", "Draw Water"),
                    toggle("drawWaterFog", "Draw Water Fog"),
                    toggle("drawWaterParticles", "Draw Water Particles"),
                ],
            },
            {
                id: "props",
                title: "Props",
                settings: [
                    toggle("drawStaticProps", "Draw Static Props"),
                    toggle("drawDetailProps", "Draw Detail Props"),
                    toggle("drawOverlays", "Draw Overlay Fragments"),
                ],
            },
        ],
    },
    {
        id: "viewmodels",
        title: "Viewmodels",
        groups: [
            {
                id: "viewmodels",
                settings: [
                    tiles("viewmodels", "Style", ["Opaque", "Transparent"]),
                ],
            },
        ],
    },
];

const speedoSections: Section[] = [
    {
        id: "global",
        title: "Global",
        groups: [
            {
                id: "speedoGlobal",
                settings: [
                    buttons("speedoSize", "Size", sizes, "Medium"),
                    toggle("speedoRounding", "Rounding"),
                    toggle("speedoShadows", "Shadows"),
                    toggle("speedoRainbow", "Rainbow", false),
                ],
            },
            {
                id: "speedoColors",
                title: "Dynamic Colors",
                settings: dynamicColors("speedo"),
            },
        ],
    },
    {
        id: "soldier",
        title: "Soldier Speedos",
        groups: [
            {
                id: "soldierSlots",
                settings: [
                    dropdown("soldier1", "Slot 1", soldierSpeedos),
                    dropdown(
                        "soldier2",
                        "Slot 2",
                        soldierSpeedos,
                        "Horizontal Speedo",
                    ),
                    dropdown("soldier3", "Slot 3", soldierSpeedos, "Heighto"),
                    dropdown("soldier4", "Slot 4", soldierSpeedos),
                ],
            },
            {
                id: "heightoColors",
                title: "Heighto Colors",
                settings: [
                    color("heightoMain", "Main Color"),
                    color("heightoDouble", "Re-Double Color", "bg-m0re-blue"),
                    color("heightoTriple", "Re-Triple Color", "bg-m0re-green"),
                    color("heightoMax", "Max Velocity Color", "bg-m0re-yellow"),
                ],
            },
        ],
    },
    {
        id: "demoman",
        title: "Demoman Speedos",
        groups: [
            {
                id: "demomanSlots",
                settings: [
                    dropdown(
                        "demoman1",
                        "Slot 1",
                        demomanSpeedos,
                        "Horizontal Speedo",
                    ),
                    dropdown(
                        "demoman2",
                        "Slot 2",
                        demomanSpeedos,
                        "Vertical Speedo",
                    ),
                    dropdown("demoman3", "Slot 3", demomanSpeedos),
                    // also used by the speedo bars
                    toggle("demomanPrecise", "Precise Horizontal Speedo"),
                ],
            },
        ],
    },
    {
        id: "bars",
        title: "Speedo Bars",
        groups: [
            {
                id: "barSpeedos",
                title: "Speedos",
                settings: [
                    toggle("barHorizontal", "Horizontal Speedo", true),
                    toggle("barVertical", "Vertical Speedo", true),
                ],
            },
            {
                id: "barOptions",
                title: "Options",
                settings: [
                    toggle("barCompact", "Compact", false),
                    toggle("barMarkers", "Markers"),
                    buttons(
                        "barBorders",
                        "Borders",
                        ["Disabled", "Minimal", "Outlined"],
                        "Minimal",
                    ),
                ],
            },
            {
                id: "barColors",
                title: "Dynamic Colors",
                settings: dynamicColors("bar"),
            },
        ],
    },
];

export const pages: Page[] = [
    { id: "hud", title: "HUD", sections: hudSections },
    { id: "world", title: "World", sections: worldSections },
    { id: "speedos", title: "Speedos", sections: speedoSections },
    // the existing Crosshair page has no settings yet
    { id: "crosshair", title: "Crosshair", sections: [] },
];

const allSections = pages.flatMap((p) => p.sections);
const allGroups = allSections.flatMap((s) => s.groups);
const allSettings = allGroups.flatMap((g) => g.settings);

export const getPage = (id: string) => pages.find((p) => p.id === id)!;
export const getSetting = (id: string) => allSettings.find((s) => s.id === id);

/** Says what a setting belongs to, since labels like "Color" repeat. */
export function getSettingContext(id: string) {
    const hasSetting = (g: Group) => g.settings.some((s) => s.id === id);
    const section = allSections.find((s) => s.groups.some(hasSetting));
    return section?.groups.find(hasSetting)?.title ?? section?.title ?? "";
}

export const values: Record<string, string | boolean> = $state(
    Object.fromEntries(allSettings.map((s) => [s.id, s.default])),
);

type Ui = {
    /** The setting whose picker is open. Only one can be, like TF2's shared popup file. */
    picker: string | null;
    /** Where pickers open. Only for comparing the mockups, not a HUD setting. */
    pickerPlacement: "setting" | "preview";
    /** Whether any changes haven't been applied yet. */
    hasChanges: boolean;
};
export const ui: Ui = $state({
    picker: null,
    pickerPlacement: "setting",
    hasChanges: false,
});

/**
 * In TF2, every setting's alias would also log a shared "pending" file. An alias
 * can't compare values, so changing a setting back still counts as a change.
 */
export function setValue(id: string, value: string | boolean) {
    values[id] = value;
    ui.hasChanges = true;
}

/**
 * In TF2, this would reload the HUD and all necessary materials, and clear the
 * "pending" file. Startup would clear that file too, because restarting the game
 * loads everything.
 */
export function applyChanges() {
    ui.hasChanges = false;
}

export const cssColor = (id: string) =>
    `var(--color-${String(values[id]).replace("bg-", "")})`;
export const colorName = (value: string | boolean) =>
    String(value).replace("bg-m0re-", "");
