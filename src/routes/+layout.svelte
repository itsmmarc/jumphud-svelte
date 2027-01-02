<script lang="ts">
    import "../app.css";
    import "$lib/mockups/themes.css";
    import type { Snippet } from "svelte";
    import { page } from "$app/state";
    import favicon from "$lib/assets/favicon.svg";
    import {
        platforms,
        screenShapes,
        ui,
        values,
    } from "$lib/mockups/settings.svelte";
    import { hideableParts, inGameLayouts } from "$lib/mockups/hudLayouts";
    import {
        classMenuModes,
        teamSizes,
    } from "$lib/mockups/classmenu/classMenu";
    import { jumpBars, teamMenuServers } from "$lib/mockups/teammenu/teamMenu";
    import { pauseLayouts } from "$lib/mockups/ingame/layouts";
    import { slotMenus } from "$lib/mockups/ingame/slotMenus.svelte";
    import {
        scoreboardLayouts,
        scoreboardModes,
        scoreboardStyles,
    } from "$lib/mockups/scoreboard/scoreboard";
    import { mvmParts, mvmStates } from "$lib/mockups/mvm/mvmHud";
    import { themes } from "$lib/mockups/themes";
    import {
        upgradeClasses,
        upgradeCredits,
        upgradeStyles,
    } from "$lib/mockups/upgrades/upgrades";

    type Props = { children: Snippet };
    let { children }: Props = $props();

    // The pause menu (which opens HUD settings), the HUD's control test bed, the
    // whole in-game HUD in Casual mode and in MvM, Jump mode's with the slot key
    // menus, the loading screen, the scoreboard, the class and team selection, and
    // MvM's upgrade station
    const mockupPages = [
        { href: "/", title: "Pause menu" },
        { href: "/testbed", title: "Test bed" },
        { href: "/casual", title: "Casual HUD" },
        { href: "/mvm", title: "MvM HUD" },
        { href: "/jump", title: "Jump HUD" },
        { href: "/loading", title: "Loading screen" },
        { href: "/scoreboard", title: "Scoreboard" },
        { href: "/classes", title: "Class selection" },
        { href: "/team", title: "Team selection" },
        { href: "/upgrades", title: "MvM upgrades" },
    ];

    // The casual HUD page has its own layouts to compare
    let isCasualPage = $derived(page.url.pathname === "/casual");
    let isMvmPage = $derived(page.url.pathname === "/mvm");
    let isJumpPage = $derived(page.url.pathname === "/jump");
    let isLoadingPage = $derived(page.url.pathname === "/loading");
    let isScoreboardPage = $derived(page.url.pathname === "/scoreboard");
    let isClassesPage = $derived(page.url.pathname === "/classes");
    let isTeamPage = $derived(page.url.pathname === "/team");
    let isUpgradesPage = $derived(page.url.pathname === "/upgrades");

    type Control = {
        label: string;
        isDisabled?: boolean;
        options: { title: string; isCurrent: boolean; pick: () => void }[];
    };
    // cl_hud_minmode moves the MvM robots up
    let minmodeControl: Control = $derived({
        label: "Minmode",
        isDisabled: isScoreboardPage && ui.scoreboardMode !== "MvM",
        options: [false, true].map((isOn) => ({
            title: isOn ? "On" : "Off",
            isCurrent: ui.isMinmode === isOn,
            pick: () => (ui.isMinmode = isOn),
        })),
    });
    let layoutControl: Control = $derived({
        label: "Layout",
        isDisabled: ui.scoreboard !== "new",
        options: scoreboardLayouts.map((layout) => ({
            title: layout,
            isCurrent: values.scoreboardLayout === layout,
            pick: () => (values.scoreboardLayout = layout),
        })),
    });
    let statsControl: Control = $derived({
        label: "Detailed stats",
        isDisabled: ui.scoreboard !== "new" || ui.scoreboardMode === "Jump",
        options: [true, false].map((isOn) => ({
            title: isOn ? "On" : "Off",
            isCurrent: values.scoreboardDetails === isOn,
            pick: () => (values.scoreboardDetails = isOn),
        })),
    });
    let pingControl: Control = $derived({
        label: "Ping",
        options: [false, true].map((isText) => ({
            title: isText ? "Text" : "Icons",
            isCurrent: values.scoreboardPing === isText,
            pick: () => (values.scoreboardPing = isText),
        })),
    });
    let scoreboardControls: Control[] = $derived([
        {
            label: "Style",
            options: scoreboardStyles.map((style) => ({
                title: style.title,
                isCurrent: ui.scoreboard === style.id,
                pick: () => (ui.scoreboard = style.id),
            })),
        },
        {
            label: "Mode",
            options: scoreboardModes.map((mode) => ({
                title: mode,
                isCurrent: ui.scoreboardMode === mode,
                pick: () => (ui.scoreboardMode = mode),
            })),
        },
        minmodeControl,
        layoutControl,
        statsControl,
        // MvM's list always has text
        ...(ui.scoreboardMode === "MvM" ? [] : [pingControl]),
    ]);

    let mvmControls: Control[] = $derived([
        {
            label: "Moment",
            options: mvmStates.map((state) => ({
                title: state.title,
                isCurrent: ui.mvmState === state.id,
                pick: () => (ui.mvmState = state.id),
            })),
        },
        {
            label: "MvM parts",
            options: mvmParts.map((part) => ({
                title: part.title,
                isCurrent: !ui.hudHidden.includes(part.id),
                pick: () => handleTogglePart(part.id),
            })),
        },
        minmodeControl,
    ]);

    let modeControl: Control = $derived({
        label: "Mode",
        options: classMenuModes.map((mode) => ({
            title: mode,
            isCurrent: ui.menuMode === mode,
            pick: () => (ui.menuMode = mode),
        })),
    });
    let classControls: Control[] = $derived([
        modeControl,
        // HUD Settings > General > Class Menu
        {
            label: "3D models",
            options: [true, false].map((isOn) => ({
                title: isOn ? "On" : "Off",
                isCurrent: values.classModels === isOn,
                pick: () => (values.classModels = isOn),
            })),
        },
        {
            label: "Team size",
            options: teamSizes.map(({ title }) => ({
                title,
                isCurrent: ui.classMenuTeams[ui.menuMode] === title,
                pick: () => (ui.classMenuTeams[ui.menuMode] = title),
            })),
        },
    ]);
    let teamControls: Control[] = $derived([
        modeControl,
        {
            label: "Jump bar",
            isDisabled: ui.menuMode !== "Jump",
            options: jumpBars.map((bar) => ({
                title: bar.title,
                isCurrent: ui.jumpBar === bar.id,
                pick: () => (ui.jumpBar = bar.id),
            })),
        },
        {
            label: "Players",
            options: teamMenuServers.map(({ title }) => ({
                title,
                isCurrent: ui.teamMenuServer === title,
                pick: () => (ui.teamMenuServer = title),
            })),
        },
    ]);

    // Everything but the style starts the upgrades over
    let upgradeControls: Control[] = $derived([
        {
            label: "Style",
            options: upgradeStyles.map((style) => ({
                title: style.title,
                isCurrent: ui.upgradeStyle === style.id,
                pick: () => (ui.upgradeStyle = style.id),
            })),
        },
        {
            label: "Class",
            options: upgradeClasses.map((title) => ({
                title,
                isCurrent: ui.upgradeClass === title,
                pick: () => (ui.upgradeClass = title),
            })),
        },
        {
            label: "Credits",
            options: upgradeCredits.map((credits) => ({
                title: String(credits),
                isCurrent: ui.upgradeCredits === credits,
                pick: () => (ui.upgradeCredits = credits),
            })),
        },
        {
            label: "Earlier upgrades",
            options: [true, false].map((isOn) => ({
                title: isOn ? "Some" : "None",
                isCurrent: ui.hasUpgrades === isOn,
                pick: () => (ui.hasUpgrades = isOn),
            })),
        },
        {
            label: "Canteen",
            options: [true, false].map((isOn) => ({
                title: isOn ? "Equipped" : "None",
                isCurrent: ui.hasCanteen === isOn,
                pick: () => (ui.hasCanteen = isOn),
            })),
        },
    ]);

    /** The pages whose controls are all lists like the ones above */
    let pageControls: Control[] | null = $derived(
        isScoreboardPage
            ? scoreboardControls
            : isMvmPage
              ? mvmControls
              : isClassesPage
                ? classControls
                : isTeamPage
                  ? teamControls
                  : isUpgradesPage
                    ? upgradeControls
                    : null,
    );

    let screenWide = $derived(
        screenShapes.find((s) => s.id === ui.screen)!.wide,
    );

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

