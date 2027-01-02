import type { M0reColor } from "$lib/m0reColors";
import {
    defaultMainFont,
    defaultMonoFont,
    mainFonts,
    monoFontGroups,
    monoFonts,
} from "./fonts";
import { colorKey, rainbowColor } from "./rainbow.svelte";
import type { ClassMenuMode, TeamSize } from "./classmenu/classMenu";
import type { JumpBar, TeamMenuServer } from "./teammenu/teamMenu";
import type { UpgradeClass, UpgradeStyle } from "./upgrades/upgrades";
import type { SlotMenu } from "./ingame/slotMenus.svelte";
import {
    scoreboardLayouts,
    type ScoreboardMode,
    type ScoreboardStyle,
} from "./scoreboard/scoreboard";
import type { MvmState } from "./mvm/mvmHud";
import type { Theme } from "./themes";

// Settings shared by every mockup. The defaults mostly match the current HUD.

/** What a setting needs, or the only mode it affects. */
export type Tag = "Restart" | "Jump only" | "Casual only";

/**
 * brokenOnLinux marks settings that may not work on Linux (see the HUD's
 * LINUX_CUSTOMIZATION_GUIDE.md). Some players say they do, so they stay
 * clickable. On a group or section, it marks everything in it.
 */
type Base = {
    id: string;
    label: string;
    tags?: Tag[];
    brokenOnLinux?: boolean;
    /**
     * A line under the label, for what a short tag can't say, like when the
     * setting can be changed. The row is 48 tall instead of 24.
     */
    note?: string;
    /**
     * Leaves out the label row of image tiles, when the section's title
     * already names them. Screen readers still get the label.
     */
    isLabelHidden?: boolean;
    /**
     * Only shows the row while another setting has this value. In TF2, that
     * setting's alias would log a file that hides the row's panel, and Apply
     * Changes would reload the menu.
     */
    shownWhen?: { id: string; value: Value };
    /**
     * Picking it runs its command straight away, or saves it for the next
     * spawn, so it doesn't need Apply Changes.
     */
    appliesNow?: boolean;
};
export type Toggle = Base & { type: "toggle"; default: boolean };
/**
 * "fonts" is a dropdown that shows each option in its own font. "glyphs" is one
 * that shows a grid of characters from the crosshair font. "sprays" is a
 * thumbnail swatch whose popover has image tiles, like the color pickers.
 * "opacity" is a slider of the HUD's black colors (see opacities), and "steps" is
 * the same slider with each option's text.
 */
type Control =
    | "buttons"
    | "grid"
    | "tiles"
    | "dropdown"
    | "fonts"
    | "glyphs"
    | "sprays"
    | "opacity"
    | "steps";
export type Choice = Base & {
    type: "choice";
    control: Control;
    options: string[];
    default: string;
    /** For grids. */
    columns?: number;
    /** Splits a font list under small headings. options has them all. */
    optionGroups?: { title: string; options: string[] }[];
};
/** A HUD color, or one that isn't in the HUD, like the Tempus plugin's. */
export type Look = M0reColor | `rgb(${string})`;
/** Choices some colors have before the standard colors. */
export type ColorExtra = "Default" | "Rainbow" | "Disabled";
export type Color = Base & {
    type: "color";
    default: M0reColor | ColorExtra;
    extras?: ColorExtra[];
    /** What Default looks like in the preview. */
    defaultLook?: Look;
};
export type Slider = Base & {
    type: "slider";
    min: number;
    max: number;
    /** 1 if left out. The value shows as many decimals as this has. */
    step?: number;
    /**
     * Not a cvar, so TF2 can't drag it. An in-game menu sets it
     * instead (see MenuButton).
     */
    isStepped?: boolean;
    /** "Default" is for stepped sliders that aren't set until one is picked. */
    default: number | "Default";
    /** Where the preview and the menu start while it's "Default". */
    startsAt?: number;
};
/**
 * A speedo's color: "Dynamic", "Rainbow" or "Static". colorId is its static
 * color, and dynamicIds are the colors it uses when dynamic. In TF2, Rainbow
 * would be another choice in each speedo's color file, which the current HUD
 * already has for Dynamic and Static.
 */
export type SpeedoColor = Base & {
    type: "speedoColor";
    default: string;
    colorId: string;
    dynamicIds: string[];
};
/**
 * Which Tempus speedos are on, as their letters in order: "HV". In TF2, each
 * letter is a toggle of its own.
 */
export type SpeedoToggles = Base & { type: "speedoToggles"; default: string };
/**
 * Closes HUD Settings and the pause menu, and opens a slot key menu in the game.
 * It has no value of its own.
 */
export type MenuButton = Base & {
    type: "button";
    /** On the button */
    text: string;
    opens: SlotMenu["id"];
    /** The settings that menu changes, which the section's Reset resets */
    sets: string[];
    /** Lines under the label. The row is 48 tall, which fits two. */
    notes: string[];
    default: false;
};
export type Setting =
    | Toggle
    | Choice
    | Color
    | Slider
    | SpeedoColor
    | SpeedoToggles
    | MenuButton;
export type Value = string | boolean | number;

