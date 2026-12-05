<script lang="ts">
    import GroupList from "./GroupList.svelte";
    import ResetButton from "./ResetButton.svelte";
    import Tags from "./Tags.svelte";
    import { resetSection, type Section } from "./settings.svelte";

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
    <div class="relative">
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
        <!-- Like the current HUD's JumpHUD preset. Only while open, so it's
             clear which settings it resets. Beside the arrow, not inside the
             header's button. -->
        {#if section.hasPreset && isOpen}
            <div class="absolute top-4 right-20">
                <ResetButton
                    id="reset:{section.id}"
                    label="Reset"
                    title="Reset {section.title}?"
                    message="Every setting in this section will go back to JumpHUD's defaults. You can't undo this."
                    onconfirm={() => resetSection(section.id)}
                />
            </div>
        {/if}
    </div>
    {#if isOpen}<GroupList
            groups={section.groups}
            sectionBroken={section.brokenOnLinux}
        />{/if}
</section>
