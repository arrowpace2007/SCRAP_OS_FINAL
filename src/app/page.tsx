"use client";

import { useState, useEffect } from "react";
import { BottomNav } from "@/components/BottomNav";
import { LabSection } from "@/components/sections/LabSection";
import { BoostSection } from "@/components/sections/BoostSection";
import { BankSection } from "@/components/sections/BankSection";
import { Toast } from "@/components/Toast";
import { LoadingScreen } from "@/components/LoadingScreen";
import { DebugConsole } from "@/components/DebugConsole";

// Game Configuration - Balanced Economy v3
// Design: Slower progression, more ad recharges, higher upgrade costs
const LEVEL_CONFIG: Record<number, { coinRate: number; capacity: number; wakeTime: number }> = {
    1: { coinRate: 0.005, capacity: 18, wakeTime: 20 * 60 },   // 20min battery → ~3 recharges to fill
    2: { coinRate: 0.006, capacity: 22, wakeTime: 25 * 60 },   // +20% rate, +4 cap
    3: { coinRate: 0.008, capacity: 28, wakeTime: 30 * 60 },   // +33% rate, +6 cap
    4: { coinRate: 0.012, capacity: 40, wakeTime: 40 * 60 },   // +50% rate, +12 cap
    5: { coinRate: 0.020, capacity: 60, wakeTime: 50 * 60 },   // Max tier
};

const LEVEL_COSTS: Record<number, number> = {
    1: 100,   // Cost to reach Level 2 (~6 fill cycles)
    2: 350,   // ~16 fill cycles from L2
    3: 1000,  // ~36 fill cycles from L3
    4: 3000,  // ~75 fill cycles from L4
};

export interface GameState {
    totalCoins: number;
    currentCoins: number;
    level: number;
    wakeTimeRemaining: number;
    isAwake: boolean;
    lastUpdateTime: number;
    spinWheelLastUsed: number;
}

const INITIAL_STATE: GameState = {
    totalCoins: 0,
    currentCoins: 0, // Starts empty
    level: 1,
    wakeTimeRemaining: 30 * 60, // 30 minutes
    isAwake: true,
    lastUpdateTime: Date.now(),
    spinWheelLastUsed: 0,
};

import { useRouter } from "next/navigation";

