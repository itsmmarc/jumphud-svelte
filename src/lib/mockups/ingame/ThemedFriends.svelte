<script lang="ts">
    import ThemedHeader from "./ThemedHeader.svelte";
    import { avatar, friends } from "./friends";
    import { font, u } from "./hud";

    // The friends list as a themed window (HUD Settings > HUD > General >
    // Miscellaneous > Friends List), mirrored on the right of the menu window
    // (c164) and as tall as it is in-game. In the HUD it's
    // resource/ui/custom/friends/friends.res, made by
    // tools/build_menu_window.py. The list is TF2's CSteamFriendsListPanel
    // with steamfriendpanel.res rows, shortened to the menu's 18 (116 x 18,
    // 2 apart): the avatar 16 square, the name over the status, overlapping
    // by 1. Names and avatars are placeholders (friends.ts).

    // The settings menu's scroll bar: 4 wide, Button_Panel_Divider, no buttons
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
    class="menu-frame absolute top-110 left-[calc(50%+var(--spacing)*164)] flex h-200 w-136 flex-col border border-dev-line bg-dev-bg text-dev-text"
>
    <ThemedHeader title="Friends" />
    <div class="relative min-h-0 flex-1 p-4">
        <div
            class="list h-full overflow-y-auto"
            bind:this={list}
            onscroll={handleScroll}
        >
            {#each friends as friend (friend.name)}
                <div
                    class="relative shrink-0"
                    style:width={u(116)}
                    style:height={u(18)}
                    style:margin-bottom={u(2)}
                >
                    <div
                        class="absolute"
                        style:left={u(1)}
                        style:top={u(1)}
                        style:width={u(16)}
                        style:height={u(16)}
                        style:background={avatar(friend.hue)}
                    ></div>
                    <div
                        class="absolute truncate text-white"
                        style:left={u(22)}
                        style:top="0"
                        style:width={u(94)}
                        style:height={u(10)}
                        style:font={font("ControlPointTimer")}
                    >
                        {friend.name}
                    </div>
                    <div
                        class="absolute truncate"
                        style:left={u(22)}
                        style:top={u(9)}
                        style:width={u(94)}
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
                class="thumb pointer-events-none absolute"
                style:right={u(4)}
                style:width={u(4)}
                style:top="calc({u(4)} + (100% - {u(8)}) * {thumb.top})"
                style:height="calc((100% - {u(8)}) * {thumb.height})"
            ></div>
        {/if}
    </div>
</div>

<style>
    .list {
        scrollbar-width: none;
    }

    .thumb {
        background: var(--color-dev-line);
    }
</style>
