import type { Value } from "./settings.svelte";

// Most are copied from the previews in JumpHUD's current menu
// (materials/vgui/logos/jh/custom). It doesn't have one without a shader, so
// shader-none is the wamps background, which shows the same place. tfXhairStyle
// images are TF2's own (materials/vgui/crosshairs).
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

/** For example, "shader" and "Red Tint" use shader-red-tint.webp. */
export const getPreviewImage = (id: string, option: Value) =>
    byName.get(`${id}-${String(option).toLowerCase().replaceAll(" ", "-")}`);
