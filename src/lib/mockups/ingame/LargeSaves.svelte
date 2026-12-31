<script lang="ts">
    import ToolTile from "./ToolTile.svelte";
    import { locationTools, saveSlots, saves, type Tool } from "./tools.svelte";

    // The large saveloc bar (HUD Settings > Jump > Hotbar > Use Large Saveloc
    // Hotbar), which replaces the hotbar's Saves group: a row of save slots
    // and Save, then a row of teleport slots and Teleport. It's
    // mainmenu_largesaves.res, made by the HUD's tools/build_large_saves.py:
    // 337 x 81, centered, 20 from the top, with tiles 27 apart. Its slots
    // light up like the hotbar's toggles.
    const rows = [
        { kind: "save", name: "Save", action: locationTools[0] },
        { kind: "tele", name: "Teleport", action: locationTools[1] },
    ] as const;

    /** A tile with the slot's number, in Button_Letter_17 */
    const slotTool = (name: string, slot: number): Tool => ({
        id: `${name}${slot}`,
        label: String(slot),
        font: "Menu_Medium",
        tip: `Select ${name} ${slot}`,
        name: `${name} ${slot}`,
        kind: "log",
        command: `jh_${name === "Save" ? "save" : "tele"}_${slot}`,
    });
</script>

<div
    class="hotbar menu-frame absolute top-20 left-1/2 flex h-81 -translate-x-1/2 flex-col gap-3 border border-dev-line bg-dev-bg p-[calc(var(--spacing)*6-1px)] text-dev-text"
>
    <h2 class="menu-heading h-11 text-u-9 font-medium text-dev-muted">
        Save Locations
    </h2>
    <div
        class="menu-segments grid gap-1 bg-dev-control p-1"
        style:grid-template-columns="repeat(12, calc(var(--spacing) * 26))"
        style:grid-auto-rows="calc(var(--spacing) * 26)"
    >
        {#each rows as { kind, name, action } (kind)}
            {#each saveSlots as slot (slot)}
                {@const tool = slotTool(name, slot)}
                <ToolTile
                    {tool}
                    size={22}
                    letterSize={13.1}
                    saved={{
                        isOn: saves[kind] === slot,
                        name: tool.tip,
                        tip: tool.tip,
                        onpress: () => (saves[kind] = slot),
                    }}
                />
            {/each}
            <ToolTile tool={action} size={22} />
        {/each}
    </div>
</div>
