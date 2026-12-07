<script lang="ts">
    import { font } from "./hud";

    // Notifications_ShowButtonPanel as a small tag: the Hypnotize bell and
    // %noticount% (Notifications_CountLabel) on the theme's accent. TF2 shows
    // and hides the panel itself, so the page only draws it when
    // ui.hasNotification is on. Anything that should hide with it must be its
    // child.
    type Props = { count?: number; class?: string };
    let { count = 1, class: className = "" }: Props = $props();
</script>

<button
    class="menu-item flex items-center gap-3 bg-dev-accent px-4 text-dev-bg hover:bg-dev-hover hover:text-dev-on-hover {className}"
    data-tip="Notifications"
    aria-label="{count} notification{count === 1 ? '' : 's'}"
>
    <span style:font={font("HypnotizeIcons16", 10)} aria-hidden="true">X</span>
    <span class="text-u-10 font-bold">{count}</span>
</button>
