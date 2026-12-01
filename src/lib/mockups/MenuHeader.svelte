<script lang="ts">
    import type { Snippet } from "svelte";
    import CloseX from "./CloseX.svelte";
    import ResetAll from "./ResetAll.svelte";

    type Props = {
        /** Shown beside the title, such as page tabs. */
        children?: Snippet;
    };
    let { children }: Props = $props();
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
        <span class="text-u-8 text-dev-muted" aria-hidden="true">3.0.0</span>
        <ResetAll />
        <!-- Closes the menu in TF2. There's nothing to go back to here. -->
        <CloseX label="Close HUD settings" onclick={() => {}} />
    </div>
</header>
