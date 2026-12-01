<script lang="ts">
    import type { Tag } from "./settings.svelte";

    type Props = { tags?: Tag[] };
    let { tags = [] }: Props = $props();
</script>

<!--
    The current menu uses symbols, and explains them on its Home page. Words don't
    need explaining. Restart is solid because the player has to do something.
-->
{#each tags as tag (tag)}
    <span
        class="shrink-0 border px-3 text-u-8 font-medium whitespace-nowrap
            {tag === 'Restart'
            ? 'border-dev-text bg-dev-text text-dev-bg'
            : 'border-dev-control text-dev-muted'}">{tag}</span
    >
{/each}
