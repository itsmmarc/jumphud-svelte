<script lang="ts">
    import AlignMiddle from "./AlignMiddle.svelte";

    type Option = { label: string; image?: string };

    type Props = {
        name: string;
        size?: "small" | "medium" | "large";
        opts: Option[];
    };
    let { name, size = "medium", opts }: Props = $props();
</script>

<div class="flex gap-2">
    {#each opts as opt, i (i)}
        {@render RadioButton(opt)}
    {/each}
</div>

{#snippet RadioButton(opt: Option)}
    <label
        class="flex flex-col
        {size == 'small'
            ? 'w-40 h-25'
            : size == 'medium'
              ? 'w-50 h-30'
              : size == 'large'
                ? 'w-70 h-40'
                : ''}
            border-2 border-gray-800 hover:border-gray-300
            has-[input:checked]:border-red-600
            text-center
            bg-black"
    >
        <input type="radio" class="hidden" id={opt.label} {name} />
        <div class="grow relative max-h-[calc(100%-1.5rem)] bg-gray-500">
            {#if opt.image}
                <img
                    class="object-cover w-full h-full"
                    src={opt.image}
                    alt={opt.label}
                />
            {/if}
        </div>
        <div class="h-6">{opt.label}</div>
    </label>
{/snippet}