// A section or group's tags apply to everything in it
export type Group = {
    id: string;
    title?: string;
    tags?: Tag[];
    brokenOnLinux?: boolean;
    settings: Setting[];
    /** A line of text above the settings */
    intro?: string;
    /** Text shown after the settings, like the spraypaint binds */
    info?: "sprayBinds" | "sprayMenuBind" | "tempusSprayBinds";
};
export type Section = {
    id: string;
    title: string;
    tags?: Tag[];
    brokenOnLinux?: boolean;
    /** Has a button that resets only this section, like the HUD's presets. */
    hasPreset?: boolean;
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
const glyphs = choice("glyphs");
const sprayPicker = choice("sprays");
const opacitySlider = choice("opacity");
const stepSlider = choice("steps");
const slider = (
    id: string,
    label: string,
    min: number,
    max: number,
    def: number,
): Slider => ({ type: "slider", id, label, min, max, default: def });
const color = (
    id: string,
    label: string,
    def: M0reColor = "bg-m0re-white",
): Color => ({ type: "color", id, label, default: def });

/** A color whose default is the game's own, like a projectile's. */
const gameColor = (
    id: string,
    label: string,
    extras: ColorExtra[],
    defaultLook: Look,
): Color => ({
    type: "color",
    id,
    label,
    default: "Default",
    extras,
    defaultLook,
});

const tagged = (tag: Tag, setting: Setting): Setting => ({
    ...setting,
    tags: [tag],
});
const unlabeled = (setting: Setting): Setting => ({
    ...setting,
    isLabelHidden: true,
});

const sizes = ["Small", "Medium", "Large"];
const crosshairSize = (id: string): Setting =>
    stepSlider(
        id,
        "Size",
        Array.from({ length: 15 }, (_, i) => String(4 + i * 2)),
        "18",
    );
// In the current menu's order
const crosshairStyles = [
    ..."!#$%'()*+,-./0123456789:<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[]^_`abcdefghijklmnopqrstuvwxyz|~",
];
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
    "None", // no header lines: the plain top, what the HUD has until the first-run prompt picks one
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
const barSpeedos = ["Horizontal Speedo", "Vertical Speedo"];
/**
 * Soldier, Demoman and the bars each have their own dynamic colors, and each
 * speedo can use them or one static color, like the current HUD.
 */
export type SpeedoOwner = "soldier" | "demoman" | "bar";
const shortName = (speedo: string) => speedo.split(" ")[0];
export const speedoModeId = (owner: SpeedoOwner, speedo: string) =>
    `${owner}${shortName(speedo)}Mode`;
export const speedoStaticId = (owner: SpeedoOwner, speedo: string) =>
    `${owner}${shortName(speedo)}Color`;
const heightoColorIds = [
    "heightoMain",
    "heightoDouble",
    "heightoTriple",
    "heightoMax",
];

const speedoColor = (owner: SpeedoOwner, speedo: string): SpeedoColor => ({
    type: "speedoColor",
    id: speedoModeId(owner, speedo),
    label: speedo,
    default: "Dynamic",
    colorId: speedoStaticId(owner, speedo),
    dynamicIds:
        speedo === "Heighto"
            ? heightoColorIds
            : [`${owner}Main`, `${owner}Close`, `${owner}Good`],
});

/** Not shown as rows, but always need a value. */
const staticColors = (owner: SpeedoOwner, speedos: string[]): Color[] =>
    speedos.map((speedo) =>
        color(speedoStaticId(owner, speedo), `${speedo} Color`),
    );

const dynamicColors = (owner: SpeedoOwner): Setting[] => [
    color(
        `${owner}Main`,
        "Main Color",
        owner === "bar" ? "bg-m0re-grey" : undefined,
    ),
    color(`${owner}Close`, "Close Color", "bg-m0re-blue"),
    color(`${owner}Good`, "Good Color", "bg-m0re-green"),
];
const heightoColors = (): Setting[] => [
    color("heightoMain", "Main Color"),
    color("heightoDouble", "Re-Double Color", "bg-m0re-blue"),
    color("heightoTriple", "Re-Triple Color", "bg-m0re-green"),
    color("heightoMax", "Max Velocity Color", "bg-m0re-yellow"),
];

/**
 * Each speedo has a swatch that shows its static color, or stripes of its
 * dynamic colors, and its picker has Dynamic above the colors. Demoman's and
 * the bars' Horizontal Speedo each have their own Precise setting above it.
 */
const preciseSettings: Partial<Record<SpeedoOwner, Setting>> = {
    demoman: toggle("demomanPrecise", "Precise Horizontal Speedo"),
    // TODO: not in the current HUD, which only has Precise for Demoman.
    // Precise only changes Demoman's range, so it's hidden for Soldier.
    bar: {
        ...toggle("barPrecise", "Precise Horizontal Speedo"),
        shownWhen: { id: "barClass", value: "Demoman" },
    },
};

function colorGroups(owner: SpeedoOwner, speedos: string[]): Group[] {
    const precise = preciseSettings[owner];
    const heighto: Group[] = speedos.includes("Heighto")
        ? [
              {
                  id: "heightoColors",
                  title: "Heighto Dynamic Colors",
                  settings: heightoColors(),
              },
          ]
        : [];
    return [
        {
            id: `${owner}Colors`,
            title: "Colors",
            settings: speedos.flatMap((speedo) =>
                speedo === "Horizontal Speedo" && precise
                    ? [precise, speedoColor(owner, speedo)]
                    : [speedoColor(owner, speedo)],
            ),
        },
        {
            id: `${owner}Dynamic`,
            title: "Dynamic Colors",
            settings: dynamicColors(owner),
        },
        ...heighto,
    ];
}

const hudSections: Section[] = [
    {
        id: "fonts",
        title: "Fonts",
        groups: [
            {
                id: "fonts",
                settings: [
                    tagged(
                        "Restart",
                        fontList(
                            "mainFont",
                            "Main Font",
                            mainFonts,
                            defaultMainFont,
                        ),
                    ),
                    tagged("Restart", {
                        ...fontList(
                            "monoFont",
                            "Mono Font",
                            monoFonts,
                            defaultMonoFont,
                        ),
                        optionGroups: monoFontGroups,
                    }),
                    tagged(
                        "Restart",
                        buttons(
                            "shadowStyle",
                            "Shadow",
                            ["Disabled", "Offset", "Blur"],
                            "Blur",
                        ),
                    ),
                ],
            },
        ],
    },
    {
        id: "general",
        title: "General",
        groups: [
            {
                id: "scoreboard",
                title: "Scoreboard",
                settings: [
                    tiles(
                        "scoreboardLayout",
                        "Layout",
                        scoreboardLayouts,
                        "Centered",
                    ),
                    // Off keeps kills, assists, deaths and the line. Jump mode has no stats.
                    tagged(
                        "Casual only",
                        toggle("scoreboardDetails", "Detailed Player Stats"),
                    ),
                    // cvars. TF2's default for ping is off.
                    toggle("scoreboardMouse", "Allow Mouse Input", false),
                    toggle("scoreboardPing", "Show Ping As Text", true),
                ],
            },
            {
                id: "classMenu",
                title: "Class Menu",
                // The weapons, not the player. Off shows class icons instead.
                settings: [toggle("classModels", "3D Weapon Models")],
            },
            {
                id: "chat",
                title: "Chat",
                settings: [
                    buttons("chatPosition", "Position", ["Top", "Bottom"]),
                    // Minimal is the chat from before 3.0.0
                    tagged(
                        "Restart",
                        tiles("chatStyle", "Style", ["Default", "Minimal"]),
                    ),
                ],
            },
            {
                id: "team",
                title: "Team Status",
                settings: [buttons("teamStyle", "Style", ["Large", "Small"])],
            },
            {
                id: "misc",
                title: "Miscellaneous",
                settings: [
                    toggle("closedCaptions", "Closed Captions", false),
                    toggle("playerModel", "Show Player Model"),
                    toggle(
                        "consoleLog",
                        "Write console logs to tf/console.log",
                        false,
                    ),
                    {
                        ...toggle("friendsList", "Friends List", false),
                        note: "May cause performance issues",
                    },
                ],
            },
            {
                id: "windowBorders",
                title: "Display",
                settings: [
                    tagged(
                        "Restart",
                        dropdown(
                            "windowResolution",
                            "Resolution",
                            resolutions,
                            "None",
                        ),
                    ),
                    // Moves the kill feed, chat, input display and the rest of
                    // what's at the sides to where they are at 16:9
                    {
                        ...toggle("ultrawide", "Move HUD Inward", false),
                        note: "For ultrawide screens (21:9 and wider)",
                    },
                ],
            },
        ],
    },
    {
        id: "jump",
        title: "Jump",
        tags: ["Jump only"],
        groups: [
            {
                id: "ammo",
                title: "Ammo",
                settings: [
                    buttons(
                        "ammoStyle",
                        "Ammo Style",
                        ["Clip Only", "Clip & Reserve"],
                        "Clip Only",
                    ),
                ],
            },
            {
                id: "damage",
                title: "Damage Indicator",
                settings: [
                    gameColor(
                        "damageColor",
                        "Color",
                        ["Default", "Rainbow", "Disabled"],
                        "bg-m0re-red",
                    ),
                ],
            },
            {
                id: "input",
                title: "Input Display",
                settings: [
                    buttons("inputSize", "Size", sizes, "Medium"),
                    grid(
                        "inputPosition",
                        "Position",
                        [
                            "Top Left",
                            "Top Right",
                            "Bottom Left",
                            "Bottom Right",
                        ],
                        "Bottom Right",
                    ),
                    color("inputColor", "Color"),
                ],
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
                    tagged(
                        "Restart",
                        toggle("tempusBackground", "Background", false),
                    ),
                ],
            },
            {
                // How long +jh_holdreset is held before it runs sm_restart.
                // Each time has its own animation events, and its alias points
                // the bind at them, so it changes straight away.
                id: "holdReset",
                title: "Hold Reset",
                settings: [
                    {
                        ...stepSlider(
                            "holdResetTime",
                            "Hold Time",
                            Array.from(
                                { length: 9 },
                                (_, i) => `${((i + 2) / 10).toFixed(1)}s`,
                            ),
                            "0.6s",
                        ),
                        appliesNow: true,
                    },
                ],
            },
            {
                id: "hotbar",
                title: "Hotbar",
                settings: [
                    toggle("largeSaveloc", "Use Large Saveloc Hotbar", false),
                ],
            },
        ],
    },
    {
        id: "jumpSoldier",
        title: "Jump Soldier",
        tags: ["Jump only"],
        groups: [
            {
                id: "rocketTimer",
                title: "Rocket Firing Speed Timer",
                settings: [
                    toggle(
                        "rocketTimer",
                        "Show Rocket Firing Speed Timer",
                        false,
                    ),
                    buttons(
                        "rocketTimerStyle",
                        "Style",
                        ["Horizontal", "Vertical"],
                        "Horizontal",
                    ),
                    color("rocketTimerColor", "Main Color", "bg-m0re-blue"),
                    color("rocketTimerFlash", "Flash Color", "bg-m0re-green"),
                    color("rocketTimerOutline", "Outline Color"),
                ],
            },
        ],
    },
    {
        id: "jumpDemoman",
        title: "Jump Demoman",
        tags: ["Jump only"],
        groups: [
            {
                id: "chargeBar",
                title: "Sticky Charge Bar",
                settings: [
                    toggle("stickyChargeBar", "Show Charge Bar"),
                    toggle("chargeMarkers", "Markers", false),
                ],
            },
            {
                id: "stickyCount",
                title: "Sticky Count",
                settings: [
                    toggle("stickyCount", "Show Sticky Count"),
                    toggle("stickyCountZero", "Show 0 Stickies", false),
                    color("stickyZeroColor", "0 Stickies Color"),
                    color(
                        "stickyArmColor",
                        "Sticky Arming Color",
                        "bg-m0re-grey",
                    ),
                ],
            },
            {
                id: "stickyTimer",
                title: "Sticky Arm Timer",
                settings: [
                    toggle("stickyTimer", "Show Sticky Arm Timer", false),
                    buttons(
                        "stickyTimerStyle",
                        "Style",
                        ["Horizontal", "Vertical"],
                        "Horizontal",
                    ),
                    color("stickyTimerColor", "Main Color", "bg-m0re-blue"),
                    color("stickyTimerFlash", "Flash Color", "bg-m0re-green"),
                    color("stickyTimerOutline", "Outline Color"),
                ],
            },
            {
                id: "pipe",
                title: "Pipe Timer",
                settings: [
                    toggle("pipeTimer", "Show Pipe Timer", false),
                    buttons(
                        "pipeStyle",
                        "Type",
                        ["Crosshair Bar", "Charge Bar", "Separate Bar"],
                        "Crosshair Bar",
                    ),
                    color("pipeColor", "Main Color", "bg-m0re-blue"),
                    color("pipeFlash", "Flash Color", "bg-m0re-green"),
                    {
                        ...color("pipeOutline", "Outline Color"),
                        shownWhen: { id: "pipeStyle", value: "Crosshair Bar" },
                    },
                ],
            },
        ],
    },
    {
        id: "casual",
        title: "Casual",
        tags: ["Casual only"],
        groups: [
            {
                // The first three are cvars with TF2's defaults. Damage and
                // healing numbers share a font, so also its size and edge. TF2
                // only takes the damage color from its red, green and blue
                // cvars, so each color sets those.
                id: "damageNumbers",
                title: "Damage Numbers",
                settings: [
                    toggle("damageNumbers", "Show Damage Numbers"),
                    toggle("healingNumbers", "Show Healing Numbers"),
                    toggle("damageBatching", "Combine Hits", false),
                    tagged(
                        "Restart",
                        stepSlider(
                            "damageSize",
                            "Size",
                            ["12", "16", "20", "24", "28", "32", "36"],
                            "20",
                        ),
                    ),
                    tagged(
                        "Restart",
                        buttons(
                            "damageEdge",
                            "Edge",
                            ["None", "Outline", "Shadow"],
                            "Shadow",
                        ),
                    ),
                    {
                        ...gameColor(
                            "damageNumberColor",
                            "Damage Color",
                            ["Default"],
                            "rgb(255 0 0)",
                        ),
                        appliesNow: true,
                    },
                    gameColor(
                        "healingColor",
                        "Healing Color",
                        ["Default"],
                        "rgb(0 255 0)",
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
                    unlabeled(
                        tiles("shader", "Shader", [
                            "None",
                            "Mirror World",
                            "Exposure",
                            "Fullbright",
                            "Celshade",
                            "Oilpaint",
                            "PSX",
                            "Nightmode",
                            "Rain",
                            "Kitsune",
                            "Red Tint",
                            "Notebook",
                        ]),
                    ),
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
                    // tagged separately, because the section's title is too
                    // long to fit a tag
                    tagged(
                        "Jump only",
                        tiles(
                            "luxels",
                            "Luxels",
                            ["Default", "Glass", "Clear"],
                            "Glass",
                        ),
                    ),
                    tagged(
                        "Jump only",
                        tiles(
                            "triggers",
                            "Triggers",
                            ["Default", "Hex"],
                            "Hex",
                        ),
                    ),
                    tagged(
                        "Jump only",
                        tiles("tools", "Tools", ["Default", "Tile"], "Default"),
                    ),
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
                    gameColor(
                        "rocketColor",
                        "Rocket Fire Color",
                        ["Default", "Rainbow"],
                        "bg-m0re-grey",
                    ),
                    toggle("rocketTrails", "Smoke Trail"),
                ],
            },
            {
                id: "stickies",
                title: "Stickies",
                settings: [
                    // The current menu has one color for both. These are
                    // jh_stickybomb_<color> and jh_stickytrail_<color>.
                    gameColor(
                        "stickyColor",
                        "Stickybomb Color",
                        ["Default", "Rainbow"],
                        "bg-m0re-red",
                    ),
                    gameColor(
                        "stickyTrailColor",
                        "Sticky Trail Color",
                        ["Default", "Rainbow"],
                        "bg-m0re-red",
                    ),
                ],
            },
        ],
    },
    {
        id: "visibility",
        title: "Visibility",
        groups: [
            {
                id: "map",
                title: "Map",
                settings: [
                    // fog_enable, which only works with fog_override set to
                    // its opposite, so a click toggles both
                    toggle("drawFog", "Draw Fog"),
                    toggle("drawBrushModels", "Draw Brush Models"),
                ],
            },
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
                    // cvars, with TF2's defaults
                    toggle("showViewmodels", "Show Viewmodels"),
                    toggle("minViewmodels", "Minimal Viewmodels", false),
                    {
                        ...toggle("flipViewmodels", "Flip Viewmodels", false),
                        note: "Only changes while spectating or not on a server",
                    },
                    slider("viewmodelFov", "FOV", 0, 150, 54),
                ],
            },
        ],
    },
];

