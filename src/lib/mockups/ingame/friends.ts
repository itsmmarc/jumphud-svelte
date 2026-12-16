/**
 * Placeholder Steam friends for the friends list mockups (FriendsPanel, the
 * Old layout's; ThemedFriends, the New layout's).
 */
const inGame = "rgb(45 151 64)"; // TF2's status colors, measured
const online = "rgb(90 123 144)";

export const friends = [
    { name: "Rocketeer", status: "Casual - Badwater Basin", color: inGame, hue: 30 },
    { name: "Stickyjumper", status: "Community - jump_example", color: inGame, hue: 350 },
    { name: "Wallpogo", status: "Online", color: online, hue: 200 },
    { name: "Syncer", status: "Online", color: online, hue: 0 },
    { name: "Bhop", status: "Online", color: online, hue: 45 },
    { name: "Edgebug", status: "Playing other game", color: online, hue: 90 },
    { name: "Ctap", status: "Online", color: online, hue: 140 },
    { name: "Jurfer", status: "Online", color: online, hue: 310 },
    { name: "Speedshot", status: "Online", color: online, hue: 15 },
    { name: "Mapper", status: "Online", color: online, hue: 260 },
    { name: "Skipper", status: "Online", color: online, hue: 170 },
];

/** A placeholder for a Steam avatar */
export const avatar = (hue: number) =>
    `linear-gradient(135deg, hsl(${hue} 55% 60%), hsl(${hue} 45% 28%))`;
