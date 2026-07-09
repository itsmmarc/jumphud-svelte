<script lang="ts">
    import { type Snippet } from "svelte";
    import { goto } from "$app/navigation";
    import CloseButton from "./components/CloseButton.svelte";

    type Props = { children: Snippet };
    let { children }: Props = $props();
</script>

<main class="absolute top-[10%] justify-self-center w-fit text-light">
    <h1 class="text-5xl font-bold bg-transparent-light-black p-5">
        HUD Settings
    </h1>
    <CloseButton
        class="absolute top-0 right-0 m-4"
        size="large"
        onclick={() => goto("/")}
    />

    <div class="flex">
        {@render Nav()}
        <section
            class="w-175 h-250 bg-barely-transparent-black p-4 overflow-y-scroll scrollbar-thumb-gray-800 scrollbar-auto"
        >
            {@render children()}
        </section>
    </div>
</main>

{#snippet Nav()}
    <nav
        class="flex flex-col justify-self-start text-3xl bg-transparent-black w-80"
    >
        {@render NavButton("Home", "/hud-settings/")}
        {@render NavButton("HUD Settings", "/hud-settings/hud-settings")}
        {@render NavButton("World Settings", "/hud-settings/world-settings")}
        {@render NavButton("Speedos", "/hud-settings/speedos")}
        {@render NavButton("Crosshair", "/hud-settings/crosshair")}
    </nav>
{/snippet}

{#snippet NavButton(name: string, url: string)}
    <button
        class="text-left p-5 pt-1 pb-1 hover:bg-button-hover"
        onclick={() => goto(url)}>{name}</button
    >
{/snippet}