/** The names in the HUD's jh_spraylist.cfg, for sm_spray on Tempus servers */
export const tempusSprayNames = [
    "Wood",
    "WoodFB",
    "WoodWH",
    "WoodL",
    "WoodLFB",
    "WoodLWH",
    "Concrete",
    "ConcreteFB",
    "ConcreteWH",
    "DevBlu",
    "DevBluFB",
    "DevBluWH",
    "DevRed",
    "DevRedFB",
    "DevRedWH",
    "WallhackLarge",
    "Golly",
    "GooseGang",
    "GooseGangLg",
];

/** The sprays with their own image, each with its FB, WH and Lg (large)
 * versions (which share it) */
export const sprayFamilies = (names: readonly string[]) =>
    names
        .filter((n) => !/(FB|WH|Lg)$/.test(n))
        .map((name) => ({
            name,
            versions: ["FB", "WH", "Lg"]
                .map((v) => name + v)
                .filter((v) => names.includes(v)),
        }));

/** Sprays drawn without lighting (the FB ones) or through walls
 * (WallhackLarge and the WH ones) */
export type SprayKind = "fullbright" | "wallhack";

export const sprayKind = (name: string): SprayKind | null =>
    name === "WallhackLarge" || name.endsWith("WH")
        ? "wallhack"
        : name.endsWith("FB")
          ? "fullbright"
          : null;

