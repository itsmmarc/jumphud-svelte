<script lang="ts">
    import ResetButton from "./ResetButton.svelte";
    import { resetAll } from "./settings.svelte";
</script>

<!--
    In the header because it affects every page, and away from Apply Changes so
    it's hard to click by mistake.
-->
<ResetButton
    id="resetAll"
    label="Reset All"
    title="Reset all settings?"
    message="Every setting will be reset to default. This cannot be undone!"
    onconfirm={resetAll}
/>
