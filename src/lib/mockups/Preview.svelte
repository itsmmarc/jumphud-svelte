<script lang="ts">
    import background from "$lib/assets/backgrounds/inimica.png";
    import HudScene from "./HudScene.svelte";
    import SpeedoBars from "./SpeedoBars.svelte";
    import SpeedoStack from "./SpeedoStack.svelte";
    import { cssColor, values } from "./settings.svelte";

    // In TF2, these would be prepared images or materials. They're 4:3, so they
    // show the HUD on the narrower screens.
    type Props = {
        pageId: string;
        /** Leave out to show the page's overview. */
        sectionId?: string;
    };
    let { pageId, sectionId }: Props = $props();

    let hasBars = $derived(values.barHorizontal || values.barVertical);
</script>

{#if (pageId === "hud" && sectionId !== "fonts") || (pageId === "speedos" && !sectionId)}
    <HudScene />
{:else}
    <div
        class="relative grid aspect-4/3 w-full place-items-center overflow-hidden bg-dev-surface"
    >
        {#if pageId === "world" || pageId === "speedos"}
            <img
                src={background}
                alt=""
                class="absolute inset-0 size-full object-cover
                    {pageId === 'world' && values.mirrorWorld
                    ? '-scale-x-100'
                    : ''}"
            />
        {/if}

        <div class="relative flex w-full flex-col items-center p-8 text-white">
            {#if sectionId === "global"}
                <div class="text-u-22"><SpeedoStack cls="demoman" /></div>
                {@render Colors([
                    ["speedoMain", "Main"],
                    ["speedoClose", "Close"],
                    ["speedoGood", "Good"],
                ])}
            {:else if sectionId === "soldier"}
                <div class="text-u-18"><SpeedoStack cls="soldier" /></div>
                {@render Colors([
                    ["heightoMain", "Main"],
                    ["heightoDouble", "Double"],
                    ["heightoTriple", "Triple"],
                    ["heightoMax", "Max"],
                ])}
            {:else if sectionId === "demoman"}
                <div class="text-u-26"><SpeedoStack cls="demoman" /></div>
            {:else if sectionId === "bars" && hasBars}
                <div class="w-full text-u-20"><SpeedoBars /></div>
                {@render Colors([
                    ["barMain", "Main"],
                    ["barClose", "Close"],
                    ["barGood", "Good"],
                ])}
            {:else if sectionId === "bars"}
                {@render Note("Both speedo bars are off")}
            {:else if sectionId === "projectiles"}
                {@render Projectiles()}
            {:else if sectionId === "shaders"}
                {#if values.shader !== "None"}
                    {@render Note("Needs a screenshot of this shader")}
                {/if}
            {:else if sectionId === "fonts"}
                {@render Note("Needs an image of each font")}
            {:else if pageId === "world" && sectionId}
                {@render Note("Needs in-game screenshots")}
            {:else if pageId === "crosshair"}
                {@render Note("No preview yet")}
            {/if}
        </div>
    </div>
{/if}

{#snippet Note(text: string)}
    <span class="bg-dev-bg px-6 py-4 text-u-10 text-dev-text">{text}</span>
{/snippet}

{#snippet Colors(colors: [id: string, label: string][])}
    <div class="mt-6 flex bg-dev-bg text-u-9 text-dev-text">
        {#each colors as [id, label] (id)}
            <span class="flex items-center gap-3 px-4 py-3">
                <span
                    class="size-8 border border-dev-text"
                    style:background={cssColor(id)}
                ></span>
                {label}
            </span>
        {/each}
    </div>
{/snippet}

{#snippet Projectiles()}
    <div class="flex w-full flex-col gap-12 bg-black/60 p-8 text-u-9">
        <div class="flex items-center">
            <span class="w-44">Rocket</span>
            <span class="h-3 grow {values.rocketTrails ? 'bg-white/60' : ''}"
            ></span>
            <span
                class="h-10 w-28"
                style:background={cssColor("rocketColor")}
            ></span>
        </div>
        <div class="flex items-center">
            <span class="w-44">Sticky</span>
            <span
                class="h-3 grow"
                style:background={cssColor("stickyTrailColor")}
            ></span>
            <span
                class="size-16 rounded-full"
                style:background={cssColor("stickyColor")}
            ></span>
        </div>
    </div>
{/snippet}
