<script lang="ts">
    type Props = {
        label: string;
        onclick: () => void;
        /** A button like Reset All, for the menu's header. Otherwise it's a
            flat square, like the picker panel's. */
        isButton?: boolean;
    };
    let { label, onclick, isButton = false }: Props = $props();
</script>

<!-- As a button, it's as tall as Reset All, and themes style it like their
     other buttons. The HUD's CloseButton is 18 x 18, like its Reset All. -->
<button
    class="menu-close grid shrink-0 place-items-center font-bold hover:bg-dev-hover hover:text-dev-on-hover
        {isButton
        ? 'menu-button size-20 border border-dev-control bg-dev-bg text-u-11'
        : 'size-24 text-u-13'}"
    aria-label={label}
    {onclick}>✕</button
>
