<script lang="ts">
    import { font } from "./hud";
    import { menuTools } from "./tools.svelte";

    // The usual menu options as a themed list, grouped by importance: menus,
    // then status, then the exits last. Disconnect and Quit get the danger
    // hover (menu-exit), except in Old JumpHUD. The tool icons (Mute,
    // Achievements...) are the first row.
    type Props = { onhudsettings: () => void };
    let { onhudsettings }: Props = $props();

    const row =
        "menu-item flex h-18 w-full items-center px-8 text-left text-u-11 font-medium whitespace-nowrap";
    const hover = "hover:bg-dev-hover hover:text-dev-on-hover";
</script>

<nav class="main-menu flex flex-col py-4 text-dev-text" aria-label="Menu">
    <div class="flex px-4 pb-4">
        {#each menuTools as tool (tool.tip)}
            <button
                class="menu-item grid size-20 place-items-center {hover}"
                data-tip={tool.tip}
                aria-label={tool.tip}
            >
                <span style:font={font(tool.font, 15)} aria-hidden="true"
                    >{tool.label}</span
                >
            </button>
        {/each}
    </div>

    <div class="flex">
        <button class="{row} {hover}"
            ><span class="menu-heading">Servers</span></button
        >
        <!-- Create: opens the create server dialog -->
        <button
            class="menu-item grid h-18 w-20 shrink-0 place-items-center text-u-13 font-bold {hover}"
            data-tip="Create Server"
            aria-label="Create Server">+</button
        >
    </div>
    <button class="{row} {hover}"
        ><span class="menu-heading">Items</span></button
    >
    <button class="{row} {hover}"
        ><span class="menu-heading">Settings</span></button
    >
    <button class="{row} {hover}"
        ><span class="menu-heading">Adv. Settings</span></button
    >
    <button class="{row} {hover}" onclick={onhudsettings}
        ><span class="menu-heading">HUD Settings</span></button
    >

    <div class="mx-8 my-4 border-t border-dev-line"></div>

    <button class="{row} {hover}">
        <span class="menu-heading">Notifications</span>
        <span
            class="ml-auto grid h-12 min-w-12 place-items-center bg-dev-accent px-3 text-u-9 font-bold text-dev-bg"
            >1</span
        >
    </button>

    <div class="mx-8 my-4 border-t border-dev-line"></div>

    <button class="menu-exit {row} {hover}"
        ><span class="menu-heading">Disconnect</span></button
    >
    <button class="menu-exit {row} {hover}"
        ><span class="menu-heading">Quit</span></button
    >
</nav>
