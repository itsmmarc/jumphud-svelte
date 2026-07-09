<script lang="ts">
    type Props = { name: string };
    let { name }: Props = $props();
</script>

<input
    type="checkbox"
    class="bg-black border-2 border-white ring-0 outline-0 p-3 m-1"
    {name}
    checked
/>
