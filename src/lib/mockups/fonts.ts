/**
 * The fonts to choose from, in order. The HUD's fonts use the weights and
 * styles of its font files. The HUD doesn't have the themes' fonts yet: Bebas
 * Neue, IBM Plex Sans Condensed, Inter Tight, Roboto Condensed and Sofia Sans
 * Semi Condensed. routes/+layout.svelte loads them all except Space Grotesk,
 * which app.css loads. "Local" fonts aren't on Google Fonts. Coolvetica falls
 * back to the HUD's copies in lib/assets/fonts, and NK57 needs to be
 * installed. Otherwise, a similar font is used.
 */
export const fonts: Record<string, string> = {
    "Coolvetica Italic": 'italic 700 1em "Local Coolvetica", Arial, sans-serif',
    NK57: '400 1em "Local NK57", Consolas, monospace',
    "Bebas Neue": '400 1em "Bebas Neue", sans-serif',
    "Chivo Mono": '400 1em "Chivo Mono", monospace',
    Comfortaa: '600 1em "Comfortaa", sans-serif',
    Freeman: '400 1em "Freeman", sans-serif',
    "IBM Plex Sans Condensed":
        '700 1em "IBM Plex Sans Condensed", sans-serif',
    "Inter Tight": '700 1em "Inter Tight", sans-serif',
    Kodchasan: '700 1em "Kodchasan", sans-serif',
    Montserrat: '400 1em "Montserrat", sans-serif',
    Poppins: 'italic 900 1em "Poppins", sans-serif',
    Roboto: '900 1em "Roboto", sans-serif',
    "Roboto Condensed": '700 1em "Roboto Condensed", sans-serif',
    "Sofia Sans Semi Condensed":
        '700 1em "Sofia Sans Semi Condensed", sans-serif',
    "Space Grotesk": '600 1em "Space Grotesk", sans-serif',
};

/** The HUD's crosshair font, tf2crosshairs.ttf. +layout.svelte loads it. */
export const crosshairFont = '"TF2 Crosshairs"';
