<script lang="ts">
    import type { ComponentProps } from "svelte";
    import HudScene from "./HudScene.svelte";
    import SprayThumb from "./SprayThumb.svelte";
    import { previewBackground } from "./backgrounds";
    import { getPreviewImage } from "./previewImages";
    import { animateColors } from "./rainbow.svelte";
    import { cssColor, tempusSprayNames, values } from "./settings.svelte";

    // In TF2, these would be prepared images or materials. They're 4:3, so they
    // show the HUD on the narrower screens.
    type Props = {
        pageId: string;
        /** Leave out to show the page's overview. */
        sectionId?: string;
    };
    let { pageId, sectionId }: Props = $props();

    type View = Omit<ComponentProps<typeof HudScene>, "sectionId">;

    // Sections with small details zoom in on them
    const overview: View = { cls: "soldier" };
    const views: Record<string, View> = {
        fonts: { cls: "soldier", zoom: 1.6, centerY: 330 },
        ammo: { cls: "demoman", zoom: 2, centerY: 320 },
        jump: { cls: "demoman" },
        soldier: { cls: "soldier", zoom: 2, centerY: 300 },
        demoman: { cls: "demoman", zoom: 2, centerY: 300 },
        bars: { cls: "demoman", zoom: 2, centerY: 270 },
        xhair: { cls: "soldier", zoom: 5 },
        hit: { cls: "soldier", zoom: 5 },
        tfXhair: { cls: "soldier", zoom: 5 },
    };

    const textures = ["luxels", "triggers", "tools"];

    // Pages shown on the world background instead of the HUD
    const worldPages = ["world", "sprays"];
    const tempusSprayIds = ["tempusSpray1", "tempusSpray2", "tempusSpray3"];
    // Rough stroke widths for Spraypaint's sizes
    const strokeColors = ["bg-m0re-red", "bg-m0re-green", "bg-m0re-blue"];
    const strokeSizes: Record<string, string> = {
        Small: "h-4",
        Medium: "h-8",
        Large: "h-12",
    };

    // Like the speedos' Rainbow, but each projectile changes separately
    $effect(() =>
        animateColors(
            ["rocketColor", "stickyColor", "stickyTrailColor"],
            (id) => sectionId === "projectiles" && values[id] === "Rainbow",
        ),
    );

    // Mirror World is a shader that flips the whole screen, viewmodels
    // included, so with Flip Viewmodels too they end up on the right again
    let isMirrored = $derived(values.shader === "Mirror World");
    let isViewmodelLeft = $derived(values.flipViewmodels !== isMirrored);

    // Mirror World's own tile image is already flipped, so this flips the
    // unshaded one instead, like every other world preview
    let worldImage = $derived(
        sectionId === "shaders"
            ? getPreviewImage("shader", isMirrored ? "None" : values.shader)
            : previewBackground,
    );

    const isEmpty = (...slots: string[]) =>
        slots.every((slot) => values[slot] === "None");
    // Explains why the preview is empty
    let emptyNote = $derived.by(() => {
        switch (sectionId) {
            case "soldier":
                return isEmpty("soldier1", "soldier2", "soldier3", "soldier4")
                    ? "No Soldier speedos selected"
                    : undefined;
            case "demoman":
                return isEmpty("demoman1", "demoman2", "demoman3")
                    ? "No Demoman speedos selected"
                    : undefined;
            case "bars":
                return !values.barHorizontal && !values.barVertical
                    ? "Both speedo bars are off"
                    : undefined;
            case "xhair":
                return values.xhairVisible
                    ? undefined
                    : "The HUD crosshair is off";
            case "hit":
                return values.hitEffect === "None"
                    ? "Hit effects are off"
                    : undefined;
            case "tfXhair": // the menu can't read cvars
                return "TF2's crosshair can't be previewed here";
        }
    });
</script>

{#if !worldPages.includes(pageId)}
    <div class="relative">
        <HudScene {...views[sectionId ?? ""] ?? overview} {sectionId} />
        {#if emptyNote}
            <div class="absolute inset-x-0 bottom-4 flex justify-center">
                {@render Note(emptyNote)}
            </div>
        {/if}
        {#if sectionId === "general"}
            <!-- just below Team Status -->
            <div
                class="absolute inset-x-0 top-13 flex justify-center text-u-8 text-dev-text"
            >
                <span class="bg-dev-bg px-4 py-2"
                    >Team Status only shows in casual by default</span
                >
            </div>
        {/if}
    </div>
{:else}
    <div
        class="relative grid aspect-4/3 w-full place-items-center overflow-hidden bg-dev-surface"
    >
        <img
            src={worldImage}
            alt=""
            class="absolute inset-0 size-full object-cover
                {isMirrored ? '-scale-x-100' : ''}"
        />

        {#if sectionId === "textures"}
            <div class="absolute inset-0 grid grid-rows-3">
                {#each textures as id (id)}
                    <img
                        src={getPreviewImage(id, values[id])}
                        alt=""
                        class="size-full min-h-0 object-cover"
                    />
                {/each}
            </div>
        {:else if sectionId === "viewmodels" && values.showViewmodels}
            <!-- Transparent is the opaque image at half opacity. Flipped, it's
                 mirrored across the middle of the screen. -->
            <img
                src={getPreviewImage("viewmodels", "Opaque")}
                alt=""
                class="absolute bottom-0 h-3/5
                    {isViewmodelLeft ? 'left-0 -scale-x-100' : 'right-0'}
                    {values.viewmodels === 'Transparent' ? 'opacity-50' : ''}"
            />
        {/if}

        <div class="relative flex w-full flex-col items-center p-8 text-white">
            {#if sectionId === "projectiles"}
                {@render Projectiles()}
            {:else if sectionId === "visibility"}
                {@render Note("Needs in-game screenshots")}
            {:else if pageId === "sprays"}
                {@render Sprays()}
            {/if}
        </div>
    </div>
{/if}

{#snippet Note(text: string)}
    <span class="bg-dev-bg px-6 py-4 text-u-10 text-dev-text">{text}</span>
{/snippet}

<!-- The overview shows the first two sections. Spraypaint is a few strokes at its size,
     in some of the binds' colors, and the Tempus sprays are side by side, like
     on a wall. -->
{#snippet Sprays()}
    <div class="flex w-full flex-col items-center gap-16">
        {#if !sectionId || sectionId === "spraypaint"}
            <div class="flex w-4/5 flex-col gap-6">
                {#each strokeColors as color (color)}
                    <span
                        class="rounded-full {color} {strokeSizes[
                            String(values.spraySize)
                        ]}"
                    ></span>
                {/each}
            </div>
        {/if}
        {#if !sectionId || sectionId === "tempusSprays"}
            <div class="flex gap-8">
                {#each tempusSprayIds as id (id)}
                    <SprayThumb {id} option={values[id]} class="size-60" />
                {/each}
            </div>
        {:else if sectionId === "sprayBinds"}
            <!-- Every spray the binds can place -->
            <div class="grid grid-cols-4 gap-4">
                {#each tempusSprayNames as name (name)}
                    <SprayThumb id="" option={name} class="size-36" />
                {/each}
            </div>
        {/if}
    </div>
{/snippet}

{#snippet Projectiles()}
    <div class="flex w-full flex-col gap-12 bg-black/60 p-8 text-u-9">
        <div class="flex items-center">
            <span class="w-44">Rocket</span>
            <span class="h-3 grow {values.rocketTrails ? 'bg-white/60' : ''}"
            ></span>
            <span class="h-10 w-28" style:background={cssColor("rocketColor")}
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
