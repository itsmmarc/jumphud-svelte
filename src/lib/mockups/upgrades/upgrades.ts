const files = import.meta.glob<string>("$lib/assets/mvm/upgrades/*.webp", {
    eager: true,
    import: "default",
});

/** An image from assets/mvm/upgrades, by its file name */
export function image(name: string) {
    const path = Object.keys(files).find((p) => p.endsWith(`/${name}.webp`));
    if (!path) throw new Error(`No upgrade image: ${name}`);
    return files[path];
}

/** TF2's names, prices and steps (mvm_upgrades.txt and tf_english.txt) */
export type Upgrade = {
    /** Its icon, and its id within an item */
    id: string;
    name: string;
    price: number;
    steps: number;
    /**
     * The item's stat, which is also the hover description. The number in braces grows with
     * each step.
     */
    stat: string;
};

export type Item = {
    id: string;
    name: string;
    image: string;
    /** The item's own stats. TF2 shows "None" when there aren't any. */
    good?: string[];
    bad?: string[];
    upgrades: Upgrade[];
};

const playerUpgrades: Upgrade[] = [
    { id: "blast", name: "+25% Blast Resistance", price: 300, steps: 3, stat: "+{25}% explosive damage resistance on wearer" },
    { id: "bullet", name: "+25% Bullet Resistance", price: 300, steps: 3, stat: "+{25}% bullet damage resistance on wearer" },
    { id: "speed", name: "+10% Movement Speed", price: 200, steps: 3, stat: "+{10}% faster move speed on wearer" },
    { id: "regen", name: "+2 Health Regen", price: 200, steps: 5, stat: "+{2} health regenerated per second on wearer" },
    { id: "metalregen", name: "+5 Metal Regen", price: 200, steps: 5, stat: "+{5} metal regenerated every 5 seconds on wearer" },
    { id: "fire", name: "+25% Fire Resistance", price: 150, steps: 3, stat: "+{25}% fire damage resistance on wearer" },
    { id: "crit", name: "+30% Crit Resistance", price: 150, steps: 3, stat: "+{30}% critical hit damage resistance on wearer" },
    { id: "jump", name: "+20% Jump Height", price: 100, steps: 3, stat: "+{20}% greater jump height when active" },
];

const kill = (price: number): Upgrade => ({ id: "kill", name: "+25 Health On Kill", price, steps: 4, stat: "+{25} health restored on kill" });
const firing = (price: number): Upgrade => ({ id: "firing", name: "+10% Firing Speed", price, steps: 4, stat: "+{10}% faster firing speed" });
const reload: Upgrade = { id: "reload", name: "+20% Reload Speed", price: 250, steps: 3, stat: "+{20}% faster reload time" };
const ammo = (slot: string): Upgrade => ({ id: "ammo", name: "+50% Ammo Capacity", price: 250, steps: 3, stat: `+{50}% max ${slot} ammo on wearer` });

const shotgunUpgrades = (slot: string): Upgrade[] => [
    ammo(slot),
    reload,
    { id: "clip", name: "+50% Clip Size", price: 200, steps: 4, stat: "+{50}% clip size" },
    { id: "penetration", name: "Projectile Penetration", price: 200, steps: 1, stat: "Projectiles penetrate enemy players" },
    firing(100),
    kill(100),
];

const meleeUpgrades: Upgrade[] = [
    { id: "attack", name: "+10% Attack Speed", price: 200, steps: 4, stat: "+{10}% faster melee attack speed" },
    kill(200),
];

const canteenUpgrades: Upgrade[] = [
    { id: "crits", name: "Become Crit Boosted", price: 100, steps: 3, stat: "Consumable: Become Crit Boosted for 5 seconds (and double your sentry's firing speed)" },
    { id: "uber", name: "Become Übercharged", price: 75, steps: 3, stat: "Consumable: Become Übercharged for 5 seconds (and shield your sentry from damage)" },
    { id: "recall", name: "Teleport To Spawn", price: 10, steps: 3, stat: "Consumable: Instantly teleport to spawn" },
    { id: "refill", name: "Refill Clips and Ammo", price: 25, steps: 3, stat: "Consumable: Instantly refill all weapon clips and ammo" },
];