/**
 * The Tempus plugin's three default decals, one per weapon slot. The HUD
 * replaces these VMTs with patch materials whose include comes from a logged
 * file, so a spray keeps its own shader (the FB ones are fullbright). Empty
 * includes the game's original, so Default is the game's own decal.
 */
export const tempusSprayDefaults: Record<string, string> = {
    tempusSpray1: "Blue Circle", // hud/obj_circle_blue.vmt
    tempusSpray2: "Tools Hint", // tools/toolshint.vmt
    // vgui/achievements/tf_soldier_crouch_rocket_jump.vmt
    tempusSpray3: "Crouch Rocket Jump",
};
/** The plugin picks one by the weapon slot the player is holding */
const tempusSpray = (n: number, label: string) =>
    sprayPicker(
        `tempusSpray${n}`,
        label,
        ["Default", ...tempusSprayNames],
        "Default",
    );

const spraySections: Section[] = [
    {
        // Each spraypaint bind has its own color, so there's no Color setting.
        // +jh_spraypaint's is picked in-game (spraypaint in slotMenus.svelte.ts)
        id: "spraypaint",
        title: "Spraypaint",
        tags: ["Jump only"],
        groups: [
            {
                id: "spraypaint",
                settings: [buttons("spraySize", "Size", sizes, "Medium")],
            },
            {
                id: "spraypaintBinds",
                title: "Binds",
                settings: [],
                info: "sprayBinds",
            },
        ],
    },
    {
        id: "tempusSprays",
        title: "Weapon Sprays",
        tags: ["Jump only"],
        groups: [
            {
                id: "tempusSprays",
                intro: "/spray (sm_spray) uses one of these depending on which weapon you're holding.",
                settings: [
                    tempusSpray(1, "Primary Spray"),
                    tempusSpray(2, "Secondary Spray"),
                    tempusSpray(3, "Melee Spray"),
                ],
            },
        ],
    },
    {
        // The spray menu's bind, then jh_spraylist.cfg's names, as binds to
        // copy. No settings.
        id: "sprayBinds",
        title: "Spray Binds",
        tags: ["Jump only"],
        groups: [
            {
                id: "sprayMenu",
                title: "Spray Menu",
                settings: [],
                info: "sprayMenuBind",
            },
            {
                id: "sprayCommands",
                title: "Spray Commands",
                settings: [],
                info: "tempusSprayBinds",
            },
        ],
    },
];

