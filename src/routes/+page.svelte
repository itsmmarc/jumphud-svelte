<script lang="ts">
    import { goto } from "$app/navigation";
</script>

<nav class="flex flex-col absolute ml-40 mt-60">
    {@render NavButton("JumpHUD v2.6.1", "/")}
    {@render NavButton("Servers", "/")}
    {@render NavButton("Settings", "/")}
    {@render NavButton("Adv. Settings", "/")}
    {@render NavButton("HUD Settings", "/hud-settings")}
    <br />
    {@render NavButton("Quit", "/")}
</nav>

{#snippet NavButton(name: string, url: string)}
    <button
        class="text-left text-6xl p-5 pt-1 pb-1 text-light hover:text-button-hover"
        onclick={() => goto(url)}>{name}</button
    >
{/snippet}
