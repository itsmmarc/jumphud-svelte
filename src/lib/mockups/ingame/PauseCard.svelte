<script lang="ts">
    import NotificationTag from "./NotificationTag.svelte";
    import ThemedHeader from "./ThemedHeader.svelte";
    import { font } from "./hud";
    import { menuTools } from "./tools.svelte";
    import { ui } from "../settings.svelte";

    // A classic pause screen: one card in the middle with big buttons. HUD
    // Settings is the widest and tallest, the game menus are a 2 x 2 grid,
    // and Disconnect and Quit share the last row, with the danger hover
    // (menu-exit). The title bar has the logo, the notification tag in the
    // middle, and the tool icons on the right. Hiding the tag leaves the
    // middle empty, which reads fine.
    //
    // Every button here lights its lamp along the bottom, like other grids
    // (menu-glyph), not on the left like the list menus (main-menu).
    //
    // 230 wide (c-115), 130 down, so it sits between the Casual dashboard
    // (y 0 to 26) and the hotbar.
    type Props = { onhudsettings: () => void };
    let { onhudsettings }: Props = $props();

    const button =
        "menu-button flex items-center justify-center border border-dev-control bg-dev-bg font-bold whitespace-nowrap text-dev-text hover:bg-dev-hover hover:text-dev-on-hover";
</script>

<div class="absolute top-130 left-[calc(50%-var(--spacing)*115)] w-230">
    <div
        class="menu-frame flex flex-col border border-dev-line bg-dev-bg text-dev-text"
        data-panels={ui.panels}
    >
        <ThemedHeader title="JumpHUD" hasLogo>
            {#snippet center()}
                {#if ui.hasNotification}
                    <NotificationTag class="h-14" />
                {/if}
            {/snippet}
            {#each menuTools as tool (tool.tip)}
                <button
                    class="menu-item menu-glyph grid size-18 place-items-center hover:bg-dev-hover hover:text-dev-on-hover"
                    data-tip={tool.tip}
                    aria-label={tool.tip}
                >
                    <span style:font={font(tool.font, 13)} aria-hidden="true"
                        >{tool.label}</span
                    >
                </button>
            {/each}
        </ThemedHeader>

        <nav class="grid grid-cols-2 gap-4 p-8" aria-label="Menu">
            <button
                class="{button} col-span-2 h-30 text-u-15"
                onclick={onhudsettings}
                ><span class="menu-heading">HUD Settings</span></button
            >

            <button class="{button} h-24 text-u-12"
                ><span class="menu-heading">Items</span></button
            >
            <div class="flex gap-4">
                <button class="{button} h-24 flex-1 text-u-12"
                    ><span class="menu-heading">Servers</span></button
                >
                <!-- Create: opens the create server dialog -->
                <button
                    class="{button} h-24 w-22 shrink-0 text-u-14"
                    data-tip="Create Server"
                    aria-label="Create Server">+</button
                >
            </div>
            <button class="{button} h-24 text-u-12"
                ><span class="menu-heading">Settings</span></button
            >
            <button class="{button} h-24 text-u-12"
                ><span class="menu-heading">Adv. Settings</span></button
            >

            <div class="col-span-2 my-2 border-t border-dev-line"></div>

            <button class="menu-exit {button} h-22 text-u-11"
                ><span class="menu-heading">Disconnect</span></button
            >
            <button class="menu-exit {button} h-22 text-u-11"
                ><span class="menu-heading">Quit</span></button
            >
        </nav>
    </div>
</div>
