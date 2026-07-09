<script lang="ts">
    import "../../../app.css";
    import favicon from "$lib/assets/favicon.svg";
    import HudSettingsFrame from "$lib/HudSettingsFrame.svelte";
    let { children } = $props();

    import inimica from "$lib/assets/backgrounds/inimica.png";
    import starters4 from "$lib/assets/backgrounds/4starters.png";
    import ambition from "$lib/assets/backgrounds/ambition.png";
    import wamps from "$lib/assets/backgrounds/wamps.png";

    let bgNum = Math.floor(Math.random() * 3) + 1;
    let bgImg = $state("");
    switch (bgNum) {
        case 0:
            bgImg = inimica;
            break;
        case 1:
            bgImg = starters4;
            break;
        case 2:
            bgImg = ambition;
            break;
        case 3:
            bgImg = wamps;
            break;
        default:
            bgImg = wamps;
            break;
    }
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

{#key bgImg}
    <img
        src={bgImg}
        alt="background"
        class="absolute h-full w-full top-0 left-0 -z-1"
    />
{/key}

{@render children()}
