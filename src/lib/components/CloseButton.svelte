<script lang="ts">
    import type { MouseEventHandler } from "svelte/elements";

    type Props = {
        class?: string;
        size?: "small" | "medium" | "large";
        onclick?: MouseEventHandler<HTMLButtonElement>;
    };
    let { class: styleClass, size = "medium", onclick }: Props = $props();
</script>

<button
    class="
        {styleClass}
        {size == 'small'
        ? 'w-6 h-6'
        : size == 'medium'
          ? 'w-10 h-10 text-3xl'
          : size == 'large'
            ? 'w-14 h-14 text-5xl'
            : ''}
        text-center border-2
        bg-red-600 border-t-red-200 border-l-red-200 border-b-red-950 border-r-red-950
        hover:bg-red-800 hover:border-t-red-950 hover:border-l-red-950 hover:border-b-red-200 hover:border-r-red-200
        active:bg-red-900 active:border-t-red-950 active:border-l-red-950 active:border-b-red-200 active:border-r-red-200
    "
    {onclick}
>
    ✖
</button>
