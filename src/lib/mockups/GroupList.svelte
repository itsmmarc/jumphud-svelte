<script lang="ts">
    import SettingRow from "./SettingRow.svelte";
    import type { Group } from "./settings.svelte";

    type Props = { groups: Group[] };
    let { groups }: Props = $props();
</script>

{#each groups as group (group.id)}
    <div class="pb-4">
        {#if group.title}
            <h3 class="px-6 pt-3 pb-1 text-u-9 font-bold text-dev-muted">
                {group.title}
            </h3>
        {/if}
        {#each group.settings as setting (setting.id)}
            <SettingRow {setting} />
        {/each}
    </div>
{/each}
