<script lang="ts">
    import Preview from "./Preview.svelte";
    import RestartIcon from "./RestartIcon.svelte";
    import SprayBadge from "./SprayBadge.svelte";
    import SpeedoInfo from "./SpeedoInfo.svelte";
    import { applyChanges, ui, values } from "./settings.svelte";

    type Props = { pageId: string; sectionId?: string };
    let { pageId, sectionId }: Props = $props();
</script>

<aside
    class="menu-preview flex min-h-0 flex-col border-l border-dev-line"
    aria-label="Preview"
>
    <!-- shows changes before they're applied -->
    <Preview {pageId} {sectionId} />

    <!-- Notes about the open section, in space that's otherwise empty. It
         scrolls when they don't fit, like with the Linux note or the restart
         warning below. In TF2, a ScrollableEditablePanel, like the settings
         list. -->
    <div
        class="menu-texture min-h-0 grow overflow-y-auto border-t border-dev-line"
    >
        <!-- Explains the Linux stripe (see GroupList). In TF2, a label with
             "visible" "1" [$LINUX]. -->
        {#if ui.platform === "Linux"}
            <p class="flex gap-6 p-6 text-u-10 text-dev-muted">
                <span class="linux-stripe shrink-0" aria-hidden="true"></span>
                Marked settings may be broken on Linux.
            </p>
        {/if}
        <!-- Mirror World's limits, while it's selected and its section is
             open. In TF2, the label shows from the same log state as the
             selected tile. jh_mirrorworld.cfg swaps +jh_moveleft
             and +jh_moveright and flips m_yaw, so other movement binds stay
             unswapped. -->
        {#if sectionId === "shaders" && values.shader === "Mirror World"}
            {@render Info([
                {
                    title: "Mirror World",
                    lines: [
                        "A & D must be bound to +jh_moveleft & +jh_moveright so your inputs are mirrored to match the screen.",
                        "Audio, damage indicators, and damage numbers aren't flipped.",
                    ],
                },
            ])}
        {/if}
        <!-- What the Jump sections' displays need, from jh_aliases.cfg: the
             input display lights up from the +jh_* binds, and the rocket,
             sticky and pipe timers start from +jh_attack and stop on other
             slots from jh_slot1, jh_slot2 and jh_slot3. -->
        {#if sectionId === "jump"}
            {@render Info([
                {
                    title: "Input Display",
                    lines: [
                        "JumpHUD's movement and attack binds (+jh_forward, +jh_jump, +jh_attack, etc) must be used for your inputs to be displayed.",
                    ],
                },
            ])}
        {:else if sectionId === "jumpSoldier"}
            {@render Info([
                {
                    title: "Rocket Firing Speed Timer",
                    lines: [
                        "Attack must be bound to +jh_attack, and weapon slots to jh_slot1-3 so the bar activates when holding your rocket launcher.",
                    ],
                },
            ])}
        {:else if sectionId === "jumpDemoman"}
            {@render Info([
                {
                    title: "Sticky Arm Timer, Pipe Timer, & Sticky Count Arm Color",
                    lines: [
                        "Attack must be bound to +jh_attack, and weapon slots to jh_slot1-3 so these activate when holding your sticky or grenade launcher.",
                    ],
                },
            ])}
        {/if}
        {#if sectionId === "tempusSpeedo"}
            {@render Info([
                {
                    title: "Vertical Position",
                    lines: [
                        "Click the preview to move the speedo, use the buttons to adjust it.",
                        "The selected value is run on spawn, when the Tempus speedo hotbar buttons are pressed, and used to align the HUD's Tempus speedo background",
                    ],
                },
            ])}
        {/if}
        {#if pageId === "speedos" && sectionId}
            <SpeedoInfo {sectionId} />
        {/if}
        <!-- Explains the badges on the spray images (SprayThumb) -->
        {#if pageId === "sprays"}
            <dl class="flex flex-col gap-4 p-6 text-u-10 text-dev-muted">
                <div class="flex items-center gap-6">
                    <dt><SprayBadge kind="fullbright" /></dt>
                    <dd>Fullbright</dd>
                </div>
                <div class="flex items-center gap-6">
                    <dt><SprayBadge kind="wallhack" /></dt>
                    <dd>Wallhack</dd>
                </div>
            </dl>
        {/if}
    </div>

    <!-- Explains the Restart tag. Stays until the game restarts, since
         applying can't load what needs a restart. -->
    {#if ui.needsRestart}
        <p
            class="flex shrink-0 items-center gap-6 border-t border-dev-line px-6 py-6 text-u-10 text-dev-muted"
        >
            <RestartIcon />
            Restart game to apply all changes
        </p>
    {/if}

    <!-- Always clickable, so it can also be used to reload everything again. -->
    <div
        class="menu-footer shrink-0 border-t border-dev-line bg-dev-surface p-4"
    >
        <button
            class="menu-button menu-apply h-36 w-full border-2 text-u-18 font-bold
                {ui.hasChanges
                ? 'border-dev-selected bg-dev-selected text-dev-on-selected'
                : 'border-dev-control bg-dev-bg'}"
            data-changed={ui.hasChanges}
            onclick={applyChanges}
        >
            Apply Changes
        </button>
    </div>
</aside>

<!-- A note about a section, under the preview -->
{#snippet Info(notes: { title: string; lines: string[] }[])}
    <div class="flex flex-col gap-10 p-6 text-u-10 text-dev-muted">
        {#each notes as note (note.title)}
            <div class="flex flex-col gap-4">
                <h3 class="menu-heading text-u-11 font-bold text-dev-text">
                    {note.title}
                </h3>
                {#each note.lines as line (line)}
                    <p>{line}</p>
                {/each}
            </div>
        {/each}
    </div>
{/snippet}
