/**
 * In-game HUD layouts to compare on routes/hud, for Casual mode. Positions are
 * in TF2 units: x from the middle of the screen, and y from the top (480 tall).
 *
 * Current copies the HUD. Rayslike leaves room for all four speedos, and moves
 * the target IDs further from the crosshair. TF2 always centers target IDs, and
 * a 32-character name makes them about 260 wide, so nothing else can share
 * their rows within 130 of the middle.
 *
 * Speedos, meters, heads and stickies can each be hidden, and the HUD can't
 * move the others to fill the gap. So Rayslike centers the speedos and meters, and
 * puts heads and stickies below health and ammo.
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
    /**
     * Whether stickies, heads and killstreaks have a gray icon to the left of
     * the number. Without it, they look like they do in the HUD now.
     */
    countIcons: boolean;
    /** The middle of the number */
    stickies: { x: number; y: number };
    /** The tops of the four positions that item meters can use */
    meters: { wide: number; tops: number[] };
    /** The middle and top of the 25-tall number */
    heads: { x: number; y: number };
    /**
     * The middle of the number. Without this, it's in the bottom-left corner.
     */
    killstreak?: { x: number; y: number };
};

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
        countIcons: false,
        stickies: { x: 0, y: 349 },
        meters: { wide: 140, tops: [358, 365, 373, 380] },
        heads: { x: 0, y: 394 },
    },
    {
        // From rayshud: large numbers level with short meters between them, and
        // the target IDs right below. The speedos take the space above the
        // meters, where rayshud has the stickies, so those go below the ammo.
        // Heads mirror them below health, just far enough out for long names.
        id: "rayslike",
        title: "Rayslike",
        targetId: { main: 367, secondary: 399 },
        // No empty space above the name, so it's 31 tall instead of 44
        targetText: { nameTop: 0, dataTop: 14, dataSize: 13 },
        speedos: { y: 294 },
        health: { x: -138, y: 345, size: 56, align: "center" },
        ammo: {
            clipRight: 140,
            reserveLeft: 145,
            y: 345,
            size: 56,
            reserveSize: 32,
        },
        countIcons: true,
        stickies: { x: 140, y: 376 },
        meters: { wide: 120, tops: [334, 341, 349, 356] },
        heads: { x: -152, y: 363 },
        // As far above health as heads are below it
        killstreak: { x: -152, y: 315.5 },
    },
];
