/**
 * In-game HUD layouts for routes/casual, for Casual mode. Positions are
 * in TF2 units: x from the middle of the screen, and y from the top (480 tall).
 *
 * Current copies the HUD's Casual mode. TF2 always centers target IDs, and a
 * 32-character name makes them about 260 wide, so nothing else can share their
 * rows within 130 of the middle.
 */
export type InGameLayout = {
    id: string;
    title: string;
    /** The tops of the target IDs */
    targetId: { main: number; secondary: number };
    /**
     * Where a target ID's text is inside it: the top of the 18-tall name row,
     * with the team colored line at the bottom of it, and of the 20-tall data
     * text below it, like the Übercharge.
     */
    targetText: { nameTop: number; dataTop: number; dataSize: number };
    /** The middle of the column of four 18-tall slots */
    speedos: { y: number };
    /** `x` is the left edge. */
    health: { x: number; y: number; size: number };
    /** The clip's right edge, the reserve's left edge, and their middle. */
    ammo: {
        clipRight: number;
        reserveLeft: number;
        y: number;
        size: number;
        reserveSize: number;
    };
    /** The middle of the number */
    stickies: { x: number; y: number };
    /**
     * The 4-tall main charge bar, in the middle: the sticky launcher's or the
     * shield's. Only one can show, because both are secondaries. Each has its own
     * panel, so `tops` has both positions. The HUD hides the bow's.
     */
    charge: { wide: number; tops: number[] };
    /** The middle, and the tops of the four positions item meters can use */
    meters: { x: number; wide: number; tops: number[] };
    /** The middle of the number, and the top of its 25-tall box */
    heads: { x: number; y: number };
};

/** What the page can hide, to check how the rest looks without it */
export const hideableParts = [
    { id: "speedos", title: "Speedos" },
    { id: "charge", title: "Charge" },
    { id: "meter0", title: "Meter 1" },
    { id: "meter1", title: "2" },
    { id: "meter2", title: "3" },
    { id: "meter3", title: "4" },
    { id: "heads", title: "Heads" },
    { id: "stickies", title: "Stickies" },
    // Melee weapons don't have any
    { id: "ammo", title: "Ammo" },
    { id: "targetIds", title: "Target IDs" },
];

export const inGameLayouts: InGameLayout[] = [
    {
        id: "current",
        title: "Current",
        targetId: { main: 372, secondary: 402 },
        targetText: { nameTop: 10, dataTop: 26, dataSize: 16 },
        speedos: { y: 294 },
        health: { x: -71.5, y: 346, size: 32 },
        ammo: {
            clipRight: 41,
            reserveLeft: 51,
            y: 346,
            size: 32,
            reserveSize: 20,
        },
        stickies: { x: 0, y: 349 },
        // The shield's, then the sticky launcher's
        charge: { wide: 150, tops: [359, 365] },
        meters: { x: 0, wide: 150, tops: [358, 365, 373, 380] },
        heads: { x: -95, y: 332 },
    },
];
