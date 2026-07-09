<script lang="ts">
    import Accordion from "$lib/components/Accordion.svelte";
    import CheckboxItem from "$lib/components/CheckboxItem.svelte";
    import ColorPickerItem from "$lib/components/ColorPickerItem.svelte";
    import HudSettingsFrame from "$lib/HudSettingsFrame.svelte";
    import AlignMiddle from "$lib/components/AlignMiddle.svelte";
</script>

<HudSettingsFrame>
    <section class="font-bold">
        <h1 class="text-6xl mb-2">Speedos</h1>
        <hr class="mb-4" />
        <Accordion title="Global">
            <div class="flex">
                <select class="bg-black">
                    <option value="small">Small</option>
                    <option value="medium">Medium</option>
                    <option value="large">Large</option>
                </select>
                <h3 class="text-2xl ml-2">Size</h3>
            </div>
            <CheckboxItem title="Rounding" />
            <CheckboxItem title="Shadows" />
            <CheckboxItem title="Rainbow" />

            <div class="flex flex-col">
                <h2 class="text-3xl mb-1">Dynamic Colors</h2>
                <div class="flex flex-col">
                    <ColorPickerItem title="Main Color" />
                    <ColorPickerItem
                        title="Close Color"
                        defaultColor="bg-m0re-blue"
                    />
                    <ColorPickerItem
                        title="Good Color"
                        defaultColor="bg-m0re-green"
                    />
                </div>
            </div>
        </Accordion>

        <Accordion title="Soldier Speedos">
            <div
                class="grid grid-cols-[auto_minmax(auto,40%)] w-full mb-2 gap-4"
            >
                <div class="flex flex-col">
                    <h2 class="text-2xl">Speedos</h2>
                    <div class="grid grid-cols-1 grid-rows-[repeat(4,1fr)]">
                        {@render SpeedoSelect()}
                        {@render SpeedoSelect("hspeedo")}
                        {@render SpeedoSelect("heighto")}
                        {@render SpeedoSelect()}
                    </div>
                </div>

                <div class="flex flex-col">
                    <h2 class="text-2xl">Preview</h2>
                    <div
                        class="bg-gray-400 w-full h-full text-center grid grid-cols-1 grid-rows-[repeat(4,1fr)]"
                    >
                        <div class="text-4xl"></div>
                        <div class="text-4xl">1100</div>
                        <div class="text-4xl">7777</div>
                        <div class="text-4xl"></div>
                    </div>
                </div>
            </div>

            <div class="flex flex-col">
                <h2 class="text-3xl mb-1">Heighto Colors</h2>
                <div class="flex flex-col">
                    <ColorPickerItem title="Main Color" />
                    <ColorPickerItem
                        title="Re-Double Color"
                        defaultColor="bg-m0re-blue"
                    />
                    <ColorPickerItem
                        title="Re-Triple Color"
                        defaultColor="bg-m0re-green"
                    />
                    <ColorPickerItem
                        title="Max Velocity Color"
                        defaultColor="bg-m0re-orange"
                    />
                </div>
            </div>
        </Accordion>

        <Accordion title="Demoman Speedos">
            <div
                class="grid grid-cols-[auto_minmax(auto,40%)] w-full mb-2 gap-4"
            >
                <div class="flex flex-col">
                    <h2 class="text-2xl">Speedos</h2>
                    <div class="grid grid-cols-1 grid-rows-[repeat(3,1fr)]">
                        {@render SpeedoSelect()}
                        {@render SpeedoSelect("hspeedo")}
                        {@render SpeedoSelect("vspeedo")}
                    </div>
                </div>

                <div class="flex flex-col">
                    <h2 class="text-2xl">Preview</h2>
                    <div
                        class="bg-gray-400 w-full h-full text-center grid grid-cols-1 grid-rows-[repeat(3,1fr)]"
                    >
                        <div class="text-4xl"></div>
                        <div class="text-4xl">900</div>
                        <div class="text-4xl">1100</div>
                    </div>
                </div>
            </div>
            <CheckboxItem title="Precise Horizontal Speedo" />
        </Accordion>

        <Accordion title="Speedo Bars">
            <div
                class="grid grid-cols-[auto_minmax(auto,40%)] w-full mb-2 gap-4"
            >
                <div class="flex flex-col">
                    <h2 class="text-2xl">Speedos</h2>
                    <CheckboxItem title="Horizontal Speedo" />
                    <CheckboxItem title="Vertical Speedo" />
                    <h2 class="text-2xl">Options</h2>
                    <CheckboxItem title="Precise Horizontal Speedo" />
                    <CheckboxItem title="Compact" />
                    <CheckboxItem title="Markers" />
                    <h2 class="text-2xl">Borders</h2>
                    <select class="bg-black w-50">
                        <option value="disabled">Disabled</option>
                        <option value="minimal" selected>Minimal</option>
                        <option value="vspeedo">Outlined</option>
                    </select>
                </div>

                <div class="flex flex-col">
                    <h2 class="text-2xl">Preview</h2>
                    <div
                        class="bg-gray-400 w-full h-full text-center grid grid-cols-1 grid-rows-[repeat(3,1fr)]"
                    ></div>
                </div>
            </div>
            <div class="flex flex-col">
                <h2 class="text-3xl mb-1">Dynamic Colors</h2>
                <div class="flex flex-col">
                    <ColorPickerItem title="Main Color" />
                    <ColorPickerItem
                        title="Close Color"
                        defaultColor="bg-m0re-blue"
                    />
                    <ColorPickerItem
                        title="Good Color"
                        defaultColor="bg-m0re-green"
                    />
                </div>
            </div>
        </Accordion>
    </section>
</HudSettingsFrame>

{#snippet SpeedoSelect(
    defaultSelection?: "hspeedo" | "vspeedo" | "aspeedo" | "heighto",
)}
    <select class="bg-black">
        <option value="">---</option>
        <option value="hspeedo" selected={"hspeedo" == defaultSelection}
            >Horizontal Speedo</option
        >
        <option value="vspeedo" selected={"vspeedo" == defaultSelection}
            >Vertical Speedo</option
        >
        <option value="aspeedo" selected={"aspeedo" == defaultSelection}
            >Absolute Speedo</option
        >
        <option value="heighto" selected={"heighto" == defaultSelection}
            >Heighto</option
        >
    </select>
{/snippet}