// Each class has its own size, rounding and shadows, like the current HUD's
/** The HUD's black colors (colors_scheme.res) and how solid each one is */
export const opacities: Record<string, number> = {
    TransparentLightestBlack: 50 / 255,
    TransparentLightBlack: 100 / 255,
    TransparentMediumBlack: 150 / 255,
    TransparentBlack: 200 / 255,
    Black: 1,
};

/** The Tempus background's heights, for one, two or three speedos */
const tempusHeights = ["1 Speedo", "2 Speedos", "3 Speedos"];

/** The Tempus plugin's default sm_speedo_yoff */
const defaultSpeedoYoff = 0.67;
/**
 * The Tempus plugin's default sm_speedo_xoff: where the text's left edge is, so
 * it looks about centered. -1 is exactly centered (the Speedo Position menu's
 * Center).
 */
const defaultSpeedoXoff = 0.4555;

// Soldier and Demo pages. Rainbow is in each speedo's color.
const speedoStyle = (cls: "soldier" | "demoman"): Setting[] => [
    buttons(`${cls}Size`, "Size", sizes, "Medium"),
    toggle(`${cls}Rounding`, "Rounding"),
    toggle(`${cls}Shadows`, "Shadows"),
];

const speedoSections: Section[] = [
    {
        id: "soldier",
        title: "Soldier Speedos",
        tags: ["Jump only"],
        hasPreset: true,
        groups: [
            {
                id: "soldierSlots",
                title: "Speedos",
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
                id: "soldierStyle",
                title: "Style",
                settings: [
                    ...speedoStyle("soldier"),
                    buttons(
                        "heightoUnits",
                        "Heighto Units",
                        ["Height", "Velocity"],
                        "Height",
                    ),
                    toggle("heightoReset", "Update Heighto on Hit"),
                ],
            },
            ...colorGroups("soldier", soldierSpeedos.slice(1)),
        ],
    },
    {
        id: "demoman",
        title: "Demoman Speedos",
        tags: ["Jump only"],
        hasPreset: true,
        groups: [
            {
                id: "demomanSlots",
                title: "Speedos",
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
                ],
            },
            {
                id: "demomanStyle",
                title: "Style",
                settings: speedoStyle("demoman"),
            },
            ...colorGroups("demoman", demomanSpeedos.slice(1)),
        ],
    },
    {
        id: "bars",
        title: "Speedo Bars",
        tags: ["Jump only"],
        hasPreset: true,
        groups: [
            {
                id: "barSpeedos",
                title: "Speedos",
                settings: [
                    // TODO: not in the current HUD, where the bars always use
                    // Demoman's ranges. In TF2, it would log the #base of the
                    // bars' color ranges and markers (see SpeedoBars).
                    buttons(
                        "barClass",
                        "Class",
                        ["Demoman", "Soldier"],
                        "Demoman",
                    ),
                    toggle("barHorizontal", "Horizontal Speedo", true),
                    toggle("barVertical", "Vertical Speedo", true),
                ],
            },
            {
                id: "barOptions",
                title: "Style",
                settings: [
                    // TODO: not in the current HUD
                    toggle("barCompact", "Compact", false),
                    toggle("barTransparent", "Transparent", false),
                    toggle("barMarkers", "Markers"),
                    buttons(
                        "barBorders",
                        "Borders",
                        ["Disabled", "Minimal", "Outlined"],
                        "Minimal",
                    ),
                ],
            },
            ...colorGroups("bar", barSpeedos),
        ],
    },
    {
        // The Tempus plugin's own speedo. The HUD can move and color it, and
        // add a background.
        //
        // TODO: not in the current HUD, except for the background's toggle. In
        // TF2, Position and Color would each save an alias to their own file
        // and run it straight away. Each class in #jump_class_config and
        // #tempus_speedo_config.cfg (which the hotbar's speedo buttons run)
        // would run both files, instead of the config's own values.
        //
        // Position and Color send nothing until they're changed, so they never
        // override a player's own configs. Their files start empty, and Reset
        // empties them again. Picking 0.67 by hand does save it. The speedos
        // to enable on spawn send nothing either, until they're turned on.
        id: "tempusSpeedo",
        title: "Tempus Speedo",
        tags: ["Jump only"],
        hasPreset: true,
        groups: [
            {
                id: "tempusSpeedo",
                title: "Speedo",
                settings: [
                    // The Speedo Position menu (slotMenus.svelte.ts) sets the
                    // position. Its settings are in tempusSpeedoPosition.
                    {
                        type: "button",
                        id: "tempusSpeedoMove",
                        label: "Position",
                        text: "Move Speedo",
                        opens: "speedo",
                        sets: ["tempusSpeedoYoff", "tempusSpeedoXoff"],
                        notes: [
                            "You must be on a Tempus server.",
                            "You must be using JumpHUD's binds.",
                        ],
                        default: false,
                    },
                    // Each color's alias runs sm_speedocustom with its RGB.
                    // sm_speedorainbow has no arguments and only toggles, but
                    // sm_speedocustom turns it off. So Rainbow's alias runs
                    // sm_speedocustom first, and always ends with it on.
                    // Default empties the file, so no color is sent. Its look
                    // is the plugin's own color, only for the menu.
                    {
                        ...gameColor(
                            "tempusSpeedoColor",
                            "Color",
                            ["Default", "Rainbow"],
                            "rgb(255 50 50)",
                        ),
                        appliesNow: true,
                    },
                    // "additive" "1" on the CenterPrintText font, which adds
                    // the text's color to what's behind it. Reloading the HUD
                    // doesn't change it, only restarting the game does.
                    tagged(
                        "Restart",
                        toggle("tempusSpeedoAdditive", "Additive Color"),
                    ),
                    // Runs sm_speedosuffix with 1 or 0. Like Color, it sends
                    // nothing until it's changed.
                    {
                        ...toggle("tempusSpeedoSuffix", "Speedo Suffix"),
                        appliesNow: true,
                    },
                    // Every class's file in #jump_class_config would run
                    // sm_hspeedo, sm_vspeedo and sm_aspeedo, each with 1 or 0,
                    // so speedos that are off here get turned off. The
                    // hotbar's buttons mustn't run these, or they would undo
                    // the button. Both rows also set the background's Height
                    // (see matchTempusHeight).
                    {
                        ...toggle(
                            "tempusSpeedoAuto",
                            "Auto enable speedos on spawn",
                            false,
                        ),
                        appliesNow: true,
                    },
                    {
                        type: "speedoToggles",
                        id: "tempusSpeedoSpawn",
                        label: "Speedos",
                        default: "H",
                        shownWhen: { id: "tempusSpeedoAuto", value: true },
                        appliesNow: true,
                    },
                ],
            },
            {
                id: "tempusSpeedoBackground",
                title: "Background",
                settings: [
                    toggle("tempusSpeedoBg", "Show Background", false),
                    // The menu can't tell which speedos the plugin is showing,
                    // so the player picks how many to fit. Picking speedos to
                    // enable on spawn sets this too, and it can still be
                    // changed after.
                    buttons("tempusSpeedoLines", "Height", tempusHeights),
                    toggle("tempusSpeedoRounded", "Rounded Corners"),
                    opacitySlider(
                        "tempusSpeedoOpacity",
                        "Opacity",
                        Object.keys(opacities),
                        "TransparentBlack",
                    ),
                ],
            },
        ],
    },
];

