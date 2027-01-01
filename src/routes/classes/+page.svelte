<script lang="ts">
    import CasualClassMenu from "$lib/mockups/classmenu/CasualClassMenu.svelte";
    import JumpClassMenu from "$lib/mockups/classmenu/JumpClassMenu.svelte";
    import MenuScreen from "$lib/mockups/classmenu/MenuScreen.svelte";
    import { ui, values } from "$lib/mockups/settings.svelte";

    let ClassMenu = $derived(
        ui.menuMode === "Jump" ? JumpClassMenu : CasualClassMenu,
    );
</script>

<MenuScreen>
    <ClassMenu
        team={ui.classMenuTeams[ui.menuMode]}
        hasModels={values.classModels === true}
    />
</MenuScreen>
