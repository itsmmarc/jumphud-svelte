// Copies the rainbow from materials/speedo/math/a.vmt. Red, green and blue start
// at 1 (white). Every frame, each one randomly goes up or down by $diff.

type Rgb = [red: number, green: number, blue: number];

const DIFF = 0.004;
/**
 * In TF2, the colors change faster at a higher FPS. This is a guess at a typical
 * FPS, and keeps the mockup's speed the same on every screen.
 */
const STEPS_PER_SECOND = 300;

let colors: Record<string, Rgb> = $state.raw({});
let lastTime: number | null = null;

const step = (value: number) =>
    Math.min(Math.max(value, 0), 1) + (Math.random() * 2 > 1 ? DIFF : -DIFF);

/** `time` is in seconds. `keys` are the materials that are being drawn. */
export function updateRainbow(time: number, keys: string[]) {
    // Limited, so switching browser tabs doesn't cause a big jump
    const elapsed = Math.min(time - (lastTime ?? time), 0.1);
    const steps = Math.round(elapsed * STEPS_PER_SECOND);
    if (lastTime !== null && steps === 0) return;
    lastTime = time;

    const next = { ...colors };
    for (const key of keys) {
        const rgb: Rgb = [...(next[key] ?? ([1, 1, 1] as Rgb))];
        for (let i = 0; i < steps; i++) {
            for (let channel = 0; channel < 3; channel++) {
                rgb[channel] = step(rgb[channel]);
            }
        }
        next[key] = rgb;
    }
    colors = next;
}

/** Call this when the preview stops moving, so that time isn't counted. */
export function pauseRainbow() {
    lastTime = null;
}

/** Goes back to white, like reloading the materials. */
export function resetRainbow() {
    colors = {};
    lastTime = null;
}

/**
 * Each material changes color separately. A number uses one for its last two
 * digits and one for the rest. The same speedo in two slots shares them.
 */
export const digitsKey = (cls: string, speedo: string, side: "l" | "r") =>
    `${cls}/${speedo}/${side}`;
export const barKey = (speedo: string) => `bar/${speedo}`;

export function rainbowColor(key: string) {
    const [red, green, blue] = colors[key] ?? [1, 1, 1];
    return `rgb(${red * 255} ${green * 255} ${blue * 255})`;
}
