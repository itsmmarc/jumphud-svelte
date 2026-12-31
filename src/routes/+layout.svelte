<script lang="ts">
    import "../app.css";
    import "$lib/mockups/themes.css";
    import type { Snippet } from "svelte";
    import { page } from "$app/state";
    import favicon from "$lib/assets/favicon.svg";
    import { platforms, screenShapes, ui } from "$lib/mockups/settings.svelte";
    import { hideableParts, inGameLayouts } from "$lib/mockups/hudLayouts";
    import { pauseLayouts } from "$lib/mockups/ingame/layouts";
    import {
        loadingMaps,
        loadingStages,
        loadingStyles,
    } from "$lib/mockups/loading/loading";
    import { slotMenus } from "$lib/mockups/ingame/slotMenus.svelte";
    import { themes } from "$lib/mockups/themes";

    type Props = { children: Snippet };
    let { children }: Props = $props();

    // The pause menu (which opens HUD settings), the HUD's control test bed, the
    // whole in-game HUD in Casual mode, Jump mode's with the slot key menus, and
    // the loading screen
    const mockupPages = [
        { href: "/", title: "Pause menu" },
        { href: "/testbed", title: "Test bed" },
        { href: "/hud", title: "In-game HUD" },
        { href: "/jump", title: "Jump HUD" },
        { href: "/loading", title: "Loading screen" },
    ];

    // The in-game HUD page has its own layouts to compare
    let isHudPage = $derived(page.url.pathname === "/hud");
    let isJumpPage = $derived(page.url.pathname === "/jump");
    let isLoadingPage = $derived(page.url.pathname === "/loading");

    function handleTogglePart(id: string) {
        ui.hudHidden = ui.hudHidden.includes(id)
            ? ui.hudHidden.filter((hidden) => hidden !== id)
            : [...ui.hudHidden, id];
    }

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
    <title>HUD Settings Mockups</title>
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
    <!-- The themes' fonts, which are also in the font lists -->
    <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=IBM+Plex+Mono:wght@400&family=IBM+Plex+Sans+Condensed:wght@400;500;700&family=Inter+Tight:wght@700&family=Roboto:wght@400;500;700&family=Roboto+Condensed:wght@400;500;700&family=Sofia+Sans+Semi+Condensed:wght@400;500;700&display=swap"
    />
</svelte:head>

<svelte:window onclick={handleClick} />

<div
    class="stage fixed inset-0 flex flex-col items-center justify-center gap-3 bg-dev-bg"
