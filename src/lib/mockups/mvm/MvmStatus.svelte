<script lang="ts">
    import { cx, u } from "../ingame/hud";
    import Text from "../scoreboard/Text.svelte";
    import {
        credits as waveCredits,
        mvmPlayers,
        robotsLeft,
        wave,
    } from "../scoreboard/mvm";
    import { ui } from "../settings.svelte";
    import Grade from "./Grade.svelte";
    import WaveBar from "./WaveBar.svelte";
    import {
        bombLevel,
        bombProgress,
        credits,
        creditsOnGround,
        minmodeShift,
        mvmPositions as at,
        readyPlayers,
        tankHealth,
    } from "./mvmHud";

    // The MvM parts of the in-game HUD. mvmHud.ts has the positions.
    // From hudmannvsmachinestatus.res, hudtournament.res, hudcurrencyaccount.res,
    // hudobjectiveflagpanel.res and huditemeffectmeter_powerupbottle.res.
    // TF2's code places the robots, the tank and the player panels.

    let isWave = $derived(ui.mvmState === "wave");
    let isShown = $derived((id: string) => !ui.hudHidden.includes(id));
    let hasActiveRobots = $derived(isWave && isShown("mvmSupport"));

    /** TF2 already counts the next wave once one is complete */
    let waveText = $derived(
        ui.mvmState === "complete" ? "Wave 4 / 7" : wave,
    );

    // TF2 makes the wave's panel taller when it has robots under the bar
    let waveTall = $derived(
        (hasActiveRobots ? 55 : 37) - (ui.isMinmode ? minmodeShift : 0),
    );
    let tankTop = $derived(at.wave.y + waveTall + at.tank.y);

    const playerStep = 42;
    const playersLeft = (-mvmPlayers.length * playerStep) / 2;

    const images = import.meta.glob<string>("$lib/assets/mvm/*.webp", {
        eager: true,
        import: "default",
    });
    const image = (name: string) =>
        Object.entries(images).find(([path]) =>
            path.endsWith(`/${name}.webp`),
        )?.[1];

    // CreditsGreen, Red, and the bomb's frame
    const green = "rgb(49 150 66)";
    const red = "rgb(189 59 61)";
    const dark = "rgb(28 26 25)";

    /** x from the left of the upgrade bar */
    const upgrades = [
        { level: 1, x: 33 },
        { level: 2, x: 55 },
        { level: 3, x: 76 },
    ];

    const summary = [
        { label: "Credits collected", value: waveCredits[0].collected, color: green },
        { label: "Missed", value: waveCredits[0].missed, color: red },
        { label: "Bonus", value: waveCredits[0].bonus, color: green },
    ];
</script>

<!-- A white image in a color, like "drawcolor" -->
{#snippet tinted(
    name: string,
    color: string,
    left: string,
    top: number,
    wide: number,
    tall: number,
)}
    <div
        class="absolute"
        style:left
        style:top={u(top)}
        style:width={u(wide)}
        style:height={u(tall)}
        style:background={color}
        style:mask="url({image(name)}) 0 0 / 100% 100%"
    ></div>
{/snippet}

<!-- CurrencyStatusPanel -->
<div
    class="shadowed absolute flex h-18 items-center"
    style:left={cx(at.credits.x)}
    style:top={u(at.credits.y)}
    style:color={green}
    data-part="credits"
>
    <Text text="${credits}" size={20} />
</div>

<WaveBar
    text={waveText}
    left={isWave ? robotsLeft : 1}
    robots={!isWave ? "all" : hasActiveRobots ? "active" : "none"}
/>

