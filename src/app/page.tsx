"use client";

import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { LabSection } from "@/components/sections/LabSection";
import { BoostSection } from "@/components/sections/BoostSection";
import { BankSection } from "@/components/sections/BankSection";
import { Toast } from "@/components/Toast";
import { LoadingScreen } from "@/components/LoadingScreen";
import { DebugConsole } from "@/components/DebugConsole";
import { useRouter } from "next/navigation";

// Game Configuration - Balanced Economy v3
// Design: Slower progression, more ad recharges, higher upgrade costs
export const LEVEL_CONFIG: Record<number, { coinRate: number; capacity: number; wakeTime: number }> = {
    1: { coinRate: 0.005, capacity: 18, wakeTime: 20 * 60 },   // 20min battery → ~3 recharges to fill
    2: { coinRate: 0.006, capacity: 22, wakeTime: 25 * 60 },   // +20% rate, +4 cap
    3: { coinRate: 0.008, capacity: 28, wakeTime: 30 * 60 },   // +33% rate, +6 cap
    4: { coinRate: 0.012, capacity: 40, wakeTime: 40 * 60 },   // +50% rate, +12 cap
    5: { coinRate: 0.020, capacity: 60, wakeTime: 50 * 60 },   // Max tier
};

// Base cost to reach the NEXT level for a single component
// The total cost to advance User Level will be 3x this (since you need all 3 components)
// We divide the previous monolithic cost by 3 to keep similar pacing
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

const INITIAL_STATE: GameState = {
    totalCoins: 0,
    currentCoins: 0, // Starts empty
    level: 1,
    upgrades: {
        battery: 1,
        speed: 1,
        storage: 1,
    },
    wakeTimeRemaining: 30 * 60, // 30 minutes
    isAwake: true,
    lastUpdateTime: Date.now(),
    spinWheelLastUsed: 0,
};

