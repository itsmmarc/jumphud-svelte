<script lang="ts" module>
    /** The _width keys' defaults, which the HUD's current scoreboard uses */
    const defaultWidths = {
        medal: 20,
        medalSpacer: 4,
        spacer: 2,
        name: 94,
        /** Used twice: the class icon, then Tour */
        cls: 25,
        /** Used for all of Score to Money, then the squad surplus icon */
        stat: 43,
        ping: 25,
    };
</script>

<script lang="ts">
    import { avatar } from "../ingame/friends";
    import { u } from "../ingame/hud";
    import { withCommas, type MvmPlayer } from "./mvm";

    // MvMPlayerList. TF2's code draws it (tf_hud_mann_vs_machine_scoreboard.cpp), so a HUD can
    // only change its size, row height and column widths.
    // The stats share one width, so a HUD can't hide only some of them.
    // Avatars are always 32 real pixels, and rows under that cut them off.
    type Props = {
        players: MvmPlayer[];
        wide: number;
        tall: number;
        /** "linespacing" */
        rowTall?: number;
        widths?: Partial<typeof defaultWidths>;
        /** A panel behind the rows, because TF2 only gives dead players a background here */
        hasPanel?: boolean;
    };
    let {
        players,
        wide,
        tall,
        rowTall = 22,
        widths = {},
        hasPanel = false,
    }: Props = $props();

    const icons = import.meta.glob<string>("$lib/assets/scoreboard/*.webp", {
        eager: true,
        import: "default",
    });
    const icon = (name: string) =>
        Object.entries(icons).find(([path]) =>
            path.endsWith(`/${name}.webp`),
        )?.[1];

    /** Some sizes are in real pixels, shown as they are at 1440p */
    const px = 1 / 3;
    const avatarWide = 32 * px;

    let column = $derived({ ...defaultWidths, ...widths });
    let x = $derived.by(() => {
        const avatarLeft = column.medal + column.medalSpacer;
        const name = avatarLeft + avatarWide + column.spacer;
        const cls = name + column.name;
        const tourEnd = cls + 2 * column.cls;
        return { avatar: avatarLeft, name, cls, tourEnd };
    });

    /** The right-aligned columns */
    let numbers = $derived([
        {
            title: "Tour",
            end: x.tourEnd,
            wide: column.cls,
            text: (p: MvmPlayer) => p.tour ?? "",
        },
        ...(
            [
                ["Score", "score"],
                ["Damage", "damage"],
                ["Tank", "tank"],
                ["Healing", "healing"],
                ["Support", "support"],
                ["Money", "money"],
            ] as const
        ).map(([title, key], i) => ({
            title,
            end: x.tourEnd + (i + 1) * column.stat,
            wide: column.stat,
            text: (p: MvmPlayer) => withCommas(p[key]),
        })),
        {
            title: "Ping",
            end: x.tourEnd + 7 * column.stat + column.ping,
            wide: column.ping,
            text: (p: MvmPlayer) => p.ping,
        },
    ]);
</script>

<div
    class="relative overflow-hidden"
    style:width={u(wide)}
    style:height={u(tall)}
    style:padding={u(5 * px)}
    role="table"
    aria-label="Players"
>
    <div class="relative overflow-hidden">
        {#if hasPanel}
            <!-- 0 0 0 80, like the Casual rows in PlayerList.svelte. Always fits 6 players. -->
            <div
                class="absolute inset-x-0 bg-black/20"
                style:top={u(9 + 7 * px)}
                style:height={u(6 * rowTall)}
            ></div>
        {/if}
        <div
            class="header relative text-white"
            style:height={u(9 + 7 * px)}
            role="row"
        >
            <div class="absolute" style:left={u(x.name)} role="columnheader">
                Name
            </div>
            {#each numbers as { title, end } (title)}
                <div
                    class="absolute flex w-0 justify-end"
                    style:left={u(end)}
                    role="columnheader"
                >
                    {title}
                </div>
            {/each}
            <div
                class="absolute inset-x-0 bg-white"
                style:height={u(px)}
                style:bottom={u(px)}
            ></div>
        </div>

        {#each players as player (player.name)}
            <div
                class="cells relative {player.isDead ? 'is-dead' : ''}"
                role="row"
                style:height={u(rowTall)}
            >
                {#if player.isDead}
                    <img
                        src={icon("dead")}
                        alt="Dead"
                        class="absolute top-1/2 size-14 -translate-y-1/2"
                        style:left={u(x.avatar + avatarWide - 14)}
                    />
                {:else}
                    <div
                        class="absolute top-1/2 -translate-y-1/2"
                        style:left={u(x.avatar)}
                        style:width={u(avatarWide)}
                        style:height={u(avatarWide)}
                        style:background={avatar(player.hue)}
                    ></div>
                {/if}
                <div
                    class="absolute inset-y-0 flex items-center overflow-hidden"
                    style:left={u(x.name)}
                    style:width={u(column.name)}
                    role="cell"
                >
                    {player.name}
                </div>
                <img
                    src={icon(player.cls)}
                    alt={player.cls}
                    class="absolute top-1/2 size-14 -translate-y-1/2"
                    style:left={u(x.cls + (column.cls - 14) / 2)}
                />
                {#each numbers as { title, end, wide, text } (title)}
                    <div
                        class="absolute inset-y-0 flex items-center justify-end overflow-hidden"
                        style:left={u(end - wide)}
                        style:width={u(wide)}
                        role="cell"
                    >
                        {text(player)}
                    </div>
                {/each}
            </div>
        {/each}
    </div>
</div>

<style>
    /* DefaultVerySmall: Verdana, 9 tall */
    .header {
        font:
            calc(var(--spacing) * 9 * 0.823) / calc(var(--spacing) * 10) Verdana,
            sans-serif;

        :global(*) {
            font-family: inherit;
        }
    }

    /* ScoreboardVerySmall, and the code's colors for living and dead players */
    .cells {
        color: rgb(255 64 64);
        font:
            500 calc(var(--spacing) * 10 * 0.769) / calc(var(--spacing) * 10)
                "IBM Plex Sans Condensed",
            "Arial Narrow",
            sans-serif;
        white-space: nowrap;

        :global(*) {
            font-family: inherit;
        }

        &.is-dead {
            background: rgb(78 78 78 / 0.59);
            color: rgb(117 107 94);

            /* The class icons' _d.vmt files: $color2 and $alpha */
            img:not([alt="Dead"]) {
                filter: brightness(0.2);
                opacity: 0.5;
            }
        }
    }
</style>
