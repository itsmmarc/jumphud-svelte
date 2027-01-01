<script lang="ts">
    import { u } from "../ingame/hud";
    import Text from "./Text.svelte";
    import { activeRobots, robots, supportRobots, type Robot } from "./mvm";

    // The wave's robots, from CWaveStatusPanel and enemycountpanel.res. TF2's code centers the row,
    // so a HUD can only move it up or down.
    // During a wave, only the spies, engineers and sentry busters that are out show. TF2 still
    // leaves room for the separator, so they're 3 left of the middle.
    type Props = { isWave?: boolean };
    let { isWave = false }: Props = $props();

    const icons = import.meta.glob<string>(
        "$lib/assets/scoreboard/robot-*.webp",
        { eager: true, import: "default" },
    );
    const icon = (name: string) =>
        Object.entries(icons).find(([path]) =>
            path.endsWith(`/robot-${name}.webp`),
        )?.[1];
</script>

{#snippet enemy(robot: Robot, isFlashing = false)}
    <div class="relative h-34 w-20 shrink-0">
        <div
            class="absolute top-0 left-1 size-18"
            style:background={robot.isCrit ? "rgb(0 207 236)" : undefined}
        ></div>
        <!-- TanLight, which is white in JumpHUD, and RedSolid for giants -->
        <div
            class="absolute top-1 left-2 size-16 {isFlashing
                ? 'flashing'
                : ''}"
            style:background={robot.isGiant ? "rgb(192 28 0)" : "white"}
        ></div>
        <img
            src={icon(robot.icon)}
            alt={robot.icon.replace("_", " ")}
            class="absolute top-2 left-3 size-14"
        />
        {#if robot.count}
            <div
                class="shadowed absolute inset-x-0 top-18 flex h-14 items-center justify-center"
            >
                <Text text={robot.count} size={14} />
            </div>
        {/if}
    </div>
{/snippet}

{#if isWave}
    <div
        class="flex justify-center gap-5 pr-6"
        role="group"
        aria-label="Active robots"
    >
        {#each activeRobots as robot (robot.icon)}
            {@render enemy(robot, true)}
        {/each}
    </div>
{:else}
    <div class="flex justify-center gap-5" role="group" aria-label="Robots">
        {#each robots as robot (robot.icon)}
            {@render enemy(robot)}
        {/each}
        <!-- SeparatorBar and SupportLabel -->
        <div class="h-30 w-1 shrink-0 bg-white"></div>
        <div class="relative flex gap-5">
            {#each supportRobots as robot (robot.icon)}
                {@render enemy(robot)}
            {/each}
            <div
                class="shadowed absolute left-0 uppercase"
                style:top={u(20)}
            >
                <Text text="Support" size={12} />
            </div>
        </div>
    </div>
{/if}

<style>
    /* SpyWarningFlash */
    .flashing {
        animation: flash 0.42s step-end infinite;
    }
    @keyframes flash {
        0% {
            background: rgb(192 28 0);
        }
        50% {
            background: white;
        }
    }
    @media (prefers-reduced-motion: reduce) {
        .flashing {
            animation: none;
            background: rgb(192 28 0) !important;
        }
    }

    .shadowed {
        color: white;
        text-shadow: var(--spacing) var(--spacing) calc(var(--spacing) * 2)
            rgb(0 0 0 / 0.4);
    }
</style>
