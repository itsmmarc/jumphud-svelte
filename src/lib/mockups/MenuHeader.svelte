<script lang="ts">
    import type { Snippet } from "svelte";
    import CloseX from "./CloseX.svelte";
    import ResetAll from "./ResetAll.svelte";

    type Props = {
        /** Shown beside the title, such as page tabs. */
        children?: Snippet;
        /** Back to the pause menu */
        onclose: () => void;
    };
    let { children, onclose }: Props = $props();
</script>

<header
    class="menu-header menu-texture flex h-36 shrink-0 items-stretch border-b border-dev-line bg-dev-surface"
>
    <h1 class="menu-heading flex items-center px-10 text-u-24 font-bold">
        HUD Settings
    </h1>
    {@render children?.()}
    <div class="ml-auto flex items-center gap-8 pr-6">
        <!-- hud version -->
        <span class="text-u-8 text-dev-muted" aria-hidden="true">v3.0.0</span>
        <ResetAll />
        <CloseX label="Close HUD Settings" onclick={onclose} isButton />
    </div>
</header>
