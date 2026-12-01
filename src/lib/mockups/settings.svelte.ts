import type { M0reColor } from "$lib/m0reColors";

// Settings shared by every mockup, taken from the /hud-settings pages.

type Base = { id: string; label: string };
export type Toggle = Base & { type: "toggle"; default: boolean };
export type Choice = Base & {
    type: "choice";
    options: string[];
    default: string;
    tiles: boolean;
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
const choice = (
    id: string,
    label: string,
    options: string[],
    def = options[0],
): Choice => ({ type: "choice", id, label, options, default: def, tiles: false });
const tiles = (id: string, label: string, options: string[]): Choice => ({
    ...choice(id, label, options),
    tiles: true,
});
const color = (
    id: string,
    label: string,
    def: M0reColor = "bg-m0re-white",
): Color => ({ type: "color", id, label, default: def });

const sizes = ["Small", "Medium", "Large"];
const fonts = ["None", "Coolvetica Italic", "NK57", "Space Grotesk"];
const speedos = [
    "None",
    "Horizontal Speedo",
    "Vertical Speedo",
    "Absolute Speedo",
    "Heighto",
];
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
                    choice("mainFont", "Main Font", fonts, "Coolvetica Italic"),
                    choice("monoFont", "Mono Font", fonts, "NK57"),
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
                    choice(
                        "ammoStyle",
                        "Ammo Style",
                        ["Disabled", "Clip Only", "Clip & Reserve"],
                        "Clip Only",
                    ),
                    toggle("stickyCount", "Sticky Count"),
                    toggle("chargeMarkers", "Sticky Charge Bar Markers"),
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
                    choice("inputSize", "Size", sizes, "Medium"),
                    color("inputColor", "Color"),
                ],
            },
            {
                id: "pipe",
                title: "Pipe Timer",
                settings: [
                    choice(
                        "pipeStyle",
                        "Bar Style",
                        ["Separate Bar", "Charge Meter"],
                        "Charge Meter",
                    ),
                    color("pipeColor", "Color"),
                ],
            },
            {
                id: "damage",
                title: "Damage Indicator",
                settings: [color("damageColor", "Color")],
            },
            {
                id: "tempus",
                title: "Tempus Panels",
                settings: [
                    choice(
                        "tempusPosition",
                        "Position",
                        tempusPositions,
                        "Middle Right",
                    ),
                    toggle("tempusBackground", "Background"),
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
                    choice("chatPosition", "Position", ["Top", "Bottom"]),
                ],
            },
            {
                id: "team",
                title: "Team Status",
                settings: [choice("teamStyle", "Style", ["Large", "Small"])],
            },
            {
                id: "scoreboard",
                title: "Scoreboard",
                settings: [
                    choice("scoreboardStyle", "Style", ["Simple", "Detailed"]),
                ],
            },
            {
                id: "inventory",
                title: "Inventory Background",
                settings: [
                    choice(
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
                    // placeholders until the real shader list is known
                    choice("shader", "Shader", [
                        "None",
                        "Placeholder 1",
                        "Placeholder 2",
                        "Placeholder 3",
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
                    tiles("luxels", "Luxels", ["Default", "Glass", "Clear"]),
                    tiles("triggers", "Triggers", ["Default", "Hex"]),
                    tiles("tools", "Tools", ["Default", "Tile"]),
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
                    choice("speedoSize", "Size", sizes),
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
                    choice("soldier1", "Slot 1", speedos),
                    choice("soldier2", "Slot 2", speedos, "Horizontal Speedo"),
                    choice("soldier3", "Slot 3", speedos, "Heighto"),
                    choice("soldier4", "Slot 4", speedos),
                ],
            },
            {
                id: "heightoColors",
                title: "Heighto Colors",
                settings: [
                    color("heightoMain", "Main Color"),
                    color("heightoDouble", "Re-Double Color", "bg-m0re-blue"),
                    color("heightoTriple", "Re-Triple Color", "bg-m0re-green"),
                    color("heightoMax", "Max Velocity Color", "bg-m0re-orange"),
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
                    choice("demoman1", "Slot 1", speedos),
                    choice("demoman2", "Slot 2", speedos, "Horizontal Speedo"),
                    choice("demoman3", "Slot 3", speedos, "Vertical Speedo"),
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
                    toggle("barHorizontal", "Horizontal Speedo"),
                    toggle("barVertical", "Vertical Speedo"),
                ],
            },
            {
                id: "barOptions",
                title: "Options",
                settings: [
                    toggle("barPrecise", "Precise Horizontal Speedo"),
                    toggle("barCompact", "Compact"),
                    toggle("barMarkers", "Markers"),
                    choice(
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

/** Short lists are shown as buttons. Longer ones open in a popover. */
export const isInline = (s: Choice) =>
    s.options.length <= 3 && s.options.join("").length <= 26;

export const values: Record<string, string | boolean> = $state(
    Object.fromEntries(allSettings.map((s) => [s.id, s.default])),
);

/** The setting whose popover is open. Only one can be, like TF2's shared popup file. */
export const ui: { popover: string | null } = $state({ popover: null });

export const cssColor = (id: string) =>
    `var(--color-${String(values[id]).replace("bg-", "")})`;
export const colorName = (value: string | boolean) =>
    String(value).replace("bg-m0re-", "");
