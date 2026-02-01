// Game Economy Configuration
// All values are server-side authoritative

export const GAME_CONFIG = {
    // Level configurations (server-side truth)
    levels: {
        1: { coinRate: 0.005, capacity: 18, wakeTime: 20 * 60 },
        2: { coinRate: 0.006, capacity: 22, wakeTime: 25 * 60 },
        3: { coinRate: 0.008, capacity: 28, wakeTime: 30 * 60 },
        4: { coinRate: 0.012, capacity: 40, wakeTime: 40 * 60 },
        5: { coinRate: 0.020, capacity: 60, wakeTime: 50 * 60 },
    } as Record<number, { coinRate: number; capacity: number; wakeTime: number }>,

    // Upgrade costs
    upgradeCosts: {
        1: 100,
        2: 350,
        3: 1000,
        4: 3000,
    } as Record<number, number>,

    // Withdrawal settings
    withdrawal: {
        minAmount: 5000,           // Minimum PTS to withdraw
        ptsToUsd: 0.00001,         // 1 PTS = $0.00001 (5000 PTS = $0.05)
        processingTime: "24-48h",
    },

    // Spin wheel cooldown (seconds)
    spinCooldown: 3 * 60,

    // Ad reward (coins added to total on ad completion)
    adReward: 0, // No direct reward, just recharges battery
};

export type UserState = {
    totalCoins: number;
    currentCoins: number;
    level: number;
    wakeTimeRemaining: number;
    isAwake: boolean;
    lastUpdateTime: number;
    spinWheelLastUsed: number;
    adsWatched: number;
    createdAt: number;
};

export const DEFAULT_USER_STATE: UserState = {
    totalCoins: 0,
    currentCoins: 0,
    level: 1,
    wakeTimeRemaining: 20 * 60,
    isAwake: true,
    lastUpdateTime: Date.now(),
    spinWheelLastUsed: 0,
    adsWatched: 0,
    createdAt: Date.now(),
};