/**
 * How tall the Tempus speedo's background is, in TF2 units. The plugin can show
 * horizontal, vertical and absolute speeds, one per line. tempusspeedobg.res is
 * 24 for one, and each line adds 18, CenterPrintText's height in most fonts.
 */
export const tempusSpeedoBgTall = (lines: number) => 24 + (lines - 1) * 18;

/**
 * The top of the Tempus speedo's background, in TF2 units, for an
 * sm_speedo_yoff value. The plugin's value is how far down the screen the top
 * of its text is, from 0 to 1, so 0.01 is 4.8 units. tempusspeedobg.res is at
 * 319 for the default, and grows down from there, since more lines go below the
 * first. With its height, it stays on the screen, as the text does.
 */
export const tempusSpeedoBgTop = (yoff: number, tall?: number) => {
    const top = 319 + (yoff - defaultSpeedoYoff) * 480;
    return tall === undefined ? top : Math.min(Math.max(top, 0), 480 - tall);
};

/**
 * The left of the Tempus speedo's background, in TF2 units, on a screen that
 * wide: 2 left of the text, which starts at a fraction of the screen's width.
 * So at the default, it's only centered on 16:9. Like the text, it stays on the
 * screen. "Center" is exactly centered on every screen.
 */
export const tempusSpeedoBgLeft = (xoff: number | "Center", wide: number) =>
    xoff === "Center"
        ? wide / 2 - 40
        : Math.min(Math.max(xoff * wide - 2, 0), wide - 80);

/** Where the Tempus speedo is set to, for tempusSpeedoBgLeft and tempusSpeedoBgTop */
export const tempusSpeedoPlace = () => ({
    x:
        values.tempusSpeedoXoff === "Center"
            ? ("Center" as const)
            : sliderNumber("tempusSpeedoXoff"),
    y: sliderNumber("tempusSpeedoYoff"),
});

/**
 * The Tempus speedo's position. It has no row: the in-game Speedo Position menu
 * changes it. In TF2, each value's alias runs sm_speedo_yoff or sm_speedo_xoff, and logs where
 * the background goes. While it's "Default", nothing is sent, since the player's
 * own configs might set it.
 */
const tempusSpeedoPosition: Setting[] = [
    {
        ...slider(
            "tempusSpeedoYoff",
            "Vertical Position",
            0,
            1,
            defaultSpeedoYoff,
        ),
        default: "Default",
        startsAt: defaultSpeedoYoff,
        step: 0.01,
        isStepped: true,
        appliesNow: true,
    },
    {
        ...slider(
            "tempusSpeedoXoff",
            "Horizontal Position",
            0,
            1,
            defaultSpeedoXoff,
        ),
        default: "Default",
        startsAt: defaultSpeedoXoff,
        step: 0.01,
        isStepped: true,
        appliesNow: true,
    },
];

const hiddenSettings: Setting[] = [
    ...tempusSpeedoPosition,
    ...staticColors("soldier", soldierSpeedos.slice(1)),
    ...staticColors("demoman", demomanSpeedos.slice(1)),
    ...staticColors("bar", barSpeedos),
];

