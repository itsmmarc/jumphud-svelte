<script lang="ts">
    import { u } from "../ingame/hud";
    import type { Station } from "./station.svelte";
    import { canteenHint, image } from "./upgrades";

    /**
     * The upgrade station in the HUD Settings menu's style (HudSettings). The HUD's is built by
     * tools/build_upgrade_menu.py, whose sizes should match these. In TF2:
     *
     * - The code places the tabs in a row, and the upgrades 2 a row, left to right. Only the
     *   start and the gap can change, and every tab and upgrade is the same size.
     * - A tab's hover and lit looks are one panel each, which the code moves. So is the
     *   upgrade's hover, which is under it and shows because upgrades have no background.
     * - The steps are images in a row with no gap, so their gap is part of the image.
     * - The price, name and steps can't change color with the mouse or when it's too expensive.
     *   Only the icon turns gray. The + and - have normal, hover and disabled images, but no
     *   pressed one.
     */
    type Props = { station: Station };
    let { station }: Props = $props();

    const tabWide = 52;
    const upgradeSize = { wide: 198, tall: 54 };
    /** 4 rows of upgrades */
    const bodyTall = 4 * upgradeSize.tall;
</script>

<section
    class="menu-frame menu-tiled absolute top-1/2 left-1/2 flex w-584 -translate-1/2 flex-col border text-dev-text"
    aria-label="Upgrades"
