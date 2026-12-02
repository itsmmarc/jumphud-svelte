<script lang="ts">
    import { font } from "./hud";
    import { hasState, pressTool, toggles, type Tool } from "./tools.svelte";

    // An icon button in a themed tile grid (menu-segments). It fills its grid
    // cell. Letter icons (the Tempus speedos) use the theme's font instead of
    // Coolvetica, so they match the labels.
    //
    // Toggles the HUD can know the state of ("cvar" and "log") look selected
    // while on, like the HUD settings menu's options. Server toggles and
    // actions look the same either way (see ToolKind in tools.svelte.ts).
    type Props = {
        tool: Tool;
        /** The icon's cell height, in units */
        size: number;
    };
    let { tool, size }: Props = $props();

    let isLetter = $derived(tool.font === "Menu_Medium");
    let isOn = $derived(hasState(tool) && toggles[tool.id]);
</script>

<button
    class="menu-option grid min-w-0 place-items-center
        {isOn
        ? 'bg-dev-selected text-dev-on-selected'
        : 'bg-dev-bg text-dev-text hover:bg-dev-hover hover:text-dev-on-hover'}"
    data-tip={tool.tip}
    aria-label={tool.tip}
    aria-pressed={hasState(tool) ? isOn : undefined}
    onclick={() => pressTool(tool)}
>
    {#if isLetter}
        <span
            class="menu-heading leading-none font-bold"
            style:font-size="calc(var(--spacing) * {size * 0.8})"
            aria-hidden="true">{tool.label}</span
        >
    {:else}
        <span style:font={font(tool.font, size)} aria-hidden="true"
            >{tool.label}</span
        >
    {/if}
</button>
