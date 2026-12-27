<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import CloseX from "$lib/mockups/CloseX.svelte";
    import PopoverDim from "$lib/mockups/PopoverDim.svelte";
    import ResetButton from "$lib/mockups/ResetButton.svelte";
    import SettingRow from "$lib/mockups/SettingRow.svelte";
    import SpeedoColorRow from "$lib/mockups/SpeedoColorRow.svelte";
    import Tags from "$lib/mockups/Tags.svelte";
    import { backgrounds } from "$lib/mockups/backgrounds";
    import { u } from "$lib/mockups/ingame/hud";
    import {
        addSettings,
        getSetting,
        screenShapes,
        ui,
        values,
        type Setting,
        type SpeedoColor,
    } from "$lib/mockups/settings.svelte";

    // The HUD's control test bed (resource/ui/mainmenu_settings_test.res, made
    // by tools/build_settings_test.py), drawn with the mockup's own controls,
    // so the two can be compared. Same frame, columns, settings and defaults.
    // In TF2: exec jh_settings_test; jh_settest_show

    const hitmarkers = [..."0468>?FJNQUX[]aklnorux"];
    const slots = [
        "None",
        "Horizontal Speedo",
        "Vertical Speedo",
        "Absolute Speedo",
        "Heighto",
    ];

    const keys: Exclude<Setting, SpeedoColor>[] = [
        { type: "toggle", id: "testToggle", label: "Logged Toggle", default: false },
        {
            type: "toggle",
            id: "testCvarToggle",
            label: "Cvar Toggle (Show Ping As Text)",
            default: false,
        },
        {
            type: "choice",
            control: "buttons",
            id: "testSize",
            label: "Size",
            options: ["Small", "Medium", "Large"],
            default: "Medium",
        },
        {
            type: "choice",
            control: "buttons",
            id: "testAmmo",
            label: "Ammo Style (stacked)",
            options: ["Disabled", "Clip Only", "Clip & Reserve"],
            default: "Clip Only",
        },
        {
            type: "choice",
            control: "grid",
            id: "testPosition",
            label: "Position",
            options: ["Top Left", "Top Right", "Bottom Left", "Bottom Right"],
            default: "Bottom Right",
        },
        {
            type: "choice",
            control: "grid",
            id: "testSizes",
            label: "Size (half tiles)",
            options: Array.from({ length: 12 }, (_, i) => String(10 + i * 2)),
            default: "18",
            columns: 6,
        },
        {
            type: "multiToggle",
            id: "testMulti",
            label: "Multi",
            options: [
                { id: "H", name: "Horizontal" },
                { id: "V", name: "Vertical" },
                { id: "A", name: "Absolute" },
            ],
            default: "HV",
        },
        {
            type: "slider",
            id: "testFov",
            label: "Viewmodel FOV (cvar)",
            min: 0,
            max: 150,
            default: 54,
        },
    ];

    // Luxels uses the real setting, which has the preview images
    const pickers: Setting[] = [
        {
            type: "color",
            id: "testColor",
            label: "Color",
            default: "bg-m0re-white",
        },
        {
            type: "color",
            id: "testDamage",
            label: "Color With Extras",
            default: "Default",
            extras: ["Default", "Rainbow", "Disabled"],
            defaultLook: "bg-m0re-red",
        },
        {
            type: "speedoColor",
            id: "testSpeedoMode",
            label: "Speedo Color",
            default: "Dynamic",
            colorId: "testSpeedoColor",
            dynamicIds: ["testDynMain", "testDynClose", "testDynGood"],
        },
        {
            type: "choice",
            control: "dropdown",
            id: "testSlot",
            label: "Slot 1",
            options: slots,
            default: "Heighto",
        },
        {
            type: "choice",
            control: "glyphs",
            id: "testGlyph",
            label: "Hitmarker Style",
            options: hitmarkers,
            default: "8",
        },
        {
            type: "toggle",
            id: "testLinux",
            label: "Linux Stripe (always shown here)",
            default: false,
        },
    ];

    // Not rows, but the speedo row needs their values
    const hidden: Setting[] = [
        { type: "color", id: "testSpeedoColor", label: "Speedo Color", default: "bg-m0re-white" },
        { type: "color", id: "testDynMain", label: "Main", default: "bg-m0re-white" },
        { type: "color", id: "testDynClose", label: "Close", default: "bg-m0re-blue" },
        { type: "color", id: "testDynGood", label: "Good", default: "bg-m0re-green" },
    ];

    const all = [...keys, ...pickers, ...hidden];
    addSettings(all);
    const luxels = getSetting("luxels")!;

    function handleReset() {
        for (const setting of [...all, luxels]) {
            values[setting.id] = setting.default;
        }
        ui.picker = null;
    }

    // One section is open at a time, like the HUD settings menu. The TF2 test
    // bed logs it in jh_settest_sec, where an empty file means Keys is open.
    type SectionId = "keys" | "pickers";
    let openSection: SectionId | undefined = $state("keys");

    function handleSection(id: SectionId) {
        openSection = openSection === id ? undefined : id;
        ui.picker = null;
    }

    let wide = $derived(screenShapes.find((s) => s.id === ui.screen)!.wide);
