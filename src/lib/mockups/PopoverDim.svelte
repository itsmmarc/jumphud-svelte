<script lang="ts">
    import { ui } from "./settings.svelte";

    // Put this directly inside the TF2 screen. While a picker is open, it dims
    // the whole screen except the open popover, like the HUD: there the Catch
    // behind each popup and the PopoverDim panels around the list paint
    // Menu_Popover_Dim ("0 0 0 77", which TF2 shows like black 15%).
    //
    // One layer over everything with a hole cut where the popover is, since
    // some themes isolate the menu frame, so a z-index can't put a dim between
    // a popover and the rest of the menu. The hole follows the popover as the
    // list scrolls, and is cut off where the popover is.
    let element: HTMLDivElement | undefined = $state();
    let hole = $state("");

    $effect(() => {
        if (ui.picker === null || !element) {
            hole = "";
            return;
        }
        const dim = element;
        let frame = requestAnimationFrame(update);

        function update() {
            const box = dim.getBoundingClientRect();
            const popover = dim.parentElement?.querySelector(".menu-popover");
            let path = "";
            if (popover) {
                let { left, top, right, bottom } =
                    popover.getBoundingClientRect();
                // Cut off by anything that clips it, like the scrolling list
                for (
                    let parent = popover.parentElement;
                    parent && parent !== dim.parentElement;
                    parent = parent.parentElement
                ) {
                    if (getComputedStyle(parent).overflow === "visible")
                        continue;
                    const clip = parent.getBoundingClientRect();
                    left = Math.max(left, clip.left);
                    top = Math.max(top, clip.top);
                    right = Math.min(right, clip.right);
                    bottom = Math.min(bottom, clip.bottom);
                }
                const x = left - box.left;
                const y = top - box.top;
                const w = Math.max(0, right - left);
                const h = Math.max(0, bottom - top);
                path = `M${x} ${y}h${w}v${h}h${-w}Z`;
            }
            hole = popover
                ? `path(evenodd, "M0 0H${box.width}V${box.height}H0Z${path}")`
                : "";
            frame = requestAnimationFrame(update);
        }

        return () => cancelAnimationFrame(frame);
    });
</script>

<div
    bind:this={element}
    class="pointer-events-none absolute inset-0 z-35 bg-black/15
        {hole ? '' : 'invisible'}"
    style:clip-path={hole || undefined}
    aria-hidden="true"
></div>
