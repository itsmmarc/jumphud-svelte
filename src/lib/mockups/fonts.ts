/**
 * Every font's CSS. The HUD's fonts use the weights and styles of its font
 * files. The HUD doesn't have IBM Plex Mono or the themes' fonts yet: Bebas
 * Neue, IBM Plex Sans Condensed, Inter Tight, Roboto Condensed and Sofia Sans
 * Semi Condensed.
 * routes/+layout.svelte loads them all except Space Grotesk, which app.css
 * loads. "Local" fonts aren't on Google Fonts: +layout.svelte loads the HUD's
 * copies, except NK57, which needs to be installed. Bahnschrift and Comic Sans
 * come with Windows. Otherwise, a similar font is used.
 */
export const fonts: Record<string, string> = {
    "Coolvetica Italic": 'italic 700 1em "Local Coolvetica", Arial, sans-serif',
    "Coolvetica Regular Bold": '400 1em "Local Coolvetica Bold", Arial, sans-serif',
    Roboto: '900 1em "Roboto", sans-serif',
    Renogare: '400 1em "Local Renogare", sans-serif',
    Bahnschrift: '400 1em "Bahnschrift", "Arial Narrow", sans-serif',
    Montserrat: '400 1em "Montserrat", sans-serif',
    HandelGothic: '400 1em "Local HandelGothic", sans-serif',
    NK57: '400 1em "Local NK57", Consolas, monospace',
    Poppins: 'italic 900 1em "Poppins", sans-serif',
    Surface: '400 1em "Local Surface", sans-serif',
    Steelfish: '400 1em "Local Steelfish", "Arial Narrow", sans-serif',
    Square: '400 1em "Local Square", sans-serif',
    Eternal: '400 1em "Local Eternal", sans-serif',
    Minecraft: '400 1em "Local Minecraft", monospace',
    TF2: '400 1em "Local TF2 Build", sans-serif',
    Freeman: '400 1em "Freeman", sans-serif',
    Comfortaa: '600 1em "Comfortaa", sans-serif',
    "Space Grotesk": '600 1em "Space Grotesk", sans-serif',
    "Chivo Mono": '400 1em "Chivo Mono", monospace',
    Kodchasan: '700 1em "Kodchasan", sans-serif',
    "Comic Sans": '400 1em "Comic Sans MS", "Comic Neue", cursive',
    "IBM Plex Mono": '400 1em "IBM Plex Mono", monospace',
    "Bebas Neue": '400 1em "Bebas Neue", sans-serif',
    "IBM Plex Sans Condensed":
        '700 1em "IBM Plex Sans Condensed", sans-serif',
    "Inter Tight": '700 1em "Inter Tight", sans-serif',
    "Roboto Condensed": '700 1em "Roboto Condensed", sans-serif',
    "Sofia Sans Semi Condensed":
        '700 1em "Sofia Sans Semi Condensed", sans-serif',
};

/** Fonts the HUD doesn't have yet, after its own in each list. */
const newFonts = [
    "IBM Plex Mono",
    "Bebas Neue",
    "IBM Plex Sans Condensed",
    "Inter Tight",
    "Roboto Condensed",
    "Sofia Sans Semi Condensed",
];

/**
 * In the current menu's order. Its first choice, "Default", is Coolvetica
 * Italic with Steelfish in a few places, like the console's title. The mockup
 * shows it as Coolvetica Italic, and leaves out the separate Coolvetica Italic
 * choice, which looks the same in the preview.
 */
export const mainFonts = [
    "Coolvetica Italic",
    "Coolvetica Regular Bold",
    "Roboto",
    "Renogare",
    "Bahnschrift",
    "Montserrat",
    "HandelGothic",
    "NK57",
    "Poppins",
    "Surface",
    "Steelfish",
    "Square",
    "Eternal",
    "Minecraft",
    "TF2",
    "Freeman",
    "Comfortaa",
    "Space Grotesk",
    "Chivo Mono",
    "Kodchasan",
    "Comic Sans",
    ...newFonts,
];

/** The same, but NK57 first and without Steelfish. */
export const monoFonts = [
    "NK57",
    ...mainFonts.filter((font) => font !== "NK57" && font !== "Steelfish"),
];

/** The HUD's crosshair font, tf2crosshairs.ttf. +layout.svelte loads it. */
export const crosshairFont = '"TF2 Crosshairs"';
