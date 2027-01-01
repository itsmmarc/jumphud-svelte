<!--
    A pool of light on the floor and a glow above it, behind something a button has
    in front. Fills its parent. In TF2, it's the button's border_selected
    (Class_Launcher_Light in borders_scheme.res).
-->
<span class="light pointer-events-none absolute inset-0"></span>

<style>
    /* The light fades out evenly, because a sharper end shows as an edge in TF2
       on a dark map (tools/make_classmenu_textures.py) */
    .light {
        /* A pale version of the accent, like the menus' hover text */
        --light: 233 247 196;
        --pool:
            rgb(var(--light) / 0.6) 0%,
            rgb(var(--light) / 0.56) 15%,
            rgb(var(--light) / 0.452) 30%,
            rgb(var(--light) / 0.304) 45%,
            rgb(var(--light) / 0.157) 60%,
            rgb(var(--light) / 0.05) 75%,
            rgb(var(--light) / 0.004) 90%,
            rgb(var(--light) / 0) 100%;
        --glow:
            rgb(var(--light) / 0.42) 0%,
            rgb(var(--light) / 0.392) 15%,
            rgb(var(--light) / 0.316) 30%,
            rgb(var(--light) / 0.213) 45%,
            rgb(var(--light) / 0.11) 60%,
            rgb(var(--light) / 0.035) 75%,
            rgb(var(--light) / 0.003) 90%,
            rgb(var(--light) / 0) 100%;
        /* The middle of the pool. A whole pixel, or a line shows where the glows meet. */
        --pool-y: round(86%, 1px);
        /* The glow only goes up from the middle of the pool. Below that it has
           the pool's shape, so both end at the same edge. */
        background:
            radial-gradient(ellipse 46% 11% at 50% var(--pool-y), var(--pool)),
            radial-gradient(ellipse 46% 75.6% at 50% 100%, var(--glow)) top /
                100% var(--pool-y) no-repeat,
            radial-gradient(ellipse 46% 78.6% at 50% 0, var(--glow)) bottom /
                100% calc(100% - var(--pool-y)) no-repeat;
    }
</style>
