/**
 * Pause menu layouts to compare. "Current" copies the HUD. New leaves out
 * the friends list, which costs performance in-game.
 *
 * Positions are in TF2 units from the left edge ("l"), the middle ("c") or
 * the right edge ("r"), like xpos "10", "c-240" and "r10", so each one can be
 * written as a .res file.
 */
export type X = { from: "l" | "c" | "r"; n: number };
export type Place = { x: X; y: number };

/**
 * The HUD's own style: a text menu and collapsible panels, which TF2 always
 * opens collapsed. `menu` is MainMenuAnchor: the icon row's top-left corner
 * and the left edge of the menu text.
 */
export type HudLayout = {
    kind: "hud";
    id: string;
    title: string;
    menu: Place;
    saves: Place;
    speedos: Place;
    utilities: Place;
    hasFriends: boolean;
};

/**
 * Styled like the HUD settings menu, so it follows its theme. `menu` is how
 * the menu options show:
 * - "window": a list in a small window on the left
 * - "bell": the same window, with Notifications as a tag in its title bar
 * - "card": a centered pause card with big buttons
 */
export type ThemedLayout = {
    kind: "new";
    id: string;
    title: string;
    menu: "window" | "bell" | "card";
};

export type PauseLayout = HudLayout | ThemedLayout;

const c = (n: number): X => ({ from: "c", n });

export const pauseLayouts: PauseLayout[] = [
    {
        kind: "hud",
        id: "current",
        title: "Current",
        menu: { x: c(-240), y: 180 },
        saves: { x: c(-120), y: 20 },
        speedos: { x: c(-60), y: 260 },
        utilities: { x: c(-60), y: 386 },
        hasFriends: true,
    },
    { kind: "new", id: "new", title: "New", menu: "window" },
    { kind: "new", id: "bell", title: "Header Bell", menu: "bell" },
    { kind: "new", id: "card", title: "Pause Card", menu: "card" },
];

/** A CSS left position, plus an offset in units */
export function left(x: X, offset = 0) {
    const edge = { l: "0%", c: "50%", r: "100%" }[x.from];
    return `calc(${edge} + var(--spacing) * ${x.n + offset})`;
}
