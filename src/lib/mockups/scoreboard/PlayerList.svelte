<script lang="ts" module>
    /** The _width keys in the HUD's scoreboard files */
    const defaultWidths = {
        /** Rank badges, in Casual matches */
        medal: 18,
        avatar: 28,
        streak: 18,
        streakIcon: 15,
        /** Used twice: dominations, then nemesis */
        nemesis: 15,
        score: 21,
        cls: 18,
        ping: 20,
        /** Between the avatar and the name, and spare room for the scroll bar */
        spacer: 5,
    };
</script>

<script lang="ts">
    import { centerPrint, fonts } from "../fonts";
    import { avatar } from "../ingame/friends";
    import { u } from "../ingame/hud";
    import { values } from "../settings.svelte";
    import type { Player, Team } from "./scoreboard";

    // BluePlayerList or RedPlayerList. TF2's code draws it, so a HUD can only
    // change its size, its row height ("linespacing"), the column widths and the
    // highlighted row's color. The rest is fixed: the columns and their order,
    // the text colors and opacity, and the header. From tf_clientscoreboard.cpp and
    // SectionedListPanel.cpp, checked against 1440p screenshots.
    //
    // Casual matches also have a rank badge in the first column. It's a 3D model,
    // so it isn't here, but its space is.
    type Props = {
        team: Team;
        players: Player[];
        tall: number;
        wide?: number;
        /** "linespacing". Under 16 would cut off the avatars. */
        rowTall?: number;
        /** The columns' _width keys that differ. 0 hides a column. */
        widths?: Partial<typeof defaultWidths>;
    };
    let {
        team,
        players,
        tall,
        wide = 295,
        rowTall = 18,
        widths = {},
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
    /** The width inside the list's 5 pixels of padding */
    let inside = $derived(wide - 10 * px);

    let column = $derived({ ...defaultWidths, ...widths });
    // The name's column takes the space that's left. TF2 counts the spacer twice,
    // and 12 pixels of indent.
    let nameWide = $derived(
        wide -
            Object.values(column).reduce((sum, n) => sum + n, 0) -
            column.nemesis -
            column.spacer -
            12 * px,
    );
    /** Where each column's contents start, or end for the right-aligned ones */
    let x = $derived.by(() => {
        const avatarEnd = column.medal + column.avatar;
        const name = avatarEnd + column.spacer;
        const streakEnd = name + nameWide + column.streak;
        const dominations = streakEnd + column.streakIcon;
        const rivalry = dominations + column.nemesis;
        const scoreEnd = rivalry + column.nemesis + column.score;
        const clsEnd = scoreEnd + column.cls;
        return {
            avatar: avatarEnd - 16,
            name,
            streakEnd,
            dominations: dominations + (column.nemesis - 13) / 2,
            rivalry: rivalry + (column.nemesis - 13) / 2,
            scoreEnd,
            cls: clsEnd - 13,
            pingEnd: clsEnd + column.ping,
        };
    });

    // The code's colors for living and dead players
    const alive = { blue: "rgb(153 204 255)", red: "rgb(255 64 64)" };
    const dead = { blue: "rgb(81 97 129)", red: "rgb(135 83 83)" };

    const pingIcon = (ping: number) =>
        ping < 125 ? "ping-low" : ping < 200 ? "ping-med" : "ping-high";

    /** "Default", which is the mono font, 9 tall */
    let monoFont = $derived(String(values.monoFont));
    let em = $derived(
        (9 * centerPrint[monoFont][1]) / centerPrint[monoFont][0],
    );
</script>

{#snippet text(value: string | number, left: number, columnWide: number, end = true)}
    <div
        class="absolute inset-y-0 flex items-center overflow-hidden whitespace-nowrap
            {end ? 'justify-end' : ''}"
        style:left={u(left)}
        style:width={u(columnWide)}
        style:font-size={u(em)}
    >
        <span style:font={fonts[monoFont]}>{value}</span>
    </div>
{/snippet}

{#snippet image(name: string, left: number, isDead = false)}
    <img
        src={icon(name)}
        alt={name}
        class="absolute top-1/2 size-13 -translate-y-1/2
            {!isDead ? '' : left === x.cls ? 'dead-class' : 'dead'}"
        style:left={u(left)}
    />
{/snippet}

<div
    class="list relative overflow-hidden"
    style:width={u(wide)}
    style:height={u(tall)}
    style:padding={u(5 * px)}
    role="table"
    aria-label="{team === 'blue' ? 'BLU' : 'RED'} players"
>
    <!-- 7 pixels taller than its font, with a line 2 from the bottom -->
    <div
        class="header relative text-white"
        style:height={u(9 + 7 * px)}
    >
        <div class="absolute" style:left={u(x.name)}>Name</div>
        <!-- Lined up with the right edges of their columns -->
        {#if column.score}
            <div class="absolute" style:right={u(inside - x.scoreEnd)}>
                Score
            </div>
        {/if}
        <div class="absolute" style:right={u(inside - x.pingEnd)}>Ping</div>
        <div
            class="absolute inset-x-0 bg-white"
            style:height={u(px)}
            style:bottom={u(px)}
        ></div>
    </div>

    {#each players as player (player.name)}
        <div
            class="relative"
            role="row"
            style:height={u(rowTall)}
            style:background={player.isSelected
                ? "rgb(255 255 255 / 0.125)"
                : undefined}
            style:color={(player.isDead ? dead : alive)[team]}
        >
            <div
                class="absolute top-1/2 size-16 -translate-y-1/2"
                style:left={u(x.avatar)}
                style:background={avatar(player.hue)}
            ></div>
            {@render text(player.name, x.name, nameWide, false)}
            {#if player.streak}
                {@render text(player.streak, x.streakEnd - column.streak, column.streak)}
                {@render image("streak", x.streakEnd, player.isDead)}
            {/if}
            {#if player.dominations}
                {@render image(
                    `dom${player.dominations}`,
                    x.dominations,
                    player.isDead,
                )}
            {/if}
            {#if player.rivalry}
                {@render image(player.rivalry, x.rivalry, player.isDead)}
            {/if}
            {#if column.score}
                {@render text(
                    player.score,
                    x.scoreEnd - column.score,
                    column.score,
                )}
            {/if}
            {#if player.cls}
                {@render image(player.cls, x.cls, player.isDead)}
            {/if}
            {#if values.scoreboardPing}
                {@render text(player.ping, x.pingEnd - column.ping, column.ping)}
            {:else}
                {@render image(
                    pingIcon(player.ping),
                    x.pingEnd - 13,
                    player.isDead,
                )}
            {/if}
        </div>
    {/each}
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

    /* The icons' _d.vmt files: $color2 and $alpha */
    .dead {
        filter: brightness(0.5);
        opacity: 0.9;
    }
    .dead-class {
        filter: brightness(0.2);
        opacity: 0.5;
    }
</style>
