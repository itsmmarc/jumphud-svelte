import starters4 from "$lib/assets/backgrounds/4starters.png";
import ambition from "$lib/assets/backgrounds/ambition.png";
import inimica from "$lib/assets/backgrounds/inimica.png";
import wamps from "$lib/assets/backgrounds/wamps.png";

/** routes/+layout.server.ts picks one for each refresh, as page.data.background. */
export const backgrounds = [inimica, starters4, ambition, wamps];
