/** Placeholder players, robots and credits for the MvM scoreboard and HUD */

export type MvmPlayer = {
    name: string;
    /** Placeholder avatar color */
    hue: number;
    cls: string;
    isDead?: boolean;
    /** Mann Up tours. Empty on other servers. */
    tour?: number;
    score: number;
    damage: number;
    tank: number;
    healing: number;
    support: number;
    money: number;
    ping: number;
};

/** TF2 doesn't sort this list */
export const mvmPlayers: MvmPlayer[] = [
    { name: "Player", hue: 200, cls: "soldier", tour: 12, score: 214, damage: 48210, tank: 9400, healing: 0, support: 1250, money: 310, ping: 18 },
    { name: "Syncer", hue: 280, cls: "scout", tour: 87, score: 96, damage: 12840, tank: 0, healing: 0, support: 8320, money: 2845, ping: 31 },
    { name: "Übermensch", hue: 45, cls: "medic", tour: 203, score: 131, damage: 2150, tank: 0, healing: 39400, support: 15600, money: 120, ping: 52 },
    { name: "Dispenser", hue: 100, cls: "engineer", score: 188, damage: 41900, tank: 3100, healing: 6200, support: 940, money: 75, ping: 140, isDead: true },
    { name: "Heavy Weapons Guy", hue: 20, cls: "heavy", tour: 4, score: 342, damage: 102650, tank: 21300, healing: 0, support: 410, money: 260, ping: 39 },
    { name: "Wallpogo", hue: 90, cls: "pyro", tour: 31, score: 175, damage: 30480, tank: 27900, healing: 0, support: 2060, money: 415, ping: 41 },
];

export type Robot = {
    /** robot-<icon>.webp */
    icon: string;
    /** Support and mission robots have no number */
    count?: number;
    isGiant?: boolean;
    isCrit?: boolean;
};

/** In TF2's order: giants, the rest, then support after the separator */
export const robots: Robot[] = [
    { icon: "soldier_crit", count: 2, isGiant: true, isCrit: true },
    { icon: "heavy_deflector", count: 1, isGiant: true },
    { icon: "scout_bat", count: 24 },
    { icon: "demoknight", count: 12 },
    { icon: "soldier", count: 16 },
    { icon: "pyro", count: 10 },
];
export const supportRobots: Robot[] = [
    { icon: "spy" },
    { icon: "sniper" },
    { icon: "sentry_buster" },
];

export const activeRobots = supportRobots.filter((r) => r.icon !== "sniper");

/** %wave_count% */
export const wave = "Wave 3 / 7";
/** From 0 to 1 */
export const robotsLeft = 0.62;

/** %popfile%: the mission, then its type */
export const mission = "Hamlet Hostility (invasion)";
/** %difficultyvalue% */
export const difficulty = "Advanced";

/** TF2 uses the same panels for both, with these headers */
export const credits = [
    {
        header: "Wave 3",
        rating: "C",
        collected: 645,
        missed: 255,
        bonus: 50,
        upgrades: 700,
        buybacks: 0,
        canteen: 75,
    },
    {
        header: "Game Total",
        rating: "A",
        collected: 3590,
        missed: 310,
        bonus: 150,
        upgrades: 2350,
        buybacks: 100,
        canteen: 225,
    },
];
export const creditRows = [
    ["Collected", "Missed", "Bonus"],
    ["Upgrades", "Buybacks", "Canteen"],
];
export const creditValue = (group: (typeof credits)[number], label: string) =>
    group[label.toLowerCase() as "collected"];

/** TF2 puts commas in the player list's numbers, but not the credits' */
export const withCommas = (n: number) => n.toLocaleString("en-US");