// ... imports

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

    // ... useEffects
    const [toastMessage, setToastMessage] = useState<string | null>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    // Load state from local storage on mount
    useEffect(() => {
        // Initialize AdManager
        import("@/lib/ads/AdManager").then(({ AdManager }) => {
            AdManager.getInstance().init();
        });

        const savedState = localStorage.getItem("ton-miner-state-v3"); // New key for new version
        if (savedState) {
            try {
                const parsed = JSON.parse(savedState);
                // Calculate offline progress
                const now = Date.now();
                const deltaSeconds = (now - parsed.lastUpdateTime) / 1000;
                const config = LEVEL_CONFIG[parsed.level as keyof typeof LEVEL_CONFIG];

                let newState = { ...parsed, lastUpdateTime: now };

                // Sanity check: Clamp coins to capacity (fixes overflow from stale saves)
                if (newState.currentCoins > config.capacity) {
                    newState.currentCoins = config.capacity;
                }

                if (parsed.isAwake && parsed.wakeTimeRemaining > 0) {
                    // If was awake, consume wake time
                    const timeToSleep = Math.min(deltaSeconds, parsed.wakeTimeRemaining);
                    newState.wakeTimeRemaining = Math.max(0, parsed.wakeTimeRemaining - timeToSleep);

                    if (newState.wakeTimeRemaining <= 0) {
                        newState.isAwake = false;
                    }

                    // Generate coins for the time it was awake
                    if (newState.currentCoins < config.capacity) {
                        const coinsToAdd = config.coinRate * timeToSleep;
                        newState.currentCoins = Math.min(config.capacity, newState.currentCoins + coinsToAdd);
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
        localStorage.setItem("ton-miner-state-v3", JSON.stringify(gameState));
    }, [gameState, isLoaded]);

    // Game Tick
    useEffect(() => {
        if (!isLoaded) return;
        const interval = setInterval(() => {
            setGameState((prev) => {
                const now = Date.now();
                const deltaSeconds = (now - prev.lastUpdateTime) / 1000;
                const config = LEVEL_CONFIG[prev.level as keyof typeof LEVEL_CONFIG];

                let newState = { ...prev, lastUpdateTime: now };

                if (prev.isAwake && prev.wakeTimeRemaining > 0) {
                    newState.wakeTimeRemaining = Math.max(0, prev.wakeTimeRemaining - deltaSeconds);

                    // Generate coins
                    if (prev.currentCoins < config.capacity) {
                        const coinsToAdd = config.coinRate * deltaSeconds;
                        newState.currentCoins = Math.min(config.capacity, prev.currentCoins + coinsToAdd);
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
            const cost = gameState.currentCoins / 3;
            if (gameState.currentCoins >= cost) {
                setGameState((prev) => {
                    const config = LEVEL_CONFIG[prev.level as keyof typeof LEVEL_CONFIG];
                    return {
                        ...prev,
                        currentCoins: prev.currentCoins - cost,
                        isAwake: true,
                        wakeTimeRemaining: config.wakeTime,
                        lastUpdateTime: Date.now(),
                    };
                });
                showToast(`Recharged for ${cost.toFixed(2)} PTS`);
            } else {
                showToast("Not enough coins!");
            }
        } else {
            // Ad Check
            const authorized = await playAdAndProceed();
            if (authorized) {
                setGameState((prev) => {
                    const config = LEVEL_CONFIG[prev.level as keyof typeof LEVEL_CONFIG];
                    return {
                        ...prev,
                        isAwake: true,
                        wakeTimeRemaining: config.wakeTime,
                        lastUpdateTime: Date.now(),
                    };
                });
                showToast("System Recharged!");
            }
        }
    };

    const handleUpgrade = () => {
        const nextLevelCost = LEVEL_COSTS[gameState.level];
        if (!nextLevelCost || gameState.totalCoins < nextLevelCost) {
            showToast("Insufficient Liquidity");
            return;
        }

        setGameState((prev) => ({
            ...prev,
            totalCoins: prev.totalCoins - nextLevelCost,
            level: prev.level + 1,
        }));
        showToast(`Upgraded to Level ${gameState.level + 1}`);
    };

    const handleSpin = (reward: { type: "coins" | "wakeup"; amount?: number }) => {
        setGameState((prev) => {
            let newState = { ...prev, spinWheelLastUsed: Date.now() };

            if (reward.type === "coins" && reward.amount) {
                newState.totalCoins += reward.amount;
                showToast(`Probability Result: ${reward.amount} PTS`);
            } else if (reward.type === "wakeup") {
                const config = LEVEL_CONFIG[prev.level as keyof typeof LEVEL_CONFIG];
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

    const levelConfig = LEVEL_CONFIG[gameState.level as keyof typeof LEVEL_CONFIG];
    const nextLevelCost = LEVEL_COSTS[gameState.level] || null;

    return (
        <main className="app-container">
            <div className="main-content">
                {activeTab === "lab" && (
                    <LabSection
                        gameState={gameState}
                        levelConfig={levelConfig}
                        onCollect={handleCollect}
                        onWakeUp={handleWakeUp}
                        onSpin={handleSpin}
                        onBeforeSpin={playAdAndProceed}
                    />
                )}
                {activeTab === "boost" && (
                    <BoostSection
                        gameState={gameState}
                        levelConfig={levelConfig}
                        nextLevelConfig={LEVEL_CONFIG[gameState.level + 1] || null}
                        nextLevelCost={nextLevelCost}
                        onUpgrade={handleUpgrade}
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