const crosshairSections: Section[] = [
    {
        id: "xhair",
        title: "HUD Crosshair",
        groups: [
            {
                id: "xhair",
                settings: [
                    toggle("xhairVisible", "Show Crosshair", false),
                    glyphs("xhairStyle", "Style", crosshairStyles, "I"),
                    crosshairSize("xhairSize"),
                    tagged(
                        "Restart",
                        buttons("xhairEdge", "Edge", [
                            "None",
                            "Outline",
                            "Shadow",
                        ]),
                    ),
                    color("xhairColor", "Color"),
                ],
            },
            {
                id: "flash",
                title: "Crosshair Flash",
                settings: [
                    toggle("flashVisible", "Show Flash", false),
                    // white wouldn't show on the default white crosshair
                    color("flashColor", "Color", "bg-m0re-red"),
                ],
            },
            {
                // Both can be on: the HUD's hit event would run both
                // animations
                id: "hitmarker",
                title: "Hitmarker",
                settings: [
                    toggle("hitVisible", "Show Hitmarker", false),
                    glyphs("hitStyle", "Style", crosshairStyles, "8"),
                    crosshairSize("hitSize"),
                    color("hitColor", "Color"),
                ],
            },
        ],
    },
    {
        // These are cvars, so they change straight away
        id: "tfXhair",
        title: "TF2 Crosshair",
        groups: [
            {
                id: "tfXhair",
                settings: [
                    toggle("tfXhairVisible", "Show Crosshair"),
                    tiles("tfXhairStyle", "Style", [
                        "Default",
                        "1",
                        "2",
                        "3",
                        "4",
                        "5",
                        "6",
                        "7",
                    ]),
                    slider("tfXhairSize", "Size", 10, 50, 32),
                ],
            },
            {
                id: "tfXhairColor",
                title: "Color",
                settings: [
                    slider("tfXhairRed", "Red", 0, 255, 200),
                    slider("tfXhairGreen", "Green", 0, 255, 200),
                    slider("tfXhairBlue", "Blue", 0, 255, 200),
                ],
            },
        ],
    },
];

export const pages: Page[] = [
    { id: "hud", title: "HUD", sections: hudSections },
    { id: "speedos", title: "Speedos", sections: speedoSections },
    { id: "crosshair", title: "Crosshair", sections: crosshairSections },
    { id: "world", title: "World", sections: worldSections },
    { id: "sprays", title: "Sprays", sections: spraySections },
];

const allSections = pages.flatMap((p) => p.sections);
const allGroups = allSections.flatMap((s) => s.groups);
const allSettings = [
    ...allGroups.flatMap((g) => g.settings),
    ...hiddenSettings,
];

export const getPage = (id: string) => pages.find((p) => p.id === id)!;

export const getSetting = (id: string) => allSettings.find((s) => s.id === id);

/**
 * A slider's value, or where it starts if none has been picked. A centered
 * Tempus speedo looks the same as where it starts.
 */
export function sliderNumber(id: string) {
    const setting = getSetting(id);
    return typeof values[id] === "string" && setting?.type === "slider"
        ? (setting.startsAt ?? setting.min)
        : Number(values[id]);
}

/**
 * A stepped slider's value after moving it by some hundredths. They're whole, so
 * adding 0.01 doesn't drift. From 0.4555, the first steps go to 0.45 and 0.46.
 */
export function stepValue(id: string, hundredths: number) {
    const now = Math.round(sliderNumber(id) * 1e4) / 100;
    const from = hundredths > 0 ? Math.floor(now) : Math.ceil(now);
    return Math.min(Math.max(from + hundredths, 0), 100) / 100;
}

/** Says what a setting belongs to, since labels like "Color" repeat. */
export function getSettingContext(id: string) {
    const hasSetting = (g: Group) =>
        g.settings.some(
            (s) =>
                s.id === id || (s.type === "speedoColor" && s.colorId === id),
        );
    const section = allSections.find((s) => s.groups.some(hasSetting));
    return section?.groups.find(hasSetting)?.title ?? section?.title ?? "";
}

/** Picking a speedo's static color makes it use that color. */
const staticColorModes = Object.fromEntries(
    allSettings.flatMap((s) =>
        s.type === "speedoColor" ? [[s.colorId, s.id]] : [],
    ),
);

const getDefaults = () =>
    Object.fromEntries(allSettings.map((s) => [s.id, s.default]));

/**
 * Settings Reset All and section Resets leave alone: TF2's own cvars and
 * crosshair are the player's config, not the HUD's (the viewmodels' Style is
 * the HUD's, so it's still reset).
 */
export const noReset = new Set([
    "showViewmodels",
    "minViewmodels",
    "flipViewmodels",
    "viewmodelFov",
    "scoreboardPing",
    "scoreboardMouse",
    "damageNumbers",
    "healingNumbers",
    "damageBatching",
    "damageNumberColor",
    "playerModel",
    "closedCaptions",
    "tfXhairStyle",
    "tfXhairSize",
    "tfXhairRed",
    "tfXhairGreen",
    "tfXhairBlue",
    "drawFog",
    "drawBrushModels",
    "drawWater",
    "drawWaterFog",
    "drawStaticProps",
    "drawDetailProps",
    "drawOverlays",
]);
export const values: Record<string, Value> = $state(getDefaults());

/**
 * Settings that aren't on a menu page, like the control test bed's
 * (routes/testbed). They get values and work like the others. Ones already
 * added are skipped, so a page can call this each time it loads.
 */
export function addSettings(extra: Setting[]) {
    for (const setting of extra) {
        if (allSettings.some((s) => s.id === setting.id)) continue;
        allSettings.push(setting);
        values[setting.id] = setting.default;
        if (setting.type === "speedoColor") {
            staticColorModes[setting.colorId] = setting.id;
        }
    }
}

