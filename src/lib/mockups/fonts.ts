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

/**
 * CenterPrintText, which the Tempus plugin's speedo uses, for each main font:
 * its "tall" (a line's height), its em size and how far down the line its
 * baseline is, in TF2 units. From the HUD's font_prim_*.res and the font files.
 */
export const centerPrint: Record<
    string,
    [tall: number, em: number, baseline: number]
> = {
    "Coolvetica Italic": [18, 15.6, 14.4],
    "Coolvetica Regular Bold": [18, 15, 14.5],
    Roboto: [18, 15, 14.3],
    Renogare: [18, 12.86, 13.5],
    Bahnschrift: [18, 15, 14.9],
    Montserrat: [18, 14.77, 14.3],
    HandelGothic: [18, 15.02, 14.5],
    NK57: [18, 15, 14.7],
    Poppins: [24, 13.62, 15.5],
    Surface: [18, 18, 13.9],
    Steelfish: [18, 15, 15.8],
    Square: [18, 17.27, 14.5],
    Eternal: [18, 14.75, 14.2],
    Minecraft: [18, 15, 15],
    TF2: [18, 17.08, 14.9],
    Freeman: [18, 11.65, 13.9],
    Comfortaa: [21, 12.99, 16.7],
    "Space Grotesk": [21, 14.56, 16.7],
    "Chivo Mono": [21, 13.43, 15.5],
    Kodchasan: [21, 11.74, 14.7],
    "Comic Sans": [18, 12.92, 14.2],
    "IBM Plex Mono": [18, 13.85, 14.2],
    "Bebas Neue": [18, 13.85, 13.2],
    "IBM Plex Sans Condensed": [18, 13.85, 14.2],
    "Inter Tight": [21, 14.74, 16.3],
    "Roboto Condensed": [18, 15, 14.3],
    "Sofia Sans Semi Condensed": [21, 16.03, 16.2],
};

const alphabetical = (list: string[]) =>
    [...list].sort((a, b) => a.localeCompare(b));

/** The HUD's default main font. Coolvetica Italic was the default before. */
export const defaultMainFont = "IBM Plex Sans Condensed";

/** The default first, then the rest in alphabetical order. */
export const mainFonts = [
    defaultMainFont,
    ...alphabetical(Object.keys(fonts)).filter(
        (font) => font !== defaultMainFont,
    ),
];

/** The HUD's default mono font. NK57 was the default before. */
export const defaultMonoFont = "IBM Plex Mono";

/**
 * The fonts whose characters are all the same width, going by the HUD's font
 * files. Minecraft looks like one, but isn't. The default comes first.
 */
const monospaced = [defaultMonoFont, "Chivo Mono", "NK57"];

/** The same fonts without Steelfish, with the monospaced ones first. */
export const monoFontGroups = [
    { title: "Monospaced", options: monospaced },
    {
        title: "Other",
        options: alphabetical(
            mainFonts.filter(
                (font) => !monospaced.includes(font) && font !== "Steelfish",
            ),
        ),
    },
];
export const monoFonts = monoFontGroups.flatMap((group) => group.options);

/** The HUD's crosshair font, tf2crosshairs.ttf. +layout.svelte loads it. */
export const crosshairFont = '"TF2 Crosshairs"';
