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
        <button
            class="px-10 {tabs ? 'text-u-12' : 'h-30 text-left text-u-13'}
                {page.id === current
                ? 'bg-dev-accent font-bold text-dev-bg'
                : 'font-medium hover:bg-dev-line'}"
            aria-current={page.id === current ? "page" : undefined}
            onclick={() => onselect(page.id)}>{page.title}</button
        >
    {/each}
</nav>
