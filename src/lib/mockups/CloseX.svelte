<script lang="ts">
    type Props = { label: string; onclick: () => void };
    let { label, onclick }: Props = $props();
</script>

<button
    class="menu-close grid size-24 shrink-0 place-items-center text-u-13 font-bold hover:bg-dev-hover hover:text-dev-on-hover"
    aria-label={label}
    {onclick}>✕</button
>
