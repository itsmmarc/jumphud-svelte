<script lang="ts">
    import SettingRow from "./SettingRow.svelte";
    import SpeedoColorRow from "./SpeedoColorRow.svelte";
    import SprayBinds from "./SprayBinds.svelte";
    import TempusSprayBinds from "./TempusSprayBinds.svelte";
    import Tags from "./Tags.svelte";
    import { ui, values, type Group, type Setting } from "./settings.svelte";

    /** sectionBroken: the whole section may not work on Linux. */
    type Props = { groups: Group[]; sectionBroken?: boolean };
    let { groups, sectionBroken = false }: Props = $props();

    const isMarked = (group: Group, setting: Setting) =>
        ui.platform === "Linux" &&
        (sectionBroken || !!group.brokenOnLinux || !!setting.brokenOnLinux);

    const isShown = ({ shownWhen }: Pick<Setting, "shownWhen">) =>
        !shownWhen || values[shownWhen.id] === shownWhen.value;
</script>

<!--
    Text sizes: 24 menu title, 18 section, 14 subheading, 11 setting. Settings
    are also lighter, softer in color and indented, so size isn't the only cue.

    Headings and settings line up with the 72 x 72 background tiles in New.
    Each row is 24 tall, so a tile is 3 rows. See SettingRow.

    Settings that may not work on Linux get a 1-unit stripe in the row's left
    padding, so nothing moves. They stay clickable, because some players say
    they work. In TF2, it's a panel with "visible" "1" [$LINUX] and no mouse
    input. PreviewColumn explains it.
-->
<div class="menu-groups pb-4">
    {#each groups as group (group.id)}
        {#if group.title}
            <div class="flex h-24 items-center gap-6 px-6 pt-3">
                <h3 class="menu-heading text-u-14 font-bold">{group.title}</h3>
                <Tags tags={group.tags} />
            </div>
        {/if}
        {#if group.intro}
            <!-- Like the spraypaint binds' instructions (SprayBinds) -->
            <p
                class="pt-2 pr-6 pb-4 pl-14 text-u-10 leading-[1.25] text-dev-muted"
            >
                {group.intro}
            </p>
        {/if}
        {#each group.settings.filter(isShown) as setting (setting.id)}
            <div class="relative">
                {#if setting.type === "speedoColor"}
                    <SpeedoColorRow {setting} />
                {:else}
                    <SettingRow {setting} />
                {/if}
                {#if isMarked(group, setting)}
                    <span
                        class="linux-stripe pointer-events-none absolute inset-y-0 left-6"
                        aria-hidden="true"
                    ></span>
                {/if}
            </div>
        {/each}
        {#if group.footnote && isShown(group.footnote)}
            <p
                class="pt-2 pr-6 pb-4 pl-14 text-u-10 leading-[1.25] text-dev-muted"
            >
                {group.footnote.text}
            </p>
        {/if}
        {#if group.info === "sprayBinds"}
            <SprayBinds />
        {:else if group.info === "tempusSprayBinds"}
            <TempusSprayBinds />
        {/if}
    {/each}
</div>
