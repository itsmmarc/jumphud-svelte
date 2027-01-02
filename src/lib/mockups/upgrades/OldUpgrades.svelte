<script lang="ts">
    import { centerPrint, fonts } from "../fonts";
    import { cx, u } from "../ingame/hud";
    import { values } from "../settings.svelte";
    import type { Station } from "./station.svelte";
    import { canteenHint, image } from "./upgrades";

    // The upgrade station before it matched HUD Settings (hudupgradepanel.res and
    // upgradebuypanel.res). Positions are from the files, so don't restyle it here.
    type Props = { station: Station };
    let { station }: Props = $props();

    // Ingame_Small and TargetID_Small use the player's main font
    let mainFont = $derived(String(values.mainFont));
    const mainSize = (tall: number) =>
        u((tall * centerPrint[mainFont][1]) / centerPrint[mainFont][0]);

    const box = (x: number, y: number, wide: number, tall: number) =>
        `left:${u(x)};top:${u(y)};width:${u(wide)};height:${u(tall)};`;
    /** Coolvetica Bold, by its "tall" */
    const bold = (tall: number) =>
        `font:400 ${u(tall * 0.833)}/${u(tall)} "Local Coolvetica Bold",Arial,sans-serif;`;

    const tabX = (i: number) => 15 + 75 * i;
</script>

<div
    class="station absolute text-white"
    style:left={cx(-250)}
    style:top={u(85)}
    style:width={u(500)}
    style:height={u(350)}
