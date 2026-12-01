/** The themes to compare. themes.css has their styles. */
export const themes = [
    { id: "dev", title: "Dev Green" },
    { id: "dev-keys", title: "Dev Keys" },
    { id: "dev-pads", title: "Dev Pads" },
    { id: "jumphud", title: "Old JumpHUD" },
    { id: "momentum", title: "Momentum" },
    { id: "portal", title: "Portal" },
] as const;

export type Theme = (typeof themes)[number]["id"];
