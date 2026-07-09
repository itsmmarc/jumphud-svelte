export const fontOpts = [
    { name: "Coolvetica Italic", font: "font-coolvetica-italic" },
    { name: "NK57", font: "font-nk57" },
    { name: "Space Grotesk", font: "font-space-grotesk" },
] as const;
export type FontOpt = (typeof fontOpts)[number];
