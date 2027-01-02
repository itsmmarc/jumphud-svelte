<script lang="ts">
    import MenuScreen from "$lib/mockups/classmenu/MenuScreen.svelte";
    import { ui } from "$lib/mockups/settings.svelte";
    import NewUpgrades from "$lib/mockups/upgrades/NewUpgrades.svelte";
    import OldUpgrades from "$lib/mockups/upgrades/OldUpgrades.svelte";
    import { Station } from "$lib/mockups/upgrades/station.svelte";

    // MvM's upgrade station, as it was in the HUD (Old) and in the HUD Settings menu's
    // style. Both share what's bought, and the controls under the page start it over.
    let station = $derived(
        new Station({
            className: ui.upgradeClass,
            credits: ui.upgradeCredits,
            hasUpgrades: ui.hasUpgrades,
            hasCanteen: ui.hasCanteen,
        }),
    );
</script>

<MenuScreen>
    <!-- BGGrayoutPanel -->
    <div class="absolute inset-0 bg-black/40"></div>
    {#if ui.upgradeStyle === "new"}
        <NewUpgrades {station} />
    {:else}
        <OldUpgrades {station} />
    {/if}
</MenuScreen>
