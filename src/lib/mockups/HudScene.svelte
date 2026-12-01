<script lang="ts">
    import background from "$lib/assets/backgrounds/inimica.png";
    import SpeedoBars from "./SpeedoBars.svelte";
    import SpeedoStack from "./SpeedoStack.svelte";
    import { cssColor, values } from "./settings.svelte";

    // A mock Demoman HUD at 4:3, so the scene is 100cqw x 75cqw. Positions are
    // approximate and don't come from hudlayout.res.
    const inputWidth: Record<string, number> = {
        Small: 8,
        Medium: 10,
        Large: 12,
    };
    const tempusTop: Record<string, number> = {
        Top: 12,
        Middle: 32,
        Bottom: 52,
    };

    // "Middle Right" -> ["Middle", "Right"]
    let tempus = $derived(String(values.tempusPosition).split(" "));
</script>

<div
    class="scene relative aspect-4/3 w-full overflow-hidden bg-cover bg-center text-white"
    style:background-image="url({background})"
>
    <div class="content">
        <div
            class="part left-[2cqw] w-[30cqw]
                {values.chatPosition === 'Top'
                ? 'top-[2cqw]'
                : 'bottom-[2cqw]'}"
        >
            <div>Player: nice jump</div>
            <div>Player 2: thanks!</div>
        </div>

        <div
            class="part top-[2cqw] left-1/2 flex -translate-x-1/2 gap-[0.6cqw]"
        >
            {#each [1, 2, 3, 4] as n (n)}
                <div
                    class="bg-m0re-navy
                        {values.teamStyle === 'Large'
                        ? 'h-[5cqw] w-[6cqw]'
                        : 'h-[3cqw] w-[3.5cqw]'}"
                ></div>
            {/each}
        </div>

        <div
            class="part flex h-[10cqw] w-[22cqw] flex-col justify-center px-[1cqw]
                {tempus[1] === 'Left' ? 'left-[2cqw]' : 'right-[2cqw]'}
                {values.tempusBackground ? 'bg-black/75' : ''}"
            style:top="{tempusTop[tempus[0]]}cqw"
        >
            <div>Tempus</div>
            <div class="tabular-nums">00:42.18</div>
        </div>

        <div
            class="part top-1/2 left-[41cqw] h-[6cqw] w-[1.2cqw] -translate-y-1/2"
            style:background={cssColor("damageColor")}
        ></div>

        <div
            class="part top-1/2 left-1/2 -translate-1/2 text-[5cqw] leading-none"
        >
            +
        </div>

        <div
            class="part top-[42cqw] left-1/2 -translate-x-1/2 text-[3.2cqw]"
        >
            <SpeedoStack cls="demoman" />
        </div>

        <div class="part top-[44cqw] left-[25cqw] w-[16cqw] text-[2.4cqw]">
            <SpeedoBars />
        </div>

        <div
            class="part top-[44cqw] left-[59cqw] flex w-[16cqw] flex-col gap-[0.8cqw]"
        >
            <div class="relative h-[2.2cqw] bg-black/75">
                <div
                    class="h-full w-3/5"
                    style:background={values.pipeStyle === "Charge Meter"
                        ? cssColor("pipeColor")
                        : "white"}
                ></div>
                {#if values.chargeMarkers}
                    {#each [25, 50, 75] as mark (mark)}
                        <div
                            class="absolute inset-y-0 w-[3px] border-x border-black bg-white"
                            style:left="{mark}%"
                        ></div>
                    {/each}
                {/if}
            </div>
            {#if values.pipeStyle === "Separate Bar"}
                <div class="h-[2.2cqw] bg-black/75">
                    <div
                        class="h-full w-2/5"
                        style:background={cssColor("pipeColor")}
                    ></div>
                </div>
            {/if}
        </div>

        <div
            class="part bottom-[2cqw] left-1/2 grid -translate-x-1/2 grid-cols-3 gap-[0.3cqw] text-[2cqw] leading-none"
            style:width="{inputWidth[String(values.inputSize)]}cqw"
            style:color={cssColor("inputColor")}
        >
            {#each ["", "W", "", "A", "S", "D"] as key, i (i)}
                <div
                    class="grid aspect-4/3 place-items-center
                        {key ? 'border border-current bg-black/60' : ''}"
                >
                    {key}
                </div>
            {/each}
        </div>

        <div
            class="part right-[2cqw] bottom-[2cqw] flex items-baseline gap-[1cqw] tabular-nums"
        >
            {#if values.stickyCount}
                <span>3 stickies</span>
            {/if}
            {#if values.ammoStyle !== "Disabled"}
                <span class="text-[6cqw] leading-none font-bold">8</span>
            {/if}
            {#if values.ammoStyle === "Clip & Reserve"}
                <span>24</span>
            {/if}
        </div>
    </div>
</div>

<style>
    .scene {
        container-type: inline-size;
    }

    .content {
        position: absolute;
        inset: 0;
        font-size: 3cqw;
        line-height: 1.25;
    }

    .part {
        position: absolute;
    }
</style>
