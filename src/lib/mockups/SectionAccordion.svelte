<script lang="ts">
    import GroupList from "./GroupList.svelte";
    import Tags from "./Tags.svelte";
    import type { Section } from "./settings.svelte";

    type Props = {
        section: Section;
        isOpen: boolean;
        ontoggle: () => void;
    };
    let { section, isOpen, ontoggle }: Props = $props();
</script>

<!--
    Opens instantly. toggle_collapse can't also run the alias that changes the
    preview. In TF2, the header needs two click areas: one that opens the section
    (visible while it's closed) and one that closes it (visible while it's open).
-->
<section class="border-b border-dev-line">
    <h2>
        <button
            class="menu-section flex h-28 w-full items-center gap-6 bg-dev-surface px-6 text-left text-u-18 font-bold hover:bg-dev-hover hover:text-dev-on-hover"
            aria-expanded={isOpen}
            onclick={ontoggle}
        >
            <span class="menu-heading">{section.title}</span>
            <Tags tags={section.tags} />
            <span
                class="ml-auto text-u-10 {isOpen
                    ? 'text-dev-accent'
                    : 'text-dev-muted'}"
                aria-hidden="true">{isOpen ? "▼" : "▶"}</span
            >
        </button>
    </h2>
    {#if isOpen}<GroupList groups={section.groups} />{/if}
</section>