export default function Home() {
    const router = useRouter();
    const [activeTab, setActiveTab] = useState<"lab" | "boost" | "bank">("lab");
    const [gameState, setGameState] = useState<GameState>(INITIAL_STATE);
    const [adminTapCount, setAdminTapCount] = useState(0);

    // Secret Admin Access: Tap "Bank" 5 times
    const handleTabChange = (tab: "lab" | "boost" | "bank") => {
        if (tab === "bank" && activeTab === "bank") {
            const newCount = adminTapCount + 1;
            setAdminTapCount(newCount);
            if (newCount >= 5) {
                router.push("/admin");
            }
        } else {
            setAdminTapCount(0);
        }
        setActiveTab(tab);
    };

    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load state from local storage on mount
    useEffect(() => {
        // Initialize AdManager
        import("@/lib/ads/AdManager").then(({ AdManager }) => {
            AdManager.getInstance().init();
        });

        const savedState = localStorage.getItem("ton-miner-state-v4"); // New key for new version
        if (savedState) {
            try {
                const parsed = JSON.parse(savedState);

                // Migrate old state if needed (missing upgrades object)
                if (!parsed.upgrades) {
                    parsed.upgrades = {
                        battery: parsed.level || 1,
                        speed: parsed.level || 1,
                        storage: parsed.level || 1
                    };
                }

                const now = Date.now();
                const deltaSeconds = (now - parsed.lastUpdateTime) / 1000;

                // Use specific levels for config
                const speedConfig = LEVEL_CONFIG[parsed.upgrades.speed] || LEVEL_CONFIG[1];
                const storageConfig = LEVEL_CONFIG[parsed.upgrades.storage] || LEVEL_CONFIG[1];

                let newState = { ...parsed, lastUpdateTime: now };

                // Sanity check: Clamp coins to capacity (fixes overflow from stale saves)
                if (newState.currentCoins > storageConfig.capacity) {
                    newState.currentCoins = storageConfig.capacity;
                }

                if (parsed.isAwake && parsed.wakeTimeRemaining > 0) {
                    // If was awake, consume wake time
                    const timeToSleep = Math.min(deltaSeconds, parsed.wakeTimeRemaining);
                    newState.wakeTimeRemaining = Math.max(0, parsed.wakeTimeRemaining - timeToSleep);

                    if (newState.wakeTimeRemaining <= 0) {
                        newState.isAwake = false;
                    }

                    // Generate coins for the time it was awake
                    if (newState.currentCoins < storageConfig.capacity) {
                        const coinsToAdd = speedConfig.coinRate * timeToSleep;
                        newState.currentCoins = Math.min(storageConfig.capacity, newState.currentCoins + coinsToAdd);
                    }
                }

                setGameState(newState);
            } catch (e) {
                console.error("Failed to load save", e);
            }
        }

        // Artificial delay for aesthetic loading screen
        setTimeout(() => {
            setIsLoaded(true);
        }, 2000);
    }, []);

    // Save state loop
    useEffect(() => {
        if (!isLoaded) return;
        localStorage.setItem("ton-miner-state-v4", JSON.stringify(gameState));
    }, [gameState, isLoaded]);

    // Game Tick
    useEffect(() => {
        if (!isLoaded) return;
        const interval = setInterval(() => {
            setGameState((prev) => {
                const now = Date.now();
                const deltaSeconds = (now - prev.lastUpdateTime) / 1000;

                // Fetch independent configs
                const speedConfig = LEVEL_CONFIG[prev.upgrades.speed] || LEVEL_CONFIG[1];
                const storageConfig = LEVEL_CONFIG[prev.upgrades.storage] || LEVEL_CONFIG[1];

                let newState = { ...prev, lastUpdateTime: now };

                if (prev.isAwake && prev.wakeTimeRemaining > 0) {
                    newState.wakeTimeRemaining = Math.max(0, prev.wakeTimeRemaining - deltaSeconds);

                    // Generate coins using Speed Config
                    if (prev.currentCoins < storageConfig.capacity) {
                        const coinsToAdd = speedConfig.coinRate * deltaSeconds;
                        newState.currentCoins = Math.min(storageConfig.capacity, prev.currentCoins + coinsToAdd);
                    }

                    if (newState.wakeTimeRemaining <= 0) {
                        newState.isAwake = false;
                    }
                }
                return newState;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isLoaded]);

    const showToast = (msg: string) => {
        setToastMessage(msg);
        setTimeout(() => setToastMessage(null), 3000);
    };

    // Helper for Aggressive Ads
    const playAdAndProceed = async (): Promise<boolean> => {
        try {
            const { AdManager } = await import("@/lib/ads/AdManager");
            const watched = await AdManager.getInstance().showAd();

            if (watched) {
                // Server Verification
                const initData = (window as any).Telegram?.WebApp?.initData;
                if (initData) {
                    await fetch('/api/ad-complete', {
                        method: 'POST',
                        body: JSON.stringify({ initData, adProvider: 'adsgram' })
                    });
                }
                return true;
            } else {
                showToast("Ad not completed");
                return false;
            }
        } catch (error) {
            console.error("Ad failed", error);
            showToast("Ad failed to load");
            return false;
        }
    };

    const handleCollect = async () => {
        if (gameState.currentCoins <= 0) return;

        // Aggressive Ad Check
        const authorized = await playAdAndProceed();
        if (!authorized) return;

        setGameState((prev) => ({
            ...prev,
            totalCoins: prev.totalCoins + prev.currentCoins,
            currentCoins: 0,
        }));
        showToast(`Extracted ${gameState.currentCoins.toFixed(2)} PTS`);
    };

    const handleWakeUp = async (method: "ad" | "coins") => {
        if (method === "coins") {
            // Updated Cost Logic: 10 PTS * User Level
            const rechargeCost = 10 * gameState.level;

            if (gameState.totalCoins >= rechargeCost) { // Check Total Balance, not storage
                setGameState((prev) => {
                    const batteryLevel = prev.upgrades.battery;
                    const batteryConfig = LEVEL_CONFIG[batteryLevel];
                    return {
                        ...prev,
                        totalCoins: prev.totalCoins - rechargeCost, // Deduct from wallet
                        isAwake: true,
                        wakeTimeRemaining: batteryConfig.wakeTime,
                        lastUpdateTime: Date.now(),
                    };
                });
                showToast(`Recharged for ${rechargeCost} PTS`);
            } else {
                showToast("Not enough PTS!");
            }
        } else {
            // Ad Check update
            const authorized = await playAdAndProceed();
            if (authorized) {
                setGameState((prev) => {
                    const batteryLevel = prev.upgrades.battery;
                    const batteryConfig = LEVEL_CONFIG[batteryLevel];
                    return {
                        ...prev,
                        isAwake: true,
                        wakeTimeRemaining: batteryConfig.wakeTime,
                        lastUpdateTime: Date.now(),
                    };
                });
                showToast("System Recharged!");
            }
        }
    };

    const handleUpgradeComponent = (component: 'battery' | 'speed' | 'storage') => {
        const currentLevel = gameState.upgrades[component];
        const nextCost = COMPONENT_COSTS[currentLevel];

        if (!nextCost) {
            showToast("Max Level Reached");
            return;
        }

        if (gameState.totalCoins < nextCost) {
            showToast("Insufficient Liquidity");
            return;
        }

        setGameState((prev) => {
            const newUpgrades = {
                ...prev.upgrades,
                [component]: prev.upgrades[component] + 1
            };

            // Calculate new Main Level (min of all 3)
            const newMainLevel = Math.min(
                newUpgrades.battery,
                newUpgrades.speed,
                newUpgrades.storage
            );

            return {
                ...prev,
                totalCoins: prev.totalCoins - nextCost,
                upgrades: newUpgrades,
                level: newMainLevel
            };
        });
        showToast(`Upgraded ${component.toUpperCase()}`);
    };

    const handleSpin = (reward: { type: "coins" | "wakeup"; amount?: number }) => {
        setGameState((prev) => {
            let newState = { ...prev, spinWheelLastUsed: Date.now() };

            if (reward.type === "coins" && reward.amount) {
                newState.totalCoins += reward.amount;
                showToast(`Probability Result: ${reward.amount} PTS`);
            } else if (reward.type === "wakeup") {
                const batteryLevel = prev.upgrades.battery;
                const config = LEVEL_CONFIG[batteryLevel];
                newState.wakeTimeRemaining = config.wakeTime;
                newState.isAwake = true;
                showToast("System Reset Won!");
            }

            return newState;
        });
    };

    const handleWithdraw = async (address: string, amount: number) => {
        try {
            const initData = (window as any).Telegram?.WebApp?.initData;
            if (!initData) {
                if (process.env.NODE_ENV !== 'development') {
                    showToast("Open in Telegram to withdraw");
                    return;
                }
            }

            // Optimistic update
            const oldState = { ...gameState };
            setGameState(prev => ({ ...prev, totalCoins: 0 }));

            const res = await fetch("/api/withdrawals/create", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    initData: initData || "dev_mock_data",
                    address,
                    amount
                })
            });

            if (!res.ok) {
                // Revert if failed
                setGameState(oldState);
                showToast("Network Error - Try Again");
            } else {
                showToast("Withdrawal Request Sent!");
            }
        } catch (e) {
            console.error(e);
            showToast("Error processing request");
        }
    };

    if (!isLoaded) return <LoadingScreen />;

    // Construct composite config for display
    const compositeConfig = {
        coinRate: LEVEL_CONFIG[gameState.upgrades.speed].coinRate,
        capacity: LEVEL_CONFIG[gameState.upgrades.storage].capacity,
        wakeTime: LEVEL_CONFIG[gameState.upgrades.battery].wakeTime
    };

    return (
        <main className="app-container">
            <div className="main-content">
                {activeTab === "lab" && (
                    <LabSection
                        gameState={gameState}
                        levelConfig={compositeConfig}
                        onCollect={handleCollect}
                        onWakeUp={handleWakeUp}
                        onSpin={handleSpin}
                        onBeforeSpin={playAdAndProceed}
                    />
                )}
                {activeTab === "boost" && (
                    <BoostSection
                        gameState={gameState}
                        onUpgrade={handleUpgradeComponent}
                    />
                )}
                {activeTab === "bank" && (
                    <BankSection
                        gameState={gameState}
                        tonPrice={5.50} // Mock price
                        onWithdraw={handleWithdraw}
                    />
                )}
            </div>

            <BottomNav activeTab={activeTab} onTabChange={handleTabChange} />
            {toastMessage && <Toast message={toastMessage} onClose={() => setToastMessage(null)} />}
        </main>
    );
}
