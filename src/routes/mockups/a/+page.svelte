<script lang="ts">
    import MenuHeader from "$lib/mockups/MenuHeader.svelte";
    import PageNav from "$lib/mockups/PageNav.svelte";
    import Preview from "$lib/mockups/Preview.svelte";
    import SectionAccordion from "$lib/mockups/SectionAccordion.svelte";
    import { getPage, pages } from "$lib/mockups/settings.svelte";

    let pageId = $state(pages[0].id);
    // One section is open at a time. In TF2, an empty log file means they're
    // all closed, and the preview shows the page's overview.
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

<!--
    Both mockups are 584 wide, because TF2 can't cap a panel's width. That fits
    4:3 (640 units wide) and 5:4 (600), and is centered on wider screens.
-->
<main
    class="flex h-432 w-584 flex-col border border-dev-line bg-dev-bg text-dev-text"
>
    <MenuHeader>
        <PageNav current={pageId} onselect={handlePage} tabs />
    </MenuHeader>
    <div class="grid min-h-0 grow grid-cols-[minmax(0,1fr)_--spacing(280)]">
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
            <div class="dev-grid grow border-t border-dev-line"></div>
        </aside>
    </div>
</main>
