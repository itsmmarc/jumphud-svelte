<script lang="ts">
    import type { Snippet } from "svelte";
    import { goto } from "$app/navigation";
    import CloseX from "./CloseX.svelte";

    type Props = {
        /** Shown beside the title, such as page tabs. */
        children?: Snippet;
    };
    let { children }: Props = $props();
</script>

<header
    class="dev-grid flex h-36 shrink-0 items-stretch border-b border-dev-line bg-dev-surface"
>
    <h1 class="flex items-center px-10 text-u-18 font-bold">HUD Settings</h1>
    {@render children?.()}
    <div class="ml-auto flex items-center gap-8 pr-6">
        <span class="text-u-8 text-dev-muted" aria-hidden="true">128.128</span>
        <CloseX label="Close HUD settings" onclick={() => goto("/")} />
    </div>
</header>
