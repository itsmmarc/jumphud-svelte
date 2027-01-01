<script lang="ts">
    import type { Attachment } from "svelte/attachments";
    import { loadModel } from "./model";

    // A launcher spinning in place, like the HUD's RocketLauncherModel: the
    // game's own mesh, laid flat and turning about its middle, 12 seconds a turn
    // (tools/build_weapon_spin.py in the HUD). It fills its parent.
    type Props = {
        mesh: string;
        image: string;
        /** The model's origin_x */
        distance: number;
    };
    let { mesh, image, distance }: Props = $props();

    const turnTime = 12000;

    /** Lays the model's barrel (z) flat with its top (y) up, then turns it */
    function getTurn(angle: number) {
        const c = Math.cos(angle);
        const s = Math.sin(angle);
        return [-s, c, 0, 0, 0, 1, c, s, 0];
    }

    const spin: Attachment<HTMLCanvasElement> = (canvas) => {
        const isStill = matchMedia("(prefers-reduced-motion: reduce)");
        let isGone = false;
        let frame = 0;
        let destroy = () => {};

        loadModel(canvas, mesh, image, { distance, fov: 23.5 }).then((view) => {
            if (!view) return;
            destroy = view.destroy;
            if (isGone) return destroy();

            function draw(time: number) {
                const box = canvas.getBoundingClientRect();
                const wide = Math.round(box.width * devicePixelRatio);
                const tall = Math.round(box.height * devicePixelRatio);
                if (canvas.width !== wide || canvas.height !== tall) {
                    canvas.width = wide;
                    canvas.height = tall;
                }
                // Starts side on
                const turned = isStill.matches ? 0 : time / turnTime;
                view!.draw(getTurn((turned + 0.25) * Math.PI * 2));
                frame = requestAnimationFrame(draw);
            }
            frame = requestAnimationFrame(draw);
        });

        return () => {
            isGone = true;
            cancelAnimationFrame(frame);
            destroy();
        };
    };
</script>

<!-- "MouseInputEnabled" "0", so clicks go to the button under it -->
<canvas
    class="pointer-events-none absolute inset-0 size-full"
    aria-hidden="true"
    {@attach spin}
></canvas>
