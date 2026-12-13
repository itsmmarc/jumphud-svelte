import {
    speedoModeId,
    speedoStaticId,
    values,
    type SpeedoOwner,
} from "./settings.svelte";

// Copies how JumpHUD's current menu previews choose speeds and colors. They're
// in materials/vgui/logos/jh/custom, and the color ranges are in
// materials/speedo/colors/ranges.

export type PlayerClass = "soldier" | "demoman";
export type Speeds = Record<string, number>;

const demomanSteps = [300, 600, 900, 1100, 1200, 1400, 3495];
const soldierSteps = [300, 600, 900, 1100, 1200, 1300, 3495];
const steps: Record<PlayerClass, Record<string, number[]>> = {
    soldier: {
        "Horizontal Speedo": [240, ...soldierSteps.slice(1)],
        "Vertical Speedo": soldierSteps,
        "Absolute Speedo": [240, ...soldierSteps.slice(1)],
        Heighto: [500, 1260, 1900, 2160, 3800, 6700, 7700],
    },
    demoman: {
        "Horizontal Speedo": [280, 600, 800, 900, 950, 1300, 3495],
        "Vertical Speedo": demomanSteps,
        "Absolute Speedo": soldierSteps,
    },
};

const STEPS_PER_SECOND = 4;
/** Shown when the preview isn't moving. */
const STILL_STEP = 3;

/** The same as TF2's Sine material proxy. */
const sine = (time: number, period: number, min: number, max: number) =>
    min + (max - min) * (0.5 + 0.5 * Math.sin((2 * Math.PI * time) / period));

/** `time` is in seconds, or null when the preview isn't moving. */
export function getSpeeds(
    cls: PlayerClass,
    sectionId: string | undefined,
    time: number | null,
): Speeds {
    const step =
        time === null ? STILL_STEP : Math.floor(time * STEPS_PER_SECOND) % 7;
    const speeds: Speeds = {};
    for (const [speedo, list] of Object.entries(steps[cls])) {
        speeds[speedo] = list[step];
    }
    if (time === null) return speeds;

    // Changes slowly, so it's easy to see the rounding
    if (sectionId === "soldier" || sectionId === "demoman") {
        speeds["Horizontal Speedo"] = sine(time, 20, 800, 1200);
    }
    // Fills the bars smoothly. Soldier's horizontal bar has 1100 in the
    // middle, so it's full at 2200.
    if (sectionId === "bars") {
        const isSoldier = values.barClass === "Soldier";
        speeds["Horizontal Speedo"] = sine(time, 6, 0, isSoldier ? 2200 : 1750);
        speeds["Vertical Speedo"] = sine(time, 6, 0, 2200);
    }
    return speeds;
}

export const roundSpeed = (cls: PlayerClass, speed: number) =>
    values[`${cls}Rounding`] ? Math.floor(speed / 10) * 10 : Math.floor(speed);

/** The speeds above which the color becomes Close, Good, Close, then Main. */
type Range = [close: number, good: number, closeAgain: number, main: number];
const horizontalSoldier: Range = [849, 1049, 1149, 1350];
const horizontalDemoman: Range = [699, 849, 900, 1200];
const horizontalPrecise: Range = [699, 859, 890, 1200];
const verticalDemoman: Range = [799, 1099, 1200, 1500];

function getRange(
    owner: SpeedoOwner,
    cls: PlayerClass,
    speedo: string,
): Range | undefined {
    if (cls === "soldier") {
        return speedo === "Vertical Speedo" ? undefined : horizontalSoldier;
    }
    if (speedo === "Horizontal Speedo") {
        // Demoman and the bars each have their own Precise setting. The bars
        // only get here when their Class is Demoman.
        const isPrecise = values[`${owner}Precise`];
        return isPrecise ? horizontalPrecise : horizontalDemoman;
    }
    return speedo === "Vertical Speedo" ? verticalDemoman : undefined;
}

/** Returns the id of the color setting to use. */
export function getSpeedColor(
    owner: SpeedoOwner,
    cls: PlayerClass,
    speedo: string,
    speed: number,
) {
    if (values[speedoModeId(owner, speedo)] === "Static") {
        return speedoStaticId(owner, speedo);
    }
    if (speedo === "Heighto") {
        if (speed > 7699) return "heightoMax";
        if (speed > 7500) return "heightoMain";
        if (speed > 2159) return "heightoTriple";
        return speed > 1259 ? "heightoDouble" : "heightoMain";
    }

    const range = getRange(owner, cls, speedo);
    if (!range) return `${owner}Main`;

    const [close, good, closeAgain, main] = range;
    if (speed <= close || speed > main) return `${owner}Main`;
    return speed > good && speed <= closeAgain
        ? `${owner}Good`
        : `${owner}Close`;
}
