<script lang="ts">
    import Checkbox from "./Checkbox.svelte";

    type Props = { title: string };
    let { title }: Props = $props();
</script>

<div class="flex">
    <Checkbox name={title} />
    <h3 class="ml-2 text-2xl min-w-35">{title}</h3>
</div>
