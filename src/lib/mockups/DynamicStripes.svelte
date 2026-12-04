<script lang="ts">
    import { cssColor } from "./settings.svelte";

    // Shows a speedo's dynamic colors side by side. In TF2, it's one small
    // panel per color, each with its color's bgcolor_override.
    type Props = { ids: string[] };
    let { ids }: Props = $props();
</script>

<span class="flex size-full" aria-hidden="true">
    {#each ids as id (id)}
        <span class="grow" style:background={cssColor(id)}></span>
    {/each}
</span>
