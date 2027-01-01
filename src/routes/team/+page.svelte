<script lang="ts">
    import MenuScreen from "$lib/mockups/classmenu/MenuScreen.svelte";
    import { ui } from "$lib/mockups/settings.svelte";
    import TeamMenu from "$lib/mockups/teammenu/TeamMenu.svelte";
</script>

<MenuScreen>
    <TeamMenu
        mode={ui.menuMode}
        server={ui.teamMenuServer}
        bar={ui.jumpBar}
    />
</MenuScreen>
