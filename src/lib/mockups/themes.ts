/** The themes to compare. themes.css has their styles. */
export const themes = [
    { id: "jumphud", title: "Old" },
    { id: "dev-keys", title: "New" },
] as const;

export type Theme = (typeof themes)[number]["id"];
