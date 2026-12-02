<script lang="ts">
    import type { Snippet } from "svelte";
    import logo from "$lib/assets/ingame/jumphud-logo.png";

    // A themed window's title bar, like the HUD settings menu's. The logo is
    // CasualToggle_Jump, which switches to casual mode.
    type Props = {
        title: string;
        /** Height in units */
        tall?: number;
        hasLogo?: boolean;
        /** Shown on the right */
        children?: Snippet;
    };
    let { title, tall = 24, hasLogo = false, children }: Props = $props();
</script>

<header
    class="menu-header menu-texture flex shrink-0 items-center gap-6 border-b border-dev-line bg-dev-surface px-6"
    style:height="calc(var(--spacing) * {tall})"
>
    {#if hasLogo}
        <button
            class="jump-logo size-16 shrink-0 bg-dev-text hover:bg-dev-accent"
            style:--logo="url({logo})"
            data-tip="Enable Casual Mode"
            aria-label="Enable Casual Mode"
        ></button>
    {/if}
    <h2 class="menu-heading text-u-14 font-bold whitespace-nowrap">
        {title}
    </h2>
    {#if children}
        <div class="ml-auto flex items-center">{@render children()}</div>
    {/if}
</header>

<style>
    .jump-logo {
        mask: var(--logo) center / contain no-repeat;
    }
</style>