<!-- Every page's screen is --screen-spacing per TF2 unit, so they're all the same
     size. The page list and the controls below have fixed space, so nothing
     moves between pages. -->
<div
    class="stage fixed inset-0 grid grid-cols-[--spacing(100)_minmax(0,1fr)] grid-rows-[minmax(0,1fr)_--spacing(69)] bg-dev-bg"
    style:--screen-wide={screenWide}
>
    <nav
        class="row-span-2 m-6 flex flex-col gap-2 self-start border border-dev-line bg-dev-surface p-2 text-u-9 font-medium text-dev-text"
        aria-label="Mockup page"
    >
        {#each mockupPages as mockupPage (mockupPage.href)}
            {@const isCurrent = page.url.pathname === mockupPage.href}
            <a
                class="flex h-16 items-center px-8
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

    <div class="grid place-items-center">
        <!-- Only themes the menu, so the buttons always look the same -->
        <div class="contents" data-theme={ui.theme}>
            {@render children()}
        </div>
    </div>

    <!-- For comparing the mockups. Not part of the HUD menu. Takes up
         to three rows. Theme only changes the HUD settings menu, not the pause
         menu, which copies the HUD as it is. -->
    <div
        class="flex flex-wrap content-start justify-center gap-x-8 gap-y-2 text-u-9 font-medium text-dev-text"
    >
        {#if isJumpPage}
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
        {:else if pageControls}
            {#each pageControls as control (control.label)}
                <div
                    class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2
                        {control.isDisabled ? 'opacity-40' : ''}"
                    role="group"
                    aria-label={control.label}
                >
                    <span class="px-6 text-dev-muted">{control.label}</span>
                    {#each control.options as option (option.title)}
                        <button
                            class="h-16 px-8
                                {option.isCurrent
                                ? 'bg-dev-text text-dev-bg'
                                : 'enabled:hover:bg-dev-line'}"
                            disabled={control.isDisabled}
                            aria-pressed={option.isCurrent}
                            onclick={option.pick}
                        >
                            {option.title}
                        </button>
                    {/each}
                </div>
            {/each}
        {:else if !isLoadingPage}
            <div
                class="flex items-center gap-2 border border-dev-line bg-dev-surface p-2"
                role="group"
                aria-label={isCasualPage
                    ? "Casual HUD layout"
                    : "Pause menu layout"}
            >
                <span class="px-6 text-dev-muted">Layout</span>
                {#each isCasualPage ? inGameLayouts : pauseLayouts as layout (layout.id)}
                    {@const isCurrent =
                        layout.id ===
                        (isCasualPage ? ui.hudLayout : ui.pauseLayout)}
                    <button
                        class="h-16 px-8
                            {isCurrent
                            ? 'bg-dev-text text-dev-bg'
                            : 'hover:bg-dev-line'}"
                        aria-pressed={isCurrent}
                        onclick={() => {
                            if (isCasualPage) ui.hudLayout = layout.id;
                            else ui.pauseLayout = layout.id;
                        }}
                    >
                        {layout.title}
                    </button>
                {/each}
            </div>
        {/if}

        {#if isCasualPage || isMvmPage}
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
        {:else if !isJumpPage && !isLoadingPage && !pageControls}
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
        --screen-spacing: min(
            100vh * 0.85 / 480,
            (100vw - var(--spacing) * 106) / var(--screen-wide)
        );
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
