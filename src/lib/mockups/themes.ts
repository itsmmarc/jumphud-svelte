/** The themes to compare. themes.css has their styles. */
export const themes = [
    { id: "dev", title: "Dev Green" },
    { id: "dev-keys", title: "Dev Keys" },
    { id: "dev-pads", title: "Dev Pads", hidden: true },
    { id: "jumphud", title: "Old JumpHUD" },
    { id: "momentum", title: "Momentum", hidden: true },
    { id: "portal", title: "Portal", hidden: true },
] as const;

export type Theme = (typeof themes)[number]["id"];

/** The themes in the Theme picker. Hidden ones keep their styles, so they can
    come back by removing `hidden`. */
export const shownThemes = themes.filter((theme) => !("hidden" in theme));

/**
 * Background styles for the pause menu's panels (the hotbar, the menu window
 * and the pause card), to compare. Only the tactile themes draw panels, so
 * the others ignore it. themes.css has their styles.
 */
export const panelStyles = [
    { id: "well", title: "Inset Well" },
    { id: "tile", title: "Tile" },
] as const;

export type PanelStyle = (typeof panelStyles)[number]["id"];

export const hasPanels = (theme: Theme) =>
    theme === "dev-keys" || theme === "dev-pads";
