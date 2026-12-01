import background from "$lib/assets/backgrounds/inimica.png";

// Copied from the previews in JumpHUD's current menu
// (materials/vgui/logos/jh/custom)
const images = import.meta.glob<string>("$lib/assets/previews/*.webp", {
    eager: true,
    import: "default",
    query: "?url",
});

const byName = new Map(
    Object.entries(images).map(([path, url]) => [
        path.split("/").pop()!.replace(".webp", ""),
        url,
    ]),
);

// The HUD doesn't have an image without a shader
byName.set("shader-none", background);

/** For example, "shader" and "Red Tint" use shader-red-tint.webp. */
export const getPreviewImage = (id: string, option: string | boolean) =>
    byName.get(`${id}-${String(option).toLowerCase().replaceAll(" ", "-")}`);
