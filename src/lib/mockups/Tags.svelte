<script lang="ts">
    import RestartIcon from "./RestartIcon.svelte";
    import type { Tag } from "./settings.svelte";

    type Props = { tags?: Tag[] };
    let { tags = [] }: Props = $props();
</script>

<!--
    Words don't need explaining. Restart is the exception: a solid 12x12 square
    with a restart arrow, solid because the player has to do something, and
    explained by the "Restart game to apply all changes" notice above Apply Changes.
-->
{#each tags as tag (tag)}
    {#if tag === "Restart"}
        <span
            class="relative size-12 shrink-0 border border-dev-text bg-dev-text text-dev-bg"
            title="Restart"
        >
            <span class="sr-only">Restart</span>
            <RestartIcon class="absolute -inset-px" />
        </span>
    {:else}
        <span
            class="shrink-0 border border-dev-control px-3 text-u-8 font-medium whitespace-nowrap text-dev-muted"
            >{tag}</span
        >
    {/if}
{/each}
