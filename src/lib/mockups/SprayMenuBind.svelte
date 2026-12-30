<script lang="ts">
    import CommandField from "./CommandField.svelte";

    // jh_spraymenu's bind (cfg/jh/binds/slotmenus.cfg), above the sm_spray
    // binds (TempusSprayBinds). Laid out like SprayBinds' instructions.
</script>

<div class="flex flex-col gap-4 pt-2 pr-6 pb-4 pl-14">
    <p class="text-u-10 leading-[1.25] text-dev-muted">
        Opens a menu with all the sprays you need, instead of having to bind
        individual keys for each.
    </p>
    <div class="flex gap-2 text-u-10 leading-[1.25] text-dev-muted">
        <CommandField command="bind g jh_spraymenu" />
    </div>
    <p class="text-u-10 leading-[1.25] text-dev-muted">
        Needs your slot keys bound to jh_slot1 to jh_slot10.
    </p>
</div>
