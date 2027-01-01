
/**
 * In TF2 units: x from the middle of the screen, y from the top (480 tall). The health, ammo
 * and meters are in hudLayouts.ts. The MvM scoreboard uses wave and robots too.
 */
export const mvmPositions = {
    groundCredits: { x: 83, y: 337 },
    credits: { x: 83, y: 357 },
    // The canteen's image has empty space at its left, so its x is 7 less to line it up
    canteen: { x: 76, y: 378 },
    /** WaveStatusPanel. The robots move with it. */
    wave: { y: 0 },
    /** From the wave's top: WaveStatusPanel's "count_ypos" */
    robots: { y: 32 },
    /**
     * BossStatusPanel, from the bottom of the wave's panel, which is taller while spies or
     * busters are out
     */
    tank: { x: -95, y: -5 },
    /** hudtournament.res. TF2 always centers them. */
    players: { y: 70 },
    readyText: { y: 100 },
    countdown: { y: 150 },
    /** WaveCompleteSummaryPanel */
    summary: { x: -90, y: 140 },
    bomb: { x: -46, y: 440 },
    bombUpgrades: { x: -45, y: 454 },
};

/** TF2's code moves the robots up by this with cl_hud_minmode 1 */
export const minmodeShift = 12;

export const robotsTop = (isMinmode: boolean) =>
    mvmPositions.wave.y +
    mvmPositions.robots.y -
    (isMinmode ? minmodeShift : 0);

export const mvmStates = [
    { id: "ready", title: "Ready up" },
    { id: "countdown", title: "Countdown" },
    { id: "wave", title: "Wave" },
    { id: "complete", title: "Wave complete" },
] as const;
export type MvmState = (typeof mvmStates)[number]["id"];

export const mvmParts = [
    { id: "mvmSupport", title: "Spies and busters" },
    { id: "mvmTank", title: "Tank" },
    { id: "mvmBomb", title: "Bomb" },
    { id: "mvmCanteen", title: "Canteen" },
];

/** Who has pressed F4, by name */
export const readyPlayers = ["Player", "Übermensch", "Wallpogo"];

/** %currency%, and the credits on the ground */
export const credits = 1250;
export const creditsOnGround = 120;

export const tankHealth = 0.7;

/** From 0 to 3, and how close the next one is */
export const bombLevel = 1;
export const bombProgress = 0.5;
