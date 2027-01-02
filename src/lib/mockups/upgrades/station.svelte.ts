import {
    classItems,
    statText,
    type UpgradeClass,
    type Upgrade,
} from "./upgrades";

type StationOptions = {
    className: UpgradeClass;
    credits: number;
    /** Starts with a few upgrades from earlier waves */
    hasUpgrades: boolean;
    hasCanteen: boolean;
};

/** What the upgrade station does in TF2 (c_tf_upgrades.cpp), for both styles */
export class Station {
    credits = $state(0);
    tab = $state(1);
    /** The hovered upgrade, which stays lit after the mouse leaves it */
    active = $state(0);
    /** Over the hover description, while the mouse is on a tab */
    hoveredTab: number | null = $state(null);
    hasCanteen = $state(true);
    /** Steps by "item/upgrade": accepted, and with what's being bought */
    owned: Record<string, number> = $state({});
    counts: Record<string, number> = $state({});

    items;
    item = $derived.by(() => this.items[this.tab]);
    isMissingCanteen = $derived.by(
        () => this.item.id === "canteen" && !this.hasCanteen,
    );
    upgrades = $derived.by(() =>
        this.isMissingCanteen ? [] : this.item.upgrades,
    );
    /** TF2 disables Accept until something's bought or sold */
    hasChanges = $derived.by(() =>
        this.allUpgrades().some(
            ({ key }) => (this.counts[key] ?? 0) !== (this.owned[key] ?? 0),
        ),
    );
    description = $derived.by(() => {
        if (this.hoveredTab !== null) return this.items[this.hoveredTab].name;
        const upgrade = this.upgrades[this.active];
        return upgrade ? statText(upgrade.stat) : "";
    });
    stats = $derived.by(() => {
        if (this.isMissingCanteen) return { good: [], bad: [] };
        const bought = this.item.upgrades
            .filter((upgrade) => this.count(upgrade))
            .map((upgrade) => statText(upgrade.stat, this.count(upgrade)));
        return {
            good: [...bought, ...(this.item.good ?? [])],
            bad: this.item.bad ?? [],
        };
    });

    constructor(options: StationOptions) {
        this.items = classItems[options.className];
        this.credits = options.credits;
        this.hasCanteen = options.hasCanteen;
        if (options.hasUpgrades) {
            this.owned = {
                "player/blast": 1,
                "player/speed": 3,
                "primary/ammo": 1,
                "primary/reload": 3,
                "primary/firing": 2,
            };
            this.counts = { ...this.owned };
        }
    }

    private allUpgrades() {
        return this.items.flatMap((item) =>
            item.upgrades.map((upgrade) => ({
                key: `${item.id}/${upgrade.id}`,
                upgrade,
            })),
        );
    }

    private key = (upgrade: Upgrade) => `${this.item.id}/${upgrade.id}`;
    count = (upgrade: Upgrade) => this.counts[this.key(upgrade)] ?? 0;
    canBuy = (upgrade: Upgrade) =>
        this.count(upgrade) < upgrade.steps && upgrade.price <= this.credits;

    getStep(upgrade: Upgrade, step: number) {
        if (step >= this.count(upgrade)) return "unowned";
        return step < (this.owned[this.key(upgrade)] ?? 0)
            ? "owned"
            : "purchased";
    }

    buy(upgrade: Upgrade) {
        if (!this.canBuy(upgrade)) return;
        this.counts[this.key(upgrade)] = this.count(upgrade) + 1;
        this.credits -= upgrade.price;
    }

    sell(upgrade: Upgrade) {
        if (!this.count(upgrade)) return;
        this.counts[this.key(upgrade)] = this.count(upgrade) - 1;
        this.credits += upgrade.price;
    }

    private change(next: Record<string, number>) {
        for (const { key, upgrade } of this.allUpgrades()) {
            this.credits +=
                ((this.counts[key] ?? 0) - (next[key] ?? 0)) * upgrade.price;
        }
        this.counts = { ...next };
    }

    /** Accept and Cancel also close it in TF2 */
    accept = () => (this.owned = { ...this.counts });
    cancel = () => this.change(this.owned);
    refund = () => {
        this.change({});
        this.owned = {};
    };

    pickTab(index: number) {
        this.tab = index;
        this.active = 0;
    }
}
