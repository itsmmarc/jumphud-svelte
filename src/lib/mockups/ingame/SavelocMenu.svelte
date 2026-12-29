<script lang="ts" module>
    import { saveSlots, saves } from "./tools.svelte";

    /** 0-10, and past either end it goes to the other one */
    function step(kind: "save" | "tele", by: 1 | -1) {
        saves[kind] = (saves[kind] + by + saveSlots.length) % saveSlots.length;
    }

    type Row = {
        /** The number key that runs it */
        key: number;
        text: string;
        /** Shows this selected slot at the end of the row */
        slot?: "save" | "tele";
        /** Saving and teleporting change nothing in the menu */
        run?: () => void;
    };

    const groups: Row[][] = [
        [
            { key: 1, text: "Save to", slot: "save" },
            { key: 2, text: "Next save", run: () => step("save", 1) },
            { key: 3, text: "Previous save", run: () => step("save", -1) },
        ],
        [
            { key: 4, text: "Teleport to", slot: "tele" },
            { key: 5, text: "Next tele", run: () => step("tele", 1) },
            { key: 6, text: "Previous tele", run: () => step("tele", -1) },
        ],
    ];
    const rows = groups.flat();
</script>

<script lang="ts">
    // The in-game saveloc menu, for Jump mode. It has no buttons, because
    // there's no cursor in-game: the player's slot keys (jh_slot1 to 10) run
    // its options while it's open. In TF2:
    // - testhudanim shows it, so it needs sv_cheats 1, like the input display.
    //   Nothing here needs a HUD reload.
    // - animations can't change a label's text, so each slot number is 11
    //   labels in the same place, with only the selected one visible.
    // - a picked option lights up like SourceMod's. HudMenu draws its text up to 7
    //   more times on top, which makes ItemColor solid and the edges bolder.
    //   Here, 4 copies fade out, faster than MenuPulse does. It shows that the
    //   key was pressed, not that the server saved.
    type Props = {
        /** The mono font, from fonts.ts, which server menus use too */
        font: string;
        onclose: () => void;
    };
    let { font, onclose }: Props = $props();

    /** The last row pressed. The count restarts the pulse on every press. */
    let pressed = $state({ key: 0, count: 0 });

    /** Runs a slot key, 0-9. 7, 8 and 9 do nothing while the menu is open. */
    export function press(key: number) {
        if (key === 0) {
            onclose();
            return;
        }
        const row = rows.find((r) => r.key === key);
        if (!row) return;
        row.run?.();
        pressed = { key, count: pressed.count + 1 };
    }
</script>

<!-- Styled like SourceMod's menus: the mono font without a shadow, a white
     heading, and options in the HUD's ItemColor (colors_scheme.res), which
     TF2's HudMenu uses. Close is white, like their exit option. 5 from the left
     edge and centered, on the Tempus panels' background. 110 wide fits
     "4. Teleport to 10" in every mono font. -->
<div
    class="absolute top-1/2 left-5 w-110 -translate-y-1/2 rounded-lg bg-black/40 py-7 text-u-8"
    role="region"
    aria-label="Saveloc menu"
>
    <div class="flex h-10 items-center px-8">
        <div style:font>Saveloc</div>
    </div>
    {#each groups as group, i (i)}
        <div class="mt-7">
            {#each group as row (row.key)}
                {@render option(row)}
            {/each}
        </div>
    {/each}
    <div class="mt-7">
        {@render option({ key: 0, text: "Close" })}
    </div>
</div>

{#snippet option(row: Row)}
    <div
        class="relative flex h-10 items-center px-8 whitespace-nowrap"
    >
        <div class="relative {row.key ? 'item' : ''}">
            <div style:font>{row.key}. {row.text}</div>
            {#if pressed.key === row.key}
                {#key pressed.count}
                    <div class="pulse" aria-hidden="true">
                        {#each { length: 4 }, i (i)}
                            <div class="absolute inset-0" style:font>
                                {row.key}. {row.text}
                            </div>
                        {/each}
                    </div>
                {/key}
            {/if}
        </div>
        {#if row.slot}
            <div class="ml-auto" data-slot={row.slot}>
                <div style:font aria-live="polite">{saves[row.slot]}</div>
            </div>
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
