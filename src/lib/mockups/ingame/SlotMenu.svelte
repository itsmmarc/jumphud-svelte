<script lang="ts">
    import { linear } from "svelte/easing";
    import { fade } from "svelte/transition";
    import type { M0reColor } from "$lib/m0reColors";
    import { getPreviewImage } from "../previewImages";
    import type { SlotMenu, SlotMenuRow } from "./slotMenus.svelte";

    // An in-game menu for Jump mode, such as Saveloc. It has no buttons, because
    // there's no cursor in-game: the player's slot keys (jh_slot1 to 10) run
    // its options while it's open. In TF2:
    // - testhudanim shows it, so it needs sv_cheats 1.
    //   Nothing here needs a HUD reload.
    // - animations can't change a label's text, so each slot number is 11
    //   labels in the same place, with only the selected one visible. On and
    //   Off are 2 labels in the same way.
    // - it fades in and out over 0.1 seconds. Switching menus crossfades them.
    // - a picked option lights up like SourceMod's. HudMenu draws its text up to 7
    //   more times on top, which makes ItemColor solid and the edges bolder.
    //   Here, 4 copies fade out, faster than MenuPulse does. It shows that the
    //   key was pressed, not that the server did anything.
    type Props = {
        menu: SlotMenu;
        /** The mono font, from fonts.ts, which server menus use too */
        font: string;
        onclose: () => void;
    };
    let { menu, font, onclose }: Props = $props();

    let pageIndex = $state(0);
    let pages = $derived([menu.groups, ...(menu.morePages ?? [])]);

    /** Each group's rows with their keys, which count up from 1 */
    let groups = $derived.by(() => {
        let key = 0;
        return [...pages[pageIndex], ...(menu.fixed ?? [])].map((group) =>
            group.map((row) => ({ ...row, key: ++key })),
        );
    });

    /** The last row pressed. The count restarts the pulse on every press. */
    let pressed = $state({ key: -1, count: 0 });

    /** Runs a slot key, 0-9. Keys without a row do nothing while it is open. */
    export function press(key: number) {
        if (key === 0) {
            onclose();
            return;
        }
        if (pages.length > 1 && key >= 8) {
            const next = pageIndex + (key === 9 ? 1 : -1);
            if (!pages[next]) return;
            pageIndex = next;
            // The new page shows it worked, so nothing lights up
            pressed.key = -1;
            return;
        }
        const row = groups.flat().find((r) => r.key === key);
        if (!row) return;
        if (row.closes) {
            onclose();
            return;
        }
        row.run?.();
        pressed = { key, count: pressed.count + 1 };
    }
</script>

<!-- Styled like SourceMod's menus: the mono font without a shadow, a white
     heading, and options in the HUD's ItemColor (colors_scheme.res), which
     TF2's HudMenu uses. Close is white, like their exit option. 5 from the left
     edge and centered, on the Tempus panels' background. -->
<div
    class="absolute top-1/2 left-5 -translate-y-1/2 rounded-lg bg-black/40 py-7 text-u-8"
    style:width="calc(var(--spacing) * {menu.width})"
    role="region"
    aria-label="{menu.title} menu"
    transition:fade|global={{ duration: 100, easing: linear }}
>
    <div class="flex h-10 items-center px-8">
        <div style:font>{menu.title}</div>
        {#if menu.titleColor}
            {@render strip(menu.titleColor())}
        {/if}
    </div>
    {#if menu.moves}
        <div class="mt-7">
            {#each menu.moves as row (row.text)}
                {@render option(row)}
            {/each}
        </div>
    {/if}
    {#each groups as group, i (i)}
        <div class="mt-7">
            {#each group as row (row.key)}
                {@render option(row)}
            {/each}
        </div>
    {/each}
    <div class="mt-7">
        {#if pages.length > 1}
            <!-- White when there's no page that way, like SourceMod's -->
            {@render option({ key: 8, text: "[<]" }, pageIndex === 0)}
            {@render option(
                { key: 9, text: "[>]" },
                pageIndex === pages.length - 1,
            )}
        {/if}
        {@render option({ key: 0, text: "[X]" }, true)}
    </div>
</div>

{#snippet strip(color: M0reColor)}
    <!-- Black gets a grey edge, or it wouldn't show on the background -->
    <div
        class="ml-auto h-8 w-24 {color}
            {color === 'bg-m0re-black' ? 'border-[length:var(--spacing)] border-m0re-grey' : ''}"
    ></div>
{/snippet}

{#snippet option(row: SlotMenuRow & { key?: number }, isWhite = false)}
    <!-- Rows without a key are for the movement keys, and name them -->
    {@const label =
        row.key === undefined ? row.text : `${row.key}. ${row.text}`}
    <div class="relative flex h-10 items-center px-8 whitespace-nowrap">
        <div class="relative {isWhite ? '' : 'item'}">
            <div style:font>{label}</div>
            {#if pressed.key === row.key}
                {#key pressed.count}
                    <div class="pulse" aria-hidden="true">
                        {#each { length: 4 }, i (i)}
                            <div class="absolute inset-0" style:font>
                                {label}
                            </div>
                        {/each}
                    </div>
                {/key}
            {/if}
        </div>
        {#if row.value}
            <!-- Text values line up on the left, since the cvar ones can only be
                 left-aligned in TF2 (CvarToggleCheckButton) -->
            <div
                class="ml-auto"
                style:width={typeof row.value() === "string"
                    ? `calc(var(--spacing) * ${menu.valueWidth ?? 17})`
                    : undefined}
                data-value={row.key}
            >
                <div style:font aria-live="polite">{row.value()}</div>
            </div>
        {:else if row.color}
            {@render strip(row.color)}
        {:else if row.spray}
            <!-- A strip from the middle of the spray's texture. In TF2, an
                 ImagePanel with the settings menu's copy of the texture,
                 cropped by $basetexturetransform. FB and WH look the same. -->
            <img
                src={getPreviewImage("spray", row.spray)}
                alt=""
                class="ml-auto h-8 w-24 object-cover"
            />
        {/if}
    </div>
{/snippet}

<style>
    /* ItemColor, "255 167 42 200" */
    .item {
        color: rgb(255 167 42 / calc(200 / 255));
    }

    .pulse {
        animation: pulse 0.3s linear forwards;
    }

    @keyframes pulse {
        to {
            opacity: 0;
        }
    }
</style>
