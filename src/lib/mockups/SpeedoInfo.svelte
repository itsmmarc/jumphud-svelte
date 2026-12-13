<script lang="ts">
    import { values } from "./settings.svelte";

    // Short versions of the current HUD's speedo info pages
    // (resource/ui/custom/#customization_menu/hud_customization_*_info.res),
    // under the preview while a speedo section is open. Like those pages, the
    // values use fixed colors (m0reGreen for Good, m0reBlue for Close), since a
    // label can't follow the player's dynamic colors.
    type Value = { text: string; color?: string };
    type Row = { label: string; values: Value[]; note?: string };
    type Block = { title: string; subtitle?: string; rows: Row[] };

    type Props = { sectionId: string };
    let { sectionId }: Props = $props();

    // The bars follow their Class setting
    let key = $derived(
        sectionId === "bars" && values.barClass === "Soldier"
            ? "soldierBars"
            : sectionId,
    );

    const good = "text-m0re-green";
    const close = "text-m0re-blue";
    const none: Value[] = [{ text: "None" }];

    const blocks: Record<string, Block[]> = {
        soldier: [
            {
                title: "Dynamic Colors",
                subtitle: "u/s",
                rows: [
                    {
                        label: "Horizontal",
                        values: [
                            { text: "850-1350", color: close },
                            { text: "1050-1150", color: good },
                        ],
                    },
                    { label: "Vertical", values: none },
                    {
                        label: "Absolute",
                        values: [
                            { text: "850-1350", color: close },
                            { text: "1050-1150", color: good },
                        ],
                    },
                ],
            },
            {
                title: "Heighto Highlights",
                subtitle: "units",
                rows: [
                    {
                        label: "Re-Sync Double",
                        values: [{ text: "1260", color: close }],
                    },
                    {
                        label: "Re-Sync Triple",
                        values: [{ text: "2160", color: good }],
                    },
                    {
                        label: "Max Velocity",
                        values: [{ text: "7700", color: "text-m0re-yellow" }],
                    },
                ],
            },
        ],
        demoman: [
            {
                title: "Dynamic Colors",
                subtitle: "u/s",
                rows: [
                    {
                        label: "Horizontal",
                        values: [
                            { text: "700-1200", color: close },
                            { text: "850-900", color: good },
                        ],
                        note: "Uncharged horizontal airpogo",
                    },
                    {
                        label: "Vertical",
                        values: [
                            { text: "800-1500", color: close },
                            { text: "1100-1200", color: good },
                        ],
                        note: "Crouched vertical airpogo. Fire at 1100, just after the speedo flashes green.",
                    },
                    { label: "Absolute", values: none },
                ],
            },
        ],
        bars: [
            {
                title: "Sweetspots",
                subtitle: "u/s",
                rows: [
                    {
                        label: "Horizontal",
                        values: [{ text: "850-900", color: good }],
                        note: "Uncharged horizontal airpogo range",
                    },
                    {
                        label: "Vertical",
                        values: [{ text: "1100", color: good }],
                        note: "Crouched vertical airpogo. Fire at 1100, just after the speedo flashes green.",
                    },
                    {
                        label: "",
                        values: [{ text: "450" }],
                        note: "Downair timing",
                    },
                ],
            },
        ],
        soldierBars: [
            {
                title: "Sweetspots",
                subtitle: "u/s",
                rows: [
                    {
                        label: "Horizontal",
                        values: [{ text: "1100", color: good }],
                        note: "Rocket projectile speed",
                    },
                ],
            },
        ],
    };
</script>

{#if blocks[key]}
    <div class="flex flex-col gap-10 p-6 text-u-10 text-dev-muted">
        {#each blocks[key] as block (block.title)}
            <div class="flex flex-col gap-2">
                <h3 class="flex items-baseline gap-6">
                    <span
                        class="menu-heading text-u-11 font-bold text-dev-text"
                    >
                        {block.title}
                    </span>
                    {#if block.subtitle}
                        <span class="text-u-9">{block.subtitle}</span>
                    {/if}
                </h3>
                <dl
                    class="grid grid-cols-[--spacing(70)_minmax(0,1fr)] gap-x-6 gap-y-1"
                >
                    {#each block.rows as row, i (i)}
                        <dt>{row.label}</dt>
                        <dd class="flex flex-col">
                            <span class="flex gap-8 font-bold">
                                {#each row.values as value (value.text)}
                                    <span
                                        class={value.color ?? "text-dev-text"}
                                    >
                                        {value.text}
                                    </span>
                                {/each}
                            </span>
                            {#if row.note}
                                <span class="text-u-9">{row.note}</span>
                            {/if}
                        </dd>
                    {/each}
                </dl>
            </div>
        {/each}
    </div>
{/if}
