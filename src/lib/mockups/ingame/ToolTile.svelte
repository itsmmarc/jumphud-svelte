<script lang="ts">
    import { font } from "./hud";
    import { hasState, pressTool, toggles, type Tool } from "./tools.svelte";

    // An icon button in a themed tile grid (menu-segments). It fills its grid
    // cell. Letter icons (the Tempus speedos) use the theme's font instead of
    // Coolvetica, so they match the labels.
    //
    // Each theme styles the tiles (menu-option): raised, sunk in while held,
    // and sunk in with its selected look while a toggle is on (aria-pressed).
    // The Old theme is flat, so they only fill.
    //
    // Only toggles the HUD can know the state of ("cvar" and "log") show it,
    // and they look the same either way: a dimmed icon while off, and the
    // theme's on look while on. Server toggles and actions are never on, and
    // always have a full icon (see ToolKind in tools.svelte.ts). In TF2
    // (user-tested with a cvar toggle, resource/ui/custom/cvt/ in the HUD):
    // - "cvar": stacked CvarToggleCheckButtons with mouse input off follow the
    //   real cvar. CheckButton never paints a background, so each layer is
    //   text: filled squares (Marlett "g") for the fill and edges, the same
    //   square blurred for the sunk-in shadow, then the icon.
    // - "log": the same layers, with their colors set by the logged file.
    // - Both: a click-through button on top runs the command. Its glyph is
    //   invisible until hovered, so hover can only brighten the icon, even
    //   while a toggle is on. It also draws the hover and held borders.
    // Gradients would be solid colors in TF2, since the layers are text.
    type Props = {
        tool: Tool;
        /** The icon's cell height, in units */
        size: number;
        /** A letter's em size, in units */
        letterSize?: number;
        /**
         * For a saved setting instead of the hotbar's own button, like the
         * speedos to enable on spawn. The HUD saves these itself, so they show
         * their state, even for a server toggle.
         */
        saved?: {
            isOn: boolean;
            name: string;
            /** The pause menu's tooltip, instead of the browser's */
            tip?: string;
            onpress: () => void;
        };
    };
    let { tool, size, letterSize = size * 0.8, saved }: Props = $props();

    let isLetter = $derived(tool.font === "Menu_Medium");
    let showsState = $derived(!!saved || hasState(tool));
    let isOn = $derived(saved ? saved.isOn : showsState && toggles[tool.id]);
</script>

<button
    class="tool-tile menu-option grid min-w-0 place-items-center
        {isOn
        ? 'bg-dev-selected text-dev-on-selected'
        : 'bg-dev-bg text-dev-text hover:bg-dev-hover hover:text-dev-on-hover'}"
    data-dim={showsState && !isOn}
    data-tip={saved ? saved.tip : tool.tip}
    title={saved && !saved.tip ? tool.name : undefined}
    aria-label={saved?.name ?? tool.tip}
    aria-pressed={showsState ? isOn : undefined}
    onclick={() => (saved ? saved.onpress() : pressTool(tool))}
>
    <span class="tool-icon grid place-items-center" aria-hidden="true">
        {#if isLetter}
            <span
                class="menu-heading leading-none font-bold"
                style:font-size="calc(var(--spacing) * {letterSize})"
                >{tool.label}</span
            >
        {:else}
            <span style:font={font(tool.font, size)}>{tool.label}</span>
        {/if}
    </span>
</button>

<style>
    /* An icon's box can be wider than its tile (the tile fonts' glyphs are a
       tile wide, at a size that doesn't match the cell exactly), so it
       would take clicks meant for the next tile. Clicks go to the tile. */
    .tool-icon {
        pointer-events: none;
    }

    /* Toggles that are off. Hover brightens them, so they don't read as
       disabled. */
    .tool-tile[data-dim="true"] .tool-icon {
        opacity: 0.4;
    }

    .tool-tile[data-dim="true"]:hover .tool-icon {
        opacity: 0.75;
    }

    /* Dev Keys: a dark bar along the bottom while not on, like the HUD (its
       lamp layer's off color). The green lamp replaces it when on. Both are 2
       thick, as in the HUD, where a layer's bounds set the thickness. */
    :global([data-theme="dev-keys"]) .tool-tile[aria-pressed="true"] {
        box-shadow:
            inset 0 calc(var(--spacing) * -2) var(--color-dev-accent),
            var(--sunken);
    }

    :global([data-theme="dev-keys"]) .tool-tile:not([aria-pressed="true"]) {
        --bar: inset 0 calc(var(--spacing) * -2) rgb(39 41 34);
        box-shadow: var(--bar), var(--raised);

        /* The hover lamp is 2 thick too, as in the HUD's hover image */
        &:hover {
            box-shadow:
                inset 0 calc(var(--spacing) * -2) rgb(143 195 31 / 0.6),
                var(--raised);
        }

        &:active {
            box-shadow: var(--sunken), var(--bar);
        }
    }

    /* In TF2, the hover glyph is drawn over the icon whatever its state, so
       a toggle that's on shows the hover color too */
    .tool-tile[aria-pressed="true"]:hover .tool-icon {
        color: var(--color-dev-on-hover);
    }
</style>
