<script lang="ts">
    import { m0reColors } from "$lib/m0reColors";
    import CommandField from "./CommandField.svelte";
    import { rainbowSwatch } from "./rainbow.svelte";
    import { colorName } from "./settings.svelte";
    import SprayBadge from "./SprayBadge.svelte";

    // The binds to recommend, +jh_spraypaint and the menu that picks its color
    // (jh_spraypaintmenu, in slotMenus.svelte.ts), under the Spraypaint
    // section's settings. Then every +jh_spraypaint_<color> bind, with jh_spraylist.cfg's instructions. Each one is a command to
    // copy. Rainbow comes first, like jh_spraylist.cfg.
    const recommended = [
        ["Spray:", "bind t +jh_spraypaint"],
        ["Pick color:", "bind c jh_spraypaintmenu"],
    ];
    const colors = ["rainbow", ...m0reColors];
</script>

<!-- Indented like the settings. 2 columns, since the longest bind is 22
     letters: each field has about 126 units. -->
<div class="flex flex-col gap-4 pt-2 pr-6 pl-14">
    <p class="text-u-10 leading-[1.25] text-dev-muted">
        Bind a key to spray and a key to pick the color in-game.
    </p>
    {#each recommended as [label, command] (command)}
        <div class="flex gap-2 text-u-10 leading-[1.25] text-dev-muted">
            <span class="w-70">{label}</span>
            <CommandField {command} />
        </div>
    {/each}
    <p class="text-u-10 leading-[1.25] text-dev-muted">
        The menu needs your slot keys bound to jh_slot1 to jh_slot10.
    </p>
    <p class="pt-6 text-u-10 leading-[1.25] text-dev-muted">
        Or bind a key to a single color.
    </p>
    <div class="flex gap-2 text-u-10 leading-[1.25] text-dev-muted">
        <span class="w-70">For example: </span>
        <CommandField command="bind t +jh_spraypaint_blue" />
    </div>

    <div class="grid grid-cols-2 gap-2">
        {#each colors as color (color)}
            <div class="flex items-center gap-3">
                <span
                    class="block size-12 shrink-0 border border-dev-line {color}"
                    style:background={color === "rainbow"
                        ? rainbowSwatch
                        : undefined}
                    aria-hidden="true"
                ></span>
                <CommandField command="+jh_spraypaint_{colorName(color)}" />
            </div>
        {/each}
    </div>
    <p class="text-u-10 leading-[1.25] text-dev-muted">
        You can also bind fullbright and wallhack sprays as follows.
    </p>
    <div class="flex gap-2 text-u-10 leading-[1.25] text-dev-muted">
        <SprayBadge kind="fullbright" compact />
        <CommandField command="+jh_spraypaint_blueFB" />
        <SprayBadge kind="wallhack" compact />
        <CommandField command="+jh_spraypaint_blueWH" />
    </div>
</div>
