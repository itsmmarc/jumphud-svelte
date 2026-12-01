<script lang="ts">
    import MenuHeader from "$lib/mockups/MenuHeader.svelte";
    import PageNav from "$lib/mockups/PageNav.svelte";
    import Preview from "$lib/mockups/Preview.svelte";
    import SectionAccordion from "$lib/mockups/SectionAccordion.svelte";
    import { getPage, pages } from "$lib/mockups/settings.svelte";

    let pageId = $state(pages[0].id);
    // One section is open at a time, or none (see mockup A)
    let sectionId: string | undefined = $state();
    let current = $derived(getPage(pageId));

    function handlePage(id: string) {
        pageId = id;
        sectionId = undefined;
    }

    function handleToggle(id: string) {
        sectionId = sectionId === id ? undefined : id;
    }
</script>

<main
    class="flex h-432 w-584 flex-col border border-dev-line bg-dev-bg text-dev-text"
>
    <MenuHeader />
    <div
        class="grid min-h-0 grow grid-cols-[--spacing(84)_minmax(0,1fr)_--spacing(220)]"
    >
        <div class="border-r border-dev-line bg-dev-surface">
            <PageNav current={pageId} onselect={handlePage} />
        </div>

        <div class="min-h-0 overflow-y-auto" data-scroll>
            {#each current.sections as section (section.id)}
                <SectionAccordion
                    {section}
                    isOpen={section.id === sectionId}
                    ontoggle={() => handleToggle(section.id)}
                />
            {:else}
                <p class="p-10 text-u-11 text-dev-muted">
                    No {current.title.toLowerCase()} settings yet.
                </p>
            {/each}
        </div>

        <aside
            class="flex min-h-0 flex-col border-l border-dev-line"
            aria-label="Preview"
        >
            <Preview {pageId} {sectionId} />
            <!-- the pickers were here before they became popovers -->
            <div class="dev-grid grow border-t border-dev-line"></div>
        </aside>
    </div>
</main>