const buildingCanteen: Upgrade = { id: "build", name: "Building Upgrade", price: 50, steps: 3, stat: "Consumable: Instantly upgrade all buildings to max level" };

const canteen = (upgrades: Upgrade[]): Item => ({
    id: "canteen",
    name: "Power Up Canteen",
    image: "item-canteen",
    good: ["Holds a maximum of 3 charges", "Each charge lasts 5 seconds"],
    upgrades,
});

/** The Engineer has the most tabs */
export const upgradeClasses = ["Engineer", "Soldier"] as const;
export type UpgradeClass = (typeof upgradeClasses)[number];

export const classItems: Record<UpgradeClass, Item[]> = {
    Engineer: [
        { id: "player", name: "Engineer", image: "player-engineer", upgrades: playerUpgrades },
        {
            id: "primary",
            name: "Frontier Justice",
            image: "item-frontierjustice",
            good: ["Gain 2 revenge crits for each sentry kill and\n1 for each sentry assist when your sentry is destroyed"],
            bad: ["-50% clip size", "No random critical hits", "Revenge crits are lost on death"],
            upgrades: shotgunUpgrades("primary"),
        },
        { id: "secondary", name: "Wrangler", image: "item-wrangler", upgrades: [] },
        {
            id: "melee",
            name: "Jag",
            image: "item-jag",
            good: ["+15% faster firing speed", "Construction hit speed boost increased by 30%"],
            bad: ["-25% damage penalty", "20% slower repair rate", "-33% damage penalty vs buildings"],
            upgrades: meleeUpgrades,
        },
        {
            id: "pda",
            name: "Construction PDA",
            image: "sentry",
            upgrades: [
                { id: "disposable", name: "+1 Disposable Sentry", price: 500, steps: 1, stat: "Build +1 additional disposable-sentry" },
                { id: "health", name: "+100% Building Health", price: 400, steps: 3, stat: "+{100}% max building health" },
                { id: "sentry", name: "+10% Sentry Firing Speed", price: 350, steps: 3, stat: "+{10}% sentry firing speed" },
                { id: "teleporters", name: "2-Way Teleporters", price: 250, steps: 1, stat: "Teleporters can be used in both directions" },
                { id: "metal", name: "+50% Max Metal Capacity", price: 200, steps: 4, stat: "+{50}% max metal on wearer" },
                { id: "dispenser", name: "+100% Dispenser Range", price: 100, steps: 3, stat: "+{100}% dispenser range" },
            ],
        },
        canteen([...canteenUpgrades, buildingCanteen]),
    ],
    Soldier: [
        { id: "player", name: "Soldier", image: "player-soldier", upgrades: playerUpgrades.filter(({ id }) => id !== "metalregen") },
        {
            id: "primary",
            name: "Rocket Launcher",
            image: "item-rocketlauncher",
            upgrades: [
                { id: "damage", name: "+25% Damage", price: 400, steps: 4, stat: "+{25}% damage bonus" },
                { id: "clip", name: "+2 clip size", price: 400, steps: 4, stat: "+{2} clip size" },
                { id: "rockets", name: "Rocket Specialist", price: 300, steps: 4, stat: "+15% rocket speed per point. On direct hits: rocket does maximum damage, stuns target, and blast radius increased +15% per point." },
                ammo("primary"),
                reload,
                firing(200),
                kill(200),
            ],
        },
        { id: "secondary", name: "Shotgun", image: "item-shotgun", upgrades: shotgunUpgrades("secondary") },
        { id: "melee", name: "Shovel", image: "item-shovel", upgrades: meleeUpgrades },
        canteen(canteenUpgrades),
    ],
};

/** A stat's text at a number of steps */
export const statText = (stat: string, steps = 1) =>
    stat.replace(/\{(\d+)\}/, (_, value) => String(Number(value) * steps));

/** #TF_PVE_No_Powerup_Bottle */
export const canteenHint =
    "No Power Up Canteen equipped!\n\nCanteens can be activated with 'H' to provide powerful effects such as extra damage and invincibility.\n\nEquip it now in your Action slot!";

export const upgradeStyles = [
    { id: "old", title: "Old" },
    { id: "new", title: "New" },
] as const;
export type UpgradeStyle = (typeof upgradeStyles)[number]["id"];

export const upgradeCredits = [3400, 250, 0] as const;
