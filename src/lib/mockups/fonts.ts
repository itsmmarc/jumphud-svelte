/**
 * The fonts to choose from, in order, with the weights and styles of the HUD's
 * font files. routes/+layout.svelte loads them. "Local" fonts aren't on
 * Google Fonts, so they need to be installed. Otherwise, a similar font is used.
 */
export const fonts: Record<string, string> = {
    "Coolvetica Italic": 'italic 700 1em "Local Coolvetica", Arial, sans-serif',
    NK57: '400 1em "Local NK57", Consolas, monospace',
    "Chivo Mono": '400 1em "Chivo Mono", monospace',
    Comfortaa: '600 1em "Comfortaa", sans-serif',
    Freeman: '400 1em "Freeman", sans-serif',
    Kodchasan: '700 1em "Kodchasan", sans-serif',
    Montserrat: '400 1em "Montserrat", sans-serif',
    Poppins: 'italic 900 1em "Poppins", sans-serif',
    Roboto: '900 1em "Roboto", sans-serif',
    "Space Grotesk": '600 1em "Space Grotesk", sans-serif',
};

/** The HUD's crosshair font, tf2crosshairs.ttf. +layout.svelte loads it. */
export const crosshairFont = '"TF2 Crosshairs"';