{#if isWave && isShown("mvmTank")}
    <!-- BossStatusPanel. Each tank on the map gets another bar under this one. -->
    <div
        class="absolute h-18 w-190"
        style:left={cx(at.tank.x)}
        style:top={u(tankTop)}
        data-part="tank"
    >
        <img
            src={image("tank")}
            alt="Tank"
            class="absolute top-0 left-5 size-18"
        />
        <div class="absolute top-3 left-29 h-12 w-157 bg-black/78"></div>
        <div
            class="absolute top-4 left-30 h-10 bg-[rgb(90_122_143)]"
            style:width={u(153 * tankHealth + 2)}
        ></div>
    </div>
{/if}

{#if ui.mvmState === "ready" || ui.mvmState === "complete"}
    {#each mvmPlayers as player, i (player.name)}
        <div
            class="absolute h-28 w-43"
            style:top={u(at.players.y)}
            style:left={cx(playersLeft + i * playerStep)}
            style:background={red}
            data-part="player{i}"
        >
            <img
                src={image(`class-${player.cls}`)}
                alt={player.cls}
                class="absolute top-3 left-3 size-16"
            />
            <img
                src={image("ready-box")}
                alt=""
                class="absolute top-4 right-4 size-15"
            />
            {#if ui.mvmState === "ready" && readyPlayers.includes(player.name)}
                <img
                    src={image("ready")}
                    alt="Ready"
                    class="absolute right-6 size-11"
                    style:top={u(6.5)}
                />
            {/if}
            <div class="player-name absolute left-4 w-37 truncate"
                style:top={u(17.5)}>
                {player.name}
            </div>
        </div>
    {/each}
    <div
        class="absolute inset-x-0 flex h-12 items-center justify-center"
        style:top={u(at.readyText.y)}
    >
        <Text text="F4 = Toggle Ready" size={10} />
    </div>
{:else if ui.mvmState === "countdown"}
    <div
        class="sharp-shadow absolute inset-x-0 flex h-18 items-center justify-center"
        style:top={u(at.countdown.y)}
        data-part="countdown"
    >
        <Text text="5" size={18} />
    </div>
{/if}

{#if ui.mvmState === "complete"}
    <!-- WaveCompleteSummaryPanel. A refund credit adds a row under it. -->
    <div
        class="absolute h-56 w-180 bg-black/39 uppercase"
        style:left={cx(at.summary.x)}
        style:top={u(at.summary.y)}
        data-part="summary"
    >
        <div
            class="shadowed flex h-16 items-center justify-center"
            style:background={green}
        >
            <Text text="Wave Complete!" size={12} />
        </div>
        {#each summary as { label, value, color }, i (label)}
            <div
                class="absolute left-3 flex h-12 items-center"
                style:top={u(19 + i * 12)}
            >
                <div class="w-102"><Text text={label} size={10} /></div>
                <div style:color><Text text={value} size={10} /></div>
            </div>
        {/each}
        <div class="absolute top-16 right-0 h-40 w-40 bg-black/39">
            <div class="flex h-12 items-center justify-center bg-black/39">
                <Text text="Rating" size={10} />
            </div>
            <div
                class="absolute inset-x-0 top-15 flex h-20 items-center justify-center"
            >
                <Grade
                    grade={waveCredits[0].rating}
                    size={18}
                    good={green}
                    bad={red}
                />
            </div>
        </div>
    </div>
{/if}

<!-- Red when there are none between waves, or more missed than left -->
<div
    class="shadowed absolute flex h-18 items-center"
    style:left={cx(at.groundCredits.x)}
    style:top={u(at.groundCredits.y)}
    style:color={isWave ? green : "rgb(228 56 56)"}
    data-part="groundCredits"
>
    <Text text="${isWave ? creditsOnGround : 0}" size={20} />
</div>

{#if isWave && isShown("mvmBomb")}
    {@render tinted("compass-base", dark, cx(at.bombUpgrades.x), at.bombUpgrades.y, 26, 12)}
    <div
        class="absolute h-12 w-65 bg-black/39"
        style:left={cx(at.bombUpgrades.x + 25)}
        style:top={u(at.bombUpgrades.y)}
        data-part="bombUpgrades"
    ></div>
    <div
        class="absolute h-23 overflow-hidden"
        style:left={cx(at.bombUpgrades.x + 8)}
        style:top={u(at.bombUpgrades.y - 7)}
        style:width={u(20 * (bombLevel + 1 + bombProgress))}
    >
        {@render tinted("upgrade-meter", "rgb(90 122 143)", "0", 0, 100, 19)}
    </div>
    <div
        class="absolute h-12 w-65"
        style:left={cx(at.bombUpgrades.x + 25)}
        style:top={u(at.bombUpgrades.y)}
        style:border="{u(2)} solid {dark}"
    >
        {#each [21, 43] as x (x)}
            <div
                class="absolute inset-y-0 w-2"
                style:left={u(x - 2)}
                style:background={dark}
            ></div>
        {/each}
    </div>
    {#each upgrades as { level, x } (level)}
        {@render tinted(
            `upgrade-${level}`,
            level <= bombLevel ? "white" : "rgb(178 175 174)",
            cx(at.bombUpgrades.x + x),
            at.bombUpgrades.y + 2,
            8,
            8,
        )}
    {/each}

    <div
        class="absolute size-28"
        style:left={cx(at.bomb.x)}
        style:top={u(at.bomb.y)}
        data-part="bomb"
    >
        <img src={image("compass")} alt="" class="absolute size-full" />
        <img
            src={image("bomb-carried")}
            alt="Bomb carried"
            class="absolute top-7 left-7 size-14"
        />
    </div>
{/if}

{#if isShown("mvmCanteen")}
    <div
        class="absolute size-30"
        style:left={cx(at.canteen.x)}
        style:top={u(at.canteen.y)}
        data-part="canteen"
    >
        <img
            src={image("canteen")}
            alt="Crit canteen"
            class="absolute top-1 left-2 size-26"
        />
        <div
            class="symbol absolute right-0 bottom-0 grid size-15 place-items-center"
        >
            /
        </div>
        <div
            class="absolute right-0 bottom-0 grid size-15 place-items-center"
        >
            <Text text={3} size={9} />
        </div>
    </div>
{/if}

<style>
    /* Set by InGameHud.svelte */
    .shadowed {
        text-shadow: var(--shadow);
    }

    /* m0refont18Shadow's "dropshadow" is 1 real pixel, shown as it is at 1440p */
    .sharp-shadow {
        text-shadow: calc(var(--spacing) / 3) calc(var(--spacing) / 3) 0 black;
    }

    /* DefaultVerySmall. "div" beats InGameHud.svelte's font reset. */
    div.player-name.player-name {
        font:
            calc(var(--spacing) * 9 * 0.823) / calc(var(--spacing) * 10) Verdana,
            sans-serif;
    }

    /* Symbols14. InGameHud.svelte loads the font. */
    div.symbol.symbol {
        color: rgb(0 0 0 / 0.78);
        font: calc(var(--spacing) * 14 * 0.941) / 1 "JH m0rehud Icons";
    }
</style>