type Ui = {
    /**
     * The setting whose picker is open, or "resetAll". Only one can be open,
     * like TF2's shared popup file.
     */
    picker: string | null;
    /** Also only for comparing. Reset All doesn't change it. */
    theme: Theme;
    /** Whether the HUD is reloading after setAfterReload. */
    isReloading: boolean;
    /** Whether any changes haven't been applied yet. */
    hasChanges: boolean;
    /**
     * Whether a Restart setting has changed. Applying doesn't clear it, only
     * restarting the game does.
     */
    needsRestart: boolean;
    /** The in-game mockup's screen shape. Only for comparing. */
    screen: ScreenShape;
    /** An id from ingame/layouts.ts. Only for comparing. */
    pauseLayout: string;
    /** An id from hudLayouts.ts, for the casual HUD page. */
    hudLayout: string;
    /** Ids from hudLayouts.ts's hideableParts and mvmHud.ts's mvmParts that are
     *  hidden on the in-game HUD pages. */
    hudHidden: string[];
    mvmState: MvmState;
    /** cl_hud_minmode, which moves the MvM robots up */
    isMinmode: boolean;
    /**
     * Whether the player has a notification. TF2 shows the Notifications
     * button only then. Only for comparing.
     */
    hasNotification: boolean;
    /** Linux shows which settings may not work there. Only for comparing. */
    platform: Platform;
    /** The open slot key menu on the Jump HUD page. Only one opens at a time. */
    slotMenu: SlotMenu["id"] | null;
    /** The scoreboard page's choices. Only for comparing. */
    scoreboard: ScoreboardStyle;
    scoreboardMode: ScoreboardMode;
    /** The class and team selection pages' mode */
    menuMode: ClassMenuMode;
    /** Example teams and servers for those pages. Only for comparing. */
    classMenuTeams: Record<ClassMenuMode, TeamSize>;
    teamMenuServer: TeamMenuServer;
    /** Jump mode's bar on the team page. Only for comparing. */
    jumpBar: JumpBar;
    /** The MvM upgrade station page */
    upgradeStyle: UpgradeStyle;
    upgradeClass: UpgradeClass;
    upgradeCredits: number;
    hasUpgrades: boolean;
    hasCanteen: boolean;
};
export const ui: Ui = $state({
    picker: null,
    theme: "dev-keys",
    isReloading: false,
    hasChanges: false,
    needsRestart: false,
    screen: "16:9",
    pauseLayout: "bell",
    hudLayout: "current",
    // The fourth meter overlaps the target IDs
    hudHidden: ["meter3"],
    mvmState: "wave",
    isMinmode: false,
    hasNotification: true,
    platform: "Windows",
    slotMenu: "saveloc",
    scoreboard: "new",
    scoreboardMode: "Casual",
    menuMode: "Casual",
    classMenuTeams: { Jump: "4", Casual: "Mixed" },
    teamMenuServer: "Uneven",
    jumpBar: "glass",
    upgradeStyle: "new",
    upgradeClass: "Engineer",
    upgradeCredits: 3400,
    hasUpgrades: false,
    hasCanteen: true,
});

export const platforms = ["Windows", "Linux"] as const;
export type Platform = (typeof platforms)[number];

/** Screen widths in TF2 units, where the screen is 480 tall */
export const screenShapes = [
    { id: "4:3", wide: 640 },
    { id: "16:10", wide: 768 },
    { id: "16:9", wide: 2560 / 3 },
] as const;
export type ScreenShape = (typeof screenShapes)[number]["id"];

/** Settings tagged Restart, or in a group or section tagged Restart. */
const restartIds = new Set(
    allSections.flatMap((section) =>
        section.groups.flatMap((group) =>
            group.settings
                .filter((s) =>
                    [section.tags, group.tags, s.tags].some((tags) =>
                        tags?.includes("Restart"),
                    ),
                )
                .map((s) => s.id),
        ),
    ),
);

/**
 * In TF2, every setting's alias would also log a shared "pending" file. An alias
 * can't compare values, so changing a setting back still counts as a change.
 */
export function setValue(id: string, value: Value) {
    values[id] = value;
    if (id in staticColorModes) values[staticColorModes[id]] = "Static";
    if (restartIds.has(id)) ui.needsRestart = true;
    if (!getSetting(id)?.appliesNow) ui.hasChanges = true;
    if (id === "tempusSpeedoAuto" || id === "tempusSpeedoSpawn")
        matchTempusHeight();
}

/**
 * Sets the Tempus background's Height to fit the speedos enabled on spawn. With
 * none on, it stays as it was. The height needs Apply Changes, so this lights it
 * up. In TF2, each combination's alias would also run that height's alias.
 */
function matchTempusHeight() {
    const count = String(values.tempusSpeedoSpawn).length;
    if (values.tempusSpeedoAuto && count > 0)
        setValue("tempusSpeedoLines", tempusHeights[count - 1]);
}

/** A guess at how long hud_reloadscheme takes. Not measured. */
const RELOAD_MS = 400;

/**
 * Sets a value once the HUD has reloaded, as in TF2, for controls where the
 * wait matters. The game freezes until then, so other clicks do nothing.
 */
export function setAfterReload(id: string, value: Value) {
    if (ui.isReloading) return;
    ui.isReloading = true;
    setTimeout(() => {
        setValue(id, value);
        ui.isReloading = false;
    }, RELOAD_MS);
}

/**
 * In TF2, this would run every setting's default alias. jh_customization_reset
 * doesn't include every setting, so it would need the missing ones.
 */
export function resetAll() {
    for (const [id, value] of Object.entries(getDefaults()))
        if (!noReset.has(id)) values[id] = value;
    ui.picker = null;
    ui.hasChanges = true;
    ui.needsRestart = true;
}

/**
 * Like the current HUD's JumpHUD preset on each speedo page, which runs that
 * page's default aliases.
 */
export function resetSection(id: string) {
    const section = allSections.find((s) => s.id === id)!;
    for (const setting of section.groups.flatMap((g) => g.settings)) {
        if (noReset.has(setting.id)) continue;
        values[setting.id] = setting.default;
        if (setting.type === "speedoColor") {
            values[setting.colorId] = getSetting(setting.colorId)!.default;
        }
        if (setting.type === "button") {
            for (const other of setting.sets)
                values[other] = getSetting(other)!.default;
        }
        if (restartIds.has(setting.id)) ui.needsRestart = true;
    }
    ui.picker = null;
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

/** A HUD color's CSS variable. Other CSS colors stay as they are. */
export const colorVar = (color: string) =>
    color.startsWith("bg-") ? `var(--color-${color.slice(3)})` : color;

/**
 * Default and Disabled show the game's own color. Rainbow only changes while a
 * preview runs animateColors.
 */
export function cssColor(id: string) {
    const value = String(values[id]);
    if (value === "Rainbow") return rainbowColor(colorKey(id));
    if (value === "Default" || value === "Disabled") {
        const setting = getSetting(id);
        const look = setting?.type === "color" ? setting.defaultLook : null;
        return colorVar(look ?? "bg-m0re-white");
    }
    return colorVar(value);
}
export const colorName = (value: Value) =>
    String(value).replace("bg-m0re-", "");
