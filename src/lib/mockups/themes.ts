/** The themes to compare. themes.css has their styles. */
export const themes = [
    { id: "jumphud", title: "Old" },
    { id: "dev-keys", title: "New" },
    { id: "dev-pads", title: "Dev Pads", hidden: true },
    { id: "momentum", title: "Momentum", hidden: true },
    { id: "portal", title: "Portal", hidden: true },
] as const;

export type Theme = (typeof themes)[number]["id"];

/** The themes in the Theme picker. Hidden ones keep their styles, so they can
    come back by removing `hidden`. */
export const shownThemes = themes.filter((theme) => !("hidden" in theme));
