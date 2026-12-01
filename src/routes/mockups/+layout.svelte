<script lang="ts">
    import type { Snippet } from "svelte";
    import { beforeNavigate } from "$app/navigation";
    import { page } from "$app/state";
    import background from "$lib/assets/backgrounds/inimica.png";
    import { ui } from "$lib/mockups/settings.svelte";

    type Props = { children: Snippet };
    let { children }: Props = $props();

    const mockups = [
        { url: "/mockups/a", title: "A: Top tabs" },
        { url: "/mockups/b", title: "B: Sidebar" },
    ];

    beforeNavigate(() => {
        ui.popover = null;
    });

    // Any click outside a popover and its control closes it, and still does
    // what it normally would. In TF2, this needs a Catch button behind the
    // controls, and every control's command has to clear the popup file.
    function handleClick(event: MouseEvent) {
        const target = event.target as Element;
        if (!target.closest("[data-popover-anchor]")) ui.popover = null;
    }
</script>

<svelte:window onclick={handleClick} />
<svelte:head><title>HUD settings mockups</title></svelte:head>

<div
    class="stage fixed inset-0 flex flex-col items-center justify-center gap-6 bg-dev-bg bg-cover bg-center"
    style:background-image="url({background})"
>
    {@render children()}

    <!-- For switching mockups. Not part of the HUD menu. -->
    <nav
        class="flex bg-dev-bg text-u-9 text-dev-text"
        aria-label="Choose a mockup"
    >
        {#each mockups as mockup (mockup.url)}
            {@const isCurrent = page.url.pathname === mockup.url}
            <a
                class="flex h-20 items-center px-8
                    {isCurrent
                    ? 'bg-dev-text font-bold text-dev-bg'
                    : 'hover:bg-dev-line'}"
                aria-current={isCurrent ? "page" : undefined}
                href={mockup.url}>{mockup.title}</a
            >
        {/each}
    </nav>
</div>

<style>
    /*
     * 1 spacing unit = 1 TF2 proportional unit (the screen is 480 tall), so
     * Tailwind's w-112 matches "wide" "112". On screens narrower than 5:4
     * (600 units wide), everything shrinks to fit.
     */
    .stage {
        --spacing: min(100vh / 480, 100vw / 600);
    }

    .stage :global(*) {
        /* TF2 has no dynamic cursors */
        cursor: default;
        scrollbar-color: var(--color-dev-control) var(--color-dev-surface);
    }

    .stage :global(:focus-visible) {
        outline: 2px solid var(--color-dev-text);
        outline-offset: -2px;
    }

    /* A tiled image in TF2 */
    .stage :global(.dev-grid) {
        background-image:
            linear-gradient(rgb(236 235 221 / 0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgb(236 235 221 / 0.06) 1px, transparent 1px);
        background-size: calc(var(--spacing) * 18) calc(var(--spacing) * 18);
    }

    /* A material proxy in TF2 */
    .stage :global(.dev-rainbow) {
        color: #ff5050 !important;
        animation: dev-rainbow 4s linear infinite;
    }

    @keyframes -global-dev-rainbow {
        to {
            filter: hue-rotate(360deg);
        }
    }

    @media (prefers-reduced-motion: reduce) {
        .stage :global(.dev-rainbow) {
            animation: none;
        }
    }
</style>
