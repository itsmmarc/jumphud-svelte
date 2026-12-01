<script lang="ts">
    type Props = { label: string; onclick: () => void };
    let { label, onclick }: Props = $props();
</script>

<button
    class="grid size-24 shrink-0 place-items-center text-u-13 font-bold hover:bg-dev-text hover:text-dev-bg"
    aria-label={label}
    {onclick}>✕</button
>