>
    <!-- OutterBG -->
    <div class="absolute" style="{box(0, 23, 478, 290)}background:rgb(0 0 0 / 0.78)"></div>

    <!-- Tabs -->
    {#each station.items as item, i (item.id)}
        {#if i === station.tab}
            <div class="absolute" style="{box(tabX(i) - 2, 22, 74, 43)}background:rgb(61 75 37)"></div>
        {:else if i === station.hoveredTab}
            <div class="absolute" style="{box(tabX(i) - 1, 23, 72, 42)}background:rgb(77 87 58)"></div>
        {/if}
        <button
            class="absolute"
            style={box(tabX(i), 24, 70, 50)}
            aria-label={item.name}
            aria-pressed={i === station.tab}
            onclick={() => station.pickTab(i)}
            onmouseenter={() => (station.hoveredTab = i)}
            onmouseleave={() => (station.hoveredTab = null)}
        >
            <img
                class="absolute object-cover"
                style={item.id === "player"
                    ? box(15, 0, 40, 40)
                    : item.id === "pda"
                      ? box(17, 0, 34, 34)
                      : box(11, 5, 48, 32)}
                src={image(item.image)}
                alt=""
            />
        </button>
    {/each}

    <!-- InnerBGPanel, UpgradesBGPanel -->
    <div class="absolute bg-black" style={box(0, 64, 155, 201)}></div>
    <div class="absolute bg-black" style={box(158, 64, 320, 201)}></div>

    <div
        class="absolute flex items-center justify-center text-center uppercase"
        style={box(10, 65, 140, 65)}
        style:font={fonts[mainFont]}
        style:font-size={mainSize(8)}
        style:line-height={u(8)}
    >
        {station.description}
    </div>
    <div class="absolute bg-white/20" style={box(0, 135, 155, 1)}></div>
    <div
        class="absolute truncate text-center uppercase"
        style={box(2, 135, 151, 20)}
        style:font={fonts[mainFont]}
        style:font-size={mainSize(16)}
        style:line-height={u(20)}
    >
        {station.item.name}
    </div>
    <div
        class="absolute overflow-hidden whitespace-pre-line uppercase"
        style={box(4, 160, 147, 105)}
        style:font={fonts[mainFont]}
        style:font-size={mainSize(8)}
        style:line-height={u(8)}
    >
        {#each station.stats.good as stat (stat)}
            <div style:color="rgb(153 204 255)">{stat}</div>
        {/each}
        {#each station.stats.bad as stat (stat)}
            <div style:color="rgb(255 64 64)">{stat}</div>
        {/each}
        {#if !station.stats.good.length && !station.stats.bad.length}
            <div>None</div>
        {/if}
    </div>

    <!-- upgradebuypanel.res -->
    {#each station.upgrades as upgrade, i (upgrade.id)}
        {@const canBuy = station.canBuy(upgrade)}
        {@const count = station.count(upgrade)}
        {@const x = 160 + 161 * (i % 2)}
        {@const y = 65 + 51 * Math.floor(i / 2)}
        {#if i === station.active}
            <div class="absolute" style="{box(x - 1, y - 1, 158, 48)}background:rgb(77 87 58)"></div>
        {/if}
        <div
            class="absolute"
            style="{box(x, y, 155, 45)}background:rgb(17 20 20 / 0.78)"
            role="group"
            aria-label={upgrade.name}
            onmouseenter={() => (station.active = i)}
        >
            <div class="absolute" style="{box(2, 2, 30, 30)}background:rgb(77 87 58)"></div>
            <img
                class="absolute {canBuy ? '' : 'grayscale'}"
                style={box(4, 4, 26, 26)}
                src={image(`icon-${upgrade.id}`)}
                alt=""
            />
            <div class="absolute text-center" style="{box(2, 32, 30, 13)}{bold(12)}">
                {upgrade.price}
            </div>
            <div class="absolute flex items-center" style="{box(37, 4, 97, 22)}{bold(11)}">
                {upgrade.name}
            </div>
            {#each { length: upgrade.steps }, step (step)}
                <img
                    class="absolute"
                    style={box(37 + 12 * step, 26, 12, 12)}
                    src={image(`upgrade-${station.getStep(upgrade, step)}`)}
                    alt=""
                />
            {/each}
            <div class="absolute" style="{box(135, 0, 20, 45)}background:rgb(68 68 68 / 0.78)"></div>
            {@render sign("buy", 4, canBuy, () => station.buy(upgrade))}
            {@render sign("sell", 24, count > 0, () => station.sell(upgrade))}
        </div>
    {/each}

    {#if station.isMissingCanteen}
        <div
            class="absolute text-center whitespace-pre-line"
            style="{box(190, 95, 240, 140)}{bold(14)}"
        >
            {canteenHint}
        </div>
        {#each ["Equip Now", "Open loadout..."] as text, i (text)}
            <button
                class="small absolute"
                style="{box(250, 195 + 20 * i, 120, 17)}{bold(11)}"
                onclick={() => (station.hasCanteen = true)}>{text}</button
            >
        {/each}
    {/if}

    <!-- CreditsBG -->
    <div
        class="absolute flex items-center"
        style="{box(151, 285, 69, 20)}{bold(18)}background:rgb(17 20 20 / 0.78)"
    >
        <span class="text-right" style:width={u(20)}>$</span>
        <span style:margin-left={u(2)} style:color="rgb(49 150 66)">{station.credits}</span>
    </div>
    <button class="footer absolute" style="{box(10, 285, 136, 20)}{bold(12)}" onclick={station.refund}>
        Refund Upgrades
    </button>
    <button class="footer absolute" style="{box(224, 285, 120, 20)}{bold(12)}" onclick={station.cancel}>
        Cancel
    </button>
    <button
        class="footer accept absolute"
        style="{box(350, 285, 120, 20)}{bold(12)}"
        disabled={!station.hasChanges}
        onclick={station.accept}
    >
        Accept
    </button>
</div>

{#snippet sign(kind: "buy" | "sell", y: number, isEnabled: boolean, onclick: () => void)}
    <button
        class="sign absolute"
        style={box(137, y, 16, 16)}
        disabled={!isEnabled}
        aria-label={kind === "buy" ? "Buy" : "Sell"}
        style:--image="url({image(`${kind}-${isEnabled ? 'enabled' : 'disabled'}`)})"
        style:--armed="url({image(`${kind}-${isEnabled ? 'selected' : 'disabled'}`)})"
        {onclick}
    ></button>
{/snippet}

<style>
    /* app.css sets the font on every element */
    .station :global(*) {
        font-family: inherit;
    }

    .sign {
        background: var(--image) center / 100% 100%;

        &:hover {
            background-image: var(--armed);
        }
    }

    .footer {
        background: rgb(17 20 20 / 0.78);
        text-transform: uppercase;

        &:hover {
            background: rgb(61 75 37);
        }

        &:disabled {
            background: rgb(17 20 20 / 0.78);
            color: black;
        }
    }

    .accept:enabled:hover {
        background: rgb(49 150 66);
    }

    .small {
        background: #101111;

        &:hover {
            background: rgb(77 87 58);
        }
    }
</style>
