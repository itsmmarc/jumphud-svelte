<script lang="ts">
    import type { Snippet } from "svelte";
    import { slide } from "svelte/transition";

    type Props = { title?: string; class?: string; children?: Snippet };
    let { title, class: styleClass, children }: Props = $props();

    let isOpen = $state(false); // default to false for TF2 parity
</script>

<section class="relative">
    <button class="w-full" onclick={() => (isOpen = !isOpen)}>
        <h1 class="text-5xl text-left">{title}</h1>
        <span class="absolute right-0 top-0 m-2 text-4xl"> ⏷ </span>
        <hr />
    </button>
    {#if isOpen && children}
        <section transition:slide class="{styleClass} mb-4 flex flex-col gap-2">
            {@render children()}
        </section>
    {/if}
</section>
