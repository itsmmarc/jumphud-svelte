<script lang="ts">
    import { cssColor, values } from "./settings.svelte";
    import { hudShadow } from "./shadow";

    // What HudScene shows instead of the jump parts in Casual Mode. Positions
    // are the "current" layout in hudLayouts.ts, on a 640-wide screen. It shows
    // health, and always the reserve ammo.
    type Props = { font: string; chatAtTop: boolean };
    let { font, chatAtTop }: Props = $props();

    const chat = [
        { name: "Soldier", team: "red" },
        { name: "Demoman", team: "blue" },
    ];
    const deaths = [
        { killer: "Soldier", victim: "Scout" },
        { killer: "Demoman", victim: "Medic" },
    ];
    const points = ["blue", "blue", "neutral", "red", "red"];

    // In TF2, they float above whoever was hit or healed
    let numbers = $derived([
        {
            text: "-85",
            x: 345,
            color: "damageNumberColor",
            isShown: values.damageNumbers,
        },
        {
            text: "+25",
            x: 255,
            color: "healingColor",
            isShown: values.healingNumbers,
        },
    ]);

    // A CSS font size that matches a TF2 font's "tall"
    const fontSize = (tall: number) => `calc(var(--hud) * ${tall * 0.875})`;
</script>

<div
    class="chat absolute left-9 text-u-6 {chatAtTop
        ? 'bottom-361'
        : 'bottom-91'}"
>
    {#each chat as line (line.name)}
        <div><span class="{line.team}-chat">{line.name}</span> : chat message</div>
    {/each}
</div>

<!-- Kill feed: 12 from the right, with 12-tall lines -->
<div class="absolute top-24 right-12 flex flex-col items-end text-u-8">
    {#each deaths as death (death.killer)}
        <div class="flex h-12 items-center bg-black/40 px-4">
            <div class="flex gap-6 whitespace-nowrap" style:font>
                <span class="blue-text">{death.killer}</span>
                <span>&gt;</span>
                <span class="red-text">{death.victim}</span>
            </div>
        </div>
    {/each}
</div>

{#each numbers as number (number.text)}
    {#if number.isShown}
        <div
            class="absolute top-190 -translate-y-1/2 edge-{String(
                values.damageEdge,
            ).toLowerCase()}"
            style:left="calc(var(--hud) * {number.x})"
            style:font-size={fontSize(Number(values.damageSize))}
            style:color={cssColor(number.color)}
        >
            <div style:font>{number.text}</div>
        </div>
    {/if}
{/each}

<!-- The left edges of health and the reserve, and the right edge of the clip -->
{@render Count("200", 32, "left: calc(var(--hud) * 248.5)")}
{@render Count("4", 32, "right: calc(var(--hud) * 279)")}
{@render Count("20", 20, "left: calc(var(--hud) * 371)")}

{#each points as point, i (i)}
    <div
        class="{point} absolute top-451 size-24"
        style:left="calc(var(--hud) * {250 + i * 29})"
    ></div>
{/each}

{#snippet Count(text: string, tall: number, style: string)}
    <div
        class="absolute top-346 -translate-y-1/2"
        style="{style}; font-size: {fontSize(tall)}; text-shadow: {hudShadow()}"
    >
        <div style:font>{text}</div>
    </div>
{/snippet}

<style>
    /* chatscheme_base.res: ChatTextYellow, ChatTextRed and ChatTextBlue */
    .chat {
        color: rgb(229 228 214);
        font-family: Verdana, sans-serif;
        line-height: calc(var(--hud) * 9.4);
        white-space: nowrap;
        text-shadow: calc(var(--hud) * 0.4) calc(var(--hud) * 0.4) 0 black;
    }

    /* A TF2 font's outline and shadow are always 1 pixel */
    .edge-outline {
        text-shadow:
            1px 0 black,
            -1px 0 black,
            0 1px black,
            0 -1px black;
    }
    .edge-shadow {
        text-shadow: 1px 1px black;
    }

    .red-chat {
        color: rgb(255 85 76);
    }
    .blue-chat {
        color: rgb(153 204 255);
    }

    /* HUDBlueTeamSolid and HUDRedTeamSolid */
    .blue-text {
        color: rgb(0 120 201);
    }
    .red-text {
        color: rgb(235 58 58);
    }

    .blue {
        background: rgb(90 122 143);
    }
    .red {
        background: rgb(189 59 61);
    }
    .neutral {
        background: rgb(174 178 178);
    }
</style>