>
    <header class="menu-header flex h-36 shrink-0 items-stretch pr-7">
        <h1 class="flex items-center px-10 text-u-24 font-bold">Upgrades</h1>
        <nav class="menu-nav ml-8 flex" aria-label="Items">
            {#each station.items as item, i (item.id)}
                <button
                    class="menu-tab grid shrink-0 place-items-center"
                    style:width={u(tabWide)}
                    aria-label={item.name}
                    aria-current={i === station.tab ? "true" : undefined}
                    onclick={() => station.pickTab(i)}
                    onmouseenter={() => (station.hoveredTab = i)}
                    onmouseleave={() => (station.hoveredTab = null)}
                >
                    <img
                        class={item.id === "player"
                            ? "size-30"
                            : item.id === "pda"
                              ? "size-28"
                              : "h-28 w-44 object-cover"}
                        src={image(item.image)}
                        alt=""
                    />
                </button>
            {/each}
        </nav>
        <div
            class="credits ml-auto flex h-22 w-84 items-center justify-between self-center px-6 text-u-18 font-bold"
        >
            <span class="text-dev-muted">$</span>
            <span class="green">{station.credits}</span>
        </div>
    </header>

    <div class="flex">
        <div
            class="flex shrink-0 flex-col"
            style:width={u(2 * upgradeSize.wide)}
        >
            {#if station.isMissingCanteen}
                <!-- TF2 can't hide the lines between the upgrades here -->
                <div
                    class="tiles flex flex-col items-center gap-6 pt-24"
                    style:height={u(bodyTall)}
                    style:--wide={u(upgradeSize.wide)}
                    style:--tall={u(upgradeSize.tall)}
                >
                    <p
                        class="h-90 w-264 text-center text-u-10 whitespace-pre-line text-dev-muted"
                    >
                        {canteenHint}
                    </p>
                    {#each ["Equip Now", "Open Loadout..."] as text (text)}
                        <button
                            class="menu-button h-24 w-150 border text-u-10 font-medium"
                            onclick={() => (station.hasCanteen = true)}
                            >{text}</button
                        >
                    {/each}
                </div>
            {:else}
                <div
                    class="tiles grid content-start"
                    style:height={u(bodyTall)}
                    style:--wide={u(upgradeSize.wide)}
                    style:--tall={u(upgradeSize.tall)}
                >
                    {#each station.upgrades as upgrade, i (upgrade.id)}
                        {@const canBuy = station.canBuy(upgrade)}
                        <div
                            class="upgrade flex gap-6 px-6 pt-6"
                            class:active={i === station.active}
                            role="group"
                            aria-label={upgrade.name}
                            onmouseenter={() => (station.active = i)}
                        >
                            <div class="w-30 shrink-0 text-center">
                                <img
                                    class="icon size-30 {canBuy
                                        ? ''
                                        : 'grayscale'}"
                                    src={image(`icon-${upgrade.id}`)}
                                    alt=""
                                />
                                <div
                                    class="green text-u-10 font-medium"
                                    style:line-height={u(14)}
                                >
                                    {upgrade.price}
                                </div>
                            </div>
                            <div class="min-w-0 grow">
                                <div
                                    class="flex h-28 items-center text-u-11 text-dev-muted"
                                >
                                    {upgrade.name}
                                </div>
                                <div class="-ml-1 flex pt-1">
                                    {#each { length: upgrade.steps }, step (step)}
                                        <span
                                            class="step {station.getStep(
                                                upgrade,
                                                step,
                                            )}"
                                        ></span>
                                    {/each}
                                </div>
                            </div>
                            <div
                                class="menu-segments mt-11 flex h-20 w-44 shrink-0 gap-px border"
                            >
                                <button
                                    class="sign"
                                    disabled={!station.count(upgrade)}
                                    aria-label="Sell"
                                    onclick={() => station.sell(upgrade)}
                                ></button>
                                <button
                                    class="sign buy"
                                    disabled={!canBuy}
                                    aria-label="Buy"
                                    onclick={() => station.buy(upgrade)}
                                ></button>
                            </div>
                        </div>
                    {/each}
                </div>
            {/if}

            <div
                class="menu-footer flex justify-between border-t p-4 text-u-10 font-medium"
            >
                <button
                    class="menu-button menu-reset h-36 w-140 border"
                    onclick={station.refund}>Refund Upgrades</button
                >
                <button
                    class="menu-button menu-reset h-36 w-110 border"
                    onclick={station.cancel}>Cancel</button
                >
            </div>
        </div>

        <!-- The tiles line up with the line above the description -->
        <aside
            class="info flex min-w-0 grow flex-col"
            style:background-position="0 {u(12)}, calc(100% - {u(4)}) 0"
            aria-label="Item"
        >
            <div class="flex flex-col" style:height={u(bodyTall)}>
                <h2
                    class="item-name h-28 shrink-0 truncate px-6 text-u-18 font-bold"
                    style:line-height={u(28)}
                >
                    {station.item.name}
                </h2>
                <div
                    class="stats min-h-0 grow overflow-hidden p-6 text-u-9 whitespace-pre-line"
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
                <p
                    class="description h-60 shrink-0 overflow-hidden p-6 text-u-10 text-dev-muted"
                >
                    {station.description}
                </p>
            </div>
            <div class="menu-footer border-t p-4">
                <button
                    class="menu-button menu-apply h-36 w-full border-2 text-u-18 font-bold"
                    data-changed={station.hasChanges}
                    disabled={!station.hasChanges}
                    onclick={station.accept}>Accept</button
                >
            </div>
        </aside>
    </div>
</section>

<style>
    .green {
        color: #b3d95f;
    }

    .credits {
        border: 1px solid var(--edge);
        background: #161712;
        box-shadow: var(--sunken);
    }

    /* The settings sections' panels, with one tile per upgrade */
    .tiles {
        --gap:
            rgb(14 15 10 / 0.3) 1px, rgb(255 255 255 / 0.025) 1px 2px,
            transparent 2px;
        grid-template-columns: repeat(2, var(--wide));
        grid-auto-rows: var(--tall);
        background:
            linear-gradient(var(--gap)) 0 0 / var(--wide) var(--tall),
            linear-gradient(90deg, var(--gap)) 0 0 / var(--wide) var(--tall),
            var(--panel);
        box-shadow: var(--sink);
    }

    /* MouseOverUpgradePanel, like a setting row's hover */
    .upgrade.active {
        background: linear-gradient(
            90deg,
            transparent,
            var(--color-dev-hover-row)
        );
    }

    .icon {
        border: 1px solid var(--edge);
        background: #161712;
    }

    /* upgrade_*.vtf, which are 12 with 1 of empty space around the square.
       They look like the settings' checkboxes. */
    .step {
        width: calc(var(--spacing) * 10);
        height: calc(var(--spacing) * 10);
        margin: calc(var(--spacing) * 1);
        border: 1px solid var(--color-dev-control);
        border-radius: calc(var(--spacing) * 1.5);
        background: #161712;
        box-shadow: var(--sunken);

        &.owned {
            border-color: var(--edge);
            background: var(--lit);
            box-shadow: none;
        }

        /* Not accepted yet */
        &.purchased {
            border-color: var(--color-dev-accent);
            background: #4b6420;
        }
    }

    /* buy_*.vtf and sell_*.vtf */
    .sign {
        --ink: var(--color-dev-text);
        --bar: linear-gradient(var(--ink), var(--ink)) no-repeat;
        --minus: var(--bar) 50% / calc(var(--spacing) * 8)
            calc(var(--spacing) * 2);
        flex: 1;
        background: var(--minus), var(--face, var(--key));
        box-shadow: var(--raised);

        &.buy {
            background:
                var(--minus),
                var(--bar) 50% / calc(var(--spacing) * 2)
                    calc(var(--spacing) * 8),
                var(--face, var(--key));
        }

        &:hover {
            --ink: var(--color-dev-on-hover);
            --face: var(--key-hover);
            box-shadow: var(--lamp-dim), var(--raised);
        }

        &:disabled {
            --ink: #5c5e52;
            --face: linear-gradient(#2b2c25, #2b2c25);
            box-shadow: none;
        }
    }

    .info {
        border-left: 1px solid var(--edge);
    }

    /* A settings section's heading, without its hover */
    .item-name {
        background: linear-gradient(#35372d, #2c2d26);
        box-shadow: var(--recess);
    }

    .stats {
        box-shadow: var(--sink);
    }

    .description {
        border-top: 1px solid var(--edge);
    }

    /* A disabled button doesn't answer the mouse in TF2 */
    .menu-apply:disabled {
        pointer-events: none;
        color: var(--color-dev-control);
    }
</style>
