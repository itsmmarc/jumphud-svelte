<script lang="ts">
    import SettingRow from "./SettingRow.svelte";
    import type { Group } from "./settings.svelte";

    type Props = { groups: Group[] };
    let { groups }: Props = $props();
</script>

<!--
    Text sizes: 24 menu title, 18 section, 14 subheading, 11 setting. Settings
    are also lighter, softer in color and indented, so size isn't the only cue.
-->
<div class="pt-2 pb-4">
    {#each groups as group (group.id)}
        {#if group.title}
            <h3 class="px-6 pt-5 pb-2 text-u-14 font-bold">{group.title}</h3>
        {/if}
        {#each group.settings as setting (setting.id)}
            <SettingRow {setting} />
        {/each}
    {/each}
</div>
