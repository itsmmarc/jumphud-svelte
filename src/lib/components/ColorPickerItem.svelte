<script lang="ts">
    import ColorPicker from "./ColorPicker.svelte";
    import { type M0reColor } from "$lib/m0reColors";
    import AlignMiddle from "./AlignMiddle.svelte";

    type Props = { title: string; defaultColor?: M0reColor };
    let { title, defaultColor }: Props = $props();
</script>

<div class="flex">
    <ColorPicker {defaultColor} />
    <h3 class="ml-2 text-2xl">
        <AlignMiddle>
            <span>{title}</span>
        </AlignMiddle>
    </h3>
</div>
