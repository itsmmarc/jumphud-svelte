/**
 * In-game HUD layouts to compare on routes/hud, for Casual mode. Positions are
 * in TF2 units: x from the middle of the screen, and y from the top (480 tall).
 *
 * Current copies the HUD. The others leave room for all four speedos, and move
 * the target IDs further from the crosshair. TF2 always centers target IDs, and
 * a 32-character name makes them about 260 wide, so nothing else can share
 * their rows within 130 of the middle.
 *
 * Speedos, meters, heads and stickies can each be hidden, and the HUD can't
 * move the others to fill the gap. So the new layouts either center them or, for
 * heads, put them beside or below health, which is always visible.
 */
export type InGameLayout = {
    id: string;
    title: string;
    /** The tops of the target IDs */
    targetId: { main: number; secondary: number };
    /**
     * Where a target ID's text is inside it: the top of the 18-tall name row,
     * which the background ends with, and of the 20-tall data line below it,
     * like the Übercharge.
     */
    targetText: { nameTop: number; dataTop: number; dataSize: number };
    /** The middle of the column of four 18-tall slots */
    speedos: { y: number };
    /** `x` is the left edge or the middle of the number, depending on align. */
    health: { x: number; y: number; size: number; align: "start" | "center" };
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
    /** The tops of the four positions that item meters can use */
    meters: { wide: number; tops: number[] };
    /** The middle and top of a 40 x 32 panel. */
    heads: { x: number; y: number };
};

/** No empty space above the name, so a target ID is 31 tall instead of 44. */
const compactText = { nameTop: 0, dataTop: 14, dataSize: 13 };

/** What the page can hide, to check how the rest looks without it */
export const hideableParts = [
    { id: "speedos", title: "Speedos" },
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
        targetId: { main: 285, secondary: 243 },
        targetText: { nameTop: 10, dataTop: 26, dataSize: 16 },
        speedos: { y: 294 },
        health: { x: -66.5, y: 346, size: 32, align: "start" },
        ammo: {
            clipRight: 36,
            reserveLeft: 46,
            y: 346,
            size: 32,
            reserveSize: 20,
        },
        stickies: { x: 0, y: 349 },
        meters: { wide: 140, tops: [358, 365, 373, 380] },
        heads: { x: 0, y: 394 },
    },
    {
        // From m0rehud's minmode: health and ammo on either side of short
        // meters, which are centered on the numbers. The speedos keep their
        // Jump mode position, and target IDs go below everything.
        id: "minmode",
        title: "1: Minmode",
        targetId: { main: 385, secondary: 417 },
        targetText: compactText,
        speedos: { y: 294 },
        health: { x: -84, y: 345, size: 32, align: "center" },
        ammo: {
            clipRight: 90,
            reserveLeft: 95,
            y: 345,
            size: 32,
            reserveSize: 20,
        },
        stickies: { x: 0, y: 372 },
        meters: { wide: 100, tops: [334, 341, 349, 356] },
        heads: { x: -126, y: 332.5 },
    },
    {
        // From m0rehud's full layout: large numbers far apart, with the target
        // IDs between them and the meters at the bottom. The numbers are 52
        // tall instead of 58, and a bit wider apart, so long names fit.
        id: "full",
        title: "2: Full",
        targetId: { main: 353, secondary: 385 },
        targetText: compactText,
        speedos: { y: 294 },
        health: { x: -178, y: 375, size: 52, align: "center" },
        ammo: {
            clipRight: 188,
            reserveLeft: 194,
            y: 375,
            size: 52,
            reserveSize: 24,
        },
        stickies: { x: 0, y: 341 },
        meters: { wide: 140, tops: [420, 427, 435, 442] },
        heads: { x: -240, y: 362.5 },
    },
    {
        // Other players above the crosshair, and you below it. Health,
        // ammo and stickies are placed around the meters as in the current
        // layout, 16 lower. Heads go right below the meters.
        id: "spine",
        title: "3: Spine",
        targetId: { main: 160, secondary: 128 },
        targetText: compactText,
        speedos: { y: 294 },
        health: { x: -66.5, y: 362, size: 32, align: "start" },
        ammo: {
            clipRight: 36,
            reserveLeft: 46,
            y: 362,
            size: 32,
            reserveSize: 20,
        },
        stickies: { x: 0, y: 365 },
        meters: { wide: 140, tops: [374, 381, 389, 396] },
        heads: { x: 0, y: 401 },
    },
    {
        // From rayshud: large numbers level with short meters between them, and
        // the target IDs right below. The speedos take the space above the
        // meters, where rayshud has the stickies, so those go below. Rayshud
        // puts heads below the ammo, but here they're below health, which is
        // always visible, and just far enough out for long names.
        id: "rayshud",
        title: "4: Rayshud",
        targetId: { main: 385, secondary: 417 },
        targetText: compactText,
        speedos: { y: 294 },
        health: { x: -138, y: 345, size: 56, align: "center" },
        ammo: {
            clipRight: 140,
            reserveLeft: 145,
            y: 345,
            size: 56,
            reserveSize: 32,
        },
        stickies: { x: 0, y: 372 },
        meters: { wide: 120, tops: [334, 341, 349, 356] },
        heads: { x: -152, y: 363 },
    },
];
