/** Placeholder players and stats for routes/scoreboard */

import { mission } from "./mvm";

export const scoreboardStyles = [
    { id: "current", title: "Old" },
    { id: "new", title: "New" },
] as const;
export type ScoreboardStyle = (typeof scoreboardStyles)[number]["id"];

/** HUD Settings > Scoreboard > Layout. MvM only has one. */
export const scoreboardLayouts = ["Stacked", "Left to Right"];

export const scoreboardModes = ["Casual", "Jump", "MvM"] as const;
export type ScoreboardMode = (typeof scoreboardModes)[number];

export type Team = "blue" | "red";

export type Player = {
    name: string;
    score: number;
    ping: number;
    /** Placeholder avatar color */
    hue: number;
    /** TF2 only sends your own team's classes */
    cls?: string;
    isDead?: boolean;
    /** The player TF2 highlights: you, or the one clicked in mouse mode */
    isSelected?: boolean;
    /** Kills in a row, only with a killstreak weapon */
    streak?: number;
    /** How many players they're dominating. The icons go up to 16. */
    dominations?: 1 | 2;
    /** Whether they dominate you, or you dominate them. Enemies only. */
    rivalry?: "nemesis" | "dominated";
};

/** TF2 sorts by score */
const casual: Record<Team, Player[]> = {
    blue: [
        {
            name: "Rocketeer",
            score: 62,
            ping: 24,
            hue: 30,
            cls: "demo",
            dominations: 2,
            streak: 7,
        },
        {
            name: "Player",
            score: 48,
            ping: 18,
            hue: 200,
            cls: "soldier",
            isSelected: true,
            dominations: 1,
            streak: 4,
        },
        { name: "Stickyjumper", score: 41, ping: 35, hue: 350, cls: "scout" },
        { name: "Übermensch", score: 37, ping: 52, hue: 45, cls: "medic" },
        {
            name: "Wallpogo",
            score: 30,
            ping: 41,
            hue: 90,
            cls: "pyro",
            isDead: true,
        },
        {
            name: "a name with thirty-two letters..",
            score: 26,
            ping: 140,
            hue: 260,
            cls: "heavy",
        },
        { name: "Edgebug", score: 21, ping: 29, hue: 140, cls: "engineer" },
        {
            name: "Speedshot",
            score: 17,
            ping: 66,
            hue: 15,
            cls: "sniper",
            isDead: true,
        },
        { name: "Jurfer", score: 11, ping: 210, hue: 310, cls: "spy" },
        { name: "Ctap", score: 8, ping: 38, hue: 170, cls: "soldier" },
        { name: "Skipper", score: 3, ping: 47, hue: 0, cls: "scout" },
        { name: "Mapper", score: 0, ping: 81, hue: 230, cls: "engineer" },
    ],
    red: [
        {
            name: "Syncer",
            score: 71,
            ping: 31,
            hue: 280,
            rivalry: "nemesis",
            dominations: 2,
        },
        { name: "Bhop", score: 44, ping: 27, hue: 60 },
        { name: "Pipebomb", score: 39, ping: 58, hue: 120, streak: 5 },
        { name: "Trimp", score: 33, ping: 44, hue: 340, isDead: true },
        { name: "Airshot", score: 28, ping: 133, hue: 190 },
        { name: "Heavy Weapons Guy", score: 25, ping: 39, hue: 20 },
        { name: "Teleporter", score: 19, ping: 72, hue: 80 },
        { name: "Backstabber", score: 14, ping: 49, hue: 0, isDead: true },
        { name: "Sandvich", score: 9, ping: 36, hue: 50, rivalry: "dominated" },
        { name: "Sentry", score: 7, ping: 55, hue: 210 },
        { name: "Dispenser", score: 2, ping: 230, hue: 100 },
        { name: "Gibus", score: 1, ping: 64, hue: 320 },
    ],
};

const jump: Record<Team, Player[]> = {
    blue: [
        { name: "Rocketeer", score: 0, ping: 14, hue: 30, cls: "soldier" },
        {
            name: "Player",
            score: 0,
            ping: 18,
            hue: 200,
            cls: "soldier",
            isSelected: true,
        },
        { name: "Stickyjumper", score: 0, ping: 35, hue: 350, cls: "demo" },
        { name: "Wallpogo", score: 0, ping: 41, hue: 90, cls: "soldier" },
        { name: "Edgebug", score: 0, ping: 140, hue: 140, cls: "demo" },
        { name: "Speedshot", score: 0, ping: 66, hue: 15, cls: "soldier" },
        { name: "Skipper", score: 0, ping: 47, hue: 0, cls: "soldier" },
    ],
    red: [
        { name: "Syncer", score: 0, ping: 31, hue: 280 },
        { name: "Bhop", score: 0, ping: 27, hue: 60 },
        { name: "Mapper", score: 0, ping: 81, hue: 230 },
    ],
};

const matches = {
    Casual: {
        players: casual,
        score: { blue: 1, red: 2 },
        map: "Upward",
        server: "Server: Valve Matchmaking Server (Sydney)",
        timeLeft: "24:10",
        spectators: "2 spectators: Solly, Demo",
    },
    Jump: {
        players: jump,
        score: { blue: 0, red: 0 },
        map: "jump_example",
        server: "Server: Jump Server (Sydney) | All Maps",
        timeLeft: "08:48",
        spectators: "2 spectators: Solly, Demo",
    },
    // mvm.ts has the rest
    MvM: {
        players: { blue: [], red: [] },
        score: { blue: 0, red: 0 },
        map: mission,
        server: "Server: Valve Matchmaking Server (Sydney)",
        timeLeft: "",
        spectators: "2 spectators: Solly, Demo",
    },
} satisfies Record<ScoreboardMode, unknown>;

export type Match = {
    mode: ScoreboardMode;
    players: Record<Team, Player[]>;
    score: Record<Team, number>;
    /** %mapname%, or the mission in MvM */
    map: string;
    /** %server%, which starts with "Server: " */
    server: string;
    /** %servertime%. %servertimeleft% has "Server map time left: " first. */
    timeLeft: string;
    /** %spectators%, which is empty when there aren't any */
    spectators: string;
};
export const getMatch = (mode: ScoreboardMode): Match => ({
    mode,
    ...matches[mode],
});

export const playerCount = (players: Player[]) =>
    `${players.length} ${players.length === 1 ? "player" : "players"}`;

/** Jump mode's own timer, from the speedo's material */
export const mapTime = "15:22";

/** %blueteamname% and %redteamname%, which tournament mode can change */
export const teamNames: Record<Team, string> = { blue: "BLU", red: "RED" };

/** Blue and Red in colors_scheme.res */
export const teamColors: Record<Team, string> = {
    blue: "rgb(90 122 143)",
    red: "rgb(189 59 61)",
};

export const kills = 14;
export const deaths = 6;

export const statGroups = [
    [
        { label: "Assists", value: 5 },
        { label: "Damage", value: 6240 },
    ],
    [{ label: "Destruction", value: 3 }],
    [
        { label: "Captures", value: 2 },
        { label: "Defenses", value: 1 },
    ],
    [
        { label: "Domination", value: 1 },
        { label: "Revenge", value: 0 },
    ],
    [
        { label: "Healing", value: 0 },
        { label: "Invulns", value: 0 },
        { label: "Teleports", value: 2 },
        { label: "Support", value: 310 },
    ],
    [
        { label: "Headshots", value: 0 },
        { label: "Backstabs", value: 0 },
    ],
    [{ label: "Bonus", value: 4 }],
];
export const stats = statGroups.flat();
