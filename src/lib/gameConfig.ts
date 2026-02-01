export const LEVEL_CONFIG: Record<number, { coinRate: number; capacity: number; wakeTime: number }> = {
    1: { coinRate: 0.005, capacity: 18, wakeTime: 20 * 60 },   // 20min battery → ~3 recharges to fill
    2: { coinRate: 0.006, capacity: 22, wakeTime: 25 * 60 },   // +20% rate, +4 cap
    3: { coinRate: 0.008, capacity: 28, wakeTime: 30 * 60 },   // +33% rate, +6 cap
    4: { coinRate: 0.012, capacity: 40, wakeTime: 40 * 60 },   // +50% rate, +12 cap
    5: { coinRate: 0.020, capacity: 60, wakeTime: 50 * 60 },   // Max tier
};

// Base cost to reach the NEXT level for a single component
export const COMPONENT_COSTS: Record<number, number> = {
    1: 35,    // Cost to reach L2 component (~100/3)
    2: 120,   // Cost to reach L3 component (~350/3)
    3: 350,   // Cost to reach L4 component (~1000/3)
    4: 1000,  // Cost to reach L5 component (~3000/3)
};

export interface GameState {
    totalCoins: number;
    currentCoins: number;
    level: number; // Derived: min(upgrades.battery, upgrades.speed, upgrades.storage)
    upgrades: {
        battery: number;
        speed: number;
        storage: number;
    };
    wakeTimeRemaining: number;
    isAwake: boolean;
    lastUpdateTime: number;
    spinWheelLastUsed: number;
}
