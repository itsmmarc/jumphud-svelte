<script lang="ts">
    import "../app.css";
    import type { Snippet } from "svelte";
    import { beforeNavigate } from "$app/navigation";
    import { page } from "$app/state";
    import favicon from "$lib/assets/favicon.svg";
    import background from "$lib/assets/backgrounds/inimica.png";
    import { ui } from "$lib/mockups/settings.svelte";

    type Props = { children: Snippet };
    let { children }: Props = $props();

    const mockups = [
        { url: "/", title: "A: Top tabs" },
        { url: "/b", title: "B: Sidebar" },
    ];
    const placements = [
        { id: "setting", title: "At setting" },
        { id: "preview", title: "Under preview" },
    ] as const;

    beforeNavigate(() => {
        ui.picker = null;
    });

    // Any click outside a picker and its control closes it, and still does
    // what it normally would. In TF2, this needs a Catch button behind the
    // controls, and every control's command has to clear the popup file.
    function handleClick(event: MouseEvent) {
        const target = event.target as Element;
        if (!target.closest("[data-popover-anchor], [data-keep-picker]")) {
            ui.picker = null;
        }
    }
</script>

<svelte:head>
    <title>HUD settings mockups</title>
    <link rel="icon" href={favicon} />
    <!-- The HUD's fonts that are on Google Fonts. app.css loads Space Grotesk. -->
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link
        rel="preconnect"
        href="https://fonts.gstatic.com"
        crossorigin="anonymous"
    />
    <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Chivo+Mono:wght@400&family=Comfortaa:wght@600&family=Freeman&family=Kodchasan:wght@700&family=Montserrat:wght@400&family=Poppins:ital,wght@1,900&family=Roboto:wght@900&display=swap"
    />
</svelte:head>

<svelte:window onclick={handleClick} />

<div
    class="stage fixed inset-0 flex flex-col items-center justify-center gap-6 bg-dev-bg bg-cover bg-center"
    style:background-image="url({background})"
>
    {@render children()}

    <!-- For comparing the mockups. Not part of the HUD menu. -->
    <div class="flex gap-8 text-u-9 text-dev-text">
        <nav class="flex bg-dev-bg" aria-label="Choose a mockup">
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

        <div
            class="flex items-center bg-dev-bg"
            role="group"
            aria-label="Where pickers open"
            data-keep-picker
        >
            <span class="px-8 text-dev-muted">Pickers</span>
            {#each placements as placement (placement.id)}
                {@const isCurrent = ui.pickerPlacement === placement.id}
                <button
                    class="h-20 px-8
                        {isCurrent
                        ? 'bg-dev-text font-bold text-dev-bg'
                        : 'hover:bg-dev-line'}"
                    aria-pressed={isCurrent}
                    onclick={() => (ui.pickerPlacement = placement.id)}
                    >{placement.title}</button
                >
            {/each}
        </div>
    </div>
</div>

<style>
    /*
     * Listed as bold so the browser doesn't add its own bold to it. Only the
     * Arial fallback needs to be bold.
     */
    @font-face {
        font-family: "Local Coolvetica";
        src: local("Coolvetica Italic Italic"), local("CoolveticaItalicItalic");
        font-style: italic;
        font-weight: 700;
    }

    /* The names of the NK57 font that comes with the HUD */
    @font-face {
        font-family: "Local NK57";
        src: local("NK57MonospaceScRg-Regular");
    }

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
        background-image: linear-gradient(
                rgb(236 235 221 / 0.06) 1px,
                transparent 1px
            ),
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
</style>
