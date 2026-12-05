// Copies the rainbow from materials/speedo/math/a.vmt. Red, green and blue start
// at 1 (white). Every frame, each one randomly goes up or down by $diff.

import { untrack } from "svelte";

type Rgb = [red: number, green: number, blue: number];

/** The speedos' $diff */
const SPEEDO_DIFF = 0.004;
/**
 * The projectiles' and damage indicator's $diff, in their rainbow.vmt files.
 * They change twice as fast.
 */
const COLOR_DIFF = 0.008;
/**
 * In TF2, the colors change faster at a higher FPS. This is a guess at a typical
 * FPS, and keeps the mockup's speed the same on every screen.
 */
const STEPS_PER_SECOND = 300;

let colors: Record<string, Rgb> = $state.raw({});
/** Each material only changes while it's drawn, so each has its own time. */
const lastTimes = new Map<string, number>();

const step = (value: number, diff: number) =>
    Math.min(Math.max(value, 0), 1) + (Math.random() * 2 > 1 ? diff : -diff);

/** `time` is in seconds. `keys` are the materials that are being drawn. */
export function updateRainbow(time: number, keys: string[], diff = SPEEDO_DIFF) {
    let next: Record<string, Rgb> | null = null;
    for (const key of keys) {
        const lastTime = lastTimes.get(key);
        // Limited, so switching browser tabs doesn't cause a big jump
        const elapsed = Math.min(time - (lastTime ?? time), 0.1);
        const steps = Math.round(elapsed * STEPS_PER_SECOND);
        if (lastTime !== undefined && steps === 0) continue;
        lastTimes.set(key, time);

        next ??= { ...colors };
        const rgb: Rgb = [...(next[key] ?? ([1, 1, 1] as Rgb))];
        for (let i = 0; i < steps; i++) {
            for (let channel = 0; channel < 3; channel++) {
                rgb[channel] = step(rgb[channel], diff);
            }
        }
        next[key] = rgb;
    }
    if (next) colors = next;
}

/** Call this when a preview stops moving, so that time isn't counted. */
export function pauseRainbow(match: (key: string) => boolean) {
    for (const key of [...lastTimes.keys()]) {
        if (match(key)) lastTimes.delete(key);
    }
}

/** Goes back to white, like reloading the materials. */
export function resetRainbow(match: (key: string) => boolean) {
    pauseRainbow(match);
    if (!Object.keys(colors).some(match)) return;
    colors = Object.fromEntries(
        Object.entries(colors).filter(([key]) => !match(key)),
    );
}

/**
 * Each material changes color separately. A number uses one for its last two
 * digits and one for the rest. The same speedo in two slots shares them.
 */
export const digitsKey = (cls: string, speedo: string, side: "l" | "r") =>
    `${cls}/${speedo}/${side}`;
export const barKey = (speedo: string) => `bar/${speedo}`;
/** A color setting's material, like the rockets' */
export const colorKey = (id: string) => `color/${id}`;
export const isColorKey = (key: string) => key.startsWith("color/");

export function rainbowColor(key: string) {
    const [red, green, blue] = colors[key] ?? [1, 1, 1];
    return `rgb(${red * 255} ${green * 255} ${blue * 255})`;
}

/**
 * For the color settings a preview draws: animates the ones set to Rainbow, and
 * resets the others. Call it in an $effect, which runs the returned cleanup.
 */
export function animateColors(drawn: string[], isRainbow: (id: string) => boolean) {
    const keys = drawn.filter(isRainbow).map(colorKey);
    const others = drawn.filter((id) => !isRainbow(id)).map(colorKey);
    // untracked, so the effect doesn't depend on the colors it changes
    untrack(() => resetRainbow((key) => others.includes(key)));
    if (keys.length === 0) return;
    let frame = requestAnimationFrame(function update(now) {
        updateRainbow(now / 1000, keys, COLOR_DIFF);
        frame = requestAnimationFrame(update);
    });
    return () => {
        cancelAnimationFrame(frame);
        pauseRainbow((key) => keys.includes(key));
    };
}

/** For Rainbow's swatch in the menu, which doesn't move. */
export const rainbowSwatch =
    "linear-gradient(to right, #f00, #ff0, #0f0, #0ff, #00f, #f0f)";
