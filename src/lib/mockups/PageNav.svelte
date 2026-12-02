<script lang="ts">
    import { pages } from "./settings.svelte";

    type Props = {
        current: string;
        onselect: (id: string) => void;
    };
    let { current, onselect }: Props = $props();
</script>

<nav
    class="menu-nav ml-8 flex"
    aria-label="Settings pages"
>
    {#each pages as page (page.id)}
        {@const isCurrent = page.id === current}
        <button
            class="menu-tab grid items-center justify-items-center px-10 text-u-13
                {isCurrent
                ? 'bg-dev-selected font-bold text-dev-on-selected'
                : 'font-medium hover:bg-dev-hover hover:text-dev-on-hover'}"
            aria-current={isCurrent ? "page" : undefined}
            onclick={() => onselect(page.id)}
        >
            <span class="menu-heading col-start-1 row-start-1"
                >{page.title}</span
            >
            <!-- The weight that isn't showing. Either one can be wider, so this
                 leaves room for both and the tabs don't move. TF2 doesn't need
                 it, because its tabs have set widths. -->
            <span
                class="menu-heading invisible col-start-1 row-start-1
                    {isCurrent ? 'font-medium' : 'font-bold'}"
                aria-hidden="true">{page.title}</span
            >
        </button>
    {/each}
</nav>
