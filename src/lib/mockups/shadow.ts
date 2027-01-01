import { values } from "./settings.svelte";

/**
 * HUD Settings > Shadow as a CSS text-shadow. The darkness is lower than
 * Main_Shadow_Transparent's 200 alpha, because TF2 blends in linear light.
 * unit is the CSS length of 1 TF2 unit.
 */
export function hudShadow(unit = "var(--hud)") {
    if (values.shadowStyle === "Disabled") return "none";
    return values.shadowStyle === "Blur"
        ? `${unit} ${unit} calc(${unit} * 2) rgb(0 0 0 / 0.4)`
        : `${unit} ${unit} 0 rgb(0 0 0 / 0.5)`;
}
