import starters4 from "$lib/assets/backgrounds/4starters.png";
import ambition from "$lib/assets/backgrounds/ambition.png";
import inimica from "$lib/assets/backgrounds/inimica.png";
import wamps from "$lib/assets/backgrounds/wamps.png";

/** routes/+layout.server.ts picks one for each refresh, as page.data.background. */
export const backgrounds = [inimica, starters4, ambition, wamps];

/**
 * The HUD settings preview's background. TF2 picks the main menu's background
 * in a way the HUD can't read, so the preview can't match it, and always uses
 * the same one.
 */
export const previewBackground = inimica;
