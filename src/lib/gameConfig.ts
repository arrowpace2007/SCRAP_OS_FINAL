export const LEVEL_CONFIG: Record<number, { coinRate: number; capacity: number; wakeTime: number }> = {
    1: { coinRate: 0.005, capacity: 18, wakeTime: 90 * 60 },   // 90min battery (1.5h)
    2: { coinRate: 0.006, capacity: 22, wakeTime: 100 * 60 },   // +10m
    3: { coinRate: 0.008, capacity: 28, wakeTime: 110 * 60 },   // +10m
    4: { coinRate: 0.012, capacity: 40, wakeTime: 120 * 60 },   // +10m
    5: { coinRate: 0.020, capacity: 60, wakeTime: 130 * 60 },   // Max tier
};

// Base cost to reach the NEXT level for a single component
export const COMPONENT_COSTS: Record<number, number> = {
    1: 35,    // Cost to reach L2 component (~100/3)
    2: 120,   // Cost to reach L3 component (~350/3)
    3: 350,   // Cost to reach L4 component (~1000/3)
    4: 1000,  // Cost to reach L5 component (~3000/3)
};

// 30-Day Streak Rewards (modest progression to protect profit margins)
export const STREAK_REWARDS_30 = [
    // Week 1: Small engagement hook
    5, 8, 10, 12, 15, 18, 20,
    // Week 2: Growing rewards
    25, 30, 35, 40, 45, 50, 60,
    // Week 3: Mid-tier rewards
    70, 80, 90, 100, 110, 120, 140,
    // Week 4+: Premium tier
    160, 180, 200, 250, 300, 400, 500,
    // Final Days
    750, 1000
];

// Random multipliers for double-up option (1.5x to 2x)
export const AD_MULTIPLIERS = [1.5, 1.6, 1.7, 1.8, 1.9, 2.0];

export interface GameState {
    level: number;
    currentCoins: number;
    totalCoins: number;
    upgrades: {
        battery: number;
        speed: number;
        storage: number;
    };
    isAwake: boolean;
    wakeTimeRemaining: number;
    lastCollectionTime: number; // Renamed from lastUpdateTime to match usage

    // Feature States
    bootSequenceComplete: boolean;
    spinWheelLastUsed: number;
    lastChestOpenTime: number;
    dailyPopupShown: boolean;

    // Streak System
    streak: {
        currentDay: number;
        lastClaimDate: string;
    };

    // Bank / Gas Fee
    gasFeeEnergy: number; // 0-3 ads watched

    // Arcade Tasks
    tasks: {
        telegram: boolean;
        sponsor: boolean;
    };

    // Boosts
    overdriveEndTime: number | null;
    adSkipTickets: number;

    // Referral
    referralCode: string; // Optional if not used yet
    referralEarnings: number;
}

