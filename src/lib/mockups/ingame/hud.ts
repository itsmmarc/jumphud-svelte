/**
 * Helpers for the pause menu mockup (routes/+page.svelte). Values come from
 * JumpHUD's resource/ui/mainmenuoverride_base.res, resource/gamemenu.res and
 * resource/scheme/, or were measured from a 1440p screenshot (1 unit = 3 px).
 */

/** A length in TF2 proportional units (the screen is 480 tall). */
export const u = (n: number) => `calc(var(--spacing) * ${n})`;

/** An x position measured from the middle of the screen, like "c-240". */
export const cx = (n: number) => `calc(50% + var(--spacing) * ${n})`;

/** Menu_Accent: the hover and selected color */
export const accent = "rgb(98 219 220)";

/**
 * The HUD's fonts. In TF2 on Windows, a font's "tall" is its cell height
 * (ascent + descent), so each font's em size is tall times unitsPerEm /
 * (winAscent + winDescent), from its file. jumphud_icons.otf has a broken
 * winDescent, so its ratio was measured from the screenshot instead.
 * +page.svelte loads the icon fonts, and +layout.svelte loads Coolvetica.
 */
const families = {
    coolvetica: {
        family: '"Local Coolvetica", Arial, sans-serif',
        ratio: 0.867,
        style: "italic 700",
    },
    coolveticaBold: {
        family: '"Local Coolvetica Bold", Arial, sans-serif',
        ratio: 0.833,
        style: "400",
    },
    verdana: { family: "Verdana, sans-serif", ratio: 0.823, style: "400" },
    m0reIcons: { family: '"JH m0rehud Icons"', ratio: 0.941, style: "400" },
    jumphudIcons: { family: '"JH JumpHUD Icons"', ratio: 1, style: "400" },
    classIcons: { family: '"JH Class Icons"', ratio: 0.941, style: "400" },
    // Copies of the icon fonts where each Utilities icon is one tile (30)
    // wide with its ink centered, as in the HUD (jh_tile_icons_m/_j). The J
    // copy has fixed metrics, so its em is its tall.
    tileIconsM: { family: '"JH Tile Icons M"', ratio: 0.941, style: "400" },
    tileIconsJ: { family: '"JH Tile Icons J"', ratio: 1, style: "400" },
    hypnotizeIcons: {
        family: '"JH Hypnotize Icons"',
        ratio: 0.941,
        style: "400",
    },
};

/** [family, tall] for each scheme font the menu uses */
export const schemeFonts = {
    Menu_Small: ["coolvetica", 16],
    Menu_Medium: ["coolvetica", 20],
    QuestObjectiveTracker_Desc: ["coolvetica", 8],
    ControlPointTimer: ["coolveticaBold", 10],
    HudFontSmallestBold: ["coolveticaBold", 12],
    VerdanaMenu: ["verdana", 18],
    Symbols18: ["m0reIcons", 18],
    Symbols20: ["m0reIcons", 20],
    Symbols24: ["m0reIcons", 24],
    Symbols26: ["m0reIcons", 26],
    Symbols28: ["m0reIcons", 28],
    JumpHUDIcons20: ["jumphudIcons", 20],
    JumpHUDIcons24: ["jumphudIcons", 24],
    ClassSymbols28: ["classIcons", 28],
    HypnotizeIcons16: ["hypnotizeIcons", 16],
    JH_UtIconM24: ["tileIconsM", 24],
    JH_UtIconJ24: ["tileIconsJ", 24],
} as const satisfies Record<string, [keyof typeof families, number]>;

export type SchemeFont = keyof typeof schemeFonts;

/** A CSS font shorthand. The line height is the font's cell height. */
export function font(name: SchemeFont, size?: number) {
    const [key, schemeTall] = schemeFonts[name];
    // A different size, for icons in the themed layouts' tiles
    const tall = size ?? schemeTall;
    const { family, ratio, style } = families[key];
    return `${style} ${u(tall * ratio)} / ${u(tall)} ${family}`;
}