</script>

<!-- Like the pause menu mockup's screen, with the test bed centred like
     "c-292" "c-216" -->
<div
    class="testbed-screen relative grid place-items-center overflow-hidden bg-cover bg-center"
    style:--spacing="min(100vh * 0.88 / 480, (100vw - 2rem) / {wide})"
    style:width={u(wide)}
    style:height={u(480)}
    style:background-image="url({backgrounds[page.data.background]})"
>
    <main
        class="menu-frame menu-tiled flex h-432 w-584 flex-col border border-dev-line bg-dev-bg text-dev-text"
    >
        <!-- Header: 24 tall, the title in Menu_Group (14) -->
        <header
            class="menu-header relative flex h-24 shrink-0 items-center border-b border-dev-line bg-dev-surface"
        >
            <h1 class="menu-heading px-10 text-u-14 font-bold">
                Control test bed
            </h1>
            <p class="absolute left-150 text-u-9 font-medium text-dev-muted">
                Test files only, except the cvar rows. jh_settest_reset clears
                them.
            </p>
            <div class="ml-auto pr-2">
                <CloseX label="Close the test bed" onclick={() => goto("/")} isButton />
            </div>
        </header>

        <div class="grid min-h-0 grow grid-cols-[--spacing(304)_--spacing(280)]">
            <div class="min-h-0">
                <section
                    class={openSection === "keys" ? "h-full overflow-hidden" : ""}
                >
                    {@render Heading("keys", "Keys")}
                    {#if openSection === "keys"}
                        <div class="pt-4">
                            {#each keys as setting (setting.id)}
                                <SettingRow {setting} />
                            {/each}
                            <div
                                class="menu-row flex h-24 items-center gap-6 pl-14 text-u-11 text-dev-muted"
                            >
                                Tags
                                <Tags
                                    tags={["Restart", "Jump only", "Casual only"]}
                                />
                            </div>
                        </div>
                    {/if}
                </section>
            </div>

            <div class="min-h-0 border-l border-dev-line">
                <section
                    class={openSection === "pickers"
                        ? "h-full overflow-hidden"
                        : ""}
                >
                    {@render Heading("pickers", "Pickers")}
                    {#if openSection === "pickers"}
                        <div class="pt-4">
                            {#if luxels.type === "choice"}
                                <SettingRow
                                    setting={{ ...luxels, tags: undefined }}
                                />
                            {/if}
                            {#each pickers as setting (setting.id)}
                                <div class="relative">
                                    {#if setting.type === "speedoColor"}
                                        <SpeedoColorRow {setting} />
                                    {:else}
                                        <SettingRow {setting} />
                                    {/if}
                                    {#if setting.id === "testLinux"}
                                        <span
                                            class="linux-stripe pointer-events-none absolute inset-y-0 left-6"
                                            aria-hidden="true"
                                        ></span>
                                    {/if}
                                </div>
                            {/each}
                            <div
                                class="menu-row flex h-24 items-center justify-between pr-6 pl-14 text-u-11 text-dev-muted"
                            >
                                Reset Button
                                <ResetButton
                                    id="reset:testbed"
                                    label="Reset"
                                    title="Reset the test bed?"
                                    message="Every test setting goes back to its default. The cvar rows aren't changed."
                                    onconfirm={handleReset}
                                />
                            </div>
                        </div>
                    {/if}
                </section>
            </div>
        </div>
    </main>

    <PopoverDim />
</div>

<!-- A section's header, like SectionAccordion's. A closed section is only its
     header, so the menu shows below it, like the TF2 test bed's Body panel. -->
{#snippet Heading(id: SectionId, title: string)}
    {@const isOpen = openSection === id}
    <h2>
        <button
            class="menu-section flex h-28 w-full items-center gap-6 bg-dev-surface px-6 text-left text-u-18 font-bold hover:bg-dev-hover hover:text-dev-on-hover"
            aria-expanded={isOpen}
            onclick={() => handleSection(id)}
        >
            <span class="menu-heading">{title}</span>
            <span
                class="ml-auto text-u-10 {isOpen
                    ? 'text-dev-accent'
                    : 'text-dev-muted'}"
                aria-hidden="true">{isOpen ? "▼" : "▶"}</span
            >
        </button>
    </h2>
{/snippet}

<style>
    .testbed-screen {
        box-shadow: 0 0 0 1px var(--color-dev-line);
    }
</style>
