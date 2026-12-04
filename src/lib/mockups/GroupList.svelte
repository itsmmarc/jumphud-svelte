<script lang="ts">
    import SettingRow from "./SettingRow.svelte";
    import SpeedoColorRow from "./SpeedoColorRow.svelte";
    import Tags from "./Tags.svelte";
    import type { Group } from "./settings.svelte";

    type Props = { groups: Group[] };
    let { groups }: Props = $props();
</script>

<!--
    Text sizes: 24 menu title, 18 section, 14 subheading, 11 setting. Settings
    are also lighter, softer in color and indented, so size isn't the only cue.

    Headings and settings line up with the 72 x 72 background tiles in Dev Keys
    and Dev Pads. Each row is 24 tall, so a tile is 3 rows. See SettingRow.
-->
<div class="pb-4">
    {#each groups as group (group.id)}
        {#if group.title}
            <div class="flex h-24 items-center gap-6 px-6 pt-3">
                <h3 class="menu-heading text-u-14 font-bold">{group.title}</h3>
                <Tags tags={group.tags} />
            </div>
        {/if}
        {#each group.settings as setting (setting.id)}
            {#if setting.type === "speedoColor"}
                <SpeedoColorRow {setting} />
            {:else}
                <SettingRow {setting} />
            {/if}
        {/each}
    {/each}
</div>
