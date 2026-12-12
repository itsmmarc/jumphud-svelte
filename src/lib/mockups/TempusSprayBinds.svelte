<script lang="ts">
    import CommandField from "./CommandField.svelte";
    import SprayThumb from "./SprayThumb.svelte";
    import { sprayFamilies, tempusSprayNames } from "./settings.svelte";

    // An sm_spray bind for each spray in jh_spraylist.cfg, like SprayBinds.
    // A texture's thumbnail (the Weapon Sprays swatch's 44) and name, then
    // its bind, with its FB, WH and Lg binds under it: they share its image.
    // A 44 thumbnail and the longest bind (sm_spray WallhackLarge) don't fit
    // side by side in 2 columns, so the binds are under the thumbnail and
    // name.
    const families = sprayFamilies(tempusSprayNames);
</script>

<div class="flex flex-col gap-4 pt-2 pr-6 pl-14">
    <p class="text-u-10 leading-[1.25] text-dev-muted">
        You can use the following commands to spray surfaces on Tempus servers.
    </p>
    <div class="grid grid-cols-2 gap-x-2 gap-y-6">
        {#each families as { name, versions } (name)}
            <div class="flex min-w-0 flex-col gap-2">
                <div class="flex items-center gap-4">
                    <SprayThumb
                        id=""
                        option={name}
                        class="size-44 shrink-0 border border-dev-line"
                    />
                    <span class="min-w-0 text-u-10 text-dev-text wrap-anywhere">
                        {name}
                    </span>
                </div>
                <CommandField command="sm_spray {name}" />
                {#each versions as version (version)}
                    <CommandField command="sm_spray {version}" />
                {/each}
            </div>
        {/each}
    </div>
</div>
