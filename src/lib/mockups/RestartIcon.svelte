<script lang="ts">
    type Props = { class?: string };
    let { class: className = "" }: Props = $props();
</script>

<!--
    A clockwise circular arrow in a 12-unit box: a 300 degree arc with a gap at
    the top, from 60 degrees round to 120, and an arrowhead there. In TF2, "R"
    in JH Menu Glyphs (the HUD's tools/make_menu_font.py draws the same shape).
-->
<svg
    class="size-12 shrink-0 {className}"
    viewBox="0 0 12 12"
    aria-hidden="true"
>
    <path
        d="M7.65 3.14 A3.3 3.3 0 1 1 4.35 3.14"
        fill="none"
        stroke="currentColor"
        stroke-width="1.1"
    />
    <path d="M5.74 2.34 L3.6 1.84 L5.1 4.44 Z" fill="currentColor" />
</svg>
