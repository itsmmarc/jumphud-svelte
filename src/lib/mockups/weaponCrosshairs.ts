/**
 * The Weapon Crosshairs page in the current HUD (tools/wxhair/gen.py there).
 * Each row is a class and slot, and covers TF2 weapon scripts. A row on
 * Default keeps each weapon's own TF2 crosshair, which is `frame` here.
 *
 * The frames are in $lib/assets/weapon-crosshairs.png, 12 to a row: 0-7 are
 * TF2's crosshairs (Default, 1-7), 8-95 the HUD's crosshair font, and
 * 96-101 the cells of sprites/crosshairs that weapons use by default.
 */
export type WeaponScript = { script: string; items: string; frame: number };
export type WeaponRow = { id: string; label: string; weapons: WeaponScript[] };

/** Frames the picker offers, after Default. */
export const PICKS = 96;
export const DEFAULT = "Default";
export const SHEET_COLUMNS = 12;
export const SHEET_ROWS = 9;

export const weaponBlocks: { title: string; rows: WeaponRow[] }[] = [
    {
        title: "Scout",
        rows: [
            {
                id: "sc_p",
                label: "Primary",
                weapons: [
                    {
                        script: "scattergun",
                        items: "Scattergun, Force-A-Nature, Back Scatter",
                        frame: 96,
                    },
                    { script: "soda_popper", items: "Soda Popper", frame: 96 },
                    {
                        script: "handgun_scout_primary",
                        items: "Shortstop",
                        frame: 96,
                    },
                    {
                        script: "pep_brawler_blaster",
                        items: "Baby Face's Blaster",
                        frame: 96,
                    },
                ],
            },
            {
                id: "sc_s",
                label: "Secondary",
                weapons: [
                    { script: "pistol_scout", items: "Pistol", frame: 96 },
                    {
                        script: "handgun_scout_secondary",
                        items: "Winger, Pretty Boy's Pocket Pistol",
                        frame: 96,
                    },
                    {
                        script: "lunchbox_drink",
                        items: "Bonk!, Crit-a-Cola",
                        frame: 99,
                    },
                    {
                        script: "jar_milk",
                        items: "Mad Milk, Mutated Milk",
                        frame: 97,
                    },
                    {
                        script: "cleaver",
                        items: "Flying Guillotine",
                        frame: 97,
                    },
                ],
            },
            {
                id: "sc_m",
                label: "Melee",
                weapons: [
                    { script: "bat", items: "Bat and reskins", frame: 97 },
                    { script: "bat_wood", items: "Sandman", frame: 97 },
                    {
                        script: "bat_fish",
                        items: "Holy Mackerel, Unarmed Combat",
                        frame: 97,
                    },
                    {
                        script: "bat_giftwrap",
                        items: "Wrap Assassin",
                        frame: 97,
                    },
                ],
            },
        ],
    },
    {
        title: "Soldier",
        rows: [
            {
                id: "so_p",
                label: "Primary",
                weapons: [
                    {
                        script: "rocketlauncher",
                        items: "Rocket Launcher, Black Box, Liberty Launcher, Beggar's Bazooka",
                        frame: 97,
                    },
                    {
                        script: "rocketlauncher_airstrike",
                        items: "Air Strike",
                        frame: 97,
                    },
                    {
                        script: "rocketlauncher_directhit",
                        items: "Direct Hit",
                        frame: 97,
                    },
                    {
                        script: "particle_cannon",
                        items: "Cow Mangler 5000",
                        frame: 97,
                    },
                ],
            },
            {
                id: "so_s",
                label: "Secondary",
                weapons: [
                    {
                        script: "shotgun_soldier",
                        items: "Shotgun, Reserve Shooter, Panic Attack",
                        frame: 96,
                    },
                    { script: "buff_item", items: "Banners", frame: 97 },
                    { script: "raygun", items: "Righteous Bison", frame: 96 },
                    {
                        script: "parachute_secondary",
                        items: "B.A.S.E. Jumper",
                        frame: 97,
                    },
                ],
            },
            {
                id: "so_m",
                label: "Melee",
                weapons: [
                    {
                        script: "shovel",
                        items: "Shovel and reskins, Equalizer, Market Gardener, Pain Train",
                        frame: 97,
                    },
                ],
            },
        ],
    },
    {
        title: "Pyro",
        rows: [
            {
                id: "py_p",
                label: "Primary",
                weapons: [
                    {
                        script: "flamethrower",
                        items: "Flame Thrower, Backburner, Degreaser, Phlogistinator",
                        frame: 97,
                    },
                    {
                        script: "rocketlauncher_fireball",
                        items: "Dragon's Fury",
                        frame: 97,
                    },
                ],
            },
            {
                id: "py_s",
                label: "Secondary",
                weapons: [
                    {
                        script: "shotgun_pyro",
                        items: "Shotgun, Reserve Shooter, Panic Attack",
                        frame: 96,
                    },
                    {
                        script: "flaregun",
                        items: "Flare Gun, Detonator, Scorch Shot",
                        frame: 96,
                    },
                    {
                        script: "flaregun_revenge",
                        items: "Manmelter",
                        frame: 96,
                    },
                    { script: "jar_gas", items: "Gas Passer", frame: 97 },
                    {
                        script: "rocketpack",
                        items: "Thermal Thruster",
                        frame: 98,
                    },
                ],
            },
            {
                id: "py_m",
                label: "Melee",
                weapons: [
                    {
                        script: "fireaxe",
                        items: "Fire Axe and reskins",
                        frame: 98,
                    },
                    {
                        script: "breakable_sign",
                        items: "Neon Annihilator",
                        frame: 98,
                    },
                    { script: "slap", items: "Hot Hand", frame: 97 },
                ],
            },
        ],
    },
    {
        title: "Demoman",
        rows: [
            {
                id: "de_p",
                label: "Primary",
                weapons: [
                    {
                        script: "grenadelauncher",
                        items: "Grenade Launcher, Loch-n-Load, Iron Bomber",
                        frame: 97,
                    },
                    { script: "cannon", items: "Loose Cannon", frame: 97 },
                    {
                        script: "parachute_primary",
                        items: "B.A.S.E. Jumper",
                        frame: 97,
                    },
                ],
            },
            {
                id: "de_s",
                label: "Secondary",
                weapons: [
                    {
                        script: "pipebomblauncher",
                        items: "Stickybomb Launcher, Scottish Resistance, Sticky Jumper, Quickiebomb Launcher",
                        frame: 97,
                    },
                ],
            },
            {
                id: "de_m",
                label: "Melee",
                weapons: [
                    {
                        script: "bottle",
                        items: "Bottle and reskins, Pain Train",
                        frame: 97,
                    },
                    {
                        script: "sword",
                        items: "Eyelander, Claidheamh Mor, Persian Persuader",
                        frame: 97,
                    },
                    { script: "stickbomb", items: "Ullapool Caber", frame: 97 },
                ],
            },
        ],
    },
    {
        title: "Heavy",
        rows: [
            {
                id: "he_p",
                label: "Primary",
                weapons: [
                    {
                        script: "minigun",
                        items: "Minigun and reskins",
                        frame: 101,
                    },
                ],
            },
            {
                id: "he_s",
                label: "Secondary",
                weapons: [
                    {
                        script: "shotgun_hwg",
                        items: "Shotgun, Family Business, Panic Attack",
                        frame: 96,
                    },
                    {
                        script: "lunchbox",
                        items: "Sandvich, Dalokohs Bar, Buffalo Steak",
                        frame: 99,
                    },
                ],
            },
            {
                id: "he_m",
                label: "Melee",
                weapons: [
                    { script: "fists", items: "Fists and reskins", frame: 97 },
                ],
            },
        ],
    },
    {
        title: "Engineer",
        rows: [
            {
                id: "en_p",
                label: "Primary",
                weapons: [
                    {
                        script: "shotgun_primary",
                        items: "Shotgun, Widowmaker, Panic Attack",
                        frame: 96,
                    },
                    {
                        script: "sentry_revenge",
                        items: "Frontier Justice",
                        frame: 96,
                    },
                    { script: "drg_pomson", items: "Pomson 6000", frame: 96 },
                    {
                        script: "shotgun_building_rescue",
                        items: "Rescue Ranger",
                        frame: 97,
                    },
                ],
            },
            {
                id: "en_s",
                label: "Secondary",
                weapons: [
                    { script: "pistol", items: "Pistol", frame: 96 },
                    { script: "laser_pointer", items: "Wrangler", frame: 98 },
                    {
                        script: "mechanical_arm",
                        items: "Short Circuit",
                        frame: 96,
                    },
                ],
            },
            {
                id: "en_m",
                label: "Melee",
                weapons: [
                    {
                        script: "wrench",
                        items: "Wrench and reskins",
                        frame: 97,
                    },
                    { script: "robot_arm", items: "Gunslinger", frame: 97 },
                ],
            },
            {
                id: "en_d",
                label: "PDA",
                weapons: [
                    {
                        script: "pda_engineer_build",
                        items: "Construction PDA",
                        frame: 99,
                    },
                    {
                        script: "pda_engineer_destroy",
                        items: "Destruction PDA",
                        frame: 99,
                    },
                    { script: "builder", items: "Toolbox", frame: 99 },
                    {
                        script: "objectselection",
                        items: "Object selection",
                        frame: 99,
                    },
                ],
            },
        ],
    },
    {
        title: "Medic",
        rows: [
            {
                id: "me_p",
                label: "Primary",
                weapons: [
                    {
                        script: "syringegun_medic",
                        items: "Syringe Gun, Blutsauger, Overdose",
                        frame: 96,
                    },
                    {
                        script: "crossbow",
                        items: "Crusader's Crossbow",
                        frame: 96,
                    },
                ],
            },
            {
                id: "me_s",
                label: "Secondary",
                weapons: [
                    {
                        script: "medigun",
                        items: "Medi Gun, Kritzkrieg, Quick-Fix, Vaccinator",
                        frame: 100,
                    },
                ],
            },
            {
                id: "me_m",
                label: "Melee",
                weapons: [
                    {
                        script: "bonesaw",
                        items: "Bonesaw and reskins",
                        frame: 98,
                    },
                ],
            },
        ],
    },
    {
        title: "Sniper",
        rows: [
            {
                id: "sn_p",
                label: "Primary",
                weapons: [
                    {
                        script: "sniperrifle",
                        items: "Sniper Rifle and reskins",
                        frame: 98,
                    },
                    {
                        script: "sniperrifle_decap",
                        items: "Bazaar Bargain",
                        frame: 98,
                    },
                    {
                        script: "sniperrifle_classic",
                        items: "Classic",
                        frame: 98,
                    },
                    {
                        script: "compound_bow",
                        items: "Huntsman, Fortified Compound",
                        frame: 96,
                    },
                ],
            },
            {
                id: "sn_s",
                label: "Secondary",
                weapons: [
                    { script: "smg", items: "SMG", frame: 96 },
                    {
                        script: "charged_smg",
                        items: "Cleaner's Carbine",
                        frame: 96,
                    },
                    {
                        script: "jar",
                        items: "Jarate, Self-Aware Beauty Mark",
                        frame: 97,
                    },
                ],
            },
            {
                id: "sn_m",
                label: "Melee",
                weapons: [
                    { script: "club", items: "Kukri and reskins", frame: 97 },
                ],
            },
        ],
    },
    {
        title: "Spy",
        rows: [
            {
                id: "sp_r",
                label: "Revolver",
                weapons: [
                    {
                        script: "revolver",
                        items: "Revolver and reskins",
                        frame: 98,
                    },
                ],
            },
            {
                id: "sp_b",
                label: "Sapper",
                weapons: [{ script: "sapper", items: "Sappers", frame: 99 }],
            },
            {
                id: "sp_k",
                label: "Knife",
                weapons: [{ script: "knife", items: "Knives", frame: 98 }],
            },
            {
                id: "sp_d",
                label: "PDA",
                weapons: [
                    { script: "pda_spy", items: "Disguise Kit", frame: 99 },
                    {
                        script: "invis",
                        items: "Invisibility Watches",
                        frame: 99,
                    },
                ],
            },
        ],
    },
    {
        title: "Shared",
        rows: [
            {
                id: "sh_k",
                label: "Half-Zatoichi",
                weapons: [
                    { script: "katana", items: "Half-Zatoichi", frame: 97 },
                ],
            },
            {
                id: "sh_o",
                label: "Other",
                weapons: [
                    {
                        script: "grapplinghook",
                        items: "Grappling Hook",
                        frame: 96,
                    },
                    { script: "spellbook", items: "Spellbook", frame: 97 },
                    {
                        script: "passtime_gun",
                        items: "PASS Time JACK",
                        frame: 97,
                    },
                    {
                        script: "parachute",
                        items: "B.A.S.E. Jumper",
                        frame: 97,
                    },
                ],
            },
        ],
    },
];

/** Settings are `wx_<row id>`. */
export const weaponSettingId = (row: WeaponRow) => `wx_${row.id}`;

const allRows = weaponBlocks.flatMap((block) =>
    block.rows.map((row) => ({ ...row, title: block.title })),
);

export const getWeaponRow = (settingId: string) =>
    allRows.find((row) => weaponSettingId(row) === settingId);

/**
 * The frame a row shows. On Default it's the first weapon's own crosshair,
 * though the row's other weapons can use different ones.
 */
export function getWeaponFrame(settingId: string, value: unknown) {
    if (value !== DEFAULT) return Number(value);
    return getWeaponRow(settingId)?.weapons[0].frame ?? 0;
}
