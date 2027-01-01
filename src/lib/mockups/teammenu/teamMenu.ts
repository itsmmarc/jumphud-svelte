import type { ClassMenuMode } from "../classmenu/classMenu";

/** The jointeam command's teams. Jump mode calls Random "Join". */
export type TeamId = "blue" | "red" | "auto" | "spectate";

/** Example servers: %bluecount% and %redcount% */
export const teamMenuServers = [
    { title: "Empty", blue: 0, red: 0 },
    { title: "Uneven", blue: 7, red: 9 },
    { title: "Full", blue: 12, red: 12 },
] as const;
export type TeamMenuServer = (typeof teamMenuServers)[number]["title"];

/** Jump mode's bar, to compare. TeamMenu.svelte has their styles. */
export const jumpBars = [
    { id: "dark", title: "Current" },
    { id: "glass", title: "Pale glass" },
] as const;
export type JumpBar = (typeof jumpBars)[number]["id"];

export type TeamButton = {
    id: TeamId;
    /**
     * - lit: text that stands in a pool of light on hover.
     * - slab: one side of a pair with a slanted seam, like the scoreboard's band.
     */
    look: "lit" | "slab";
    /** A slab's half of the pair. It replaces x and wide. */
    side?: "left" | "right";
    /** From the middle of the screen */
    x?: number;
    y: number;
    wide?: number;
    tall: number;
    /** Font sizes. Without one, the button doesn't have that part. */
    symbol?: number;
    name?: number;
    count?: number;
};

export type Layout = {
    /** MapName's top and size. Casual mode hides it. */
    map?: { y: number; size: number };
    /** Where the left slab ends across the screen, from 0 to 1, plus some units */
    leftEnd: { at: number; plus: number };
    /** How far the seam leans to each side */
    slant: number;
    /** How far the slabs go to each side. Without one, to the screen's edges. */
    reach?: number;
    buttons: TeamButton[];
};

// prettier-ignore
export const teamMenuLayouts: Record<ClassMenuMode, Layout> = {
    Jump: {
        map: { y: 136, size: 30 },
        leftEnd: { at: 0.72, plus: 0 },
        slant: 20,
        buttons: [
            { id: "auto", look: "slab", side: "left", y: 184, tall: 88, name: 58 },
            { id: "spectate", look: "slab", side: "right", y: 184, tall: 88, name: 24 },
            { id: "blue", look: "lit", x: -82, y: 286, wide: 80, tall: 32, symbol: 28, count: 14 },
            { id: "red", look: "lit", x: 2, y: 286, wide: 80, tall: 32, symbol: 28, count: 14 },
        ],
    },
    Casual: {
        leftEnd: { at: 0.5, plus: 20 },
        slant: 20,
        reach: 300,
        buttons: [
            { id: "blue", look: "slab", side: "left", y: 172, tall: 84, symbol: 80, count: 60 },
            { id: "red", look: "slab", side: "right", y: 172, tall: 84, symbol: 80, count: 60 },
            { id: "auto", look: "lit", x: -150, y: 266, wide: 148, tall: 40, name: 20 },
            { id: "spectate", look: "lit", x: 2, y: 266, wide: 148, tall: 40, name: 20 },
        ],
    },
};
