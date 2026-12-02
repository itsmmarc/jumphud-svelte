<script lang="ts">
    import type { Snippet } from "svelte";
    import { font, u } from "./hud";

    // A CMatchHistoryEntryPanel: the title runs toggle_collapse, which resizes
    // it between collapsed_height (16) and expanded_height over resize_time.
    // TF2 always creates it collapsed. Its top edge stays put, so it opens
    // downward.
    type Props = {
        title: string;
        x: string;
        y: number;
        wide: number;
        expandedHeight: number;
        children: Snippet;
    };
    let { title, x, y, wide, expandedHeight, children }: Props = $props();

    let isCollapsed = $state(true);
</script>

<!--
    In the screenshot, the body is lighter than TransparentLightBlack (0 0 0 100),
    which is what the file says, and the title strip matches it. So the body is
    measured, and the title strip uses the file's color.
-->
<div
    class="jump-panel absolute overflow-hidden"
    style:left={x}
    style:top={u(y)}
    style:width={u(wide)}
    style:height={u(isCollapsed ? 16 : expandedHeight)}
>
    {@render children()}

    <button
        class="title absolute inset-x-0 top-0 flex items-center justify-center"
        style:height={u(16)}
        style:font={font("Menu_Small")}
        aria-expanded={!isCollapsed}
        onclick={() => (isCollapsed = !isCollapsed)}
    >
        {title}
    </button>

    <!-- DropDownIcon: Marlett "u", which doesn't change on hover -->
    <svg
        class="pointer-events-none absolute right-0"
        style:top={u(-1)}
        style:width={u(20)}
        style:height={u(17)}
        viewBox="0 0 20 17"
        aria-hidden="true"
    >
        <path d="M4 6h12l-6 6z" fill="white" />
    </svg>
</div>

<style>
    .jump-panel {
        background: rgb(0 0 0 / 0.23);
        transition: height 0.2s ease-out;
    }

    .title {
        background: rgb(0 0 0 / 0.39);
        color: white;
    }

    .title:hover {
        color: rgb(98 219 220);
    }

    @media (prefers-reduced-motion: reduce) {
        .jump-panel {
            transition: none;
        }
    }
</style>
