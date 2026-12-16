<script lang="ts">
    import { cx, font, u } from "./hud";
    import { avatar, friends } from "./friends";

    // NotMOTD_Panel: 110 x 214 at c150, centered vertically. The list is a
    // CTFSteamFriendsList with steamfriendpanel.res rows (104 x 20, 2 apart).
    // Names and avatars are placeholders (friends.ts).

    // The HUD's scroll bar: 4 wide, ScrollBar color, no buttons
    let list: HTMLDivElement | undefined = $state();
    let thumb = $state({ top: 0, height: 1 });

    function handleScroll() {
        if (!list) return;
        const { scrollTop, scrollHeight, clientHeight } = list;
        thumb = {
            top: scrollTop / scrollHeight,
            height: clientHeight / scrollHeight,
        };
    }

    $effect(handleScroll);
</script>

<div
    class="friends absolute"
    style:left={cx(150)}
    style:top={u(133)}
    style:width={u(110)}
    style:height={u(214)}
>
    <div
        class="absolute top-0 left-0 flex items-center"
        style:height={u(16)}
        style:padding-left={u(3)}
        style:font={font("Menu_Small")}
    >
        FRIENDS
    </div>

    <div
        class="absolute"
        style:left={u(2)}
        style:top={u(18)}
        style:width={u(108)}
        style:height={u(194)}
    >
        <div
            class="list h-full overflow-y-auto"
            bind:this={list}
            onscroll={handleScroll}
        >
            {#each friends as friend (friend.name)}
                <div
                    class="relative shrink-0"
                    style:width={u(104)}
                    style:height={u(20)}
                    style:margin-bottom={u(2)}
                >
                    <div
                        class="absolute"
                        style:left={u(1)}
                        style:top={u(1)}
                        style:width={u(18)}
                        style:height={u(18)}
                        style:background={avatar(friend.hue)}
                    ></div>
                    <div
                        class="absolute truncate"
                        style:left={u(22)}
                        style:top="0"
                        style:width={u(82)}
                        style:height={u(10)}
                        style:font={font("ControlPointTimer")}
                    >
                        {friend.name}
                    </div>
                    <div
                        class="absolute truncate"
                        style:left={u(22)}
                        style:top={u(11)}
                        style:width={u(82)}
                        style:height={u(9)}
                        style:font={font("QuestObjectiveTracker_Desc")}
                        style:color={friend.color}
                    >
                        {friend.status}
                    </div>
                </div>
            {/each}
        </div>

        {#if thumb.height < 1}
            <div
                class="thumb pointer-events-none absolute right-0"
                style:width={u(4)}
                style:top="{thumb.top * 100}%"
                style:height="{thumb.height * 100}%"
            ></div>
        {/if}
    </div>
</div>

<style>
    /* Measured. The container and title are both TransparentLightBlack, but
       they don't look doubled up in the screenshot. */
    .friends {
        background: rgb(0 0 0 / 0.39);
        color: white;
    }

    .list {
        scrollbar-width: none;
    }

    .thumb {
        background: rgb(255 255 255 / 0.2);
    }
</style>
