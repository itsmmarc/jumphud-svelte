<script lang="ts">
    import { cssColor, values } from "./settings.svelte";

    // Sized in em, so the parent's font size sets the scale.
    type Props = { cls: "soldier" | "demoman" };
    let { cls }: Props = $props();

    const sample: Record<string, string> = {
        "Horizontal Speedo": "1100",
        "Vertical Speedo": "900",
        "Absolute Speedo": "1421",
        Heighto: "512",
    };
    const scale: Record<string, number> = { Small: 1, Medium: 1.2, Large: 1.4 };

    let slots = $derived(
        (cls === "soldier" ? [1, 2, 3, 4] : [1, 2, 3]).map((n) =>
            String(values[`${cls}${n}`]),
        ),
    );
</script>

<div
    class="text-center leading-none font-bold tabular-nums"
    style:font-size="{scale[String(values.speedoSize)]}em"
>
    {#each slots as slot, i (i)}
        <div
            class="h-[1.1em] {values.speedoRainbow ? 'dev-rainbow' : ''}"
            style:color={cssColor(
                slot === "Heighto" ? "heightoMain" : "speedoMain",
            )}
            style:text-shadow={values.speedoShadows
                ? "0.06em 0.06em 0 black"
                : "none"}
        >
            {sample[slot] ?? ""}
        </div>
    {/each}
</div>
