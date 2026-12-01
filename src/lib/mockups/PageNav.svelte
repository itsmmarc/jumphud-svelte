<script lang="ts">
    import { pages } from "./settings.svelte";

    type Props = {
        current: string;
        onselect: (id: string) => void;
        /** Shows the pages as tabs in a row, for MenuHeader. */
        tabs?: boolean;
    };
    let { current, onselect, tabs = false }: Props = $props();
</script>

<nav
    class="flex {tabs ? 'ml-8' : 'flex-col bg-dev-surface'}"
    aria-label="Settings pages"
>
    {#each pages as page (page.id)}
        {@const isCurrent = page.id === current}
        <button
            class="grid items-center px-10 text-u-13
                {tabs ? 'justify-items-center' : 'h-30 justify-items-start'}
                {isCurrent
                ? 'bg-dev-accent font-bold text-dev-bg'
                : 'font-medium hover:bg-dev-line'}"
            aria-current={isCurrent ? "page" : undefined}
            onclick={() => onselect(page.id)}
        >
            <span class="col-start-1 row-start-1">{page.title}</span>
            <!-- The weight that isn't showing. Either one can be wider, so this
                 leaves room for both and the tabs don't move. TF2 doesn't need
                 it, because its tabs have set widths. -->
            <span
                class="invisible col-start-1 row-start-1
                    {isCurrent ? 'font-medium' : 'font-bold'}"
                aria-hidden="true">{page.title}</span
            >
        </button>
    {/each}
</nav>
