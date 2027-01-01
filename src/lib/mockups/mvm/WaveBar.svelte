<script lang="ts">
    import { cx, u } from "../ingame/hud";
    import MvmRobots from "../scoreboard/MvmRobots.svelte";
    import Text from "../scoreboard/Text.svelte";
    import { ui } from "../settings.svelte";
    import { mvmPositions, robotsTop } from "./mvmHud";

    // WaveStatusPanel, for the in-game HUD (MvmStatus.svelte) and the new scoreboard
    type Props = {
        text: string;
        /** From 0 to 1 */
        left: number;
        robots?: "all" | "active" | "none";
    };
    let { text, left, robots = "all" }: Props = $props();

    // TF2's code adds 2 to both widths
    const backWide = 180 + 2;
    let barWide = $derived(178 * left + 2);
</script>

<div
    class="absolute inset-x-0"
    style:top={u(mvmPositions.wave.y)}
    role="group"
    aria-label="Wave"
>
    <div
        class="absolute top-1 h-13 bg-black/78"
        style:left={cx(-90)}
        style:width={u(backWide)}
    ></div>
    <div
        class="absolute top-2 h-11 bg-[rgb(90_122_143)]"
        style:left={cx(-89)}
        style:width={u(barWide)}
    ></div>
    <div
        class="shadowed absolute inset-x-0 top-0 flex h-15 items-center justify-center text-white"
    >
        <Text {text} size={12} />
    </div>
</div>
{#if robots !== "none"}
    <div class="absolute inset-x-0" style:top={u(robotsTop(ui.isMinmode))}>
        <MvmRobots isWave={robots === "active"} />
    </div>
{/if}

<style>
    .shadowed {
        text-shadow: var(--spacing) var(--spacing) calc(var(--spacing) * 2)
            rgb(0 0 0 / 0.4);
    }
</style>
