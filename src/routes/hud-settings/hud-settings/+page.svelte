<script lang="ts">
    import Accordion from "$lib/components/Accordion.svelte";
    import CheckboxItem from "$lib/components/CheckboxItem.svelte";
    import ColorPickerItem from "$lib/components/ColorPickerItem.svelte";
    import HudSettingsFrame from "$lib/HudSettingsFrame.svelte";
    import AlignMiddle from "$lib/components/AlignMiddle.svelte";

    import { type M0reColor } from "$lib/m0reColors";
    import { fontOpts, type FontOpt } from "$lib/fonts";
</script>

<HudSettingsFrame>
    <section class="font-bold">
        <h1 class="text-6xl mb-2">Hud Settings</h1>
        <hr class="mb-4" />
        <Accordion title="Fonts">
            {@render FontSelect(
                "Main Font",
                fontOpts.filter((f) => f.name == "Coolvetica Italic")[0],
            )}
            {@render FontSelect(
                "Mono Font",
                fontOpts.filter((f) => f.name == "NK57")[0],
            )}
        </Accordion>
        <Accordion title="Ammo">
            <div class="flex">
                <select class="bg-black">
                    <option value="disabled">Disabled</option>
                    <option value="clip" selected>Clip Only</option>
                    <option value="full">Clip & Reserve</option>
                </select>
                <h3 class="text-2xl ml-2">Ammo Style</h3>
            </div>
            <CheckboxItem title="Sticky Count" />
            <CheckboxItem title="Sticky Charge Bar Markers" />
        </Accordion>
        <Accordion title="Jump">
            <div class="flex flex-col gap-2">
                <h2 class="text-3xl">Input Display</h2>
                <div class="flex">
                    <select class="bg-black">
                        <option value="small">Small</option>
                        <option value="medium" selected>Medium</option>
                        <option value="large">Large</option>
                    </select>
                    <h3 class="text-2xl ml-2">Size</h3>
                </div>
                <ColorPickerItem title="Color" />
            </div>
            <div class="flex flex-col gap-2">
                <h2 class="text-3xl">Pipe Timer</h2>
                <div class="flex">
                    <select class="bg-black">
                        <option value="seperate">Seperate Bar</option>
                        <option value="combined" selected>Charge Meter</option>
                    </select>
                    <h3 class="text-2xl ml-2">Bar Style</h3>
                </div>
                <ColorPickerItem title="Color" />
            </div>
            <div class="flex flex-col gap-2">
                <h2 class="text-3xl">Damage Indicator</h2>
                <ColorPickerItem title="Color" />
            </div>
            <div class="flex flex-col gap-2">
                <h2 class="text-3xl">Tempus Panels</h2>
                <div class="flex">
                    <select class="bg-black">
                        <option value="tl">Top Left</option>
                        <option value="tr">Top Right</option>
                        <option value="ml">Middle Left</option>
                        <option value="mr" selected>Middle Right</option>
                        <option value="bl">Bottom Left</option>
                        <option value="br">Bottom Right</option>
                    </select>
                    <h3 class="text-2xl ml-2">Position</h3>
                </div>
                <CheckboxItem title="Background" />
            </div>
        </Accordion>
        <Accordion title="General">
            <div class="flex flex-col gap-2">
                <h2 class="text-3xl">Chat</h2>
                <div class="flex">
                    <select class="bg-black">
                        <option value="top" selected>Top</option>
                        <option value="bottom">Bottom</option>
                    </select>
                    <h3 class="text-2xl ml-2">Position</h3>
                </div>
            </div>
            <div class="flex flex-col gap-2">
                <h2 class="text-3xl">Team Status</h2>
                <div class="flex">
                    <select class="bg-black">
                        <option value="large" selected>Large</option>
                        <option value="small">Small</option>
                    </select>
                    <h3 class="text-2xl ml-2">Style</h3>
                </div>
            </div>
            <div class="flex flex-col gap-2">
                <h2 class="text-3xl">Scoreboard</h2>
                <div class="flex">
                    <select class="bg-black">
                        <option value="simple" selected>Simple</option>
                        <option value="detailed">Detailed</option>
                    </select>
                    <h3 class="text-2xl ml-2">Style</h3>
                </div>
            </div>
            <div class="flex flex-col gap-2">
                <h2 class="text-3xl">Inventory Background</h2>
                <div class="flex">
                    <select class="bg-black">
                        <option value="2160">2160p</option>
                        <option value="1440">1440p</option>
                        <option value="1200">1200p</option>
                        <option value="1080" selected>1080p</option>
                        <option value="1024">1024p</option>
                        <option value="900">900p</option>
                        <option value="768">768p</option>
                        <option value="720">720p</option>
                        <option value="664">664p</option>
                        <option value="600">600p</option>
                    </select>
                    <h3 class="text-2xl ml-2">Resolution</h3>
                </div>
            </div>
        </Accordion>
    </section>
</HudSettingsFrame>

{#snippet FontSelect(title?: string, defaultSelection?: FontOpt)}
    <div class="flex">
        <select class="bg-black w-50">
            <option value="">---</option>
            {#each fontOpts as font, i (i)}
                <option
                    value={font.font}
                    selected={defaultSelection
                        ? font.name == defaultSelection.name
                        : false}>{font.name}</option
                >
            {/each}
        </select>
        <h3 class="text-2xl ml-2">{title}</h3>
    </div>
{/snippet}
