import { values } from "./settings.svelte";

/**
 * The in-game text's shadow for HUD Settings > Shadow, as a CSS text-shadow.
 * In TF2, it's a copy of the label behind it, 1 unit down and right, in
 * Main_Shadow_Transparent. Blur's font has "blur" "2", which is a blur with a
 * 1-unit deviation (the HUD's tools/speedo_shadow_blur.py). CSS's radius is two
 * deviations.
 *
 * unit is the CSS length of 1 unit, for both the offset and the blur.
 */
export function hudShadow(unit = "var(--hud)") {
    if (values.shadowStyle === "Disabled") return "none";
    const blur = values.shadowStyle === "Blur" ? `calc(${unit} * 2)` : "0";
    return `${unit} ${unit} ${blur} rgb(0 0 0 / 0.78)`;
}
