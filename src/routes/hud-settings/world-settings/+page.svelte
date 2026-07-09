<script lang="ts">
    import Accordion from "$lib/components/Accordion.svelte";
    import CheckboxItem from "$lib/components/CheckboxItem.svelte";
    import ColorPickerItem from "$lib/components/ColorPickerItem.svelte";
    import HudSettingsFrame from "$lib/HudSettingsFrame.svelte";
    import AlignMiddle from "$lib/components/AlignMiddle.svelte";

    import { type M0reColor } from "$lib/m0reColors";
    import { fontOpts, type FontOpt } from "$lib/fonts";
    import ImageRadioButtons from "$lib/components/ImageRadioButtons.svelte";

    import ambition from "$lib/assets/backgrounds/ambition.png";
</script>

<HudSettingsFrame>
    <section class="font-bold">
        <h1 class="text-6xl mb-2">World Settings</h1>
        <hr class="mb-4" />
        <div class="flex flex-col gap-2">
            <Accordion title="Shaders">
                <CheckboxItem title="Mirror World" />
                <!-- replace this with a menu similar to the color picker -->
                <ColorPickerItem title="Shaders" />
            </Accordion>
            <Accordion title="Texture Replacements">
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl">Luxels</h2>
                    <ImageRadioButtons
                        name="luxels"
                        size="medium"
                        opts={[
                            { label: "Default" },
                            { label: "Glass" },
                            { label: "Clear" },
                        ]}
                    />
                </div>
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl">Triggers</h2>
                    <ImageRadioButtons
                        name="triggers"
                        size="medium"
                        opts={[{ label: "Default" }, { label: "Hex" }]}
                    />
                </div>
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl">Tools</h2>
                    <ImageRadioButtons
                        name="tools"
                        size="medium"
                        opts={[{ label: "Default" }, { label: "Tile" }]}
                    />
                </div>
            </Accordion>
            <Accordion title="Projectiles">
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl">Rockets</h2>
                    <ColorPickerItem title="Color" />
                    <CheckboxItem title="Trails" />
                </div>
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl">Stickies</h2>
                    <ColorPickerItem title="Stickybomb Color" />
                    <ColorPickerItem title="Sticky Trail Color" />
                </div>
            </Accordion>
            <Accordion title="Visibility">
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl">Water</h2>
                    <CheckboxItem title="Draw Water" />
                    <CheckboxItem title="Draw Water Fog" />
                    <CheckboxItem title="Draw Water Particles" />
                </div>
                <div class="flex flex-col gap-2">
                    <h2 class="text-3xl">Props</h2>
                    <CheckboxItem title="Draw Static Props" />
                    <CheckboxItem title="Draw Detail Props" />
                    <CheckboxItem title="Draw Overlay Fragments" />
                </div>
            </Accordion>
            <Accordion title="Viewmodels">
                <ImageRadioButtons
                    name="viewmodels"
                    size="large"
                    opts={[{ label: "Opaque" }, { label: "Transparent" }]}
                />
            </Accordion>
        </div>
    </section>
</HudSettingsFrame>
