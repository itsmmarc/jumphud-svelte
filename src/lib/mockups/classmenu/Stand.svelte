<script lang="ts">
    import { cx, u } from "../ingame/hud";
    import { classMenuPlaces, type StandStyle } from "./classMenu";

    /**
     * What the player stands on. In TF2 it's one image behind the player model, so
     * it's the same for both classes, and its shadow can't follow the feet.
     *
     * - Block: a square block, seen from the front. Like a jump map's platforms, it
     *   has a dev texture's grid, and goes down past the bottom of the screen.
     * - Corner: the same block, turned so a corner points forward.
     * - Light: no stand, only a dimmer version of the launchers' pool of light.
     */
    type Props = { stand: StandStyle };
    let { stand }: Props = $props();

    type Point = readonly [x: number, y: number];
    type Face = { corners: readonly [Point, Point, Point, Point]; fill: string };

    /** The middle of the top, in the image. The image ends with the screen. */
    const top = { x: 120, y: 30 };
    const { feet } = classMenuPlaces;
    const wide = 240;
    const tall = 480 - feet.y + top.y;
    /** Past the bottom of the image */
    const bottom = tall + 10;

    /** Each face's corners go around it, starting at the back or top left */
    const blocks: Record<"block" | "corner", Face[]> = {
        block: [
            {
                corners: [[52, 17], [188, 17], [198, 45], [42, 45]],
                fill: "stand-top",
            },
            {
                corners: [[42, 45], [198, 45], [198, bottom], [42, bottom]],
                fill: "stand-front",
            },
        ],
        corner: [
            {
                corners: [[18, 30], [126, 9], [222, 29], [112, 55]],
                fill: "stand-top",
            },
            {
                corners: [[18, 30], [112, 55], [112, bottom], [18, bottom]],
                fill: "stand-front",
            },
            {
                corners: [[112, 55], [222, 29], [222, bottom], [112, bottom]],
                fill: "stand-shaded",
            },
        ],
    };
    let faces = $derived(
        stand === "block" || stand === "corner" ? blocks[stand] : [],
    );

    const toPath = (points: readonly Point[]) =>
        `M${points.map((point) => point.join(" ")).join("L")}`;

    const between = (a: Point, b: Point, t: number): Point => [
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
    ];

    /** The grid: 4 squares across each face, and down the sides in the same size */
    function getGrid({ corners: [a, b, c, d], fill }: Face): string {
        const isTop = fill === "stand-top";
        const size = (b[0] - a[0]) / 4;
        const rows = isTop ? 4 : (d[1] - a[1]) / size;
        const lines: string[] = [];
        for (let i = 1; i < 4; i++) {
            lines.push(toPath([between(a, b, i / 4), between(d, c, i / 4)]));
        }
        for (let i = 1; i < rows; i++) {
            // The sides' lines are parallel to their top edge
            lines.push(
                toPath(
                    isTop
                        ? [between(a, d, i / 4), between(b, c, i / 4)]
                        : [
                              [a[0], a[1] + i * size],
                              [b[0], b[1] + i * size],
                          ],
                ),
            );
        }
        return lines.join("");
    }

    /** The top's front edges, which catch the light */
    let lip = $derived.by(() => {
        if (!faces.length) return "";
        const [a, b, c, d] = faces[0].corners;
        return toPath(stand === "corner" ? [a, d, c] : [d, c]);
    });
</script>

{#snippet fade(id: string, color: string, strength: number)}
    <!-- The launchers' smoothstep to nothing -->
    <radialGradient {id}>
        {#each [[0, 1], [0.25, 0.75], [0.5, 0.42], [0.78, 0.12], [1, 0]] as [offset, level] (offset)}
            <stop
                {offset}
                stop-color={color}
                stop-opacity={level * strength}
            />
        {/each}
    </radialGradient>
{/snippet}

{#snippet shade(id: string, from: string, to: string)}
    <linearGradient {id} x2="0" y2="1">
        <stop offset="0" stop-color={from} />
        <stop offset="1" stop-color={to} />
    </linearGradient>
{/snippet}

{#if stand !== "none"}
    <svg
        class="pointer-events-none absolute"
        style:left={cx(feet.x - top.x)}
        style:top={u(feet.y - top.y)}
        style:width={u(wide)}
        style:height={u(tall)}
        viewBox="0 0 {wide} {tall}"
        aria-hidden="true"
    >
        <defs>
            {@render fade("stand-feet", "black", 0.6)}
            {@render fade("stand-light", "rgb(233 247 196)", 0.3)}
            <!-- Lit from above, and darker toward the bottom of the screen -->
            {@render shade("stand-top", "#3c3e34", "#505346")}
            {@render shade("stand-front", "#33352c", "#161712")}
            {@render shade("stand-shaded", "#25261f", "#11120e")}
        </defs>

        {#if stand === "light"}
            <ellipse
                cx={top.x}
                cy={top.y}
                rx="115"
                ry="24"
                fill="url(#stand-light)"
            />
        {/if}
        {#each faces as face (face.fill)}
            <path d="{toPath(face.corners)}z" fill="url(#{face.fill})" />
            <path
                d={getGrid(face)}
                fill="none"
                stroke="rgb(0 0 0 / 0.28)"
                stroke-width="0.7"
            />
        {/each}
        <path
            d={lip}
            fill="none"
            stroke="rgb(140 143 125 / 0.7)"
            stroke-width="0.8"
        />
        <!-- Under the feet, so the player touches the floor -->
        <ellipse
            cx={top.x}
            cy={top.y}
            rx="66"
            ry="13"
            fill="url(#stand-feet)"
        />
    </svg>
{/if}