>
    <!-- Only themes the menu, so the buttons below always look the same -->
    <div class="contents" data-theme={ui.theme}>
        {@render children()}
    </div>

    <!-- For comparing the mockups. Not part of the HUD menu. On 4:3 and 5:4,
         this needs two rows. Theme only changes the HUD settings
         menu, not the pause menu, which copies the HUD as it is. -->
    <div
        class="flex flex-wrap justify-center gap-x-8 gap-y-2 text-u-9 font-medium text-dev-text"
    >
        <nav
            class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
            aria-label="Mockup page"
        >
            <span class="px-6 text-dev-muted">Page</span>
            {#each mockupPages as mockupPage (mockupPage.href)}
                {@const isCurrent = page.url.pathname === mockupPage.href}
                <a
                    class="grid h-16 items-center px-8
                        {isCurrent
                        ? 'bg-dev-text text-dev-bg'
                        : 'hover:bg-dev-line'}"
                    href={mockupPage.href}
                    aria-current={isCurrent ? "page" : undefined}
                >
                    {mockupPage.title}
                </a>
            {/each}
        </nav>

        {#if isLoadingPage}
            {@render Choice("Style", loadingStyles, ui.loadingStyle, (id) => (ui.loadingStyle = id))}
            {@render Choice("Map", loadingMaps, ui.loadingMap, (id) => (ui.loadingMap = id))}
            {@render Choice("Stage", loadingStages, ui.loadingStage, (id) => (ui.loadingStage = id))}
            <!-- TF2 uses a different file for each: LoadingDialogVAC.res and
                 LoadingDialogNoBanner.res -->
            {@render Choice("Server", [{ id: true, title: "VAC" }, { id: false, title: "No VAC" }], ui.isVacServer, (id) => (ui.isVacServer = id))}
        {:else if isJumpPage}
            <!-- In TF2, the player binds a key to each menu, like jh_savelocmenu -->
            <div
                class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
                role="group"
                aria-label="Slot key menu"
            >
                <span class="px-6 text-dev-muted">Menu</span>
                {#each [...slotMenus, null] as menu (menu?.id)}
                    {@const isCurrent = ui.slotMenu === (menu?.id ?? null)}
                    <button
                        class="h-16 px-8
                            {isCurrent
                            ? 'bg-dev-text text-dev-bg'
                            : 'hover:bg-dev-line'}"
                        aria-pressed={isCurrent}
                        onclick={() => (ui.slotMenu = menu?.id ?? null)}
                    >
                        {menu
                            ? `${menu.title} (${menu.code.slice(-1)})`
                            : "Closed"}
                    </button>
                {/each}
            </div>
        {:else}
            <div
                class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
                role="group"
                aria-label={isHudPage ? "In-game HUD layout" : "Pause menu layout"}
            >
                <span class="px-6 text-dev-muted">Layout</span>
                {#each isHudPage ? inGameLayouts : pauseLayouts as layout (layout.id)}
                    {@const isCurrent =
                        layout.id === (isHudPage ? ui.hudLayout : ui.pauseLayout)}
                    <button
                        class="h-16 px-8
                            {isCurrent
                            ? 'bg-dev-text text-dev-bg'
                            : 'hover:bg-dev-line'}"
                        aria-pressed={isCurrent}
                        onclick={() => {
                            if (isHudPage) ui.hudLayout = layout.id;
                            else ui.pauseLayout = layout.id;
                        }}
                    >
                        {layout.title}
                    </button>
                {/each}
            </div>
        {/if}

        {#if isHudPage}
            <!-- In TF2, most of these depend on the class and weapon -->
            <div
                class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
                role="group"
                aria-label="Visible HUD elements"
            >
                <span class="px-6 text-dev-muted">Show</span>
                {#each hideableParts as part (part.id)}
                    {@const isShown = !ui.hudHidden.includes(part.id)}
                    <button
                        class="h-16 px-8
                            {isShown
                            ? 'bg-dev-text text-dev-bg'
                            : 'hover:bg-dev-line'}"
                        aria-pressed={isShown}
                        onclick={() => handleTogglePart(part.id)}
                    >
                        {part.title}
                    </button>
                {/each}
            </div>
        {:else if !isJumpPage && !isLoadingPage}
            <!-- Keeps any open picker open, so its theme can be compared too -->
            <div
                class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
                role="group"
                aria-label="Theme"
                data-keep-picker
            >
                <span class="px-6 text-dev-muted">Theme</span>
                {#each themes as theme (theme.id)}
                    {@const isCurrent = ui.theme === theme.id}
                    <button
                        class="h-16 px-8
                            {isCurrent
                            ? 'bg-dev-text text-dev-bg'
                            : 'hover:bg-dev-line'}"
                        aria-pressed={isCurrent}
                        onclick={() => (ui.theme = theme.id)}
                    >
                        {theme.title}
                    </button>
                {/each}
            </div>

            <!-- TF2 shows the Notifications button only when there's one -->
            <div
                class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
                role="group"
                aria-label="Notification"
            >
                <span class="px-6 text-dev-muted">Notification</span>
                {#each [true, false] as hasNotification (hasNotification)}
                    {@const isCurrent = ui.hasNotification === hasNotification}
                    <button
                        class="h-16 px-8
                            {isCurrent
                            ? 'bg-dev-text text-dev-bg'
                            : 'hover:bg-dev-line'}"
                        aria-pressed={isCurrent}
                        onclick={() => (ui.hasNotification = hasNotification)}
                    >
                        {hasNotification ? "Shown" : "Hidden"}
                    </button>
                {/each}
            </div>

            <!-- Linux shows the Broken on Linux tags, like [$LINUX] in TF2 -->
            <div
                class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
                role="group"
                aria-label="Platform"
                data-keep-picker
            >
                <span class="px-6 text-dev-muted">Platform</span>
                {#each platforms as platform (platform)}
                    {@const isCurrent = ui.platform === platform}
                    <button
                        class="h-16 px-8
                            {isCurrent
                            ? 'bg-dev-text text-dev-bg'
                            : 'hover:bg-dev-line'}"
                        aria-pressed={isCurrent}
                        onclick={() => (ui.platform = platform)}
                    >
                        {platform}
                    </button>
                {/each}
            </div>
        {/if}

        <div
            class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
            role="group"
            aria-label="Screen shape"
        >
            <span class="px-6 text-dev-muted">Screen</span>
            {#each screenShapes as shape (shape.id)}
                {@const isCurrent = ui.screen === shape.id}
                <button
                    class="h-16 px-8
                        {isCurrent
                        ? 'bg-dev-text text-dev-bg'
                        : 'hover:bg-dev-line'}"
                    aria-pressed={isCurrent}
                    onclick={() => (ui.screen = shape.id)}
                >
                    {shape.id}
                </button>
            {/each}
        </div>
    </div>
</div>

{#snippet Choice<Id>(
    title: string,
    options: readonly { id: Id; title: string }[],
    current: Id,
    onpick: (id: Id) => void,
)}
    <div
        class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
        role="group"
        aria-label={title}
    >
        <span class="px-6 text-dev-muted">{title}</span>
        {#each options as option (option.id)}
            {@const isCurrent = option.id === current}
            <button
                class="h-16 px-8
                    {isCurrent
                    ? 'bg-dev-text text-dev-bg'
                    : 'hover:bg-dev-line'}"
                aria-pressed={isCurrent}
                onclick={() => onpick(option.id)}
            >
                {option.title}
            </button>
        {/each}
    </div>
{/snippet}

<style>
    /*
     * Listed as bold so the browser doesn't add its own bold to it. Only the
     * Arial fallback needs to be bold.
     */
    @font-face {
        font-family: "Local Coolvetica";
        src: local("Coolvetica Italic Italic"), local("CoolveticaItalicItalic"),
            url("../lib/assets/fonts/coolvetica_italic.otf");
        font-style: italic;
        font-weight: 700;
    }

    /* The old menu's font, which comes with the HUD. The copies from the HUD
       are for browsers that don't have it installed. */
    @font-face {
        font-family: "Local Coolvetica Bold";
        src: local("Coolvetica Rg Bold"), local("CoolveticaRg-Bold"),
            local("coolvetica_rg_bold"),
            url("../lib/assets/fonts/coolvetica_regular_bold.ttf");
        font-weight: 1 1000;
    }

    /* The HUD's crosshairs. Any weight, so the browser doesn't make them bolder. */
    @font-face {
        font-family: "TF2 Crosshairs";
        src: url("../lib/assets/fonts/tf2crosshairs.ttf");
        font-weight: 1 1000;
    }

    /* The names of the NK57 font that comes with the HUD */
    @font-face {
        font-family: "Local NK57";
        src: local("NK57MonospaceScRg-Regular");
    }

    /*
     * The HUD's other font choices, copied from it. Any weight, so the browser
     * doesn't add its own bold. Bahnschrift and Comic Sans come with Windows,
     * so they aren't copied, and use similar fonts elsewhere.
     */
    @font-face {
        font-family: "Local Steelfish";
        src: url("../lib/assets/fonts/steelfish_italic.otf");
        font-weight: 1 1000;
    }
    @font-face {
        font-family: "Local Renogare";
        src: url("../lib/assets/fonts/renogare.ttf");
        font-weight: 1 1000;
    }
    @font-face {
        font-family: "Local Square";
        src: url("../lib/assets/fonts/square_edit.ttf");
        font-weight: 1 1000;
    }
    @font-face {
        font-family: "Local HandelGothic";
        src: url("../lib/assets/fonts/handelgothic.ttf");
        font-weight: 1 1000;
    }
    @font-face {
        font-family: "Local Surface";
        src: url("../lib/assets/fonts/surface_medium.otf");
        font-weight: 1 1000;
    }
    @font-face {
        font-family: "Local Eternal";
        src: url("../lib/assets/fonts/EternalUi2Regular-rglwx.ttf");
        font-weight: 1 1000;
    }
    @font-face {
        font-family: "Local Minecraft";
        src: url("../lib/assets/fonts/1_Minecraft-Regular.otf");
        font-weight: 1 1000;
    }
    @font-face {
        font-family: "Local TF2 Build";
        src: url("../lib/assets/fonts/tf2build.ttf");
        font-weight: 1 1000;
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
</style>
